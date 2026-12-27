/* ============================================================================
   语析 · LexiRead — Shared Namespace, Settings, Storage & Utilities
   ============================================================================ */
(function () {
  'use strict';

  const STORAGE_SETTINGS_KEY = 'lexiread_settings_v1';
  const STORAGE_LIBRARY_KEY = 'lexiread_library_v1';
  const STORAGE_THEME_KEY = 'lexiread_theme_v1';

  const DEFAULT_SETTINGS = {
    engineMode: 'gemini', // 'gemini' | 'openai' | 'offline'
    geminiModel: 'gemini-2.5-flash',
    geminiCustomModel: '',
    geminiApiKey: '',
    geminiBaseUrl: 'https://generativelanguage.googleapis.com',
    geminiProxyToken: '',
    openaiBaseUrl: 'https://dashscope.aliyuncs.com/compatible-mode/v1',
    openaiModel: 'qwen-vl-max',
    openaiApiKey: '',
    openaiSupportsVision: true
  };

  const LexiRead = (window.LexiRead = window.LexiRead || {});

  LexiRead.Dict = {
    CET4: new Map(),
    CET6: new Map(),
    RARE: new Map(),
    POLYSEMY: new Map(),
    BASIC: new Set()
  };

  LexiRead.Samples = [];

  LexiRead.State = {
    settings: loadSettings(),
    library: loadLibrary(),
    currentArticle: null,
    currentView: 'studio',
    selectedComplexIdx: 0,
    sentenceStepMode: 'guided', // 'guided' | 'all'
    sentenceCurrentStep: 1,
    vocabFilter: 'all',
    vocabSearch: '',
    flashcardFilter: 'all',
    flashcardIndex: 0,
    flashcardFlipped: false,
    flashcardKnown: new Set(),
    uploadedPhotos: [], // [{ id, name, dataUrl, base64, mimeType, rotation, width, height }]
    activeAbortController: null
  };

  function loadSettings() {
    try {
      const raw = localStorage.getItem(STORAGE_SETTINGS_KEY);
      if (!raw) return Object.assign({}, DEFAULT_SETTINGS);
      return Object.assign({}, DEFAULT_SETTINGS, JSON.parse(raw));
    } catch (_) {
      return Object.assign({}, DEFAULT_SETTINGS);
    }
  }

  function saveSettings(next) {
    LexiRead.State.settings = Object.assign({}, DEFAULT_SETTINGS, next);
    try {
      localStorage.setItem(STORAGE_SETTINGS_KEY, JSON.stringify(LexiRead.State.settings));
    } catch (err) {
      console.warn('Unable to persist settings:', err);
    }
    return LexiRead.State.settings;
  }

  function loadLibrary() {
    try {
      const raw = localStorage.getItem(STORAGE_LIBRARY_KEY);
      if (!raw) return [];
      const arr = JSON.parse(raw);
      return Array.isArray(arr) ? arr : [];
    } catch (_) {
      return [];
    }
  }

  function saveLibrary(list) {
    LexiRead.State.library = list;
    try {
      localStorage.setItem(STORAGE_LIBRARY_KEY, JSON.stringify(list));
    } catch (err) {
      // If storage quota exceeded, trim oldest items cleanly
      if (list.length > 5) {
        const trimmed = list.slice(0, list.length - 2);
        LexiRead.State.library = trimmed;
        try {
          localStorage.setItem(STORAGE_LIBRARY_KEY, JSON.stringify(trimmed));
        } catch (_) {}
      }
      LexiRead.toast('本地存储空间接近上限，建议导出 JSON 备份旧课文。');
    }
  }

  function upsertLibraryArticle(article) {
    if (!article || !article.id) return;
    const copy = Object.assign({}, article, { updatedAt: Date.now() });
    // Avoid storing huge photo data URLs in localStorage
    delete copy.rawPhotos;
    const list = LexiRead.State.library.filter((item) => item.id !== copy.id);
    list.unshift(copy);
    saveLibrary(list.slice(0, 60));
  }

  function deleteLibraryArticle(id) {
    const list = LexiRead.State.library.filter((item) => item.id !== id);
    saveLibrary(list);
  }

  function isAiConfigured(settings) {
    const s = settings || LexiRead.State.settings;
    if (s.engineMode === 'gemini') {
      const hasKey = Boolean((s.geminiApiKey || '').trim());
      const hasCustomProxy =
        Boolean((s.geminiBaseUrl || '').trim()) &&
        !/generativelanguage\.googleapis\.com/i.test(s.geminiBaseUrl);
      return hasKey || hasCustomProxy;
    }
    if (s.engineMode === 'openai') {
      const base = (s.openaiBaseUrl || '').trim();
      const model = (s.openaiModel || '').trim();
      const isLocal = /localhost|127\.0\.0\.1/i.test(base);
      return Boolean(base && model && ((s.openaiApiKey || '').trim() || isLocal));
    }
    return false;
  }

  function getActiveEngineLabel(settings) {
    const s = settings || LexiRead.State.settings;
    if (s.engineMode === 'offline') {
      return { text: '离线本地引擎', statusClass: 'offline', ready: true, short: '离线引擎' };
    }
    if (s.engineMode === 'gemini') {
      const model = s.geminiModel === 'custom' ? (s.geminiCustomModel || 'Gemini') : s.geminiModel;
      const ready = isAiConfigured(s);
      return {
        text: ready ? `✦ ${model}` : 'Gemini（未填密钥·先用离线）',
        statusClass: ready ? 'ai-ready' : 'ai-unconfigured',
        ready,
        short: model
      };
    }
    const ready = isAiConfigured(s);
    const modelName = (s.openaiModel || '自定义 AI').slice(0, 22);
    return {
      text: ready ? `🔌 ${modelName}` : '自定义 AI（未配置）',
      statusClass: ready ? 'ai-ready' : 'ai-unconfigured',
      ready,
      short: modelName
    };
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function uid(prefix) {
    return `${prefix || 'art'}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  }

  let toastTimer = null;
  function toast(msg, durationMs) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove('show');
    }, durationMs || 2800);
  }

  // Offline Web Speech API TTS for English words & paragraphs
  function speakEnglish(text, rate) {
    if (!('speechSynthesis' in window)) {
      toast('当前浏览器不支持语音朗读');
      return;
    }
    const clean = String(text || '').trim();
    if (!clean) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(clean);
    utter.lang = 'en-US';
    utter.rate = rate || 0.94;
    const voices = window.speechSynthesis.getVoices();
    const enVoice =
      voices.find((v) => /en[-_]US/i.test(v.lang) && /natural|google|samantha|aria|jenny/i.test(v.name)) ||
      voices.find((v) => /en[-_](US|GB)/i.test(v.lang));
    if (enVoice) utter.voice = enVoice;
    window.speechSynthesis.speak(utter);
  }

  function stopSpeaking() {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  function parsePipeDict(rawText, targetMap, category) {
    const lines = rawText.split('\n');
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) continue;
      const parts = line.split('|');
      const word = (parts[0] || '').trim().toLowerCase();
      if (!word) continue;
      targetMap.set(word, {
        word,
        ipa: (parts[1] || '').trim(),
        pos: (parts[2] || '').trim(),
        meaning: (parts[3] || '').trim(),
        category
      });
    }
  }

  // Theme management
  const THEMES = [
    { id: 'paper', icon: '☀', name: '纸质白' },
    { id: 'sepia', icon: '📜', name: '护眼米' },
    { id: 'ink', icon: '🌙', name: '夜间墨' }
  ];

  function applyTheme(themeId) {
    const valid = THEMES.find((t) => t.id === themeId) || THEMES[0];
    document.documentElement.setAttribute('data-theme', valid.id);
    const iconEl = document.getElementById('theme-icon');
    if (iconEl) iconEl.textContent = valid.icon;
    try {
      localStorage.setItem(STORAGE_THEME_KEY, valid.id);
    } catch (_) {}
    return valid;
  }

  function initTheme() {
    let saved = 'paper';
    try {
      saved = localStorage.getItem(STORAGE_THEME_KEY) || 'paper';
    } catch (_) {}
    applyTheme(saved);
  }

  function cycleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'paper';
    const idx = THEMES.findIndex((t) => t.id === current);
    const next = THEMES[(idx + 1) % THEMES.length];
    applyTheme(next.id);
    toast(`已切换至「${next.name}」阅读主题`);
  }

  LexiRead.DEFAULT_SETTINGS = DEFAULT_SETTINGS;
  LexiRead.saveSettings = saveSettings;
  LexiRead.saveLibrary = saveLibrary;
  LexiRead.upsertLibraryArticle = upsertLibraryArticle;
  LexiRead.deleteLibraryArticle = deleteLibraryArticle;
  LexiRead.isAiConfigured = isAiConfigured;
  LexiRead.getActiveEngineLabel = getActiveEngineLabel;
  LexiRead.escapeHtml = escapeHtml;
  LexiRead.uid = uid;
  LexiRead.toast = toast;
  LexiRead.speakEnglish = speakEnglish;
  LexiRead.stopSpeaking = stopSpeaking;
  LexiRead.parsePipeDict = parsePipeDict;
  LexiRead.initTheme = initTheme;
  LexiRead.cycleTheme = cycleTheme;
})();
