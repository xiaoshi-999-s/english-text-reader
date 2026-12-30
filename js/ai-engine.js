/* ============================================================================
   Google Gemini Native Multimodal Engine + OpenAI-Compatible Custom AI Engine
   ============================================================================ */
(function () {
  'use strict';

  const LexiRead = (window.LexiRead = window.LexiRead || {});

  const LEVEL_DESC_MAP = {
    cet: '大学英语教材与四六级（CET-4 / CET-6）精读标准',
    kaoyan: '考研英语一/二与学术英文文献深度精读标准',
    gaokao: '高中英语进阶与新概念三/四册精读标准'
  };

  function buildAnalysisPrompt(options) {
    const opts = options || {};
    const levelDesc = LEVEL_DESC_MAP[opts.level || 'cet'] || LEVEL_DESC_MAP.cet;
    const customFocus = (opts.customFocus || '').trim();
    const titleHint = (opts.title || '').trim();
    const hasImages = Boolean(opts.photos && opts.photos.length > 0);
    const hasText = Boolean(opts.text && opts.text.trim().length > 0);

    return `你是一位顶尖的中国高校英语精读名师、语言学教授与英汉翻译专家。
请根据用户提供的${hasImages ? '英语教材课文照片（可能包含多页，请按页码顺序完整准确地还原英文原文，忽略页眉页脚页码与手写涂鸦）' : '英语教材课文文本'}，按照【${levelDesc}】进行系统、严谨、可直接用于学习的精读解读。
${titleHint ? `用户给出的标题参考：${titleHint}\n` : ''}${customFocus ? `用户特别要求：${customFocus}\n` : ''}
你必须严格输出**纯 JSON 对象**（不要输出任何 Markdown 解释文字），JSON 结构必须严格遵循以下字段规范：

{
  "titleEn": "英文课文标题（若图中无标题请凝练一个准确英文标题）",
  "titleZh": "对应的地道中文标题",
  "level": "难度标签，如 CET-4/6 大学精读",
  "summaryEn": "2-4 句地道精准的英文核心大意（Core Main Idea）",
  "summaryZh": "与英文大意对应的流畅中文核心大意提炼",
  "paragraphs": [
    {
      "index": 0,
      "role": "P1 · 一句话概括该段在全文中的结构功能（如：开篇点题 / 深入剖析机制 / 案例论证 / 提出对策与升华）",
      "en": "该段完整准确的英文原文（单段纯文本，句子间保留正常空格）",
      "zh": "该段信达雅的完整中文参考译文"
    }
  ],
  "keySentences": [
    {
      "paragraphIndex": 0,
      "role": "段落中心句 / 全文主旨句 / 转折关键句 / 总结句",
      "en": "必须与 paragraphs[paragraphIndex].en 中逐字一致的英文原句",
      "zh": "该关键句的精准中文翻译",
      "reason": "1-2 句说明为什么它是本段中心句或影响全文理解的关键句"
    }
  ],
  "vocabulary": [
    {
      "word": "文中出现的原词形（精确匹配英文原文）",
      "lemma": "词典原型（小写）",
      "ipa": "/音标/",
      "pos": "词性，如 v. / n. / adj.",
      "category": "必须是以下五个枚举值之一：polysemy（熟词生义） | phrase（高价值固定搭配/短语） | cet4（四级核心词） | cet6（六级进阶词） | rare（生僻词或专业术语）",
      "commonMeaning": "仅当 category 为 polysemy 时必填：学习者最熟悉的常见含义（如：天气；地址；小说）",
      "meaning": "该词在【本文具体语境】下的精准中文释义（若为术语请标明领域，如 [神经科学术语] ...）",
      "tip": "当 category 为 polysemy 时重点说明为什么在这里不能按常见熟义理解、固定搭配及辨析要点；其他词可简写用法或留空",
      "context": "该词在原文中出现的短语或所在句片段"
    }
  ],
  "complexSentences": [
    {
      "id": "cs1",
      "paragraphIndex": 0,
      "difficulty": "如：高难 · 34 词",
      "grammarTags": ["如：非限制性定语从句", "现在分词作结果状语", "熟词生义"],
      "en": "必须与 paragraphs[paragraphIndex].en 中逐字一致的英文长难句或影响理解的关键句",
      "segments": [
        {
          "text": "连续切分原句的文本片段（把 segments 中所有 text 拼接起来必须尽量还原整句 en，保留空格）",
          "role": "必须是以下枚举值之一：subject | verb | object | attributive | adverbial | nonfinite | parenthetical",
          "label": "该成分的简明中文语法标签（如：主句主语 / 定语从句 / 状语从句 / 插入语 / 非谓语短语）"
        }
      ],
      "skeleton": {
        "en": "剥离全部修饰与从句后提炼出的英文核心主干句",
        "zh": "核心主干的极简中文大意",
        "subject": "主语英文（中文）",
        "verb": "谓语英文（中文）",
        "object": "宾语或表语英文（中文）"
      },
      "clauses": [
        {
          "role": "attributive | adverbial | nonfinite | parenthetical | object | subject",
          "label": "① 修饰成分/从句名称（如：which 引导非限制性定语从句；若含关键指代词 it/this/which/they 请同时标明指代前文哪个概念）",
          "target": "修饰对象、指代消解或在句中充当的语法作用",
          "en": "该从句或短语的英文原文",
          "zh": "该从句或短语的局部中文语义"
        }
      ],
      "reorderSteps": [
        "一步步教学生如何将英文语序重组为中文语序的步骤 1",
        "步骤 2",
        "步骤 3"
      ],
      "literalZh": "保留英文结构顺序的分块直译（帮助学生看清翻译腔的来源）",
      "polishedZh": "符合汉语表达习惯的润色精译",
      "techniques": [
        {
          "name": "具体翻译技巧名称（如：定语从句拆译法 / 语序倒置法 / 词性转换法 / 被动转主动 / 增译法 / 熟词生义排雷）",
          "desc": "结合本句具体词语示范该翻译技巧是怎么用出来的，让学生举一反三"
        }
      ]
    }
  ]
}

严格质量要求：
1. keySentences 必须至少覆盖【每一个段落的段落中心句】，并补足转折/总结等影响理解的关键句。
2. vocabulary 必须全面覆盖四类词汇：
   - 务必自主深度排查【熟词生义（polysemy）】，哪怕是很熟悉的词（如 address, weather, novel, channel, rest, yield, discipline, harbor, translate, deliver, passage, warrant, appreciate, employ, compromise 等），只要在本文用了非第一熟义，就一定要标记为 polysemy 并填好 commonMeaning 和 tip！
   - 同时提取文中重要的 cet4（四级词）、cet6（六级词）、rare（生僻词和学科专业术语），总数建议 15–40 个（视篇幅而定）。
3. complexSentences 请精选文中所有真正的长难句与影响理解的关键句（通常 3–8 句），每一句都必须把主干、修饰从句、语序重组、直译对比精译、翻译技巧拆解透彻！
4. 所有 keySentences.en 与 complexSentences.en 必须与 paragraphs 里的英文原文精确对应，方便前端自动高亮定位。
${hasText ? `\n以下是课文英文原文：\n"""\n${opts.text.trim()}\n"""` : '\n请仔细识读附带的教材照片并完成上述完整精读 JSON 输出。'}`;
  }

  function repairTruncatedJson(str) {
    // Sanitize stray control chars inside strings
    let s = str.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, ' ');
    // Strip trailing incomplete key/value fragment after last complete comma or value
    s = s.replace(/,\s*([}\]])/g, '$1');
    try {
      return JSON.parse(s);
    } catch (_) {}

    // Balanced brace/bracket auto-closer for truncated long LLM outputs
    let inStr = false;
    let escNext = false;
    const stack = [];
    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      if (escNext) {
        escNext = false;
        continue;
      }
      if (ch === '\\' && inStr) {
        escNext = true;
        continue;
      }
      if (ch === '"') {
        inStr = !inStr;
        continue;
      }
      if (!inStr) {
        if (ch === '{') stack.push('}');
        else if (ch === '[') stack.push(']');
        else if ((ch === '}' || ch === ']') && stack.length && stack[stack.length - 1] === ch) {
          stack.pop();
        }
      }
    }
    let candidate = s;
    if (inStr) candidate += '"';
    candidate = candidate.replace(/,\s*$/, '');
    while (stack.length) candidate += stack.pop();
    candidate = candidate.replace(/,\s*([}\]])/g, '$1');
    return JSON.parse(candidate);
  }

  function extractJsonString(rawText) {
    if (!rawText) throw new Error('模型返回内容为空，请重试。');
    let text = String(rawText).trim();

    const fenceMatch = text.match(/```(?:json)?\s*([\s\S]*?)```/i);
    if (fenceMatch) {
      text = fenceMatch[1].trim();
    }

    const firstBrace = text.indexOf('{');
    if (firstBrace === -1) {
      throw new Error('模型未返回有效的 JSON 格式，请检查所选模型或重试。');
    }
    const lastBrace = text.lastIndexOf('}');
    const sliced = lastBrace > firstBrace ? text.slice(firstBrace, lastBrace + 1) : text.slice(firstBrace);

    try {
      return JSON.parse(sliced);
    } catch (e1) {
      try {
        return repairTruncatedJson(sliced);
      } catch (_) {
        throw new Error(`解析模型 JSON 结果失败（可能是长文章输出被截断，建议分页上传或换用 gemini-2.5-flash）：${e1.message}`);
      }
    }
  }

  function normalizeAnalysisResult(data, meta) {
    if (!data || typeof data !== 'object') {
      throw new Error('模型返回数据结构异常');
    }

    const paragraphs = Array.isArray(data.paragraphs)
      ? data.paragraphs
          .filter((p) => p && (p.en || p.text))
          .map((p, idx) => ({
            index: typeof p.index === 'number' ? p.index : idx,
            role: p.role || `P${idx + 1} · 段落精读`,
            en: String(p.en || p.text || '').trim(),
            zh: String(p.zh || p.translation || '').trim()
          }))
      : [];

    if (!paragraphs.length) {
      throw new Error('未能从图片/文本中提取出有效英文段落，请确认照片清晰且包含英文课文。');
    }

    const fullEn = paragraphs.map((p) => p.en).join('\n\n');
    const wc = LexiRead.OfflineEngine ? LexiRead.OfflineEngine.countWords(fullEn) : fullEn.split(/\s+/).length;

    const validCats = new Set(['polysemy', 'phrase', 'cet4', 'cet6', 'rare']);
    const vocabulary = (Array.isArray(data.vocabulary) ? data.vocabulary : [])
      .filter((v) => v && v.word)
      .map((v) => {
        const cat = validCats.has(String(v.category || '').toLowerCase())
          ? String(v.category).toLowerCase()
          : 'cet4';
        return {
          word: String(v.word).trim(),
          lemma: String(v.lemma || v.word).trim().toLowerCase(),
          ipa: String(v.ipa || '').trim(),
          pos: String(v.pos || '').trim(),
          category: cat,
          commonMeaning: String(v.commonMeaning || '').trim(),
          meaning: String(v.meaning || '').trim(),
          tip: String(v.tip || '').trim(),
          context: String(v.context || '').trim()
        };
      });

    const keySentences = (Array.isArray(data.keySentences) ? data.keySentences : [])
      .filter((k) => k && k.en)
      .map((k) => ({
        paragraphIndex: typeof k.paragraphIndex === 'number' ? k.paragraphIndex : 0,
        role: String(k.role || '段落中心句').trim(),
        en: String(k.en).trim(),
        zh: String(k.zh || '').trim(),
        reason: String(k.reason || '').trim()
      }));

    const validRoles = new Set(['subject', 'verb', 'object', 'attributive', 'adverbial', 'nonfinite', 'parenthetical']);
    const complexSentences = (Array.isArray(data.complexSentences) ? data.complexSentences : [])
      .filter((c) => c && c.en)
      .map((c, idx) => ({
        id: c.id || `cs_${idx + 1}`,
        paragraphIndex: typeof c.paragraphIndex === 'number' ? c.paragraphIndex : 0,
        difficulty: String(c.difficulty || `长难句 ${idx + 1}`).trim(),
        grammarTags: Array.isArray(c.grammarTags) ? c.grammarTags.map(String) : ['复杂句结构'],
        en: String(c.en).trim(),
        segments:
          Array.isArray(c.segments) && c.segments.length
            ? c.segments.map((s) => ({
                text: String(s.text || ''),
                role: validRoles.has(s.role) ? s.role : 'object',
                label: String(s.label || '')
              }))
            : [{ text: String(c.en), role: 'subject', label: '原句' }],
        skeleton: {
          en: String((c.skeleton && c.skeleton.en) || '').trim(),
          zh: String((c.skeleton && c.skeleton.zh) || '').trim(),
          subject: String((c.skeleton && c.skeleton.subject) || '').trim(),
          verb: String((c.skeleton && c.skeleton.verb) || '').trim(),
          object: String((c.skeleton && c.skeleton.object) || '').trim()
        },
        clauses: Array.isArray(c.clauses)
          ? c.clauses.map((cl) => ({
              role: validRoles.has(cl.role) ? cl.role : 'attributive',
              label: String(cl.label || '修饰成分'),
              target: String(cl.target || ''),
              en: String(cl.en || ''),
              zh: String(cl.zh || '')
            }))
          : [],
        reorderSteps: Array.isArray(c.reorderSteps) ? c.reorderSteps.map(String) : [],
        literalZh: String(c.literalZh || '').trim(),
        polishedZh: String(c.polishedZh || '').trim(),
        techniques: Array.isArray(c.techniques)
          ? c.techniques.map((t) => ({
              name: String(t.name || '翻译技巧'),
              desc: String(t.desc || '')
            }))
          : []
      }));

    return {
      id: LexiRead.uid('art'),
      isSample: false,
      engine: meta.engineLabel,
      engineType: meta.engineType,
      createdAt: Date.now(),
      titleEn: String(data.titleEn || 'English Textbook Passage').trim(),
      titleZh: String(data.titleZh || '英语教材精读笔记').trim(),
      level: String(data.level || '大学英语精读').trim(),
      wordCount: wc,
      readingMinutes: Math.max(1, Math.round(wc / 130)),
      summaryEn: String(data.summaryEn || '').trim(),
      summaryZh: String(data.summaryZh || '').trim(),
      paragraphs,
      keySentences,
      vocabulary,
      complexSentences
    };
  }

  function getGeminiModelId(settings) {
    return settings.geminiModel === 'custom'
      ? (settings.geminiCustomModel || 'gemini-2.5-flash').trim()
      : (settings.geminiModel || 'gemini-2.5-flash').trim();
  }

  function buildGeminiEndpoint(settings, modelId) {
    const rawBase = (settings.geminiBaseUrl || 'https://generativelanguage.googleapis.com').trim().replace(/\/+$/, '');
    const apiKey = (settings.geminiApiKey || '').trim();
    const isGoogleOfficial = /generativelanguage\.googleapis\.com/i.test(rawBase);

    const headers = { 'Content-Type': 'application/json' };
    if (settings.geminiProxyToken && settings.geminiProxyToken.trim()) {
      headers['X-Access-Token'] = settings.geminiProxyToken.trim();
    }
    if (apiKey) {
      headers['x-goog-api-key'] = apiKey;
    }

    let url = `${rawBase}/v1beta/models/${encodeURIComponent(modelId)}:generateContent`;
    if (isGoogleOfficial && apiKey) {
      url += `?key=${encodeURIComponent(apiKey)}`;
    }
    return { url, headers };
  }

  async function callGemini(options, settings, signal, onStep) {
    const modelId = getGeminiModelId(settings);
    const { url, headers } = buildGeminiEndpoint(settings, modelId);

    const hasKey = Boolean((settings.geminiApiKey || '').trim());
    const isCustomProxy = !/generativelanguage\.googleapis\.com/i.test(url);
    if (!hasKey && !isCustomProxy) {
      throw new Error('尚未填写 Google Gemini API Key，请先在「模型与独享配置」中填写，或切换为离线本地引擎。');
    }

    if (onStep) onStep(`正在连接 Google Gemini (${modelId}) 进行多模态深度精读…`);

    const parts = [];
    if (options.photos && options.photos.length) {
      for (const p of options.photos) {
        parts.push({
          inlineData: {
            mimeType: p.mimeType || 'image/jpeg',
            data: p.base64
          }
        });
      }
    }
    parts.push({ text: buildAnalysisPrompt(options) });

    const payload = {
      systemInstruction: {
        parts: [
          {
            text: 'You are an expert Chinese university English reading professor and translation mentor. Output strictly valid JSON following the user schema with zero extra commentary.'
          }
        ]
      },
      contents: [{ role: 'user', parts }],
      generationConfig: {
        temperature: 0.25,
        maxOutputTokens: 16384,
        responseMimeType: 'application/json'
      }
    };

    let resp;
    try {
      resp = await fetch(url, {
        method: 'POST',
        headers,
        body: JSON.stringify(payload),
        signal
      });
    } catch (netErr) {
      if (netErr && netErr.name === 'AbortError') throw new Error('已取消分析');
      throw new Error(
        '无法连接到 Google Gemini 接口（网络受限或代理未开启）。提示：可在设置中填写你的 Cloudflare Worker 独享中转地址，或临时切换为通义千问 Qwen-VL / 智谱 GLM-4V / 纯离线引擎。'
      );
    }

    const respText = await resp.text();
    let jsonResp = null;
    try {
      jsonResp = JSON.parse(respText);
    } catch (_) {}

    if (!resp.ok) {
      const msg = (jsonResp && jsonResp.error && jsonResp.error.message) || respText.slice(0, 260) || `HTTP ${resp.status}`;
      if (resp.status === 401 || resp.status === 403) {
        throw new Error(`认证失败 (${resp.status})：请检查 Gemini API Key 或独享中转口令是否正确。详情：${msg}`);
      }
      if (resp.status === 429) {
        throw new Error(`调用频率或免费额度达到上限 (429)：请稍等片刻再试，或切换其他 Gemini 模型。详情：${msg}`);
      }
      throw new Error(`Gemini 接口返回错误 (${resp.status})：${msg}`);
    }

    const candidate = jsonResp && jsonResp.candidates && jsonResp.candidates[0];
    const outParts = candidate && candidate.content && candidate.content.parts;
    const rawOut = Array.isArray(outParts) ? outParts.map((p) => p.text || '').join('') : '';

    if (onStep) onStep('正在校验结构化精读数据与句法图谱…');
    const parsed = extractJsonString(rawOut);
    return normalizeAnalysisResult(parsed, {
      engineLabel: `✦ Google ${modelId}`,
      engineType: 'gemini'
    });
  }

  async function callOpenAiCompatible(options, settings, signal, onStep) {
    const baseUrl = (settings.openaiBaseUrl || '').trim().replace(/\/+$/, '');
    const model = (settings.openaiModel || '').trim();
    const apiKey = (settings.openaiApiKey || '').trim();
    const supportsVision = Boolean(settings.openaiSupportsVision);

    if (!baseUrl || !model) {
      throw new Error('请先在「模型与独享配置」中填写完整的 Base URL 和模型名称。');
    }

    let finalOptions = Object.assign({}, options);

    // If photos uploaded but selected model is text-only (e.g. DeepSeek), auto-run local OCR first!
    if (options.photos && options.photos.length && !supportsVision) {
      if (onStep) onStep('当前为纯文本模型，正自动用本地离线 OCR 识别照片文字…');
      const ocrText = await LexiRead.OCR.recognizePhotosOffline(options.photos, (msg, pct) => {
        if (onStep) onStep(`本地 OCR 识字中 (${pct}%)：${msg}`);
      });
      if (!ocrText.trim()) {
        throw new Error('离线 OCR 未能识别出清晰英文，请旋转照片或换用支持直接识图的模型（如 Gemini / Qwen-VL / GLM-4V）。');
      }
      finalOptions = Object.assign({}, options, { photos: [], text: ocrText });
    }

    if (onStep) onStep(`正在调用 ${model} 生成深度精读分析…`);

    const promptText = buildAnalysisPrompt(finalOptions);
    let userContent;
    if (finalOptions.photos && finalOptions.photos.length && supportsVision) {
      userContent = [{ type: 'text', text: promptText }];
      for (const p of finalOptions.photos) {
        userContent.push({
          type: 'image_url',
          image_url: { url: p.dataUrl }
        });
      }
    } else {
      userContent = promptText;
    }

    const headers = { 'Content-Type': 'application/json' };
    if (apiKey) headers['Authorization'] = `Bearer ${apiKey}`;

    const body = {
      model,
      temperature: 0.25,
      messages: [
        {
          role: 'system',
          content: 'You are an expert English textbook reading professor and translation mentor. Always output valid strict JSON matching the requested schema.'
        },
        { role: 'user', content: userContent }
      ]
    };

    let resp;
    try {
      resp = await fetch(`${baseUrl}/chat/completions`, {
        method: 'POST',
        headers,
        body: JSON.stringify(body),
        signal
      });
    } catch (netErr) {
      if (netErr && netErr.name === 'AbortError') throw new Error('已取消分析');
      throw new Error(`无法连接到自定义 AI 接口 (${baseUrl})：请检查地址、网络连接或浏览器 CORS 设置（如使用 Ollama 需开启 OLLAMA_ORIGINS=*）。`);
    }

    const respText = await resp.text();
    let jsonResp = null;
    try {
      jsonResp = JSON.parse(respText);
    } catch (_) {}

    if (!resp.ok) {
      const msg = (jsonResp && jsonResp.error && jsonResp.error.message) || respText.slice(0, 260) || `HTTP ${resp.status}`;
      throw new Error(`AI 接口返回错误 (${resp.status})：${msg}`);
    }

    const rawOut =
      (jsonResp && jsonResp.choices && jsonResp.choices[0] && jsonResp.choices[0].message && jsonResp.choices[0].message.content) ||
      '';

    if (onStep) onStep('正在校验结构化精读数据与长难句拆解…');
    const parsed = extractJsonString(rawOut);
    return normalizeAnalysisResult(parsed, {
      engineLabel: `🔌 ${model}`,
      engineType: 'openai'
    });
  }

  async function testConnection(settings) {
    if (settings.engineMode === 'offline') {
      return {
        ok: true,
        message: '✅ 离线本地引擎已就绪（内置四六级、生僻术语、340+ 熟词生义词库与句法拆解引擎，无需联网）。'
      };
    }

    if (settings.engineMode === 'gemini') {
      const modelId = getGeminiModelId(settings);
      const { url, headers } = buildGeminiEndpoint(settings, modelId);
      const resp = await fetch(url, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          contents: [{ role: 'user', parts: [{ text: 'Reply with ONLY the word: OK' }] }],
          generationConfig: { maxOutputTokens: 16 }
        })
      });
      const text = await resp.text();
      if (!resp.ok) {
        let detail = text.slice(0, 180);
        try {
          const j = JSON.parse(text);
          if (j.error && j.error.message) detail = j.error.message;
        } catch (_) {}
        return { ok: false, message: `❌ Gemini 连接失败 (${resp.status})：${detail}` };
      }
      return { ok: true, message: `✅ Google Gemini (${modelId}) 连通成功！可直接拍照上传课文进行多模态深度精读。` };
    }

    // OpenAI compatible test
    const baseUrl = (settings.openaiBaseUrl || '').trim().replace(/\/+$/, '');
    const model = (settings.openaiModel || '').trim();
    const apiKey = (settings.openaiApiKey || '').trim();
    const headers = { 'Content-Type': 'application/json' };
    if (apiKey) headers['Authorization'] = `Bearer ${apiKey}`;

    const resp = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        model,
        max_tokens: 16,
        messages: [{ role: 'user', content: 'Reply with OK' }]
      })
    });
    const text = await resp.text();
    if (!resp.ok) {
      let detail = text.slice(0, 180);
      try {
        const j = JSON.parse(text);
        if (j.error && j.error.message) detail = j.error.message;
      } catch (_) {}
      return { ok: false, message: `❌ 自定义 AI 接口连接失败 (${resp.status})：${detail}` };
    }
    return { ok: true, message: `✅ ${model} 连通成功！可以开始精读分析。` };
  }

  async function analyzeWithAi(options, settings, signal, onStep) {
    if (settings.engineMode === 'gemini') {
      return callGemini(options, settings, signal, onStep);
    }
    if (settings.engineMode === 'openai') {
      return callOpenAiCompatible(options, settings, signal, onStep);
    }
    throw new Error('当前未选择 AI 模式');
  }

  async function explainSingleSentenceWithAi(sentenceEn, contextParagraph, settings) {
    const prompt = `你是一位顶尖中国高校英语语法与英汉翻译名师。请对下面这个英文长难句进行深度 5 步拆解与翻译教学，并严格返回纯 JSON 对象：
{
  "difficulty": "如：高难 · 34 词",
  "grammarTags": ["2-4个核心语法标签"],
  "segments": [{"text": "连续切分原句的片段（拼接还原整句，保留空格）", "role": "subject|verb|object|attributive|adverbial|nonfinite|parenthetical", "label": "中文语法成分标签"}],
  "skeleton": {"en": "剥离修饰后的英文核心主干", "zh": "主干极简中文意思", "subject": "主语", "verb": "谓语", "object": "宾/表语"},
  "clauses": [{"role": "attributive|adverbial|nonfinite|parenthetical|object|subject", "label": "① 修饰成分/从句名称", "target": "修饰对象/语法作用", "en": "英文片段", "zh": "局部中文语义"}],
  "reorderSteps": ["语序重组步骤1", "步骤2", "步骤3"],
  "literalZh": "分块直译（暴露翻译腔对照用）",
  "polishedZh": "地道流畅的润色中文精译",
  "techniques": [{"name": "翻译技巧名", "desc": "结合本句具体词语的教学讲解"}]
}
目标句子："""${sentenceEn}"""
${contextParagraph ? `所在段落上下文："""${contextParagraph}"""` : ''}`;

    let rawOut = '';
    if (settings.engineMode === 'gemini') {
      const modelId = getGeminiModelId(settings);
      const { url, headers } = buildGeminiEndpoint(settings, modelId);
      const resp = await fetch(url, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          contents: [{ role: 'user', parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.2, maxOutputTokens: 4096, responseMimeType: 'application/json' }
        })
      });
      const text = await resp.text();
      if (!resp.ok) throw new Error(`Gemini 精讲单句失败 (${resp.status})`);
      const j = JSON.parse(text);
      const parts = j && j.candidates && j.candidates[0] && j.candidates[0].content && j.candidates[0].content.parts;
      rawOut = Array.isArray(parts) ? parts.map((p) => p.text || '').join('') : '';
    } else if (settings.engineMode === 'openai') {
      const baseUrl = (settings.openaiBaseUrl || '').trim().replace(/\/+$/, '');
      const model = (settings.openaiModel || '').trim();
      const headers = { 'Content-Type': 'application/json' };
      if ((settings.openaiApiKey || '').trim()) headers['Authorization'] = `Bearer ${settings.openaiApiKey.trim()}`;
      const resp = await fetch(`${baseUrl}/chat/completions`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          model,
          temperature: 0.2,
          messages: [
            { role: 'system', content: 'Output strictly valid JSON matching the requested schema.' },
            { role: 'user', content: prompt }
          ]
        })
      });
      const text = await resp.text();
      if (!resp.ok) throw new Error(`AI 精讲单句失败 (${resp.status})`);
      const j = JSON.parse(text);
      rawOut = (j && j.choices && j.choices[0] && j.choices[0].message && j.choices[0].message.content) || '';
    } else {
      throw new Error('请先在右上角配置 Google Gemini 或其他 AI 模型');
    }

    const data = extractJsonString(rawOut);
    const validRoles = new Set(['subject', 'verb', 'object', 'attributive', 'adverbial', 'nonfinite', 'parenthetical']);
    return {
      difficulty: String(data.difficulty || 'AI 深度拆解').trim(),
      grammarTags: Array.isArray(data.grammarTags) ? data.grammarTags.map(String) : ['复杂句结构'],
      segments:
        Array.isArray(data.segments) && data.segments.length
          ? data.segments.map((s) => ({
              text: String(s.text || ''),
              role: validRoles.has(s.role) ? s.role : 'object',
              label: String(s.label || '')
            }))
          : [{ text: sentenceEn, role: 'subject', label: '原句' }],
      skeleton: {
        en: String((data.skeleton && data.skeleton.en) || '').trim(),
        zh: String((data.skeleton && data.skeleton.zh) || '').trim(),
        subject: String((data.skeleton && data.skeleton.subject) || '').trim(),
        verb: String((data.skeleton && data.skeleton.verb) || '').trim(),
        object: String((data.skeleton && data.skeleton.object) || '').trim()
      },
      clauses: Array.isArray(data.clauses) ? data.clauses : [],
      reorderSteps: Array.isArray(data.reorderSteps) ? data.reorderSteps.map(String) : [],
      literalZh: String(data.literalZh || '').trim(),
      polishedZh: String(data.polishedZh || '').trim(),
      techniques: Array.isArray(data.techniques) ? data.techniques : []
    };
  }

  LexiRead.AiEngine = {
    analyzeWithAi,
    explainSingleSentenceWithAi,
    testConnection,
    getGeminiModelId
  };
})();
