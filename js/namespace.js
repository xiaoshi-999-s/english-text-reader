/* ============================================================================
   语析 · LexiRead — Shared Namespace, Settings, Storage & Utilities
   ============================================================================ */
(function () {
  'use strict';

  const STORAGE_SETTINGS_KEY = 'lexiread_settings_v1';
  const STORAGE_LIBRARY_KEY = 'lexiread_library_v1';
  const STORAGE_THEME_KEY = 'lexiread_theme_v1';
  const STORAGE_KNOWN_KEY = 'lexiread_known_v1';
  const STORAGE_DRAFTS_KEY = 'lexiread_drafts_v1';
  const STORAGE_FONTSIZE_KEY = 'lexiread_fontsize_v1';
  const STORAGE_LAST_ID_KEY = 'lexiread_last_article_v1';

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
    PHRASES: new Map(),
    BASIC: new Set()
  };

  LexiRead.Samples = [];

  LexiRead.State = {
    settings: loadSettings(),
    library: loadLibrary(),
    currentArticle: null,
    currentView: 'studio',
    activeInputTab: 'photo',
    ttsRate: loadTtsRate(),
    selectedComplexIdx: 0,
    sentenceStepMode: 'guided', // 'guided' | 'all'
    sentenceCurrentStep: 1,
    vocabFilter: 'all',
    vocabSearch: '',
    flashcardFilter: 'all',
    flashcardOnlyUnmastered: false,
    flashcardOrderSeed: 0,
    flashcardIndex: 0,
    flashcardFlipped: false,
    flashcardKnown: loadKnownSet(),
    translationDrafts: loadDrafts(),
    fontSizeRem: loadFontSize(),
    uploadedPhotos: [], // [{ id, name, dataUrl, base64, mimeType, rotation, enhanced, width, height }]
    activeAbortController: null
  };

  function loadKnownSet() {
    try {
      const raw = localStorage.getItem(STORAGE_KNOWN_KEY);
      if (!raw) return new Set();
      const arr = JSON.parse(raw);
      return new Set(Array.isArray(arr) ? arr : []);
    } catch (_) {
      return new Set();
    }
  }

  function saveKnownSet() {
    try {
      localStorage.setItem(STORAGE_KNOWN_KEY, JSON.stringify(Array.from(LexiRead.State.flashcardKnown)));
    } catch (_) {}
  }

  function loadDrafts() {
    try {
      const raw = localStorage.getItem(STORAGE_DRAFTS_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (_) {
      return {};
    }
  }

  function saveTranslationDraft(draftKey, text) {
    if (!draftKey) return;
    if (text && text.trim()) {
      LexiRead.State.translationDrafts[draftKey] = text;
    } else {
      delete LexiRead.State.translationDrafts[draftKey];
    }
    try {
      localStorage.setItem(STORAGE_DRAFTS_KEY, JSON.stringify(LexiRead.State.translationDrafts));
    } catch (_) {}
  }

  function loadFontSize() {
    try {
      const v = parseFloat(localStorage.getItem(STORAGE_FONTSIZE_KEY));
      return v >= 0.9 && v <= 1.45 ? v : 1.09;
    } catch (_) {
      return 1.09;
    }
  }

  function loadTtsRate() {
    try {
      const v = parseFloat(localStorage.getItem('lexiread_tts_rate_v1'));
      return v >= 0.7 && v <= 1.4 ? v : 1.0;
    } catch (_) {
      return 1.0;
    }
  }

  function cycleTtsRate() {
    const steps = [0.85, 1.0, 1.2];
    const cur = LexiRead.State.ttsRate || 1.0;
    const idx = steps.findIndex((r) => Math.abs(r - cur) < 0.05);
    const next = steps[(idx + 1) % steps.length];
    LexiRead.State.ttsRate = next;
    try {
      localStorage.setItem('lexiread_tts_rate_v1', String(next));
    } catch (_) {}
    return next;
  }

  function applyFontSize(remVal) {
    const clamped = Math.max(0.92, Math.min(1.42, Math.round(remVal * 100) / 100));
    LexiRead.State.fontSizeRem = clamped;
    document.documentElement.style.setProperty('--passage-font-size', `${clamped}rem`);
    try {
      localStorage.setItem(STORAGE_FONTSIZE_KEY, String(clamped));
    } catch (_) {}
    return clamped;
  }

  function setLastArticleId(id) {
    try {
      if (id) localStorage.setItem(STORAGE_LAST_ID_KEY, id);
    } catch (_) {}
  }

  function getLastArticleId() {
    try {
      return localStorage.getItem(STORAGE_LAST_ID_KEY) || '';
    } catch (_) {
      return '';
    }
  }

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
      return { text: '离线引擎', statusClass: 'offline', ready: true, short: '离线引擎' };
    }
    if (s.engineMode === 'gemini') {
      const model = s.geminiModel === 'custom' ? (s.geminiCustomModel || 'Gemini') : s.geminiModel;
      const ready = isAiConfigured(s);
      return {
        text: ready ? model : 'Gemini（未配置）',
        statusClass: ready ? 'ai-ready' : 'ai-unconfigured',
        ready,
        short: model
      };
    }
    const ready = isAiConfigured(s);
    const modelName = (s.openaiModel || '自定义 AI').slice(0, 20);
    return {
      text: ready ? modelName : '自定义 AI（未配置）',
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

  // Offline Web Speech API TTS for English words & sequential paragraphs
  let speechSessionId = 0;

  function pickEnglishVoice() {
    const voices = window.speechSynthesis.getVoices();
    return (
      voices.find((v) => /en[-_]US/i.test(v.lang) && /natural|google|samantha|aria|jenny/i.test(v.name)) ||
      voices.find((v) => /en[-_](US|GB)/i.test(v.lang)) ||
      null
    );
  }

  function speakEnglish(text, rate, onEnd) {
    if (!('speechSynthesis' in window)) {
      toast('当前浏览器不支持语音朗读');
      if (onEnd) onEnd();
      return;
    }
    const clean = String(text || '').trim();
    if (!clean) {
      if (onEnd) onEnd();
      return;
    }
    speechSessionId++;
    const sid = speechSessionId;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(clean);
    utter.lang = 'en-US';
    utter.rate = rate || LexiRead.State.ttsRate || 1.0;
    const enVoice = pickEnglishVoice();
    if (enVoice) utter.voice = enVoice;
    utter.onend = () => {
      if (sid === speechSessionId && onEnd) onEnd();
    };
    utter.onerror = () => {
      if (sid === speechSessionId && onEnd) onEnd();
    };
    window.speechSynthesis.speak(utter);
  }

  function speakSequence(items, rate, onItemStart, onDone) {
    if (!('speechSynthesis' in window)) {
      toast('当前浏览器不支持语音朗读');
      if (onDone) onDone();
      return;
    }
    if (!items || !items.length) {
      if (onDone) onDone();
      return;
    }
    speechSessionId++;
    const sid = speechSessionId;
    window.speechSynthesis.cancel();
    const enVoice = pickEnglishVoice();
    const playRate = rate || LexiRead.State.ttsRate || 1.0;

    let idx = 0;
    function next() {
      if (sid !== speechSessionId) return;
      if (idx >= items.length) {
        if (onDone) onDone();
        return;
      }
      const curIdx = idx++;
      const text = String(items[curIdx] || '').trim();
      if (!text) {
        next();
        return;
      }
      if (onItemStart) onItemStart(curIdx);
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'en-US';
      utter.rate = playRate;
      if (enVoice) utter.voice = enVoice;
      utter.onend = () => {
        if (sid === speechSessionId) next();
      };
      utter.onerror = () => {
        if (sid === speechSessionId && onDone) onDone();
      };
      window.speechSynthesis.speak(utter);
    }
    next();
  }

  function stopSpeaking() {
    speechSessionId++;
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
    { id: 'paper', icon: '白', name: '纯白' },
    { id: 'sepia', icon: '纸', name: '护眼米' },
    { id: 'ink', icon: '暗', name: '夜间暗色' }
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
  LexiRead.saveKnownSet = saveKnownSet;
  LexiRead.saveTranslationDraft = saveTranslationDraft;
  LexiRead.applyFontSize = applyFontSize;
  LexiRead.setLastArticleId = setLastArticleId;
  LexiRead.getLastArticleId = getLastArticleId;
  LexiRead.isAiConfigured = isAiConfigured;
  LexiRead.getActiveEngineLabel = getActiveEngineLabel;
  LexiRead.escapeHtml = escapeHtml;
  LexiRead.uid = uid;
  LexiRead.toast = toast;
  LexiRead.speakEnglish = speakEnglish;
  LexiRead.speakSequence = speakSequence;
  LexiRead.stopSpeaking = stopSpeaking;
  LexiRead.cycleTtsRate = cycleTtsRate;
  LexiRead.parsePipeDict = parsePipeDict;
  LexiRead.initTheme = initTheme;
  LexiRead.cycleTheme = cycleTheme;
})();
