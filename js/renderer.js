/* ============================================================================
   UI Renderer: Annotated Passage, 5-Step Sentence Studio, Vocab, Flashcards,
   Library, Word Popover & Markdown Exporter
   ============================================================================ */
(function () {
  'use strict';

  const LexiRead = (window.LexiRead = window.LexiRead || {});
  const esc = (s) => LexiRead.escapeHtml(s);

  const CAT_META = {
    polysemy: { label: '熟词生义', short: '熟词生义', cls: 'cat-polysemy', priority: 5 },
    phrase: { label: '短语搭配', short: '短语', cls: 'cat-phrase', priority: 4 },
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
   * Tokenize plain sentence text: match multi-word phrases first, then individual words cleanly (zero HTML nesting)
   */
  function annotatePlainWords(chunk, vocabMap) {
    const tokens = chunk.split(/([A-Za-z][A-Za-z'-]*)/g);
    let html = '';
    for (let i = 0; i < tokens.length; i++) {
      const tok = tokens[i];
      if (!tok) continue;
      if (/^[A-Za-z][A-Za-z'-]*$/.test(tok)) {
        const match = lookupWordInVocab(tok, vocabMap);
        if (match && match.category !== 'phrase') {
          const cat = match.category || 'cet4';
          const titleTip =
            cat === 'polysemy'
              ? `【熟词生义】常见：${match.commonMeaning || '熟义'} → 本文：${match.meaning}`
              : `${(CAT_META[cat] && CAT_META[cat].label) || cat}：${match.meaning}`;
          html += `<span role="button" tabindex="0" class="vocab-mark vocab-${esc(cat)}" data-vocab-idx="${match._idx}" title="${esc(titleTip)}">${esc(tok)}</span>`;
          continue;
        }
      }
      html += esc(tok);
    }
    return html;
  }

  function annotateSentenceTokens(sentenceText, vocabMap, phraseItems) {
    if (!phraseItems || !phraseItems.length) {
      return annotatePlainWords(sentenceText, vocabMap);
    }
    // Find non-overlapping phrase occurrences (longest first)
    const spans = [];
    for (let i = 0; i < phraseItems.length; i++) {
      const item = phraseItems[i];
      const pat = (item.word || item.lemma || '').trim();
      if (!pat || !pat.includes(' ')) continue;
      const re = new RegExp(`\\b${pat.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'gi');
      let m;
      while ((m = re.exec(sentenceText)) !== null) {
        const start = m.index;
        const end = start + m[0].length;
        const overlaps = spans.some((s) => !(end <= s.start || start >= s.end));
        if (!overlaps) {
          spans.push({ start, end, text: m[0], item });
        }
      }
    }
    if (!spans.length) return annotatePlainWords(sentenceText, vocabMap);
    spans.sort((a, b) => a.start - b.start);

    let html = '';
    let cursor = 0;
    for (let i = 0; i < spans.length; i++) {
      const sp = spans[i];
      if (sp.start > cursor) {
        html += annotatePlainWords(sentenceText.slice(cursor, sp.start), vocabMap);
      }
      const tip = `【短语搭配】${sp.item.meaning}`;
      html += `<span role="button" tabindex="0" class="vocab-mark vocab-phrase" data-vocab-idx="${sp.item._idx}" title="${esc(tip)}">${esc(sp.text)}</span>`;
      cursor = sp.end;
    }
    if (cursor < sentenceText.length) {
      html += annotatePlainWords(sentenceText.slice(cursor), vocabMap);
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

  function renderRecentResumeBar() {
    const bar = document.getElementById('recent-resume-bar');
    if (!bar) return;
    const lib = LexiRead.State.library || [];
    if (!lib.length) {
      bar.hidden = true;
      return;
    }
    const lastId = LexiRead.getLastArticleId();
    const recent = lib.find((a) => a.id === lastId) || lib[0];
    bar.hidden = false;
    bar.innerHTML = `
      <span class="recent-resume-title">上次精读：<strong>${esc(recent.titleEn)}</strong>${recent.titleZh ? `（${esc(recent.titleZh)}）` : ''}</span>
      <button type="button" class="btn btn-secondary btn-xs" data-resume-article="${esc(recent.id)}">继续阅读 →</button>
    `;
  }

  function renderSampleList() {
    const container = document.getElementById('sample-list');
    if (!container) return;
    container.innerHTML = LexiRead.Samples.map((s) => {
      const polyCount = (s.vocabulary || []).filter((v) => v.category === 'polysemy').length;
      const cxCount = (s.complexSentences || []).length;
      return `
        <button type="button" class="sample-item" data-sample-id="${esc(s.id)}">
          <div class="sample-title-en">${esc(s.titleEn)}</div>
          <div class="sample-title-zh">${esc(s.titleZh)}</div>
          <div class="sample-meta">${s.wordCount}词 · ${polyCount}熟词生义 · ${cxCount}长难句</div>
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
        <img src="${p.dataUrl}" alt="第 ${idx + 1} 页教材照片" data-photo-preview="${idx}" title="点击放大检查清晰度" />
        <div class="photo-thumb-bar">
          <span>P${idx + 1}</span>
          <div class="photo-thumb-actions">
            <button type="button" class="photo-mini-btn ${p.enhanced ? 'active' : ''}" data-photo-action="enhance" data-photo-idx="${idx}" title="扫描文档增白锐化">增</button>
            <button type="button" class="photo-mini-btn" data-photo-action="rotate" data-photo-idx="${idx}" title="顺时针旋转 90°">↻</button>
            ${idx > 0 ? `<button type="button" class="photo-mini-btn" data-photo-action="left" data-photo-idx="${idx}" title="前移">←</button>` : ''}
            ${idx < photos.length - 1 ? `<button type="button" class="photo-mini-btn" data-photo-action="right" data-photo-idx="${idx}" title="后移">→</button>` : ''}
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

    const polyCount = (article.vocabulary || []).filter((v) => v.category === 'polysemy').length;
    badgesEl.innerHTML = `
      <span class="meta-pill">${esc(article.engine || '精读')}</span>
      <span class="meta-pill">${article.wordCount || 0}词 · ${(article.paragraphs || []).length}段</span>
      <span class="meta-pill">${polyCount}熟词生义 · ${(article.complexSentences || []).length}长难句</span>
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
    const vocabList = article.vocabulary || [];
    const vocabMap = buildVocabLookup(vocabList);
    const phraseItems = vocabList
      .filter((v) => v.category === 'phrase' && (v.word || '').includes(' '))
      .sort((a, b) => (b.word || '').length - (a.word || '').length);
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
              prefix += `<button type="button" class="inline-tag tag-key" data-open-key="${keyIdx}" title="${esc(article.keySentences[keyIdx].reason || '点击查看中心句解析')}">${esc(roleText)}</button>`;
            }
            if (cxIdx !== -1) {
              prefix += `<button type="button" class="inline-tag tag-complex" data-open-complex="${cxIdx}" title="查看长难句 ${cxIdx + 1} 拆解">难${cxIdx + 1}</button>`;
            }

            const innerTokens = annotateSentenceTokens(sent, vocabMap, phraseItems);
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
              <button type="button" class="para-speak-btn" data-speak-para="${pIdx}" title="朗读本段英文">朗读</button>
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
        <span class="tech-name">${esc(t.name)}</span>
        <p class="tech-desc">${esc(t.desc)}</p>
      </div>
    `
      )
      .join('');

    const stepLabels = ['1 主干', '2 成分', '3 语序', '4 译文', '5 技巧'];
    const draftKey = `${article.id || 'art'}::${item.id || idx}`;
    const savedDraft = (LexiRead.State.translationDrafts && LexiRead.State.translationDrafts[draftKey]) || '';

    stageEl.innerHTML = `
      <div class="sent-card-header">
        <div class="sent-difficulty-row">
          <strong>难句 ${idx + 1}/${list.length}</strong>
          <span>P${(item.paragraphIndex || 0) + 1} · ${esc(item.difficulty || '')}</span>
        </div>
        <div style="display:flex;gap:5px;">
          <button type="button" class="btn btn-ghost btn-xs" data-ai-explain-complex="${idx}" title="使用已配置的 AI 模型深度精讲此句">AI 细讲</button>
          <button type="button" class="btn btn-ghost btn-xs" data-locate-complex="${idx}">定位</button>
          <button type="button" class="btn btn-ghost btn-xs" data-speak-text="${esc(item.en)}">朗读</button>
        </div>
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px;">${grammarTagsHtml}</div>

      <div class="sent-original-box">${segmentsHtml}</div>
      <div class="syntax-legend">${legendHtml}</div>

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
          ${mode === 'guided' ? '展开全部' : '逐步引导'}
        </button>
      </div>

      <div class="step-cards">
        <div class="step-card ${curStep < 1 ? 'locked' : ''}">
          <div class="step-card-head">
            <span>1. 句子主干</span>
          </div>
          <div class="step-card-body">
            <div class="skeleton-box">
              <div class="skeleton-en">${esc((item.skeleton && item.skeleton.en) || item.en)}</div>
              <div class="skeleton-zh">${esc((item.skeleton && item.skeleton.zh) || '')}</div>
            </div>
            <div class="skeleton-parts">
              ${item.skeleton && item.skeleton.subject ? `<span class="skel-chip"><strong style="color:var(--syn-subj)">主</strong>${esc(item.skeleton.subject)}</span>` : ''}
              ${item.skeleton && item.skeleton.verb ? `<span class="skel-chip"><strong style="color:var(--syn-verb)">谓</strong>${esc(item.skeleton.verb)}</span>` : ''}
              ${item.skeleton && item.skeleton.object ? `<span class="skel-chip"><strong style="color:var(--syn-obj)">宾/表</strong>${esc(item.skeleton.object)}</span>` : ''}
            </div>
          </div>
        </div>

        <div class="step-card ${curStep < 2 ? 'locked' : ''}">
          <div class="step-card-head">
            <span>2. 成分与从句拆解</span>
          </div>
          <div class="step-card-body">
            <div class="clause-list">${clausesHtml}</div>
          </div>
        </div>

        <div class="step-card ${curStep < 3 ? 'locked' : ''}">
          <div class="step-card-head">
            <span>3. 语序重组</span>
          </div>
          <div class="step-card-body">
            <div class="reorder-flow">${reorderHtml || '<p>按主干与修饰逻辑顺译即可。</p>'}</div>
          </div>
        </div>

        <div class="step-card ${curStep < 4 ? 'locked' : ''}">
          <div class="step-card-head">
            <span>4. 直译 vs 精译</span>
          </div>
          <div class="step-card-body">
            <div class="translation-compare">
              <div class="trans-box literal">
                <div class="trans-label">直译 / 词义参考</div>
                <div>${esc(item.literalZh || '')}</div>
              </div>
              <div class="trans-box polished">
                <div class="trans-label">参考精译</div>
                <div>${esc(item.polishedZh || '')}</div>
              </div>
            </div>
            <details class="trans-practice-box" ${savedDraft ? 'open' : ''}>
              <summary>自己试译对比${savedDraft ? '（已自动保存草稿）' : ''}</summary>
              <textarea rows="2" data-draft-key="${esc(draftKey)}" placeholder="输入你的中文译文（自动保存在本机）…">${esc(savedDraft)}</textarea>
            </details>
          </div>
        </div>

        <div class="step-card ${curStep < 5 ? 'locked' : ''}">
          <div class="step-card-head">
            <span>5. 翻译技巧</span>
          </div>
          <div class="step-card-body">
            <div class="tech-list">${techHtml || '<p>结合语境灵活断句，避免英文长定语堆砌。</p>'}</div>
          </div>
        </div>
      </div>

      ${
        mode === 'guided' && curStep < 5
          ? `<div class="step-next-row">
               <button type="button" class="btn btn-primary btn-xs" id="btn-next-step">下一步：${stepLabels[curStep]} →</button>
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
      phrase: all.filter((v) => v.category === 'phrase').length,
      cet4: all.filter((v) => v.category === 'cet4').length,
      cet6: all.filter((v) => v.category === 'cet6').length,
      rare: all.filter((v) => v.category === 'rare').length
    };

    const curFilter = LexiRead.State.vocabFilter;
    const filters = [
      { id: 'all', label: `全部 ${counts.all}` },
      { id: 'polysemy', label: `熟词生义 ${counts.polysemy}` },
      ...(counts.phrase > 0 ? [{ id: 'phrase', label: `短语 ${counts.phrase}` }] : []),
      { id: 'cet4', label: `四级 ${counts.cet4}` },
      { id: 'cet6', label: `六级 ${counts.cet6}` },
      { id: 'rare', label: `生僻/术语 ${counts.rare}` }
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
                     <div class="poly-row-common"><span class="poly-common">常见熟义：${esc(v.commonMeaning || '日常含义')}</span></div>
                     <div class="poly-row-unfamiliar"><span class="poly-arrow">→</span><span class="poly-unfamiliar">本文生义：${esc(v.meaning)}</span></div>
                   </div>`
                : `<div class="vocab-meaning">${esc(v.meaning)}</div>`
            }

            ${v.tip ? `<div class="vocab-tip">${esc(v.tip)}</div>` : ''}
            ${v.context ? `<div class="vocab-context">“${esc(v.context)}”</div>` : ''}

            <div class="vocab-card-foot">
              <span>${v.lemma && v.lemma !== v.word.toLowerCase() ? `原型：${esc(v.lemma)}` : ''}</span>
              <div style="display:flex;gap:8px;">
                <button type="button" class="btn-link" data-speak-text="${esc(v.word)}">发音</button>
                <button type="button" class="btn-link" data-locate-vocab="${v._idx}">定位</button>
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
      <div class="key-sent-card" id="key-sent-card-${idx}">
        <div class="key-sent-head">
          <span class="key-role-pill">${esc(k.role || `P${(k.paragraphIndex || 0) + 1} 中心句`)}</span>
          <div style="display:flex;gap:8px;">
            <button type="button" class="btn-link" data-speak-text="${esc(k.en)}">朗读</button>
            <button type="button" class="btn-link" data-locate-key="${idx}">定位</button>
          </div>
        </div>
        <div class="key-sent-en">${esc(k.en)}</div>
        ${k.zh ? `<div class="key-sent-zh">${esc(k.zh)}</div>` : ''}
        ${k.reason ? `<div class="key-sent-why">${esc(k.reason)}</div>` : ''}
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
               <div class="poly-row-common"><span class="poly-common">常见义：${esc(vocabItem.commonMeaning || '熟义')}</span></div>
               <div class="poly-row-unfamiliar"><span class="poly-arrow">→</span><span class="poly-unfamiliar">本文生义：${esc(vocabItem.meaning)}</span></div>
             </div>`
          : `<div style="font-size:0.9rem;margin-bottom:6px;"><em>${esc(vocabItem.pos || '')}</em> ${esc(vocabItem.meaning)}</div>`
      }
      ${vocabItem.tip ? `<div style="font-size:0.8rem;color:var(--ink-secondary);margin-bottom:6px;">${esc(vocabItem.tip)}</div>` : ''}
      <div style="display:flex;gap:8px;margin-top:8px;">
        <button type="button" class="btn btn-secondary btn-xs" data-speak-text="${esc(vocabItem.word)}">发音</button>
        ${typeof vocabItem._idx === 'number' ? `<button type="button" class="btn btn-primary btn-xs" data-open-vocab-card="${vocabItem._idx}">在词表查看</button>` : ''}
      </div>
    `;

    pop.hidden = false;
    const popW = Math.min(pop.offsetWidth || 320, window.innerWidth - 24);
    const popH = pop.offsetHeight || 170;
    let left = window.innerWidth <= 520 ? Math.round((window.innerWidth - popW) / 2) : anchorRect.left;
    let top = anchorRect.bottom + 8;

    if (left + popW > window.innerWidth - 12) left = window.innerWidth - popW - 12;
    if (left < 12) left = 12;
    if (top + popH > window.innerHeight - 12 && anchorRect.top > popH + 64) {
      top = anchorRect.top - popH - 8;
    }
    top = Math.max(56, Math.min(top, window.innerHeight - popH - 12));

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
    let cards = cat === 'all' ? pool.slice() : pool.filter((v) => v.category === cat);
    if (LexiRead.State.flashcardOnlyUnmastered) {
      cards = cards.filter((v) => !LexiRead.State.flashcardKnown.has(`${v.category}_${v.word}`));
    }
    if (LexiRead.State.flashcardOrderSeed > 0 && cards.length > 1) {
      let seed = LexiRead.State.flashcardOrderSeed;
      for (let i = cards.length - 1; i > 0; i--) {
        seed = (seed * 1664525 + 1013904223) >>> 0;
        const j = seed % (i + 1);
        const tmp = cards[i];
        cards[i] = cards[j];
        cards[j] = tmp;
      }
    }

    if (!cards.length) {
      stage.innerHTML = `
        <div class="empty-state">
          <p>${LexiRead.State.flashcardOnlyUnmastered ? '当前分类词汇已全部掌握！可关闭「仅未掌握」重温全部词卡。' : '当前分类暂无词卡，请切换分类或先打开一篇课文。'}</p>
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
        <span class="fc-progress-left">卡片 ${LexiRead.State.flashcardIndex + 1}/${cards.length} · ${esc(card.sourceTitle || (sourceArticle && sourceArticle.titleEn) || '')}</span>
        <span class="fc-progress-right">已掌握 ${LexiRead.State.flashcardKnown.size} 词</span>
      </div>

      <div class="fc-card" id="fc-card-surface" title="点击翻转">
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span class="cat-badge ${meta.cls}">${meta.label}</span>
            <button type="button" class="btn btn-ghost btn-xs" data-speak-text="${esc(card.word)}">发音</button>
          </div>
          <div class="fc-card-word">${esc(card.word)} ${card.ipa ? `<span class="vocab-ipa" style="font-size:0.9rem;">${esc(card.ipa)}</span>` : ''}</div>
          ${
            isPoly
              ? `<div style="font-size:0.82rem;color:var(--poly-text);font-weight:600;">熟词生义：注意非「${esc(card.commonMeaning || '常见义')}」</div>`
              : ''
          }
          ${safeCtx ? `<div class="fc-card-context">${safeCtx}</div>` : ''}
        </div>

        ${
          flipped
            ? `<div class="fc-answer-panel">
                 ${
                   isPoly
                     ? `<div class="polysemy-contrast">
                          <div class="poly-row-common"><span class="poly-common">常见：${esc(card.commonMeaning || '')}</span></div>
                          <div class="poly-row-unfamiliar"><span class="poly-arrow">→</span><span class="poly-unfamiliar">本文：${esc(card.meaning)}</span></div>
                        </div>`
                     : `<div style="font-size:0.98rem;font-weight:700;margin-bottom:4px;"><em>${esc(card.pos || '')}</em> ${esc(card.meaning)}</div>`
                 }
                 ${card.tip ? `<div style="font-size:0.82rem;color:var(--ink-secondary);">${esc(card.tip)}</div>` : ''}
               </div>`
            : `<div style="text-align:center;color:var(--ink-muted);font-size:0.8rem;padding-top:8px;">点击查看释义</div>`
        }
      </div>

      <div class="fc-controls">
        <button type="button" class="btn btn-secondary btn-sm" data-fc-action="prev">← 上一词</button>
        <button type="button" class="btn btn-primary btn-sm" data-fc-action="flip">${flipped ? '隐藏答案' : '显示答案'}</button>
        <button type="button" class="btn btn-ghost btn-sm" data-fc-action="known" data-fc-key="${esc(cardKey)}">${isKnown ? '已掌握' : '标记掌握'}</button>
        <button type="button" class="btn btn-secondary btn-sm" data-fc-action="next">下一词 →</button>
      </div>
      <div style="text-align:center;margin-top:8px;font-size:0.74rem;color:var(--ink-muted);">快捷键：空格翻转 · ←/→ 切换 · K 标记掌握</div>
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
          <p>${q ? '未搜索到匹配的课文' : '课文库为空，分析课文后将自动保存在本地。'}</p>
          <button type="button" class="btn btn-primary btn-sm" data-goto="studio">去上传课文</button>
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
              <div style="font-size:0.75rem;color:var(--ink-muted);margin-bottom:8px;">
                ${a.wordCount || 0}词 · ${polyN}熟词生义 · ${cxN}长难句
              </div>
              <div class="lib-card-foot">
                <button type="button" class="btn btn-primary btn-xs" data-lib-open="${esc(a.id)}">打开</button>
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
      ['phrase', '🔗 高频短语搭配'],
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

  function exportVocabCsv(article) {
    if (!article || !article.vocabulary || !article.vocabulary.length) return '';
    const csvCell = (val) => `"${String(val == null ? '' : val).replace(/"/g, '""')}"`;
    const rows = [
      ['Word/Phrase', 'IPA', 'POS', 'Category', 'Common Meaning', 'Contextual Meaning', 'Tip', 'Context']
        .map(csvCell)
        .join(',')
    ];
    (article.vocabulary || []).forEach((v) => {
      const catLabel = (CAT_META[v.category] && CAT_META[v.category].label) || v.category;
      rows.push(
        [v.word, v.ipa || '', v.pos || '', catLabel, v.commonMeaning || '', v.meaning || '', v.tip || '', v.context || '']
          .map(csvCell)
          .join(',')
      );
    });
    return '\uFEFF' + rows.join('\r\n');
  }

  LexiRead.Renderer = {
    renderRecentResumeBar,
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
    exportArticleMarkdown,
    exportVocabCsv
  };
})();
