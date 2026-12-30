/* ============================================================================
   Main Application Controller: Routing, Uploads, Analysis, Modals & Events
   ============================================================================ */
(function () {
  'use strict';

  const LexiRead = (window.LexiRead = window.LexiRead || {});

  const OPENAI_PRESETS = {
    'qwen-vl': {
      baseUrl: 'https://dashscope.aliyuncs.com/compatible-mode/v1',
      model: 'qwen-vl-max',
      vision: true,
      note: '已填入阿里通义千问 Qwen-VL（国内免代理直连 + 原生识图）'
    },
    'glm-4v': {
      baseUrl: 'https://open.bigmodel.cn/api/paas/v4',
      model: 'glm-4v-flash',
      vision: true,
      note: '已填入智谱 GLM-4V-Flash（国内免代理直连 + 免费识图额度）'
    },
    deepseek: {
      baseUrl: 'https://api.deepseek.com/v1',
      model: 'deepseek-chat',
      vision: false,
      note: '已填入 DeepSeek（上传照片时将自动先本地 OCR 识字再交由 DeepSeek 精读）'
    },
    openai: {
      baseUrl: 'https://api.openai.com/v1',
      model: 'gpt-4o-mini',
      vision: true,
      note: '已填入 OpenAI GPT-4o-mini（原生多模态识图）'
    },
    siliconflow: {
      baseUrl: 'https://api.siliconflow.cn/v1',
      model: 'Qwen/Qwen2.5-VL-72B-Instruct',
      vision: true,
      note: '已填入硅基流动 SiliconFlow 视觉模型'
    },
    ollama: {
      baseUrl: 'http://localhost:11434/v1',
      model: 'qwen2.5:7b',
      vision: false,
      note: '已填入本地 Ollama（完全离线本地大模型，请确保已运行 ollama serve 并配置 OLLAMA_ORIGINS=*）'
    }
  };

  /* -------------------- View & Status Sync -------------------- */
  function switchView(viewName) {
    // Auto-restore most recent article when entering Reader without an active article
    if (viewName === 'reader' && !LexiRead.State.currentArticle) {
      const lastId = LexiRead.getLastArticleId();
      const restored =
        LexiRead.State.library.find((a) => a.id === lastId) ||
        LexiRead.Samples.find((s) => s.id === lastId) ||
        LexiRead.State.library[0];
      if (restored) {
        LexiRead.State.currentArticle = restored;
        LexiRead.Renderer.renderFullReader(restored);
      }
    }

    LexiRead.State.currentView = viewName;
    document.querySelectorAll('.view-section').forEach((sec) => {
      sec.classList.toggle('active', sec.id === `view-${viewName}`);
    });
    document.querySelectorAll('.nav-pill').forEach((pill) => {
      pill.classList.toggle('active', pill.dataset.view === viewName);
    });
    hideWordPopover();

    if (viewName === 'flashcards') LexiRead.Renderer.renderFlashcardsView();
    if (viewName === 'library') {
      const q = (document.getElementById('library-search') || {}).value || '';
      LexiRead.Renderer.renderLibraryView(q);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function syncEngineStatusUi() {
    const s = LexiRead.State.settings;
    const info = LexiRead.getActiveEngineLabel(s);

    const dot = document.getElementById('engine-dot');
    const lbl = document.getElementById('engine-label');
    if (dot) dot.className = `engine-dot ${info.statusClass}`;
    if (lbl) lbl.textContent = info.text;

    const hintEl = document.getElementById('analyze-engine-hint');
    const btnPrimaryLabel = document.getElementById('btn-analyze-label');

    if (s.engineMode === 'gemini' && info.ready) {
      if (hintEl) hintEl.textContent = `当前引擎：Google ${info.short}`;
      if (btnPrimaryLabel) btnPrimaryLabel.textContent = '开始精读（Gemini）';
    } else if (s.engineMode === 'openai' && info.ready) {
      if (hintEl) hintEl.textContent = `当前引擎：${info.short}`;
      if (btnPrimaryLabel) btnPrimaryLabel.textContent = '开始精读（AI）';
    } else if (s.engineMode === 'offline') {
      if (hintEl) hintEl.textContent = '当前引擎：纯离线本地引擎';
      if (btnPrimaryLabel) btnPrimaryLabel.textContent = '开始离线精读';
    } else {
      if (hintEl) hintEl.textContent = '未配置 AI 密钥，将使用离线引擎';
      if (btnPrimaryLabel) btnPrimaryLabel.textContent = '开始精读';
    }
  }

  function updateTextStats() {
    const textarea = document.getElementById('article-text-input');
    const statsEl = document.getElementById('text-stats-label');
    if (!textarea || !statsEl) return;
    const text = textarea.value.trim();
    const wc = LexiRead.OfflineEngine.countWords(text);
    const paras = text ? text.split(/\n{2,}/).filter((p) => p.trim()).length : 0;
    statsEl.textContent = `${wc} 词 · ${paras} 段`;
  }

  /* -------------------- Photo Upload & Preprocessing -------------------- */
  async function handleIncomingFiles(fileList) {
    const files = Array.from(fileList || []).filter((f) => f && f.type.startsWith('image/'));
    if (!files.length) {
      LexiRead.toast('请选择有效的图片文件（JPG / PNG / WebP）');
      return;
    }

    for (const file of files) {
      try {
        const item = await LexiRead.OCR.processUploadedImage(file);
        LexiRead.State.uploadedPhotos.push(item);
      } catch (err) {
        LexiRead.toast(err.message || '图片处理失败');
      }
    }
    LexiRead.Renderer.renderPhotoQueue();
    LexiRead.toast(`已添加 ${files.length} 页课文照片`);
  }

  function switchInputTab(tabName) {
    LexiRead.State.activeInputTab = tabName;
    document.querySelectorAll('.subtab').forEach((b) => {
      b.classList.toggle('active', b.dataset.inputTab === tabName);
    });
    document.querySelectorAll('.input-pane').forEach((p) => {
      p.classList.toggle('active', p.id === `input-pane-${tabName}`);
    });
  }

  /* -------------------- Loading Overlay Helpers -------------------- */
  function showLoading(title, subtitle) {
    const overlay = document.getElementById('loading-overlay');
    document.getElementById('loading-title').textContent = title || '正在精读课文…';
    document.getElementById('loading-subtitle').textContent = subtitle || '';
    document.getElementById('loading-steps').innerHTML = '';
    overlay.hidden = false;
  }

  function pushLoadingStep(text) {
    const box = document.getElementById('loading-steps');
    if (!box) return;
    const div = document.createElement('div');
    div.className = 'loading-step-item';
    div.textContent = `▸ ${text}`;
    box.appendChild(div);
    if (box.children.length > 5) box.removeChild(box.firstChild);
  }

  function hideLoading() {
    const overlay = document.getElementById('loading-overlay');
    if (overlay) overlay.hidden = true;
    LexiRead.State.activeAbortController = null;
  }

  /* -------------------- Core Analysis Orchestrator -------------------- */
  async function runAnalysis(forceOffline, overrideText) {
    const settings = LexiRead.State.settings;
    const activeTab = LexiRead.State.activeInputTab || 'photo';
    const allPhotos = LexiRead.State.uploadedPhotos;
    const boxText = (document.getElementById('article-text-input').value || '').trim();

    let photos = [];
    let rawText = '';
    if (overrideText != null) {
      rawText = String(overrideText).trim();
    } else if (activeTab === 'photo') {
      if (allPhotos.length) {
        photos = allPhotos;
      } else {
        rawText = boxText;
      }
    } else {
      if (boxText) {
        rawText = boxText;
      } else {
        photos = allPhotos;
      }
    }

    const title = (document.getElementById('article-title-input').value || '').trim();
    const level = (document.getElementById('select-level') || {}).value || 'cet';
    const customFocus = (document.getElementById('input-custom-focus') || {}).value || '';

    if (!photos.length && !rawText) {
      LexiRead.toast('请先上传课文照片，或在「粘贴英文原文」标签页输入课文内容');
      return;
    }

    const useAi = !forceOffline && settings.engineMode !== 'offline' && LexiRead.isAiConfigured(settings);

    // If user clicked primary AI button while Gemini/OpenAI is selected but unconfigured, kindly guide or fall back
    if (!forceOffline && settings.engineMode !== 'offline' && !LexiRead.isAiConfigured(settings)) {
      LexiRead.toast('尚未配置 AI 密钥，先为你自动用「离线本地引擎」完成分析（右上角可随时配置 Gemini）', 3800);
    }

    const controller = new AbortController();
    LexiRead.State.activeAbortController = controller;

    try {
      let resultArticle;

      if (useAi) {
        const engInfo = LexiRead.getActiveEngineLabel(settings);
        showLoading(
          `正在用 ${engInfo.short} 深度精读…`,
          photos.length ? `正在直读 ${photos.length} 页教材照片并生成中英大意、熟词生义与 5 步长难句拆解` : '正在生成中英大意、段落中心句、熟词生义与 5 步长难句拆解'
        );
        resultArticle = await LexiRead.AiEngine.analyzeWithAi(
          { photos, text: rawText, title, level, customFocus },
          settings,
          controller.signal,
          (stepMsg) => pushLoadingStep(stepMsg)
        );
      } else {
        // Pure offline pipeline
        let textForOffline = rawText;
        if (!textForOffline && photos.length) {
          showLoading('离线 OCR 识字 + 本地精读分析中…', `正在本地识别 ${photos.length} 页教材照片`);
          textForOffline = await LexiRead.OCR.recognizePhotosOffline(photos, (msg, pct) => {
            pushLoadingStep(`${msg} (${pct}%)`);
          });
          if (!textForOffline.trim()) {
            throw new Error('离线 OCR 未能识别出清晰英文，建议旋转纠偏照片或切换到 Google Gemini 直接识图。');
          }
          document.getElementById('article-text-input').value = textForOffline;
          updateTextStats();
        } else {
          showLoading('离线本地精读分析中…', '正在划分段落中心句、匹配四六级/生僻/熟词生义并拆解长难句结构');
          pushLoadingStep('匹配内置四六级、术语与 340+ 熟词生义词库…');
          await new Promise((r) => setTimeout(r, 120));
        }

        pushLoadingStep('定位段落中心句与 5 步句法结构拆解…');
        resultArticle = LexiRead.OfflineEngine.analyzeOffline(textForOffline, { title, level });
      }

      hideLoading();
      openArticle(resultArticle, true);
      LexiRead.toast('精读分析完成！已自动保存到本地课文库');
    } catch (err) {
      hideLoading();
      if (err && err.message === '已取消分析') {
        LexiRead.toast('已取消分析');
        return;
      }
      console.error(err);
      LexiRead.toast(err.message || '分析过程出错，请检查配置或重试', 5200);
    }
  }

  function openArticle(article, saveToLib) {
    LexiRead.State.currentArticle = article;
    LexiRead.State.selectedComplexIdx = 0;
    LexiRead.State.sentenceCurrentStep = 1;
    LexiRead.State.vocabFilter = 'all';
    LexiRead.State.vocabSearch = '';
    LexiRead.State.flashcardIndex = 0;
    LexiRead.State.flashcardFlipped = false;

    const searchInput = document.getElementById('vocab-search-input');
    if (searchInput) searchInput.value = '';

    if (saveToLib && !article.isSample) {
      LexiRead.upsertLibraryArticle(article);
      const badge = document.getElementById('library-count-badge');
      if (badge) badge.textContent = String(LexiRead.State.library.length);
    }
    LexiRead.setLastArticleId(article.id);
    LexiRead.Renderer.renderRecentResumeBar();

    LexiRead.Renderer.renderFullReader(article);
    switchView('reader');
    setMobilePane('passage');
  }

  /* -------------------- Inspector Tabs & Passage Navigation -------------------- */
  function switchInspectorTab(tabId) {
    document.querySelectorAll('.insp-tab').forEach((t) => {
      t.classList.toggle('active', t.dataset.inspTab === tabId);
    });
    document.querySelectorAll('.insp-pane').forEach((p) => {
      p.classList.toggle('active', p.id === `insp-pane-${tabId}`);
    });
  }

  function setMobilePane(paneName) {
    const wb = document.querySelector('.reader-workbench');
    if (wb) wb.setAttribute('data-mobile-view', paneName);
    document.querySelectorAll('.m-tab').forEach((t) => {
      t.classList.toggle('active', t.dataset.mobilePane === paneName);
    });
    if (paneName !== 'passage') {
      switchInspectorTab(paneName);
    }
  }

  function scrollToAndHighlightParagraph(paraIdx) {
    setMobilePane('passage');
    const el = document.getElementById(`para-block-${paraIdx}`);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    el.classList.add('flash-focus');
    setTimeout(() => el.classList.remove('flash-focus'), 1600);
  }

  function locateSentenceInPassage(attrName, value) {
    setMobilePane('passage');
    document.querySelectorAll('.sent-span.active-sent').forEach((el) => el.classList.remove('active-sent'));
    const target = document.querySelector(`.sent-span[${attrName}="${value}"]`);
    if (target) {
      target.classList.add('active-sent');
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => target.classList.remove('active-sent'), 2600);
    }
  }

  function locateVocabInPassage(vocabIdx) {
    setMobilePane('passage');
    const target = document.querySelector(`.vocab-mark[data-vocab-idx="${vocabIdx}"]`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      target.style.outline = '2px solid var(--accent)';
      setTimeout(() => {
        target.style.outline = '';
      }, 2200);
    } else {
      LexiRead.toast('原文中未精确匹配到该词形，可能为词形变化或总结提炼词');
    }
  }

  function hideWordPopover() {
    const pop = document.getElementById('word-popover');
    if (pop) pop.hidden = true;
  }

  /* -------------------- Settings Modal Logic -------------------- */
  function openSettingsModal() {
    const s = LexiRead.State.settings;
    const modal = document.getElementById('settings-modal');

    document.getElementById('gemini-model-select').value = s.geminiModel || 'gemini-2.5-flash';
    document.getElementById('gemini-custom-model').value = s.geminiCustomModel || '';
    document.getElementById('gemini-custom-model-wrap').hidden = s.geminiModel !== 'custom';
    document.getElementById('gemini-api-key').value = s.geminiApiKey || '';
    document.getElementById('gemini-base-url').value = s.geminiBaseUrl || 'https://generativelanguage.googleapis.com';
    document.getElementById('gemini-proxy-token').value = s.geminiProxyToken || '';

    document.getElementById('openai-base-url').value = s.openaiBaseUrl || '';
    document.getElementById('openai-model').value = s.openaiModel || '';
    document.getElementById('openai-api-key').value = s.openaiApiKey || '';
    document.getElementById('openai-supports-vision').checked = Boolean(s.openaiSupportsVision);

    selectSettingsMode(s.engineMode || 'gemini');

    const testBox = document.getElementById('test-result-box');
    testBox.hidden = true;
    modal.hidden = false;
  }

  function selectSettingsMode(mode) {
    document.querySelectorAll('.mode-card').forEach((c) => {
      const isMatch = c.dataset.mode === mode;
      c.classList.toggle('selected', isMatch);
      const radio = c.querySelector('input[type="radio"]');
      if (radio) radio.checked = isMatch;
    });
    document.getElementById('config-panel-gemini').hidden = mode !== 'gemini';
    document.getElementById('config-panel-openai').hidden = mode !== 'openai';
    document.getElementById('config-panel-offline').hidden = mode !== 'offline';
  }

  function readSettingsForm() {
    const checked = document.querySelector('input[name="engineMode"]:checked');
    return {
      engineMode: checked ? checked.value : 'gemini',
      geminiModel: document.getElementById('gemini-model-select').value,
      geminiCustomModel: document.getElementById('gemini-custom-model').value.trim(),
      geminiApiKey: document.getElementById('gemini-api-key').value.trim(),
      geminiBaseUrl: document.getElementById('gemini-base-url').value.trim() || 'https://generativelanguage.googleapis.com',
      geminiProxyToken: document.getElementById('gemini-proxy-token').value.trim(),
      openaiBaseUrl: document.getElementById('openai-base-url').value.trim(),
      openaiModel: document.getElementById('openai-model').value.trim(),
      openaiApiKey: document.getElementById('openai-api-key').value.trim(),
      openaiSupportsVision: document.getElementById('openai-supports-vision').checked
    };
  }

  function closeSettingsModal() {
    document.getElementById('settings-modal').hidden = true;
  }

  /* -------------------- File Download Helper -------------------- */
  function downloadTextFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime || 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  /* -------------------- Bind All Events -------------------- */
  function bindEvents() {
    // Top nav
    document.getElementById('brand-home').addEventListener('click', () => switchView('studio'));
    document.querySelectorAll('.nav-pill').forEach((btn) => {
      btn.addEventListener('click', () => switchView(btn.dataset.view));
    });
    document.getElementById('btn-cycle-theme').addEventListener('click', () => LexiRead.cycleTheme());
    document.getElementById('btn-open-settings').addEventListener('click', openSettingsModal);
    document.getElementById('btn-banner-config').addEventListener('click', openSettingsModal);
    document.getElementById('btn-upgrade-ai-inline').addEventListener('click', openSettingsModal);

    // Input tabs
    document.querySelectorAll('.subtab').forEach((btn) => {
      btn.addEventListener('click', () => switchInputTab(btn.dataset.inputTab));
    });

    // Photo pickers & dropzone
    const multiInput = document.getElementById('file-input-multi');
    const camInput = document.getElementById('file-input-camera');
    const dropzone = document.getElementById('dropzone');

    document.getElementById('btn-pick-files').addEventListener('click', (e) => {
      e.stopPropagation();
      multiInput.click();
    });
    document.getElementById('btn-camera-capture').addEventListener('click', (e) => {
      e.stopPropagation();
      camInput.click();
    });
    dropzone.addEventListener('click', (e) => {
      if (e.target.closest('button')) return;
      multiInput.click();
    });
    multiInput.addEventListener('change', () => {
      handleIncomingFiles(multiInput.files);
      multiInput.value = '';
    });
    camInput.addEventListener('change', () => {
      handleIncomingFiles(camInput.files);
      camInput.value = '';
    });

    dropzone.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropzone.classList.add('dragover');
    });
    dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
    dropzone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropzone.classList.remove('dragover');
      handleIncomingFiles(e.dataTransfer.files);
    });

    // Global paste screenshot support (Ctrl+V) on Studio view
    window.addEventListener('paste', (e) => {
      if (LexiRead.State.currentView !== 'studio') return;
      const items = e.clipboardData && e.clipboardData.items;
      if (!items) return;
      const imageFiles = [];
      for (const it of items) {
        if (it.type && it.type.startsWith('image/')) {
          const f = it.getAsFile();
          if (f) imageFiles.push(f);
        }
      }
      if (imageFiles.length) {
        e.preventDefault();
        switchInputTab('photo');
        handleIncomingFiles(imageFiles);
      }
    });

    // Photo queue actions + lightbox preview
    document.getElementById('photo-grid').addEventListener('click', (e) => {
      const previewImg = e.target.closest('[data-photo-preview]');
      if (previewImg) {
        const idx = Number(previewImg.dataset.photoPreview);
        const item = LexiRead.State.uploadedPhotos[idx];
        if (item) {
          const lb = document.getElementById('photo-lightbox');
          document.getElementById('lightbox-img').src = item.dataUrl;
          document.getElementById('lightbox-caption').textContent = `第 ${idx + 1} 页 · ${item.width}×${item.height}${item.enhanced ? '（已扫描增强）' : ''}`;
          lb.hidden = false;
        }
        return;
      }

      const btn = e.target.closest('[data-photo-action]');
      if (!btn) return;
      const idx = Number(btn.dataset.photoIdx);
      const act = btn.dataset.photoAction;
      const list = LexiRead.State.uploadedPhotos;
      if (!list[idx]) return;

      if (act === 'enhance') {
        LexiRead.OCR.toggleEnhancePhotoItem(list[idx]);
        LexiRead.toast(list[idx].enhanced ? '已开启扫描增白锐化' : '已恢复原图');
      } else if (act === 'rotate') {
        LexiRead.OCR.rotatePhotoItem(list[idx], 90);
      } else if (act === 'left' && idx > 0) {
        const tmp = list[idx - 1];
        list[idx - 1] = list[idx];
        list[idx] = tmp;
      } else if (act === 'right' && idx < list.length - 1) {
        const tmp = list[idx + 1];
        list[idx + 1] = list[idx];
        list[idx] = tmp;
      } else if (act === 'remove') {
        list.splice(idx, 1);
      }
      LexiRead.Renderer.renderPhotoQueue();
    });

    const lightboxEl = document.getElementById('photo-lightbox');
    document.getElementById('btn-close-lightbox').addEventListener('click', () => {
      lightboxEl.hidden = true;
    });
    lightboxEl.addEventListener('click', (e) => {
      if (e.target.id === 'photo-lightbox') lightboxEl.hidden = true;
    });

    document.getElementById('btn-clear-photos').addEventListener('click', () => {
      LexiRead.State.uploadedPhotos = [];
      LexiRead.Renderer.renderPhotoQueue();
    });

    // Standalone Offline OCR button
    document.getElementById('btn-run-ocr-only').addEventListener('click', async () => {
      const box = document.getElementById('ocr-progress-box');
      const statusEl = document.getElementById('ocr-status-text');
      const pctEl = document.getElementById('ocr-percent-text');
      const barEl = document.getElementById('ocr-progress-bar');

      box.hidden = false;
      try {
        const text = await LexiRead.OCR.recognizePhotosOffline(LexiRead.State.uploadedPhotos, (msg, pct) => {
          statusEl.textContent = msg;
          pctEl.textContent = `${pct}%`;
          barEl.style.width = `${pct}%`;
        });
        document.getElementById('article-text-input').value = text;
        updateTextStats();
        switchInputTab('text');
        LexiRead.toast('离线 OCR 识别完成！你可以在此核对文字后点击开始精读');
      } catch (err) {
        LexiRead.toast(err.message || '离线 OCR 识别失败', 4500);
      } finally {
        setTimeout(() => {
          box.hidden = true;
        }, 1200);
      }
    });

    // Text editor tools
    document.getElementById('article-text-input').addEventListener('input', updateTextStats);
    document.getElementById('btn-clean-text').addEventListener('click', () => {
      const ta = document.getElementById('article-text-input');
      ta.value = LexiRead.OCR.cleanOcrText(ta.value);
      updateTextStats();
      LexiRead.toast('已智能合并断行并清理排版');
    });
    document.getElementById('btn-clear-text').addEventListener('click', () => {
      document.getElementById('article-text-input').value = '';
      updateTextStats();
    });

    // Launch Analysis buttons
    document.getElementById('btn-analyze-primary').addEventListener('click', () => runAnalysis(false));
    document.getElementById('btn-analyze-offline').addEventListener('click', () => runAnalysis(true));
    document.getElementById('btn-cancel-analysis').addEventListener('click', () => {
      if (LexiRead.State.activeAbortController) LexiRead.State.activeAbortController.abort();
      hideLoading();
    });

    // Recent resume bar click
    document.getElementById('recent-resume-bar').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-resume-article]');
      if (!btn) return;
      const found = LexiRead.State.library.find((a) => a.id === btn.dataset.resumeArticle);
      if (found) openArticle(found, false);
    });

    // Sample click
    document.getElementById('sample-list').addEventListener('click', (e) => {
      const card = e.target.closest('[data-sample-id]');
      if (!card) return;
      const sample = LexiRead.Samples.find((s) => s.id === card.dataset.sampleId);
      if (sample) openArticle(sample, false);
    });

    // Reader header actions
    document.getElementById('btn-reanalyze-ai').addEventListener('click', () => {
      const art = LexiRead.State.currentArticle;
      if (!art) return;
      if (!LexiRead.isAiConfigured(LexiRead.State.settings) || LexiRead.State.settings.engineMode === 'offline') {
        LexiRead.toast('请先在弹窗中配置 Google Gemini 或其他 AI 模型');
        openSettingsModal();
        return;
      }
      const fullText = (art.paragraphs || []).map((p) => p.en).join('\n\n');
      runAnalysis(false, fullText);
    });

    document.getElementById('btn-export-md').addEventListener('click', () => {
      const art = LexiRead.State.currentArticle;
      if (!art) return;
      const md = LexiRead.Renderer.exportArticleMarkdown(art);
      const safeName = (art.titleEn || 'lexiread-notes').replace(/[^a-zA-Z0-9\u4e00-\u9fa5_-]+/g, '_').slice(0, 48);
      downloadTextFile(`${safeName}_精读笔记.md`, md, 'text/markdown;charset=utf-8');
      LexiRead.toast('已导出 Markdown 精读笔记');
    });

    document.getElementById('btn-export-csv').addEventListener('click', () => {
      const art = LexiRead.State.currentArticle;
      if (!art) return;
      const csv = LexiRead.Renderer.exportVocabCsv(art);
      if (!csv) {
        LexiRead.toast('当前课文暂无可导出的词汇');
        return;
      }
      const safeName = (art.titleEn || 'lexiread-vocab').replace(/[^a-zA-Z0-9\u4e00-\u9fa5_-]+/g, '_').slice(0, 48);
      downloadTextFile(`${safeName}_词表_Anki.csv`, csv, 'text/csv;charset=utf-8');
      LexiRead.toast('已导出 CSV 词表（支持 Anki / Excel 直接打开）');
    });

    document.getElementById('btn-print-sheet').addEventListener('click', () => {
      window.print();
    });

    document.getElementById('btn-goto-cards').addEventListener('click', () => switchView('flashcards'));

    // Structure strip scroll
    document.getElementById('structure-strip').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-scroll-para]');
      if (btn) scrollToAndHighlightParagraph(Number(btn.dataset.scrollPara));
    });

    // Highlight layer toggles
    document.getElementById('highlight-toggles').addEventListener('change', (e) => {
      const cb = e.target.closest('input[data-toggle]');
      if (!cb) return;
      const body = document.getElementById('passage-body');
      body.classList.toggle(`hide-${cb.dataset.toggle}`, !cb.checked);
    });

    document.getElementById('btn-font-dec').addEventListener('click', () => {
      const next = LexiRead.applyFontSize((LexiRead.State.fontSizeRem || 1.09) - 0.08);
      LexiRead.toast(`正文字号 ${Math.round(next * 15)}px`);
    });
    document.getElementById('btn-font-inc').addEventListener('click', () => {
      const next = LexiRead.applyFontSize((LexiRead.State.fontSizeRem || 1.09) + 0.08);
      LexiRead.toast(`正文字号 ${Math.round(next * 15)}px`);
    });

    document.getElementById('toggle-inline-zh').addEventListener('change', () => {
      if (LexiRead.State.currentArticle) {
        LexiRead.Renderer.renderAnnotatedPassage(LexiRead.State.currentArticle);
      }
    });

    let speakingAll = false;
    function clearSpeakingHighlights() {
      document.querySelectorAll('.para-block.is-speaking').forEach((el) => el.classList.remove('is-speaking'));
    }

    const rateBtn = document.getElementById('btn-tts-rate');
    function formatRate(r) {
      return `${Number(r).toFixed(2).replace(/0$/, '')}x`;
    }
    if (rateBtn) {
      rateBtn.textContent = formatRate(LexiRead.State.ttsRate || 1.0);
      rateBtn.addEventListener('click', () => {
        const next = LexiRead.cycleTtsRate();
        rateBtn.textContent = formatRate(next);
        LexiRead.toast(`朗读语速已切换为 ${rateBtn.textContent}`);
      });
    }

    document.getElementById('btn-tts-all').addEventListener('click', (e) => {
      const art = LexiRead.State.currentArticle;
      if (!art) return;
      const btn = e.currentTarget;
      if (speakingAll) {
        LexiRead.stopSpeaking();
        speakingAll = false;
        clearSpeakingHighlights();
        btn.textContent = '朗读';
      } else {
        const paras = (art.paragraphs || []).map((p) => p.en);
        speakingAll = true;
        btn.textContent = '停止';
        LexiRead.speakSequence(
          paras,
          LexiRead.State.ttsRate,
          (pIdx) => {
            clearSpeakingHighlights();
            const block = document.getElementById(`para-block-${pIdx}`);
            if (block) {
              block.classList.add('is-speaking');
              block.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
          },
          () => {
            speakingAll = false;
            clearSpeakingHighlights();
            btn.textContent = '朗读';
          }
        );
      }
    });

    // Passage body clicks (words, key-sentence tags, complex pills, paragraph speak)
    document.getElementById('passage-body').addEventListener('click', (e) => {
      const speakBtn = e.target.closest('[data-speak-para]');
      if (speakBtn && LexiRead.State.currentArticle) {
        const pIdx = Number(speakBtn.dataset.speakPara);
        const para = LexiRead.State.currentArticle.paragraphs[pIdx];
        if (para) {
          speakingAll = false;
          document.getElementById('btn-tts-all').textContent = '朗读';
          clearSpeakingHighlights();
          const block = document.getElementById(`para-block-${pIdx}`);
          if (block) block.classList.add('is-speaking');
          LexiRead.speakEnglish(para.en, LexiRead.State.ttsRate, () => {
            if (block) block.classList.remove('is-speaking');
          });
        }
        return;
      }

      const keyTag = e.target.closest('[data-open-key]');
      if (keyTag && LexiRead.State.currentArticle) {
        const kIdx = Number(keyTag.dataset.openKey);
        switchInspectorTab('keys');
        if (window.innerWidth <= 1024) setMobilePane('keys');
        hideWordPopover();
        setTimeout(() => {
          const card = document.getElementById(`key-sent-card-${kIdx}`);
          if (card) {
            card.scrollIntoView({ behavior: 'smooth', block: 'center' });
            card.classList.add('highlighted');
            setTimeout(() => card.classList.remove('highlighted'), 2000);
          }
        }, 50);
        return;
      }

      const cxTag = e.target.closest('[data-open-complex]');
      if (cxTag && LexiRead.State.currentArticle) {
        LexiRead.State.selectedComplexIdx = Number(cxTag.dataset.openComplex);
        LexiRead.State.sentenceCurrentStep = 1;
        LexiRead.Renderer.renderComplexSentenceStudio(LexiRead.State.currentArticle);
        switchInspectorTab('sentences');
        if (window.innerWidth <= 1024) {
          setMobilePane('sentences');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          const insp = document.getElementById('inspector-column');
          if (insp && insp.getBoundingClientRect().top < 40) {
            insp.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
        hideWordPopover();
        return;
      }

      const vocabMark = e.target.closest('.vocab-mark[data-vocab-idx]');
      if (vocabMark && LexiRead.State.currentArticle) {
        const vIdx = Number(vocabMark.dataset.vocabIdx);
        const item = (LexiRead.State.currentArticle.vocabulary || [])[vIdx];
        if (item) {
          LexiRead.Renderer.renderWordPopover(item, vocabMark.getBoundingClientRect());
        }
        return;
      }
    });

    // Keyboard activation for inline <span role="button" class="vocab-mark">
    document.getElementById('passage-body').addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const vocabMark = e.target.closest('.vocab-mark[data-vocab-idx]');
      if (vocabMark && LexiRead.State.currentArticle) {
        e.preventDefault();
        const vIdx = Number(vocabMark.dataset.vocabIdx);
        const item = (LexiRead.State.currentArticle.vocabulary || [])[vIdx];
        if (item) {
          LexiRead.Renderer.renderWordPopover(item, vocabMark.getBoundingClientRect());
        }
      }
    });

    // Double-click ANY English word inside passage for instant offline dictionary lookup + pronunciation
    document.getElementById('passage-body').addEventListener('dblclick', (e) => {
      if (e.target.closest('.vocab-mark') || e.target.closest('button')) return;
      const sel = window.getSelection();
      const word = sel ? sel.toString().trim() : '';
      if (!/^[A-Za-z][A-Za-z'-]{1,28}$/.test(word)) return;
      const hit = LexiRead.OfflineEngine.lookupAnyWordOffline(word);
      const rect = sel.rangeCount ? sel.getRangeAt(0).getBoundingClientRect() : { left: e.clientX, top: e.clientY, bottom: e.clientY + 18 };
      if (hit) {
        LexiRead.Renderer.renderWordPopover(hit, rect);
      } else {
        LexiRead.Renderer.renderWordPopover(
          { word, category: 'cet4', pos: '', meaning: '基础常见词或未收录专词，点击「发音」可听读音。' },
          rect
        );
      }
    });

    // Word popover clicks
    document.getElementById('popover-close').addEventListener('click', hideWordPopover);
    document.getElementById('word-popover').addEventListener('click', (e) => {
      const openCard = e.target.closest('[data-open-vocab-card]');
      if (openCard && LexiRead.State.currentArticle) {
        const vIdx = Number(openCard.dataset.openVocabCard);
        LexiRead.State.vocabFilter = 'all';
        LexiRead.State.vocabSearch = '';
        document.getElementById('vocab-search-input').value = '';
        LexiRead.Renderer.renderVocabTab(LexiRead.State.currentArticle);
        switchInspectorTab('vocab');
        if (window.innerWidth <= 1080) setMobilePane('vocab');
        hideWordPopover();
        setTimeout(() => {
          const cardEl = document.getElementById(`vocab-card-${vIdx}`);
          if (cardEl) {
            cardEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
            cardEl.classList.add('highlighted');
            setTimeout(() => cardEl.classList.remove('highlighted'), 2000);
          }
        }, 60);
      }
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('#word-popover') && !e.target.closest('.vocab-mark')) {
        hideWordPopover();
      }
    });

    // Mobile tabs & Inspector tabs
    document.getElementById('mobile-reader-tabs').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-mobile-pane]');
      if (btn) setMobilePane(btn.dataset.mobilePane);
    });

    document.querySelectorAll('.insp-tab').forEach((btn) => {
      btn.addEventListener('click', () => switchInspectorTab(btn.dataset.inspTab));
    });

    // Sentence Studio delegated clicks
    document.getElementById('insp-pane-sentences').addEventListener('click', (e) => {
      const art = LexiRead.State.currentArticle;
      if (!art) return;

      const sel = e.target.closest('[data-select-complex]');
      if (sel) {
        LexiRead.State.selectedComplexIdx = Number(sel.dataset.selectComplex);
        LexiRead.State.sentenceCurrentStep = 1;
        LexiRead.Renderer.renderComplexSentenceStudio(art);
        return;
      }

      const jump = e.target.closest('[data-jump-step]');
      if (jump) {
        LexiRead.State.sentenceStepMode = 'guided';
        LexiRead.State.sentenceCurrentStep = Number(jump.dataset.jumpStep);
        LexiRead.Renderer.renderComplexSentenceStudio(art);
        return;
      }

      if (e.target.closest('#btn-next-step')) {
        LexiRead.State.sentenceCurrentStep = Math.min(5, LexiRead.State.sentenceCurrentStep + 1);
        LexiRead.Renderer.renderComplexSentenceStudio(art);
        return;
      }

      if (e.target.closest('#btn-toggle-step-mode')) {
        LexiRead.State.sentenceStepMode = LexiRead.State.sentenceStepMode === 'guided' ? 'all' : 'guided';
        LexiRead.Renderer.renderComplexSentenceStudio(art);
        return;
      }

      const loc = e.target.closest('[data-locate-complex]');
      if (loc) {
        locateSentenceInPassage('data-cx-idx', loc.dataset.locateComplex);
        return;
      }

      const aiBtn = e.target.closest('[data-ai-explain-complex]');
      if (aiBtn) {
        const cIdx = Number(aiBtn.dataset.aiExplainComplex);
        const targetSent = (art.complexSentences || [])[cIdx];
        if (!targetSent) return;
        const s = LexiRead.State.settings;
        if (s.engineMode === 'offline' || !LexiRead.isAiConfigured(s)) {
          LexiRead.toast('请先在设置中配置 Google Gemini 或其他 AI 模型');
          openSettingsModal();
          return;
        }
        const ctxPara = (art.paragraphs && art.paragraphs[targetSent.paragraphIndex] && art.paragraphs[targetSent.paragraphIndex].en) || '';
        aiBtn.disabled = true;
        aiBtn.textContent = '精讲中…';
        LexiRead.AiEngine.explainSingleSentenceWithAi(targetSent.en, ctxPara, s)
          .then((upgraded) => {
            Object.assign(targetSent, upgraded);
            if (!art.isSample) LexiRead.upsertLibraryArticle(art);
            LexiRead.State.sentenceStepMode = 'all';
            LexiRead.Renderer.renderComplexSentenceStudio(art);
            LexiRead.toast('已完成 AI 单句深度 5 步拆解');
          })
          .catch((err) => {
            aiBtn.disabled = false;
            aiBtn.textContent = 'AI 细讲';
            LexiRead.toast(err.message || '单句 AI 精讲失败', 4000);
          });
      }
    });

    // Custom sentence 5-step breakdown (+ 拆解自定义句子)
    function appendCustomSentence(deconstructed) {
      const art = LexiRead.State.currentArticle;
      if (!art) return;
      art.complexSentences = art.complexSentences || [];
      art.complexSentences.push(deconstructed);
      LexiRead.State.selectedComplexIdx = art.complexSentences.length - 1;
      LexiRead.State.sentenceStepMode = 'all';
      if (!art.isSample) LexiRead.upsertLibraryArticle(art);
      LexiRead.Renderer.renderComplexSentenceStudio(art);
      document.getElementById('custom-sent-input').value = '';
      document.getElementById('custom-sent-box').open = false;
    }

    document.getElementById('btn-custom-sent-offline').addEventListener('click', () => {
      const sent = (document.getElementById('custom-sent-input').value || '').trim();
      if (!sent) {
        LexiRead.toast('请先粘贴一句英文长难句');
        return;
      }
      const art = LexiRead.State.currentArticle;
      const nextIdx = art && art.complexSentences ? art.complexSentences.length : 0;
      const item = LexiRead.OfflineEngine.deconstructCustomSentenceOffline(sent, 0, nextIdx);
      item.id = LexiRead.uid('cs');
      appendCustomSentence(item);
      LexiRead.toast('已生成自定义句离线 5 步拆解');
    });

    document.getElementById('btn-custom-sent-ai').addEventListener('click', async () => {
      const sent = (document.getElementById('custom-sent-input').value || '').trim();
      if (!sent) {
        LexiRead.toast('请先粘贴一句英文长难句');
        return;
      }
      const s = LexiRead.State.settings;
      if (s.engineMode === 'offline' || !LexiRead.isAiConfigured(s)) {
        LexiRead.toast('请先在设置中配置 Google Gemini 或其他 AI 模型（也可点击左侧「离线拆解」）');
        openSettingsModal();
        return;
      }
      const btn = document.getElementById('btn-custom-sent-ai');
      btn.disabled = true;
      btn.textContent = '拆解中…';
      try {
        const res = await LexiRead.AiEngine.explainSingleSentenceWithAi(sent, '', s);
        appendCustomSentence(Object.assign({ id: LexiRead.uid('cs'), paragraphIndex: 0, en: sent }, res));
        LexiRead.toast('已完成自定义句 AI 深度 5 步拆解');
      } catch (err) {
        LexiRead.toast(err.message || 'AI 拆解失败', 4000);
      } finally {
        btn.disabled = false;
        btn.textContent = 'AI 深度拆解';
      }
    });

    // Persist user's self-translation practice drafts automatically
    document.getElementById('insp-pane-sentences').addEventListener('input', (e) => {
      const ta = e.target.closest('textarea[data-draft-key]');
      if (ta) {
        LexiRead.saveTranslationDraft(ta.dataset.draftKey, ta.value);
      }
    });

    // Vocab tab filter/search/locate
    document.getElementById('vocab-filter-bar').addEventListener('click', (e) => {
      const chip = e.target.closest('[data-vocab-filter]');
      if (!chip || !LexiRead.State.currentArticle) return;
      LexiRead.State.vocabFilter = chip.dataset.vocabFilter;
      LexiRead.Renderer.renderVocabTab(LexiRead.State.currentArticle);
    });

    document.getElementById('vocab-search-input').addEventListener('input', (e) => {
      LexiRead.State.vocabSearch = e.target.value;
      if (LexiRead.State.currentArticle) LexiRead.Renderer.renderVocabTab(LexiRead.State.currentArticle);
    });

    document.getElementById('vocab-list').addEventListener('click', (e) => {
      const loc = e.target.closest('[data-locate-vocab]');
      if (loc) locateVocabInPassage(loc.dataset.locateVocab);
    });

    // Keys tab locate
    document.getElementById('keys-list').addEventListener('click', (e) => {
      const loc = e.target.closest('[data-locate-key]');
      if (loc) locateSentenceInPassage('data-key-idx', loc.dataset.locateKey);
    });

    // Bilingual mask toggle & click-to-reveal
    document.getElementById('toggle-mask-zh').addEventListener('change', () => {
      if (LexiRead.State.currentArticle) LexiRead.Renderer.renderBilingualTab(LexiRead.State.currentArticle);
    });
    document.getElementById('bilingual-list').addEventListener('click', (e) => {
      const zh = e.target.closest('.bi-zh');
      if (zh) zh.classList.toggle('revealed');
    });

    // Global TTS speak button delegate
    document.body.addEventListener('click', (e) => {
      const sp = e.target.closest('[data-speak-text]');
      if (sp) {
        e.stopPropagation();
        LexiRead.speakEnglish(sp.dataset.speakText, 0.92);
      }
      const gotoBtn = e.target.closest('[data-goto]');
      if (gotoBtn) switchView(gotoBtn.dataset.goto);
    });

    // Flashcards view controls
    document.getElementById('flashcard-filters').addEventListener('click', (e) => {
      if (e.target.closest('#btn-fc-unmastered')) {
        LexiRead.State.flashcardOnlyUnmastered = !LexiRead.State.flashcardOnlyUnmastered;
        document.getElementById('btn-fc-unmastered').classList.toggle('active', LexiRead.State.flashcardOnlyUnmastered);
        LexiRead.State.flashcardIndex = 0;
        LexiRead.State.flashcardFlipped = false;
        LexiRead.Renderer.renderFlashcardsView();
        return;
      }
      if (e.target.closest('#btn-fc-shuffle')) {
        LexiRead.State.flashcardOrderSeed = LexiRead.State.flashcardOrderSeed ? 0 : Math.floor(Math.random() * 999999) + 1;
        document.getElementById('btn-fc-shuffle').classList.toggle('active', LexiRead.State.flashcardOrderSeed > 0);
        LexiRead.State.flashcardIndex = 0;
        LexiRead.State.flashcardFlipped = false;
        LexiRead.Renderer.renderFlashcardsView();
        LexiRead.toast(LexiRead.State.flashcardOrderSeed ? '已随机打乱词卡顺序' : '已恢复原文顺序');
        return;
      }
      const btn = e.target.closest('[data-fc-cat]');
      if (!btn) return;
      document.querySelectorAll('#flashcard-filters [data-fc-cat]').forEach((c) => c.classList.remove('active'));
      btn.classList.add('active');
      LexiRead.State.flashcardFilter = btn.dataset.fcCat;
      LexiRead.State.flashcardIndex = 0;
      LexiRead.State.flashcardFlipped = false;
      LexiRead.Renderer.renderFlashcardsView();
    });

    document.getElementById('flashcard-stage').addEventListener('click', (e) => {
      if (e.target.closest('[data-speak-text]')) return;

      const actBtn = e.target.closest('[data-fc-action]');
      if (actBtn) {
        const act = actBtn.dataset.fcAction;
        if (act === 'prev') {
          LexiRead.State.flashcardIndex--;
          LexiRead.State.flashcardFlipped = false;
        } else if (act === 'next') {
          LexiRead.State.flashcardIndex++;
          LexiRead.State.flashcardFlipped = false;
        } else if (act === 'flip') {
          LexiRead.State.flashcardFlipped = !LexiRead.State.flashcardFlipped;
        } else if (act === 'known') {
          const k = actBtn.dataset.fcKey;
          if (LexiRead.State.flashcardKnown.has(k)) LexiRead.State.flashcardKnown.delete(k);
          else LexiRead.State.flashcardKnown.add(k);
          LexiRead.saveKnownSet();
        }
        LexiRead.Renderer.renderFlashcardsView();
        return;
      }

      if (e.target.closest('#fc-card-surface')) {
        LexiRead.State.flashcardFlipped = !LexiRead.State.flashcardFlipped;
        LexiRead.Renderer.renderFlashcardsView();
      }
    });

    // Library view events
    document.getElementById('library-search').addEventListener('input', (e) => {
      LexiRead.Renderer.renderLibraryView(e.target.value);
    });

    document.getElementById('library-grid').addEventListener('click', (e) => {
      const openBtn = e.target.closest('[data-lib-open]');
      if (openBtn) {
        const found = LexiRead.State.library.find((a) => a.id === openBtn.dataset.libOpen);
        if (found) openArticle(found, false);
        return;
      }
      const delBtn = e.target.closest('[data-lib-del]');
      if (delBtn) {
        LexiRead.deleteLibraryArticle(delBtn.dataset.libDel);
        LexiRead.Renderer.renderLibraryView(document.getElementById('library-search').value);
        LexiRead.Renderer.renderRecentResumeBar();
        LexiRead.toast('已从本地课文库移除');
      }
    });

    document.getElementById('btn-export-library').addEventListener('click', () => {
      const data = JSON.stringify(LexiRead.State.library || [], null, 2);
      downloadTextFile(`lexiread_library_backup_${new Date().toISOString().slice(0, 10)}.json`, data, 'application/json');
      LexiRead.toast('已导出全部精读课文库 JSON 备份');
    });

    const importFileInput = document.getElementById('file-import-library');
    document.getElementById('btn-import-library').addEventListener('click', () => importFileInput.click());
    importFileInput.addEventListener('change', () => {
      const f = importFileInput.files && importFileInput.files[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (!Array.isArray(parsed)) throw new Error('格式无效');
          const existingIds = new Set(LexiRead.State.library.map((x) => x.id));
          let added = 0;
          parsed.forEach((item) => {
            if (item && item.id && !existingIds.has(item.id)) {
              LexiRead.State.library.push(item);
              added++;
            }
          });
          LexiRead.saveLibrary(LexiRead.State.library);
          LexiRead.Renderer.renderLibraryView('');
          LexiRead.toast(`成功导入 ${added} 篇精读课文`);
        } catch (_) {
          LexiRead.toast('导入失败：JSON 备份文件格式不正确');
        }
      };
      reader.readAsText(f);
      importFileInput.value = '';
    });

    // Settings modal interactions
    document.getElementById('btn-close-settings').addEventListener('click', closeSettingsModal);
    document.getElementById('btn-cancel-settings').addEventListener('click', closeSettingsModal);
    document.getElementById('settings-modal').addEventListener('click', (e) => {
      if (e.target.id === 'settings-modal') closeSettingsModal();
    });

    document.querySelectorAll('.mode-card').forEach((card) => {
      card.addEventListener('click', () => selectSettingsMode(card.dataset.mode));
    });

    document.getElementById('gemini-model-select').addEventListener('change', (e) => {
      document.getElementById('gemini-custom-model-wrap').hidden = e.target.value !== 'custom';
    });

    document.querySelectorAll('.btn-toggle-secret').forEach((btn) => {
      btn.addEventListener('click', () => {
        const input = document.getElementById(btn.dataset.target);
        if (!input) return;
        const showing = input.type === 'text';
        input.type = showing ? 'password' : 'text';
        btn.textContent = showing ? '显示' : '隐藏';
      });
    });

    document.getElementById('openai-presets').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-preset]');
      if (!btn) return;
      const preset = OPENAI_PRESETS[btn.dataset.preset];
      if (!preset) return;
      document.getElementById('openai-base-url').value = preset.baseUrl;
      document.getElementById('openai-model').value = preset.model;
      document.getElementById('openai-supports-vision').checked = preset.vision;
      LexiRead.toast(preset.note);
    });

    document.getElementById('btn-test-connection').addEventListener('click', async () => {
      const box = document.getElementById('test-result-box');
      const formSettings = readSettingsForm();
      box.hidden = false;
      box.className = 'test-result-box';
      box.textContent = '⏳ 正在测试模型连通性…';
      try {
        const res = await LexiRead.AiEngine.testConnection(formSettings);
        box.className = `test-result-box ${res.ok ? 'ok' : 'err'}`;
        box.textContent = res.message;
      } catch (err) {
        box.className = 'test-result-box err';
        box.textContent = `❌ 连接异常：${err.message || '网络不可达'}`;
      }
    });

    document.getElementById('btn-copy-config').addEventListener('click', async () => {
      const cur = readSettingsForm();
      try {
        const encoded = 'LEXI1:' + btoa(unescape(encodeURIComponent(JSON.stringify(cur))));
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(encoded);
          LexiRead.toast('已复制配置码（仅含本机参数，可在手机端导入同步）');
        } else {
          window.prompt('复制以下配置码到另一台设备导入：', encoded);
        }
      } catch (_) {
        LexiRead.toast('复制失败，请手动保存配置');
      }
    });

    document.getElementById('btn-import-config').addEventListener('click', () => {
      const raw = window.prompt('粘贴从另一台设备复制的配置码（LEXI1:...）：');
      if (!raw || !raw.trim()) return;
      try {
        const trimmed = raw.trim().replace(/^LEXI1:/, '');
        const decoded = JSON.parse(decodeURIComponent(escape(atob(trimmed))));
        if (!decoded || typeof decoded !== 'object') throw new Error('无效配置');
        LexiRead.saveSettings(decoded);
        syncEngineStatusUi();
        openSettingsModal();
        LexiRead.toast('配置已导入并生效');
      } catch (_) {
        LexiRead.toast('配置码格式无效，请确认已完整复制');
      }
    });

    document.getElementById('btn-save-settings').addEventListener('click', () => {
      const next = readSettingsForm();
      LexiRead.saveSettings(next);
      syncEngineStatusUi();
      closeSettingsModal();
      LexiRead.toast('配置已安全保存到本机浏览器');
    });

    // Global keyboard shortcuts (Escape, Flashcards Space/Arrows/K, Sentence Studio 1-5)
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        hideWordPopover();
        closeSettingsModal();
        const lb = document.getElementById('photo-lightbox');
        if (lb) lb.hidden = true;
        return;
      }

      const tag = (e.target && e.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (e.target && e.target.isContentEditable)) return;
      if (!document.getElementById('settings-modal').hidden) return;

      if (LexiRead.State.currentView === 'flashcards') {
        if (e.key === ' ' || e.key === 'Spacebar') {
          e.preventDefault();
          LexiRead.State.flashcardFlipped = !LexiRead.State.flashcardFlipped;
          LexiRead.Renderer.renderFlashcardsView();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          LexiRead.State.flashcardIndex--;
          LexiRead.State.flashcardFlipped = false;
          LexiRead.Renderer.renderFlashcardsView();
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          LexiRead.State.flashcardIndex++;
          LexiRead.State.flashcardFlipped = false;
          LexiRead.Renderer.renderFlashcardsView();
        } else if (e.key === 'k' || e.key === 'K') {
          const btn = document.querySelector('[data-fc-action="known"]');
          if (btn) btn.click();
        }
      } else if (LexiRead.State.currentView === 'reader' && LexiRead.State.currentArticle) {
        if (/^[1-5]$/.test(e.key) && document.getElementById('insp-pane-sentences').classList.contains('active')) {
          LexiRead.State.sentenceStepMode = 'guided';
          LexiRead.State.sentenceCurrentStep = Number(e.key);
          LexiRead.Renderer.renderComplexSentenceStudio(LexiRead.State.currentArticle);
        }
      }
    });
  }

  /* -------------------- Bootstrap -------------------- */
  function init() {
    LexiRead.initTheme();
    LexiRead.applyFontSize(LexiRead.State.fontSizeRem);
    LexiRead.Renderer.renderRecentResumeBar();
    LexiRead.Renderer.renderSampleList();
    LexiRead.Renderer.renderLibraryView('');
    syncEngineStatusUi();
    updateTextStats();
    bindEvents();

    // Register PWA Service Worker for offline use (HTTP/HTTPS only)
    if ('serviceWorker' in navigator && /^https?:$/i.test(window.location.protocol)) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
