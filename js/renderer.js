/* ============================================================================
   UI Renderer: Annotated Passage, 5-Step Sentence Studio, Vocab, Flashcards,
   Library, Word Popover & Markdown Exporter
   ============================================================================ */
(function () {
  'use strict';

  const LexiRead = (window.LexiRead = window.LexiRead || {});
  const esc = (s) => LexiRead.escapeHtml(s);

  const CAT_META = {
    polysemy: { label: '熟词生义', short: '熟词生义', cls: 'cat-polysemy', priority: 4 },
    rare: { label: '生僻 / 术语', short: '生僻/术语', cls: 'cat-rare', priority: 3 },
    cet6: { label: 'CET-6 六级', short: '六级', cls: 'cat-cet6', priority: 2 },
    cet4: { label: 'CET-4 四级', short: '四级', cls: 'cat-cet4', priority: 1 }
  };

  const SYNTAX_LEGEND = [
    { role: 'subject', label: '主语', color: 'var(--syn-subj)' },
    { role: 'verb', label: '谓语', color: 'var(--syn-verb)' },
    { role: 'object', label: '宾语/表语', color: 'var(--syn-obj)' },
    { role: 'attributive', label: '定语/定语从句', color: 'var(--syn-attr)' },
    { role: 'adverbial', label: '状语/状语从句', color: 'var(--syn-adv)' },
    { role: 'nonfinite', label: '非谓语短语', color: 'var(--syn-nonf)' },
    { role: 'parenthetical', label: '插入语/同位语', color: 'var(--syn-paren)' }
  ];

  function normalizeForMatch(str) {
    return String(str || '')
      .toLowerCase()
      .replace(/[“”"‘’'—–\-.,;:!?()\[\]]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  /**
   * Build fast lookup map from word/lemma -> best matching vocab object (polysemy highest priority)
   */
  function buildVocabLookup(vocabList) {
    const map = new Map();
    const put = (key, item) => {
      if (!key) return;
      const k = key.toLowerCase();
      const prev = map.get(k);
      const prevPri = prev ? (CAT_META[prev.category] ? CAT_META[prev.category].priority : 0) : -1;
      const nextPri = CAT_META[item.category] ? CAT_META[item.category].priority : 0;
      if (!prev || nextPri > prevPri) map.set(k, item);
    };

    for (let i = 0; i < vocabList.length; i++) {
      const item = vocabList[i];
      item._idx = i;
      put(item.word, item);
      put(item.lemma, item);
    }
    return map;
  }

  function lookupWordInVocab(rawToken, vocabMap) {
    const lower = rawToken.toLowerCase();
    if (vocabMap.has(lower)) return vocabMap.get(lower);
    if (LexiRead.OfflineEngine && LexiRead.OfflineEngine.getCandidateLemmas) {
      const lemmas = LexiRead.OfflineEngine.getCandidateLemmas(lower);
      for (const lm of lemmas) {
        if (vocabMap.has(lm)) return vocabMap.get(lm);
      }
    }
    return null;
  }

  /**
   * Tokenize plain sentence text and wrap matched vocabulary words cleanly (zero nested HTML conflicts)
   */
  function annotateSentenceTokens(sentenceText, vocabMap) {
    const tokens = sentenceText.split(/([A-Za-z][A-Za-z'-]*)/g);
    let html = '';
    for (let i = 0; i < tokens.length; i++) {
      const tok = tokens[i];
      if (!tok) continue;
      if (/^[A-Za-z][A-Za-z'-]*$/.test(tok)) {
        const match = lookupWordInVocab(tok, vocabMap);
        if (match) {
          const cat = match.category || 'cet4';
          const titleTip =
            cat === 'polysemy'
              ? `【熟词生义】常见：${match.commonMeaning || '熟义'} → 本文：${match.meaning}`
              : `${(CAT_META[cat] && CAT_META[cat].label) || cat}：${match.meaning}`;
          html += `<button type="button" class="vocab-mark vocab-${esc(cat)}" data-vocab-idx="${match._idx}" title="${esc(titleTip)}">${esc(tok)}</button>`;
          continue;
        }
      }
      html += esc(tok);
    }
    return html;
  }

  /**
   * Check whether a sentence matches an entry in keySentences or complexSentences
   */
  function findSentenceMatch(sentNorm, list, paraIndex) {
    if (!sentNorm || !list || !list.length) return -1;
    // Exact or strong containment match (prefer same paragraph first)
    for (let pass = 0; pass < 2; pass++) {
      for (let i = 0; i < list.length; i++) {
        const item = list[i];
        if (pass === 0 && typeof item.paragraphIndex === 'number' && item.paragraphIndex !== paraIndex) continue;
        const targetNorm = normalizeForMatch(item.en);
        if (!targetNorm) continue;
        if (sentNorm === targetNorm) return i;
        if (targetNorm.length >= 24 && (sentNorm.includes(targetNorm) || targetNorm.includes(sentNorm))) {
          return i;
        }
        // Prefix overlap fallback for minor OCR punctuation differences
        if (sentNorm.length >= 30 && targetNorm.length >= 30 && sentNorm.slice(0, 32) === targetNorm.slice(0, 32)) {
          return i;
        }
      }
    }
    return -1;
  }

  function renderSampleList() {
    const container = document.getElementById('sample-list');
    if (!container) return;
    container.innerHTML = LexiRead.Samples.map((s) => {
      const polyCount = (s.vocabulary || []).filter((v) => v.category === 'polysemy').length;
      const cxCount = (s.complexSentences || []).length;
      return `
        <button type="button" class="sample-item" data-sample-id="${esc(s.id)}">
          <div class="sample-item-top">
            <span class="sample-tag">${esc(s.tag || s.level)}</span>
            <span class="meta-pill">${s.wordCount} 词</span>
          </div>
          <div class="sample-title-en">${esc(s.titleEn)}</div>
          <div class="sample-title-zh">${esc(s.titleZh)}</div>
          <div class="sample-meta">🔥 ${polyCount} 处熟词生义 · 🧩 ${cxCount} 句 5 步长难句拆解 · 🔑 ${(s.keySentences || []).length} 句中心句</div>
        </button>
      `;
    }).join('');
  }

  function renderPhotoQueue() {
    const queueEl = document.getElementById('photo-queue');
    const gridEl = document.getElementById('photo-grid');
    const countEl = document.getElementById('photo-count-text');
    const photos = LexiRead.State.uploadedPhotos;

    if (!photos.length) {
      queueEl.hidden = true;
      gridEl.innerHTML = '';
      return;
    }

    queueEl.hidden = false;
    countEl.textContent = `已上传 ${photos.length} 页教材照片（按以下顺序合并精读）`;
    gridEl.innerHTML = photos
      .map(
        (p, idx) => `
      <div class="photo-thumb" data-photo-id="${esc(p.id)}">
        <img src="${p.dataUrl}" alt="第 ${idx + 1} 页教材照片" />
        <div class="photo-thumb-bar">
          <span>第 ${idx + 1} 页</span>
          <div class="photo-thumb-actions">
            <button type="button" class="photo-mini-btn" data-photo-action="rotate" data-photo-idx="${idx}" title="顺时针旋转 90°">↻</button>
            ${idx > 0 ? `<button type="button" class="photo-mini-btn" data-photo-action="left" data-photo-idx="${idx}" title="前移一页">←</button>` : ''}
            <button type="button" class="photo-mini-btn" data-photo-action="remove" data-photo-idx="${idx}" title="移除">×</button>
          </div>
        </div>
      </div>
    `
      )
      .join('');
  }

  function renderReaderHeader(article) {
    const badgesEl = document.getElementById('reader-badges');
    const titleEnEl = document.getElementById('reader-title-en');
    const titleZhEl = document.getElementById('reader-title-zh');
    const sumEnEl = document.getElementById('summary-text-en');
    const sumZhEl = document.getElementById('summary-text-zh');
    const structEl = document.getElementById('structure-strip');
    const offlineNotice = document.getElementById('offline-upgrade-notice');

    const engineCls = article.engineType === 'offline' ? 'engine-offline' : 'engine-ai';
    const polyCount = (article.vocabulary || []).filter((v) => v.category === 'polysemy').length;
    badgesEl.innerHTML = `
      <span class="meta-pill ${engineCls}">${esc(article.engine || '精读分析')}</span>
      <span class="meta-pill">${esc(article.level || '大学英语精读')}</span>
      <span class="meta-pill">约 ${article.wordCount || 0} 词 · ${(article.paragraphs || []).length} 段</span>
      <span class="meta-pill">🔥 ${polyCount} 熟词生义 · 🧩 ${(article.complexSentences || []).length} 长难句</span>
    `;

    titleEnEl.textContent = article.titleEn || 'Untitled Passage';
    titleZhEl.textContent = article.titleZh || '';
    sumEnEl.textContent = article.summaryEn || '';
    sumZhEl.textContent = article.summaryZh || '';

    offlineNotice.hidden = article.engineType !== 'offline';

    // Structure strip (clickable paragraph roles)
    structEl.innerHTML = (article.paragraphs || [])
      .map((p, idx) => {
        const arrow = idx < article.paragraphs.length - 1 ? '<span class="struct-arrow">→</span>' : '';
        return `
          <button type="button" class="struct-node" data-scroll-para="${idx}">
            <span class="struct-idx">P${idx + 1}</span>
            <span>${esc((p.role || '').replace(/^P\d+\s*[·:：\-]?\s*/, '') || `第 ${idx + 1} 段`)}</span>
          </button>${arrow}
        `;
      })
      .join('');
  }

  function renderAnnotatedPassage(article) {
    const bodyEl = document.getElementById('passage-body');
    const showInlineZh = Boolean(document.getElementById('toggle-inline-zh') && document.getElementById('toggle-inline-zh').checked);
    const vocabMap = buildVocabLookup(article.vocabulary || []);
    const splitFn = LexiRead.OfflineEngine.splitSentences;

    const html = (article.paragraphs || [])
      .map((para, pIdx) => {
        const sents = splitFn(para.en || '');
        const sentsHtml = sents
          .map((sent, sIdx) => {
            const norm = normalizeForMatch(sent);
            const keyIdx = findSentenceMatch(norm, article.keySentences || [], pIdx);
            const cxIdx = findSentenceMatch(norm, article.complexSentences || [], pIdx);

            const classes = ['sent-span'];
            if (keyIdx !== -1) classes.push('is-key-sent');
            if (cxIdx !== -1) classes.push('is-complex-sent');

            let prefix = '';
            if (keyIdx !== -1) {
              const roleText = (article.keySentences[keyIdx].role || '中心句').includes('中心') ? '中心句' : '关键句';
              prefix += `<span class="inline-tag tag-key" title="${esc(article.keySentences[keyIdx].reason || '段落中心/关键句')}">${esc(roleText)}</span>`;
            }
            if (cxIdx !== -1) {
              prefix += `<button type="button" class="inline-tag tag-complex" data-open-complex="${cxIdx}" title="点击查看第 ${cxIdx + 1} 句长难句 5 步拆解与翻译教学">难句 ${cxIdx + 1}</button>`;
            }

            const innerTokens = annotateSentenceTokens(sent, vocabMap);
            return `<span class="${classes.join(' ')}" data-para="${pIdx}" data-sent="${sIdx}" data-key-idx="${keyIdx}" data-cx-idx="${cxIdx}">${prefix}${innerTokens}</span>`;
          })
          .join(' ');

        const zhBlock =
          showInlineZh && para.zh
            ? `<div class="para-zh-inline">${esc(para.zh)}</div>`
            : '';

        return `
          <div class="para-block" id="para-block-${pIdx}" data-para-idx="${pIdx}">
            <span class="para-num">${pIdx + 1}</span>
            <div class="para-role-line">
              <span class="para-role-tag">${esc(para.role || `第 ${pIdx + 1} 段`)}</span>
              <button type="button" class="para-speak-btn" data-speak-para="${pIdx}" title="朗读本段英文">🔊 朗读本段</button>
            </div>
            <p class="para-en">${sentsHtml}</p>
            ${zhBlock}
          </div>
        `;
      })
      .join('');

    bodyEl.innerHTML = html;
  }

  function renderComplexSentenceStudio(article) {
    const selectorBar = document.getElementById('sentence-selector-bar');
    const stageEl = document.getElementById('sentence-stage');
    const countEl = document.getElementById('count-sentences');
    const list = article.complexSentences || [];

    countEl.textContent = String(list.length);

    if (!list.length) {
      selectorBar.innerHTML = '';
      stageEl.innerHTML = `<div class="empty-state" style="padding:36px 16px;"><p>本文暂未检测到高难长句。</p></div>`;
      return;
    }

    if (LexiRead.State.selectedComplexIdx >= list.length) {
      LexiRead.State.selectedComplexIdx = 0;
    }
    const idx = LexiRead.State.selectedComplexIdx;
    const item = list[idx];
    const mode = LexiRead.State.sentenceStepMode;
    const curStep = mode === 'all' ? 5 : LexiRead.State.sentenceCurrentStep;

    // Selector pills
    selectorBar.innerHTML = list
      .map(
        (c, i) => `
      <button type="button" class="sent-pill ${i === idx ? 'active' : ''}" data-select-complex="${i}">
        难句 ${i + 1} · P${(c.paragraphIndex || 0) + 1}
      </button>
    `
      )
      .join('');

    // Color-coded original sentence segments
    const segmentsHtml = (item.segments || [])
      .map(
        (seg) =>
          `<span class="syn-chunk syn-role-${esc(seg.role || 'object')}" title="${esc(seg.label || '')}">${esc(seg.text)}</span>`
      )
      .join('');

    const legendHtml = SYNTAX_LEGEND.map(
      (l) => `<span class="syn-legend-item"><span class="syn-swatch" style="background:${l.color}"></span>${l.label}</span>`
    ).join('');

    const grammarTagsHtml = (item.grammarTags || [])
      .map((t) => `<span class="grammar-tag">${esc(t)}</span>`)
      .join('');

    const clausesHtml = (item.clauses || [])
      .map(
        (cl) => `
      <div class="clause-item role-${esc(cl.role || 'attributive')}">
        <div class="clause-head">
          <span class="clause-label">${esc(cl.label)}</span>
          ${cl.target ? `<span class="clause-target">作用：${esc(cl.target)}</span>` : ''}
        </div>
        <div class="clause-en">${esc(cl.en)}</div>
        ${cl.zh ? `<div class="clause-zh">→ ${esc(cl.zh)}</div>` : ''}
      </div>
    `
      )
      .join('');

    const reorderHtml = (item.reorderSteps || [])
      .map(
        (st, sIdx) => `
      <div class="reorder-row">
        <span class="reorder-num">${sIdx + 1}</span>
        <div>${esc(st)}</div>
      </div>
    `
      )
      .join('');

    const techHtml = (item.techniques || [])
      .map(
        (t) => `
      <div class="tech-card">
        <span class="tech-name">🎯 ${esc(t.name)}</span>
        <p class="tech-desc">${esc(t.desc)}</p>
      </div>
    `
      )
      .join('');

    const stepLabels = ['① 找主干', '② 拆修饰', '③ 顺语序', '④ 精译对比', '⑤ 翻译技巧'];

    stageEl.innerHTML = `
      <div class="sent-card-header">
        <div class="sent-difficulty-row">
          <strong>长难句 ${idx + 1} / ${list.length}</strong>
          <span>· 第 ${(item.paragraphIndex || 0) + 1} 段</span>
          <span>· ${esc(item.difficulty || '')}</span>
        </div>
        <div style="display:flex;gap:6px;">
          <button type="button" class="btn btn-ghost btn-xs" data-locate-complex="${idx}">📍 定位原文</button>
          <button type="button" class="btn btn-ghost btn-xs" data-speak-text="${esc(item.en)}">🔊 听句</button>
        </div>
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;">${grammarTagsHtml}</div>

      <div class="sent-original-box">${segmentsHtml}</div>
      <div class="syntax-legend">${legendHtml}</div>

      <!-- 逐步教学控制栏 -->
      <div class="step-controls-bar">
        <div class="step-dots">
          ${stepLabels
            .map((lbl, i) => {
              const sNum = i + 1;
              const cls = mode === 'all' || sNum < curStep ? 'completed' : '';
              const act = mode === 'guided' && sNum === curStep ? 'active' : '';
              return `<button type="button" class="step-dot-btn ${cls} ${act}" data-jump-step="${sNum}">${lbl}</button>`;
            })
            .join('')}
        </div>
        <button type="button" class="btn btn-ghost btn-xs" id="btn-toggle-step-mode">
          ${mode === 'guided' ? '📖 展开全部 5 步' : '👣 切换逐步引导'}
        </button>
      </div>

      <div class="step-cards">
        <!-- Step 1: 找主干 -->
        <div class="step-card ${curStep < 1 ? 'locked' : ''}">
          <div class="step-card-head">
            <span class="step-num-badge">STEP 1 · 剥离枝叶，提炼句子主干</span>
            <span style="font-size:0.75rem;color:var(--ink-muted);">先抓主谓宾，秒懂核心意思</span>
          </div>
          <div class="step-card-body">
            <div class="skeleton-box">
              <div class="skeleton-en">${esc((item.skeleton && item.skeleton.en) || item.en)}</div>
              <div class="skeleton-zh">${esc((item.skeleton && item.skeleton.zh) || '')}</div>
            </div>
            <div class="skeleton-parts">
              ${item.skeleton && item.skeleton.subject ? `<span class="skel-chip"><strong style="color:var(--syn-subj)">主语</strong>${esc(item.skeleton.subject)}</span>` : ''}
              ${item.skeleton && item.skeleton.verb ? `<span class="skel-chip"><strong style="color:var(--syn-verb)">谓语</strong>${esc(item.skeleton.verb)}</span>` : ''}
              ${item.skeleton && item.skeleton.object ? `<span class="skel-chip"><strong style="color:var(--syn-obj)">宾/表语</strong>${esc(item.skeleton.object)}</span>` : ''}
            </div>
          </div>
        </div>

        <!-- Step 2: 划分从句与修饰成分 -->
        <div class="step-card ${curStep < 2 ? 'locked' : ''}">
          <div class="step-card-head">
            <span class="step-num-badge">STEP 2 · 逐块拆解从句与修饰成分</span>
            <span style="font-size:0.75rem;color:var(--ink-muted);">看清每块“修饰谁、起什么作用”</span>
          </div>
          <div class="step-card-body">
            <div class="clause-list">${clausesHtml}</div>
          </div>
        </div>

        <!-- Step 3: 语序重组教学 -->
        <div class="step-card ${curStep < 3 ? 'locked' : ''}">
          <div class="step-card-head">
            <span class="step-num-badge">STEP 3 · 教你一步步调整中英语序</span>
            <span style="font-size:0.75rem;color:var(--ink-muted);">从英文逻辑平滑过渡到中文语序</span>
          </div>
          <div class="step-card-body">
            <div class="reorder-flow">${reorderHtml || '<p>按主干与修饰逻辑顺译即可。</p>'}</div>
          </div>
        </div>

        <!-- Step 4: 直译 vs 润色精译 + 自测练手 -->
        <div class="step-card ${curStep < 4 ? 'locked' : ''}">
          <div class="step-card-head">
            <span class="step-num-badge">STEP 4 · 分块直译 vs 地道中文精译</span>
            <span style="font-size:0.75rem;color:var(--ink-muted);">对比消除“翻译腔”</span>
          </div>
          <div class="step-card-body">
            <div class="translation-compare">
              <div class="trans-box literal">
                <div class="trans-label">生硬直译 / 词义脚手架（反面参照）</div>
                <div>${esc(item.literalZh || '')}</div>
              </div>
              <div class="trans-box polished">
                <div class="trans-label">✨ 地道中文参考精译</div>
                <div><strong>${esc(item.polishedZh || '')}</strong></div>
              </div>
            </div>
            <div class="trans-practice-box">
              <label style="font-size:0.8rem;font-weight:600;color:var(--ink-secondary);">✍️ 自己试着翻一遍（写下你的译文对比打磨）：</label>
              <textarea rows="2" placeholder="输入你的中文译文练习……"></textarea>
            </div>
          </div>
        </div>

        <!-- Step 5: 翻译技巧精讲 -->
        <div class="step-card ${curStep < 5 ? 'locked' : ''}">
          <div class="step-card-head">
            <span class="step-num-badge">STEP 5 · 本句核心翻译技巧总结</span>
            <span style="font-size:0.75rem;color:var(--ink-muted);">掌握套路，举一反三</span>
          </div>
          <div class="step-card-body">
            <div class="tech-list">${techHtml || '<p>结合语境灵活断句，避免英文长定语堆砌。</p>'}</div>
          </div>
        </div>
      </div>

      ${
        mode === 'guided' && curStep < 5
          ? `<div class="step-next-row">
               <button type="button" class="btn btn-primary btn-sm" id="btn-next-step">下一步：${stepLabels[curStep]} →</button>
             </div>`
          : ''
      }
    `;
  }

  function renderVocabTab(article) {
    const filterBar = document.getElementById('vocab-filter-bar');
    const listEl = document.getElementById('vocab-list');
    const countEl = document.getElementById('count-vocab');
    const all = article.vocabulary || [];
    countEl.textContent = String(all.length);

    const counts = {
      all: all.length,
      polysemy: all.filter((v) => v.category === 'polysemy').length,
      cet4: all.filter((v) => v.category === 'cet4').length,
      cet6: all.filter((v) => v.category === 'cet6').length,
      rare: all.filter((v) => v.category === 'rare').length
    };

    const curFilter = LexiRead.State.vocabFilter;
    const filters = [
      { id: 'all', label: `全部 (${counts.all})` },
      { id: 'polysemy', label: `🔥 熟词生义 (${counts.polysemy})` },
      { id: 'cet4', label: `四级 CET-4 (${counts.cet4})` },
      { id: 'cet6', label: `六级 CET-6 (${counts.cet6})` },
      { id: 'rare', label: `🔬 生僻/术语 (${counts.rare})` }
    ];

    filterBar.innerHTML = filters
      .map(
        (f) =>
          `<button type="button" class="filter-chip ${curFilter === f.id ? 'active' : ''}" data-vocab-filter="${f.id}">${f.label}</button>`
      )
      .join('');

    const q = (LexiRead.State.vocabSearch || '').trim().toLowerCase();
    const filtered = all.filter((v) => {
      if (curFilter !== 'all' && v.category !== curFilter) return false;
      if (q) {
        const hay = `${v.word} ${v.lemma} ${v.meaning} ${v.commonMeaning || ''} ${v.tip || ''}`.toLowerCase();
        return hay.includes(q);
      }
      return true;
    });

    if (!filtered.length) {
      listEl.innerHTML = `<div class="empty-state" style="padding:32px 14px;"><p>当前筛选条件下暂无词汇。</p></div>`;
      return;
    }

    listEl.innerHTML = filtered
      .map((v) => {
        const meta = CAT_META[v.category] || CAT_META.cet4;
        const isPoly = v.category === 'polysemy';
        return `
          <div class="vocab-card ${isPoly ? 'is-polysemy' : ''}" id="vocab-card-${v._idx}">
            <div class="vocab-card-top">
              <div class="vocab-word-group">
                <span class="vocab-word">${esc(v.word)}</span>
                ${v.ipa ? `<span class="vocab-ipa">${esc(v.ipa)}</span>` : ''}
                ${v.pos ? `<span class="vocab-pos">${esc(v.pos)}</span>` : ''}
              </div>
              <span class="cat-badge ${meta.cls}">${meta.label}</span>
            </div>

            ${
              isPoly
                ? `<div class="polysemy-contrast">
                     <span class="poly-common">常见熟义：${esc(v.commonMeaning || '日常含义')}</span>
                     <span class="poly-arrow">→</span>
                     <span class="poly-unfamiliar">本文生义：${esc(v.meaning)}</span>
                   </div>`
                : `<div class="vocab-meaning">${esc(v.meaning)}</div>`
            }

            ${v.tip ? `<div style="font-size:0.81rem;color:var(--ink-secondary);margin-bottom:6px;">💡 ${esc(v.tip)}</div>` : ''}
            ${v.context ? `<div class="vocab-context">“${esc(v.context)}”</div>` : ''}

            <div class="vocab-card-foot">
              <span>${v.lemma && v.lemma !== v.word.toLowerCase() ? `原型：${esc(v.lemma)}` : ''}</span>
              <div style="display:flex;gap:8px;">
                <button type="button" class="btn-link" data-speak-text="${esc(v.word)}">🔊 发音</button>
                <button type="button" class="btn-link" data-locate-vocab="${v._idx}">📍 定位原文</button>
              </div>
            </div>
          </div>
        `;
      })
      .join('');
  }

  function renderKeysTab(article) {
    const listEl = document.getElementById('keys-list');
    const countEl = document.getElementById('count-keys');
    const keys = article.keySentences || [];
    countEl.textContent = String(keys.length);

    if (!keys.length) {
      listEl.innerHTML = `<div class="empty-state" style="padding:32px 14px;"><p>暂无标记的关键句。</p></div>`;
      return;
    }

    listEl.innerHTML = keys
      .map(
        (k, idx) => `
      <div class="key-sent-card">
        <div class="key-sent-head">
          <span class="key-role-pill">🔑 ${esc(k.role || `第 ${(k.paragraphIndex || 0) + 1} 段中心句`)}</span>
          <div style="display:flex;gap:6px;">
            <button type="button" class="btn-link" data-speak-text="${esc(k.en)}">🔊 听句</button>
            <button type="button" class="btn-link" data-locate-key="${idx}">📍 定位原文</button>
          </div>
        </div>
        <div class="key-sent-en">${esc(k.en)}</div>
        ${k.zh ? `<div class="key-sent-zh">${esc(k.zh)}</div>` : ''}
        ${k.reason ? `<div class="key-sent-why">📌 <strong>为什么关键</strong>：${esc(k.reason)}</div>` : ''}
      </div>
    `
      )
      .join('');
  }

  function renderBilingualTab(article) {
    const listEl = document.getElementById('bilingual-list');
    const masked = Boolean(document.getElementById('toggle-mask-zh') && document.getElementById('toggle-mask-zh').checked);
    listEl.classList.toggle('mask-zh', masked);

    listEl.innerHTML = (article.paragraphs || [])
      .map(
        (p, idx) => `
      <div class="bi-para-card">
        <div class="bi-para-label">${esc(p.role || `第 ${idx + 1} 段`)}</div>
        <div class="bi-en">${esc(p.en)}</div>
        <div class="bi-zh" title="遮盖模式下点击可暂时显示译文">${esc(p.zh || '（暂无译文，可接入 AI 模型生成）')}</div>
      </div>
    `
      )
      .join('');
  }

  function renderFullReader(article) {
    const emptyEl = document.getElementById('reader-empty');
    const shellEl = document.getElementById('reader-shell');

    if (!article) {
      emptyEl.hidden = false;
      shellEl.hidden = true;
      return;
    }

    emptyEl.hidden = true;
    shellEl.hidden = false;

    renderReaderHeader(article);
    renderAnnotatedPassage(article);
    renderComplexSentenceStudio(article);
    renderVocabTab(article);
    renderKeysTab(article);
    renderBilingualTab(article);
  }

  function renderWordPopover(vocabItem, anchorRect) {
    const pop = document.getElementById('word-popover');
    const body = document.getElementById('word-popover-body');
    const meta = CAT_META[vocabItem.category] || CAT_META.cet4;
    const isPoly = vocabItem.category === 'polysemy';

    body.innerHTML = `
      <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;padding-right:20px;">
        <strong style="font-family:var(--font-serif);font-size:1.18rem;">${esc(vocabItem.word)}</strong>
        ${vocabItem.ipa ? `<span class="vocab-ipa">${esc(vocabItem.ipa)}</span>` : ''}
        <span class="cat-badge ${meta.cls}">${meta.label}</span>
      </div>
      ${
        isPoly
          ? `<div class="polysemy-contrast">
               <span class="poly-common">常见义：${esc(vocabItem.commonMeaning || '熟义')}</span>
               <span class="poly-arrow">→</span>
               <span class="poly-unfamiliar">本文生义：${esc(vocabItem.meaning)}</span>
             </div>`
          : `<div style="font-size:0.92rem;margin-bottom:6px;"><em>${esc(vocabItem.pos || '')}</em> ${esc(vocabItem.meaning)}</div>`
      }
      ${vocabItem.tip ? `<div style="font-size:0.82rem;color:var(--ink-secondary);margin-bottom:8px;">💡 ${esc(vocabItem.tip)}</div>` : ''}
      <div style="display:flex;gap:10px;margin-top:8px;">
        <button type="button" class="btn btn-secondary btn-xs" data-speak-text="${esc(vocabItem.word)}">🔊 听发音</button>
        <button type="button" class="btn btn-primary btn-xs" data-open-vocab-card="${vocabItem._idx}">在右侧词汇栏查看 →</button>
      </div>
    `;

    pop.hidden = false;
    const popW = pop.offsetWidth || 340;
    const popH = pop.offsetHeight || 180;
    let left = anchorRect.left;
    let top = anchorRect.bottom + 8;

    if (left + popW > window.innerWidth - 12) left = window.innerWidth - popW - 12;
    if (left < 12) left = 12;
    if (top + popH > window.innerHeight - 12) top = Math.max(12, anchorRect.top - popH - 8);

    pop.style.left = `${left}px`;
    pop.style.top = `${top}px`;
  }

  function renderFlashcardsView() {
    const stage = document.getElementById('flashcard-stage');
    const sourceArticle = LexiRead.State.currentArticle || LexiRead.Samples[0];
    let pool = [];

    if (LexiRead.State.currentArticle && LexiRead.State.currentArticle.vocabulary) {
      pool = LexiRead.State.currentArticle.vocabulary.map((v) =>
        Object.assign({}, v, { sourceTitle: LexiRead.State.currentArticle.titleEn })
      );
    } else {
      // Combine library + first sample
      const combined = [...LexiRead.State.library, LexiRead.Samples[0]];
      const seen = new Set();
      for (const art of combined) {
        for (const v of art.vocabulary || []) {
          const k = `${v.category}_${(v.lemma || v.word).toLowerCase()}`;
          if (!seen.has(k)) {
            seen.add(k);
            pool.push(Object.assign({}, v, { sourceTitle: art.titleEn }));
          }
        }
      }
    }

    const cat = LexiRead.State.flashcardFilter;
    const cards = cat === 'all' ? pool : pool.filter((v) => v.category === cat);

    if (!cards.length) {
      stage.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">🃏</div>
          <h3>当前分类暂无可复习词卡</h3>
          <p>切换上方词汇分类，或先在工作台打开一篇精读课文。</p>
        </div>
      `;
      return;
    }

    if (LexiRead.State.flashcardIndex >= cards.length) LexiRead.State.flashcardIndex = 0;
    if (LexiRead.State.flashcardIndex < 0) LexiRead.State.flashcardIndex = cards.length - 1;

    const card = cards[LexiRead.State.flashcardIndex];
    const meta = CAT_META[card.category] || CAT_META.cet4;
    const isPoly = card.category === 'polysemy';
    const flipped = LexiRead.State.flashcardFlipped;
    const cardKey = `${card.category}_${card.word}`;
    const isKnown = LexiRead.State.flashcardKnown.has(cardKey);

    // Highlight word inside context snippet
    const safeCtx = esc(card.context || '').replace(
      new RegExp(`\\b(${card.word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})\\b`, 'gi'),
      '<mark>$1</mark>'
    );

    stage.innerHTML = `
      <div class="fc-progress">
        <span>卡片 ${LexiRead.State.flashcardIndex + 1} / ${cards.length} · 来源：${esc(card.sourceTitle || (sourceArticle && sourceArticle.titleEn) || '')}</span>
        <span>已掌握 ${LexiRead.State.flashcardKnown.size} 词</span>
      </div>

      <div class="fc-card" id="fc-card-surface" title="点击卡片翻转查看释义">
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span class="cat-badge ${meta.cls}">${meta.label}</span>
            <button type="button" class="btn btn-ghost btn-xs" data-speak-text="${esc(card.word)}">🔊 朗读单词</button>
          </div>
          <div class="fc-card-word">${esc(card.word)} ${card.ipa ? `<span class="vocab-ipa" style="font-size:0.95rem;">${esc(card.ipa)}</span>` : ''}</div>
          ${
            isPoly
              ? `<div style="font-size:0.86rem;color:var(--poly-text);font-weight:600;">⚠️ 熟词生义挑战：别只想到「${esc(card.commonMeaning || '常见含义')}」，它在下面语境中是什么意思？</div>`
              : `<div style="font-size:0.84rem;color:var(--ink-muted);">结合原句语境回忆中文释义：</div>`
          }
          ${safeCtx ? `<div class="fc-card-context">${safeCtx}</div>` : ''}
        </div>

        ${
          flipped
            ? `<div class="fc-answer-panel">
                 ${
                   isPoly
                     ? `<div class="polysemy-contrast">
                          <span class="poly-common">常见熟义：${esc(card.commonMeaning || '')}</span>
                          <span class="poly-arrow">→</span>
                          <span class="poly-unfamiliar">本文生义：${esc(card.meaning)}</span>
                        </div>`
                     : `<div style="font-size:1.05rem;font-weight:700;margin-bottom:6px;"><em>${esc(card.pos || '')}</em> ${esc(card.meaning)}</div>`
                 }
                 ${card.tip ? `<div style="font-size:0.86rem;color:var(--ink-secondary);">💡 ${esc(card.tip)}</div>` : ''}
               </div>`
            : `<div style="text-align:center;color:var(--accent);font-size:0.86rem;font-weight:600;padding-top:10px;">点击卡片查看答案与语境解析 ↓</div>`
        }
      </div>

      <div class="fc-controls">
        <button type="button" class="btn btn-secondary" data-fc-action="prev">← 上一词</button>
        <button type="button" class="btn btn-primary" data-fc-action="flip">${flipped ? '隐藏答案' : '翻转看答案'}</button>
        <button type="button" class="btn btn-ghost" data-fc-action="known" data-fc-key="${esc(cardKey)}">${isKnown ? '✅ 已掌握' : '○ 标记掌握'}</button>
        <button type="button" class="btn btn-secondary" data-fc-action="next">下一词 →</button>
      </div>
    `;
  }

  function renderLibraryView(searchQuery) {
    const grid = document.getElementById('library-grid');
    const badge = document.getElementById('library-count-badge');
    const list = LexiRead.State.library || [];
    if (badge) badge.textContent = String(list.length);

    const q = String(searchQuery || '').trim().toLowerCase();
    const filtered = q
      ? list.filter((a) => `${a.titleEn} ${a.titleZh} ${a.summaryZh} ${a.summaryEn}`.toLowerCase().includes(q))
      : list;

    if (!filtered.length) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column:1/-1;">
          <div class="empty-icon">📚</div>
          <h3>${q ? '未搜索到匹配的课文' : '你的本地课文库还是空的'}</h3>
          <p>${q ? '尝试换一个关键词搜索。' : '上传课本照片或粘贴文章进行分析后，精读成果会自动保存在这里，断网也能随时复习！'}</p>
          <button type="button" class="btn btn-primary" data-goto="studio">去导入第一篇课文</button>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered
      .map((a) => {
        const dt = new Date(a.updatedAt || a.createdAt || Date.now()).toLocaleDateString();
        const polyN = (a.vocabulary || []).filter((v) => v.category === 'polysemy').length;
        const cxN = (a.complexSentences || []).length;
        return `
          <div class="card lib-card">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                <span class="meta-pill ${a.engineType === 'offline' ? 'engine-offline' : 'engine-ai'}">${esc(a.engine || '精读')}</span>
                <span style="font-size:0.75rem;color:var(--ink-muted);">${dt}</span>
              </div>
              <div class="lib-card-title">${esc(a.titleEn)}</div>
              <div class="lib-card-zh">${esc(a.titleZh || '')}</div>
              <p class="lib-card-summary">${esc(a.summaryZh || a.summaryEn || '')}</p>
            </div>
            <div>
              <div style="font-size:0.76rem;color:var(--ink-muted);margin-bottom:10px;">
                ${a.wordCount || 0} 词 · 🔥 ${polyN} 熟词生义 · 🧩 ${cxN} 长难句
              </div>
              <div class="lib-card-foot">
                <button type="button" class="btn btn-primary btn-sm" data-lib-open="${esc(a.id)}">打开精读</button>
                <button type="button" class="btn-link danger" data-lib-del="${esc(a.id)}">删除</button>
              </div>
            </div>
          </div>
        `;
      })
      .join('');
  }

  function exportArticleMarkdown(article) {
    if (!article) return '';
    const lines = [];
    lines.push(`# ${article.titleEn}`);
    if (article.titleZh) lines.push(`## ${article.titleZh}`);
    lines.push(`\n> 生成引擎：${article.engine} ｜ 难度：${article.level} ｜ 词数：约 ${article.wordCount} 词\n`);

    lines.push('## 1. 核心大意（中英双语）\n');
    lines.push(`**English Summary:**\n${article.summaryEn}\n`);
    lines.push(`**中文大意:**\n${article.summaryZh}\n`);

    lines.push('## 2. 段落中心句与关键句\n');
    (article.keySentences || []).forEach((k, i) => {
      lines.push(`### ${i + 1}. [${k.role}] (P${(k.paragraphIndex || 0) + 1})`);
      lines.push(`- **原文**：${k.en}`);
      if (k.zh) lines.push(`- **译文**：${k.zh}`);
      if (k.reason) lines.push(`- **解析**：${k.reason}`);
      lines.push('');
    });

    lines.push('## 3. 重点词汇与「熟词生义」\n');
    const groups = [
      ['polysemy', '🔥 熟词生义'],
      ['cet4', '📘 CET-4 四级词汇'],
      ['cet6', '🟣 CET-6 六级词汇'],
      ['rare', '🔬 生僻词与专业术语']
    ];
    groups.forEach(([cat, heading]) => {
      const items = (article.vocabulary || []).filter((v) => v.category === cat);
      if (!items.length) return;
      lines.push(`### ${heading}`);
      items.forEach((v) => {
        if (cat === 'polysemy') {
          lines.push(`- **${v.word}** ${v.ipa || ''} (${v.pos || ''})：~~常见：${v.commonMeaning || ''}~~ → **本文生义：${v.meaning}**${v.tip ? `（${v.tip}）` : ''}`);
        } else {
          lines.push(`- **${v.word}** ${v.ipa || ''} (${v.pos || ''})：${v.meaning}`);
        }
      });
      lines.push('');
    });

    lines.push('## 4. 长难句 5 步拆解与翻译技巧\n');
    (article.complexSentences || []).forEach((c, i) => {
      lines.push(`### 难句 ${i + 1} (P${(c.paragraphIndex || 0) + 1} · ${c.difficulty || ''})`);
      lines.push(`> ${c.en}\n`);
      if (c.skeleton && c.skeleton.en) {
        lines.push(`- **① 句子主干**：${c.skeleton.en}（${c.skeleton.zh || ''}）`);
      }
      if (c.clauses && c.clauses.length) {
        lines.push('- **② 修饰与从句拆解**：');
        c.clauses.forEach((cl) => lines.push(`  - ${cl.label}：\`${cl.en}\` → ${cl.zh || cl.target || ''}`));
      }
      if (c.reorderSteps && c.reorderSteps.length) {
        lines.push('- **③ 语序重组步骤**：');
        c.reorderSteps.forEach((s, idx) => lines.push(`  ${idx + 1}. ${s}`));
      }
      if (c.polishedZh) lines.push(`- **④ 参考精译**：${c.polishedZh}`);
      if (c.techniques && c.techniques.length) {
        lines.push('- **⑤ 翻译技巧**：');
        c.techniques.forEach((t) => lines.push(`  - **${t.name}**：${t.desc}`));
      }
      lines.push('');
    });

    lines.push('## 5. 全文中英对照\n');
    (article.paragraphs || []).forEach((p, idx) => {
      lines.push(`### P${idx + 1} · ${p.role || ''}`);
      lines.push(p.en);
      if (p.zh) lines.push(`\n${p.zh}`);
      lines.push('');
    });

    return lines.join('\n');
  }

  LexiRead.Renderer = {
    renderSampleList,
    renderPhotoQueue,
    renderFullReader,
    renderAnnotatedPassage,
    renderComplexSentenceStudio,
    renderVocabTab,
    renderKeysTab,
    renderBilingualTab,
    renderWordPopover,
    renderFlashcardsView,
    renderLibraryView,
    exportArticleMarkdown
  };
})();
