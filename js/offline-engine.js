/* ============================================================================
   Pure Offline Local English Textbook Analysis Engine
   - Zero network / Zero API key required
   - Paragraph & Sentence Splitter + Topic Sentence Ranker
   - Morphological Lemmatizer + CET-4 / CET-6 / Rare / 180+ 熟词生义 Matcher
   - Rule-Based Long & Complex Sentence 5-Step Syntactic Deconstructor
   ============================================================================ */
(function () {
  'use strict';

  const LexiRead = (window.LexiRead = window.LexiRead || {});

  const STOP_WORDS = new Set(
    'a an the and or but if while as at by for with about against between into through during before after above below to from up down in out on off over under again further then once here there when where why how all any both each few more most other some such no nor not only own same so than too very can will just should now is am are was were be been being have has had having do does did doing would could might must shall of that this these those it its they them their we us our you your he him his she her who whom whose which what'.split(
      ' '
    )
  );

  const IRREGULAR_LEMMAS = {
    arose: 'arise', arisen: 'arise', became: 'become', began: 'begin', begun: 'begin',
    bore: 'bear', borne: 'bear', born: 'bear', bound: 'bind', broke: 'break', broken: 'break',
    brought: 'bring', built: 'build', caught: 'catch', chose: 'choose', chosen: 'choose',
    clung: 'cling', came: 'come', dealt: 'deal', drew: 'draw', drawn: 'draw', driven: 'drive',
    drove: 'drive', fell: 'fall', fallen: 'fall', fed: 'feed', felt: 'feel', fled: 'flee',
    fought: 'fight', found: 'find', froze: 'freeze', frozen: 'freeze', gave: 'give', given: 'give',
    grew: 'grow', grown: 'grow', held: 'hold', kept: 'keep', knew: 'know', known: 'know',
    laid: 'lay', led: 'lead', left: 'leave', lent: 'lend', lost: 'lose', made: 'make',
    meant: 'mean', met: 'meet', overcame: 'overcome', paid: 'pay', proven: 'prove',
    ran: 'run', rose: 'rise', risen: 'rise', said: 'say', saw: 'see', seen: 'see',
    sought: 'seek', sold: 'sell', sent: 'send', shook: 'shake', shaken: 'shake',
    shrank: 'shrink', shrunk: 'shrink', sang: 'sing', sung: 'sing', sank: 'sink', sunk: 'sink',
    sat: 'sit', slept: 'sleep', slid: 'slide', spoke: 'speak', spoken: 'speak',
    spent: 'spend', spun: 'spin', sprang: 'spring', sprung: 'spring', stood: 'stand',
    stole: 'steal', stolen: 'steal', struck: 'strike', stricken: 'strike', strove: 'strive',
    striven: 'strive', swore: 'swear', sworn: 'swear', swept: 'sweep', swollen: 'swell',
    took: 'take', taken: 'take', taught: 'teach', tore: 'tear', torn: 'tear', told: 'tell',
    thought: 'think', threw: 'throw', thrown: 'throw', underwent: 'undergo', undergone: 'undergo',
    understood: 'understand', undertook: 'undertake', undertaken: 'undertake',
    wore: 'wear', worn: 'wear', wove: 'weave', woven: 'weave', withdrew: 'withdraw',
    withdrawn: 'withdraw', withheld: 'withhold', withstood: 'withstand', won: 'win',
    wound: 'wind', wrote: 'write', written: 'write',
    criteria: 'criterion', phenomena: 'phenomenon', analyses: 'analysis', crises: 'crisis',
    theses: 'thesis', hypotheses: 'hypothesis', indices: 'index', media: 'medium',
    stimuli: 'stimulus', strata: 'stratum', alumni: 'alumnus', matrices: 'matrix'
  };

  function getCandidateLemmas(rawWord) {
    const w = rawWord.toLowerCase().replace(/^[^a-z]+|[^a-z]+$/g, '');
    if (!w || w.length < 2) return [];
    const list = [w];
    if (IRREGULAR_LEMMAS[w]) list.push(IRREGULAR_LEMMAS[w]);

    if (w.endsWith('ies') && w.length > 4) list.push(w.slice(0, -3) + 'y');
    if (w.endsWith('ied') && w.length > 4) list.push(w.slice(0, -3) + 'y');
    if (w.endsWith('ves') && w.length > 4) {
      list.push(w.slice(0, -3) + 'f');
      list.push(w.slice(0, -3) + 'fe');
    }
    if (w.endsWith('es') && w.length > 3) {
      list.push(w.slice(0, -2));
      list.push(w.slice(0, -1));
    }
    if (w.endsWith('s') && !w.endsWith('ss') && w.length > 3) list.push(w.slice(0, -1));
    if (w.endsWith('ing') && w.length > 5) {
      const stem = w.slice(0, -3);
      list.push(stem);
      list.push(stem + 'e');
      if (stem.length >= 2 && stem[stem.length - 1] === stem[stem.length - 2]) {
        list.push(stem.slice(0, -1));
      }
    }
    if (w.endsWith('ed') && w.length > 4) {
      const stem = w.slice(0, -2);
      list.push(stem);
      list.push(stem + 'e');
      if (stem.length >= 2 && stem[stem.length - 1] === stem[stem.length - 2]) {
        list.push(stem.slice(0, -1));
      }
    }
    if (w.endsWith('ly') && w.length > 5) {
      list.push(w.slice(0, -2));
      if (w.endsWith('ily')) list.push(w.slice(0, -3) + 'y');
    }
    if (w.endsWith('er') && w.length > 4) {
      list.push(w.slice(0, -2));
      list.push(w.slice(0, -1));
    }
    if (w.endsWith('est') && w.length > 5) {
      list.push(w.slice(0, -3));
      list.push(w.slice(0, -2));
    }
    if (w.endsWith('tion') && w.length > 6) {
      list.push(w.slice(0, -3) + 'e');
      list.push(w.slice(0, -4) + 'te');
    }
    if (w.endsWith('ment') && w.length > 6) list.push(w.slice(0, -4));
    if (w.endsWith('ness') && w.length > 6) {
      list.push(w.slice(0, -4));
      if (w.endsWith('iness')) list.push(w.slice(0, -5) + 'y');
    }
    return Array.from(new Set(list));
  }

  /**
   * Robust English sentence splitter that respects abbreviations & decimals
   */
  function splitSentences(text) {
    if (!text) return [];
    const ABBR = /(?:Mr|Mrs|Ms|Dr|Prof|Sr|Jr|St|vs|etc|e\.g|i\.e|Fig|No|Vol|pp|U\.S|U\.K|al)\.$/;
    const tokens = text.split(/(\s+)/);
    const sentences = [];
    let buf = '';

    for (let i = 0; i < tokens.length; i++) {
      const tok = tokens[i];
      buf += tok;
      const trimmed = buf.trim();
      if (/[.!?]["'”’\])]*$/.test(trimmed) && !ABBR.test(trimmed)) {
        // Look ahead to verify next non-space token starts with capital / quote / number or end of para
        let nextWord = '';
        for (let j = i + 1; j < tokens.length; j++) {
          if (tokens[j].trim()) {
            nextWord = tokens[j].trim();
            break;
          }
        }
        if (!nextWord || /^[A-Z0-9"“‘'(\[]/.test(nextWord)) {
          sentences.push(trimmed);
          buf = '';
        }
      }
    }
    if (buf.trim()) sentences.push(buf.trim());
    return sentences;
  }

  function countWords(text) {
    const m = String(text || '').match(/[A-Za-z][A-Za-z'-]*/g);
    return m ? m.length : 0;
  }

  /**
   * Compute TF word weights for topic sentence & summary extraction
   */
  function buildWordScores(paragraphs) {
    const freq = new Map();
    for (const p of paragraphs) {
      const words = (p.match(/[A-Za-z]{3,}/g) || []).map((w) => w.toLowerCase());
      for (const w of words) {
        if (STOP_WORDS.has(w)) continue;
        freq.set(w, (freq.get(w) || 0) + 1);
      }
    }
    return freq;
  }

  function scoreSentenceForTopic(sent, idxInPara, totalInPara, paraIndex, totalParas, wordScores) {
    const words = (sent.match(/[A-Za-z]{3,}/g) || []).map((w) => w.toLowerCase());
    if (words.length < 6) return -1;

    let keywordSum = 0;
    for (const w of words) {
      if (!STOP_WORDS.has(w)) keywordSum += wordScores.get(w) || 0;
    }
    let score = keywordSum / Math.sqrt(words.length + 4);

    // Textbook paragraph topic sentence position priors
    if (idxInPara === 0) score *= 1.48;
    else if (idxInPara === totalInPara - 1 && totalInPara >= 3) score *= 1.2;
    else if (idxInPara === 1 && totalInPara >= 3) score *= 1.08;

    // Discourse pivot & thesis markers
    if (/^(However|Yet|Nevertheless|Therefore|Thus|Consequently|Crucially|Ultimately|In essence|In conclusion|Rather|What truly|In fact|Indeed)\b/i.test(sent)) {
      score *= 1.32;
    }
    if (/\b(argues?|demonstrates?|reveals?|suggests?|means?|essential|crucial|fundamental|therefore|however|yet)\b/i.test(sent)) {
      score *= 1.15;
    }
    // Intro thesis & conclusion boost
    if (paraIndex === 0 && (idxInPara === 0 || idxInPara === totalInPara - 1)) score *= 1.12;
    if (paraIndex === totalParas - 1 && (idxInPara === 0 || idxInPara === totalInPara - 1)) score *= 1.1;

    return score;
  }

  function inferParagraphRole(paraText, paraIndex, totalParas, topicSent) {
    if (paraIndex === 0) return `P1 · 开篇立论 / 引出核心话题`;
    if (paraIndex === totalParas - 1 && totalParas > 1) return `P${paraIndex + 1} · 总结升华 / 提出展望`;
    if (/^(However|Yet|Nevertheless|Conversely|On the other hand|In contrast|But)\b/i.test(paraText)) {
      return `P${paraIndex + 1} · 转折剖析 / 深入对比`;
    }
    if (/^(For example|For instance|Consider|In one study|Research|Studies|Evidence|By )\b/i.test(paraText)) {
      return `P${paraIndex + 1} · 实证展开 / 案例机制`;
    }
    if (/\b(therefore|solution|reclaim|address|approach|reform|policy|must|should|requires)\b/i.test(topicSent || paraText)) {
      return `P${paraIndex + 1} · 对策建议 / 深化推进`;
    }
    return `P${paraIndex + 1} · 展开论证 / 分层阐释`;
  }

  function matchPhrasesInSentence(sent) {
    const phrasesDict = LexiRead.Dict.PHRASES;
    if (!phrasesDict || !phrasesDict.size) return [];
    const hits = [];
    const lower = sent.toLowerCase();
    phrasesDict.forEach((entry, phraseKey) => {
      // Allow inflected first word (e.g. "bridges the divide", "bridging the divide", "rests heavily on")
      const parts = phraseKey.split(/\s+/);
      if (parts.length < 2) return;
      const head = parts[0].replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const tail = parts
        .slice(1)
        .map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
        .join('\\s+');
      // Quick pre-filter on last word to keep scanning blazing fast
      if (!lower.includes(parts[parts.length - 1])) return;
      const headFlex = parts[0].length >= 4 ? `${head.replace(/e$/, '')}[a-z]{0,4}` : `${head}[a-z]{0,2}`;
      const re = new RegExp(`\\b(${headFlex}(?:\\s+[a-z]+ly)?\\s+${tail})\\b`, 'i');
      const m = re.exec(sent);
      if (m) {
        hits.push({
          matchedText: m[1],
          entry
        });
      }
    });
    return hits;
  }

  /**
   * Extract CET-4, CET-6, Rare/Terminology, Multi-Word Phrases, and Polysemy (熟词生义)
   */
  function extractVocabularyOffline(paragraphs, levelFocus) {
    const dict = LexiRead.Dict;
    const foundMap = new Map();

    for (let pIdx = 0; pIdx < paragraphs.length; pIdx++) {
      const sentences = splitSentences(paragraphs[pIdx]);
      for (let sIdx = 0; sIdx < sentences.length; sIdx++) {
        const sent = sentences[sIdx];

        // 0. Scan high-value multi-word academic phrases & collocations first
        const phraseHits = matchPhrasesInSentence(sent);
        for (let phIdx = 0; phIdx < phraseHits.length; phIdx++) {
          const hit = phraseHits[phIdx];
          const pKey = `phrase_${hit.entry.phrase}`;
          if (!foundMap.has(pKey)) {
            foundMap.set(pKey, {
              word: hit.matchedText,
              lemma: hit.entry.phrase,
              ipa: '',
              pos: '短语搭配',
              category: 'phrase',
              meaning: hit.entry.meaning,
              tip: hit.entry.tip,
              context: sent,
              paragraphIndex: pIdx,
              priority: 95
            });
          }
        }
        const wordMatches = sent.match(/[A-Za-z][A-Za-z'-]*/g) || [];
        const lowerTokens = wordMatches.map((w) => w.toLowerCase());

        for (let tIdx = 0; tIdx < wordMatches.length; tIdx++) {
          const raw = wordMatches[tIdx];
          const lower = lowerTokens[tIdx];
          if (lower.length < 3 || STOP_WORDS.has(lower)) continue;

          const lemmas = getCandidateLemmas(lower);
          const rawWindow = lowerTokens.slice(Math.max(0, tIdx - 5), Math.min(lowerTokens.length, tIdx + 6));
          const windowSet = new Set();
          for (let wi = 0; wi < rawWindow.length; wi++) {
            const wt = rawWindow[wi];
            windowSet.add(wt);
            const wLemmas = getCandidateLemmas(wt);
            for (let wj = 0; wj < wLemmas.length; wj++) windowSet.add(wLemmas[wj]);
          }
          const prevTok = tIdx > 0 ? lowerTokens[tIdx - 1] : '';

          // 1. Check Polysemy (熟词生义) with lemmatized context cues!
          let polyMatch = null;
          let polyScore = 0;
          for (const lm of lemmas) {
            if (dict.POLYSEMY.has(lm)) {
              const entry = dict.POLYSEMY.get(lm);
              let score = 0;
              for (const cue of entry.cues) {
                if (windowSet.has(cue)) score += 2;
              }
              // POS heuristics: e.g. 'to' / modal / adverb before a normally-noun word like weather/harbor/bridge/channel/address/coin/craft/champion
              if (
                entry.pos.includes('v.') &&
                /^(to|can|could|may|might|must|will|would|should|cannot|doesn't|don't|routinely|actively|intentionally|quietly|often|still|also|help|seek|seeks|trying|attempt)$/.test(
                  prevTok
                )
              ) {
                score += 2;
              }
              // Adjective cue before noun (e.g. "novel approach", "sound policy", "grave concern")
              if (entry.pos.includes('adj.') && /^(a|an|the|this|that|more|most|very|rather|its|their|our)$/.test(prevTok)) {
                score += 1.5;
              }
              // High-value academic verbs that almost always carry unfamiliar meaning in textbooks
              if (
                /^(address|account|appreciate|channel|harbor|weather|novel|yield|compromise|cultivate|discipline|dismiss|employ|entertain|exploit|fuel|inform|instrument|maintain|measure|mirror|mount|observe|overlook|passage|promise|render|rest|shed|subscribe|sustain|tailor|tap|term|translate|warrant|witness)$/.test(
                  lm
                )
              ) {
                score += 1.2;
              }
              if (score >= 1.5) {
                polyMatch = entry;
                polyScore = score;
                break;
              }
            }
          }

          if (polyMatch) {
            const key = `poly_${polyMatch.word}`;
            if (!foundMap.has(key)) {
              foundMap.set(key, {
                word: raw,
                lemma: polyMatch.word,
                ipa: polyMatch.ipa,
                pos: polyMatch.pos,
                category: 'polysemy',
                commonMeaning: polyMatch.commonMeaning,
                meaning: polyMatch.unfamiliarMeaning,
                tip: polyMatch.tip,
                context: sent,
                paragraphIndex: pIdx,
                priority: 100 + polyScore
              });
            }
            continue;
          }

          // 2. Check Rare / Terminology dictionary
          let rareHit = null;
          for (const lm of lemmas) {
            if (dict.RARE.has(lm)) {
              rareHit = dict.RARE.get(lm);
              break;
            }
          }
          if (rareHit) {
            const key = `rare_${rareHit.word}`;
            if (!foundMap.has(key)) {
              foundMap.set(key, {
                word: raw,
                lemma: rareHit.word,
                ipa: rareHit.ipa,
                pos: rareHit.pos,
                category: 'rare',
                meaning: rareHit.meaning,
                context: sent,
                paragraphIndex: pIdx,
                priority: 85
              });
            }
            continue;
          }

          // 3. Check CET-6 dictionary
          let cet6Hit = null;
          for (const lm of lemmas) {
            if (dict.CET6.has(lm)) {
              cet6Hit = dict.CET6.get(lm);
              break;
            }
          }
          if (cet6Hit) {
            const key = `cet6_${cet6Hit.word}`;
            if (!foundMap.has(key)) {
              foundMap.set(key, {
                word: raw,
                lemma: cet6Hit.word,
                ipa: cet6Hit.ipa,
                pos: cet6Hit.pos,
                category: 'cet6',
                meaning: cet6Hit.meaning,
                context: sent,
                paragraphIndex: pIdx,
                priority: levelFocus === 'kaoyan' ? 80 : 72
              });
            }
            continue;
          }

          // 4. Check CET-4 dictionary
          let cet4Hit = null;
          for (const lm of lemmas) {
            if (dict.CET4.has(lm)) {
              cet4Hit = dict.CET4.get(lm);
              break;
            }
          }
          if (cet4Hit) {
            const key = `cet4_${cet4Hit.word}`;
            if (!foundMap.has(key)) {
              foundMap.set(key, {
                word: raw,
                lemma: cet4Hit.word,
                ipa: cet4Hit.ipa,
                pos: cet4Hit.pos,
                category: 'cet4',
                meaning: cet4Hit.meaning,
                context: sent,
                paragraphIndex: pIdx,
                priority: 60
              });
            }
            continue;
          }

          // 5. Auto-detect unseen Rare / Domain Terminology via morphology + exclusion of BASIC words
          const isBasic = lemmas.some((lm) => dict.BASIC.has(lm));
          const isProperStart = tIdx === 0;
          const isLikelyProperNoun = !isProperStart && /^[A-Z][a-z]+$/.test(raw);
          const hasTechSuffix =
            /(ology|graphy|metry|phobia|ism|ist|ization|isation|plasticity|genesis|static|centric|morphic|logical|crat|cracy|scope|sphere|thermal|metric|pathic|sophy|tomy|ectomy|itis|osis|emia|nomy|biotic|phyte|vorous|fication|ality)$/i.test(
              lower
            );
          const isHyphenTerm = raw.includes('-') && raw.length >= 9 && !/^(well|self|high|low|long|short|two|three|first|second|twenty|thirty)-/i.test(lower);

          if (!isBasic && !isLikelyProperNoun && (hasTechSuffix || isHyphenTerm || lower.length >= 11)) {
            const key = `rare_${lower}`;
            if (!foundMap.has(key)) {
              foundMap.set(key, {
                word: raw,
                lemma: lower,
                ipa: '',
                pos: isHyphenTerm ? '复合词/术语' : '低频/专业词',
                category: 'rare',
                meaning: inferMorphologicalHint(lower, isHyphenTerm),
                context: sent,
                paragraphIndex: pIdx,
                priority: 52
              });
            }
          }
        }
      }
    }

    return Array.from(foundMap.values())
      .sort((a, b) => b.priority - a.priority)
      .slice(0, 65);
  }

  function inferMorphologicalHint(word, isHyphen) {
    if (isHyphen) return '[离线识别复合术语] 建议结合连字符前后词根理解，接入 AI 可获取精准中文专业释义。';
    if (/ology$/i.test(word)) return '[离线识别学术术语] 后缀 -ology 通常表示“……学/研究领域”。';
    if (/ization$|isation$/i.test(word)) return '[离线识别抽象名词] 后缀 -ization 通常表示“……化进程”。';
    if (/ism$/i.test(word)) return '[离线识别概念术语] 后缀 -ism 通常表示“……主义/学说/机制”。';
    if (/phobia$/i.test(word)) return '[离线识别术语] 后缀 -phobia 表示“对……的恐惧/排斥”。';
    if (/graphy$/i.test(word)) return '[离线识别学科术语] 后缀 -graphy 表示“……学/描记法/测绘”。';
    if (/^(neuro|bio|eco|geo|psycho|socio|micro|macro|hyper|cyber|thermo|hydro)/i.test(word)) {
      return '[离线识别跨学科构词] 含典型学术前缀（如 neuro-/bio-/eco-/micro-/hyper-），建议拆词根并接入 Gemini 查看精准语境译法。';
    }
    return '[离线识别低频进阶词] 非基础 3000 词库高频词，建议结合所在句子语境推断，或接入 Gemini 生成精准语境释义。';
  }

  /* ==================== Offline Long & Complex Sentence Analyzer ==================== */

  function scoreSentenceComplexity(sent) {
    const wc = countWords(sent);
    if (wc < 18) return { score: 0, tags: [] };

    let score = (wc - 14) * 1.1;
    const tags = [];

    if (/\b(which|who|whom|whose|whereby|wherein)\b/i.test(sent) || /,\s*(which|who|whose)\b/i.test(sent)) {
      score += 10;
      tags.push('定语从句');
    } else if (/\b[a-z]+\s+that\s+[a-z]+/i.test(sent) && !/\b(demonstrate|show|reveal|argue|suggest|believe|think|know|recognize|note|claim|hold|maintain|find|indicate)s?\s+that\b/i.test(sent)) {
      score += 6;
      tags.push('that 修饰/从句');
    }

    if (/\b(although|though|even though|whereas|while|unless|provided that|inasmuch as|because|since|as long as|so that|whenever|whether)\b/i.test(sent)) {
      score += 9;
      tags.push('状语从句');
    }

    if (/\b(demonstrate|show|reveal|argue|suggest|recognize|note|claim|hold|maintain|indicate|mean|believe|prove)s?\s+that\b/i.test(sent) || /^What\s+/i.test(sent)) {
      score += 8;
      tags.push('名词性从句');
    }

    if (/,\s*[a-z]+ing\b/i.test(sent) || /^[A-Z][a-z]+ing\b/.test(sent) || /\bBy\s+[a-z]+ing\b/.test(sent)) {
      score += 8;
      tags.push('非谓语短语');
    }

    if (/—[^—]{4,}—|--[^-]{4,}--|,\s*(however|therefore|moreover|indeed|for example|in fact|by contrast|nevertheless|nonetheless)\s*,/i.test(sent)) {
      score += 9;
      tags.push('插入语/打断结构');
    }

    if (/\b(is|are|was|were|been|be)\s+(?:[a-z]+ly\s+)?[a-z]+(?:ed|en|wn|ht|lt)\b/i.test(sent)) {
      score += 4;
      tags.push('被动语态');
    }

    if (/\bnot only\b.*\bbut\s+(?:also)?\b/i.test(sent) || /\bneither\b.*\bnor\b/i.test(sent) || /\brather than\b/i.test(sent)) {
      score += 7;
      tags.push('并列/递进句型');
    }

    if (sent.includes(';') || sent.includes(':')) {
      score += 6;
      tags.push('多重复句');
    }

    const commaCount = (sent.match(/,/g) || []).length;
    score += Math.min(commaCount * 2.5, 10);

    return { score, tags: Array.from(new Set(tags)).slice(0, 4) };
  }

  /**
   * Direct offline dictionary lookup for double-clicking / inspecting ANY English word in the passage
   */
  function lookupAnyWordOffline(rawWord) {
    const clean = String(rawWord || '').trim().replace(/^[^A-Za-z]+|[^A-Za-z]+$/g, '');
    if (!clean || clean.length < 2) return null;
    const dict = LexiRead.Dict;
    const lemmas = getCandidateLemmas(clean.toLowerCase());

    for (const lm of lemmas) {
      if (dict.POLYSEMY.has(lm)) {
        const e = dict.POLYSEMY.get(lm);
        return {
          word: clean,
          lemma: e.word,
          ipa: e.ipa,
          pos: e.pos,
          category: 'polysemy',
          commonMeaning: e.commonMeaning,
          meaning: e.unfamiliarMeaning,
          tip: e.tip
        };
      }
    }
    for (const lm of lemmas) {
      if (dict.RARE.has(lm)) {
        const e = dict.RARE.get(lm);
        return { word: clean, lemma: e.word, ipa: e.ipa, pos: e.pos, category: 'rare', meaning: e.meaning };
      }
    }
    for (const lm of lemmas) {
      if (dict.CET6.has(lm)) {
        const e = dict.CET6.get(lm);
        return { word: clean, lemma: e.word, ipa: e.ipa, pos: e.pos, category: 'cet6', meaning: e.meaning };
      }
    }
    for (const lm of lemmas) {
      if (dict.CET4.has(lm)) {
        const e = dict.CET4.get(lm);
        return { word: clean, lemma: e.word, ipa: e.ipa, pos: e.pos, category: 'cet4', meaning: e.meaning };
      }
    }
    return null;
  }

  /**
   * Split a main clause piece into Subject + Verb + Object visual segments for clearer color-coding
   */
  function expandMainPieceToSVO(piece) {
    const m =
      /\b(is|are|was|were|has|have|had|can|could|may|might|must|will|would|should|becomes?|remains?|seems?|appears?|finds?|makes?|shows?|demonstrates?|reveals?|demands?|requires?|creates?|produces?|yields?|transforms?|employs?|seeks?|imposes?|treats?|views?|fortifies?|survives?|delivers?|provides?|offers?|allows?|enables?|causes?|leads?|drives?|shapes?|challenges?|argues?|suggests?|holds?|observes?|harbors?|cultivates?|addresses?|weathers?|[a-z]{3,}(?:ed|ize|ises|izes|ates|ated))\b/i.exec(
        piece
      );
    if (!m || m.index < 2) {
      return [{ text: piece, role: 'subject', label: '主句核心主干' }];
    }
    const subj = piece.slice(0, m.index);
    const afterSubj = piece.slice(m.index);
    // Capture auxiliary + main verb cleanly (e.g. "must cultivate", "has quietly emerged", "can weather")
    const verbMatch = /^(?:(?:is|are|was|were|has|have|had|can|could|may|might|must|will|would|should)\s+(?:[a-z]+ly\s+)?[a-z]+|[a-z]+)/i.exec(
      afterSubj
    );
    const verbLen = verbMatch ? verbMatch[0].length : m[0].length;
    const verb = afterSubj.slice(0, verbLen);
    const obj = afterSubj.slice(verbLen);

    const out = [];
    if (subj) out.push({ text: subj, role: 'subject', label: '主句主语' });
    if (verb) out.push({ text: verb, role: 'verb', label: '主句谓语' });
    if (obj && obj.trim()) out.push({ text: obj, role: 'object', label: '主句宾语/表语' });
    else if (obj && out.length) out[out.length - 1].text += obj;
    return out;
  }

  /**
   * Rule-based syntactic chunking for Offline 5-Step Sentence Deconstructor
   */
  function deconstructSentenceOffline(sent, paraIndex, tags, idx) {
    const wc = countWords(sent);
    const segments = [];
    const clauses = [];

    const pieces = splitIntoSyntacticPieces(sent);

    let mainSkeletonPieces = [];
    let foundMainClause = false;

    for (let i = 0; i < pieces.length; i++) {
      const piece = pieces[i];
      const trimmed = piece.trim();
      if (!trimmed) continue;

      const classified = classifyPiece(trimmed, i, pieces.length, foundMainClause);
      if (classified.isMain && !foundMainClause) {
        foundMainClause = true;
        mainSkeletonPieces.push(trimmed);
        expandMainPieceToSVO(piece).forEach((seg) => segments.push(seg));
      } else if (classified.isMain) {
        mainSkeletonPieces.push(trimmed);
        segments.push({ text: piece, role: classified.role, label: classified.label });
      } else {
        segments.push({ text: piece, role: classified.role, label: classified.label });
        clauses.push({
          role: classified.role,
          label: classified.clauseTitle,
          target: classified.target,
          en: trimmed,
          zh: buildOfflineChunkHint(trimmed, classified.role)
        });
      }
    }

    if (!mainSkeletonPieces.length && segments.length) {
      const firstPiece = segments[0].text;
      segments.splice(0, 1, ...expandMainPieceToSVO(firstPiece));
      mainSkeletonPieces.push(firstPiece.trim());
    }

    const skeletonEn = mainSkeletonPieces.join(' ').replace(/\s+/g, ' ').trim();
    const svBreakdown = extractRoughSVO(skeletonEn);
    const wordHints = collectSentenceWordHints(sent);

    const reorderSteps = buildOfflineReorderGuide(segments, clauses, tags);
    const techniques = buildOfflineTranslationTechniques(sent, tags);

    return {
      id: `off_cs_${idx + 1}`,
      paragraphIndex: paraIndex,
      difficulty: `${wc >= 32 ? '高难' : '中高'} · ${wc} 词`,
      grammarTags: tags.length ? tags : ['长句结构'],
      en: sent,
      segments,
      skeleton: {
        en: skeletonEn,
        zh: wordHints.length
          ? `【离线主干词义线索】${wordHints.slice(0, 6).join('；')}`
          : '先剥离全部从句与插入语，抓紧主干的“谁 + 做了什么/是什么”。',
        subject: svBreakdown.subject,
        verb: svBreakdown.verb,
        object: svBreakdown.object
      },
      clauses: clauses.length
        ? clauses
        : [
            {
              role: 'adverbial',
              label: '① 复合修饰结构',
              target: '修饰主干语义',
              en: sent,
              zh: '该句以短语叠加为主，建议按意群（介词短语、并列宾语）切分理解。'
            }
          ],
      reorderSteps,
      literalZh: wordHints.length
        ? `【离线直译脚手架】核心词汇提示：${wordHints.join(' ｜ ')}。（注：纯离线引擎不凭空编造中文全句意译，可按上方“步骤 3 语序重组”自行顺译，或接入 Google Gemini 获取地道中英双语精译。）`
        : '【离线模式说明】当前为纯离线规则引擎，已完成句法成分切分与技巧指导；接入 Google Gemini 可生成地道中文全句直译与润色精译。',
      polishedZh:
        '（离线模式下不自动编造整句中文意译；请结合下方「第 5 步翻译技巧」在练习框试译，或点击右上角「✦ AI 深度重析」调用 Google Gemini 生成名师级参考精译。）',
      techniques
    };
  }

  function splitIntoSyntacticPieces(sent) {
    // 1. Handle em-dash parentheticals first
    const dashParts = sent.split(/(—[^—]+—)/g).filter(Boolean);
    const result = [];

    for (const part of dashParts) {
      if (/^—.*—$/.test(part)) {
        result.push(part);
        continue;
      }
      // 2. Split on semicolon / colon / comma boundaries while keeping punctuation attached
      const subParts = part.split(/(?<=[,;:])\s+/);
      for (const sp of subParts) {
        // 3. Also split mid-clause relative/subordinate/participial boundaries if segment >= 11 words
        if (countWords(sp) >= 11) {
          const splitInner = sp.split(
            /(?=\b(?:which|who|whom|whose|whereby|whereas|although|even though|because|unless|provided that|rather than|capable of|responsible for|while\s+[a-z]+ing|that\s+(?:can|could|may|might|will|would|must|should|is|are|was|were|has|have|goes|compete|absorbs?|cools?))\b)/i
          );
          if (splitInner.length > 1) {
            splitInner.forEach((x) => {
              if (x.trim()) result.push(x.endsWith(' ') ? x : x + ' ');
            });
            continue;
          }
        }
        result.push(sp.endsWith(' ') ? sp : sp + ' ');
      }
    }
    return result;
  }

  function classifyPiece(trimmed, idx, total, alreadyHasMain) {
    if (/^—.*—$/.test(trimmed) || /^(however|therefore|moreover|indeed|nevertheless|nonetheless|in fact|for example|for instance|by contrast)[,;]?$/i.test(trimmed)) {
      return {
        role: 'parenthetical',
        label: '插入语/逻辑衔接',
        clauseTitle: '插入语 / 独立衔接成分',
        target: '补充说明或转折过渡（阅读主干时先跨过）',
        isMain: false
      };
    }

    if (/^(which|who|whom|whose|whereby|wherein|that\s+(?:is|are|was|were|has|have|can|will|may|might|[a-z]+s?))\b/i.test(trimmed)) {
      return {
        role: 'attributive',
        label: '定语从句',
        clauseTitle: '定语从句（修饰限定）',
        target: '修饰紧邻其前的先行名词或前面整句',
        isMain: false
      };
    }

    if (/^(responsible for|capable of|associated with|based on|designed to|intended to|known as|defined by)\b/i.test(trimmed)) {
      return {
        role: 'attributive',
        label: '后置定语短语',
        clauseTitle: '形容词/过去分词后置定语',
        target: '紧跟名词后作限定修饰，汉译时常前置或拆句',
        isMain: false
      };
    }

    if (/^(whereas|although|though|even though|while|when|whenever|if|unless|because|since|as\s+|before|after|until|once|provided that|in response|in contrast|in practical terms|over time|for decades|in an age|just as|far from|by\s+[a-z]+ing)\b/i.test(trimmed)) {
      return {
        role: 'adverbial',
        label: '状语/状语从句',
        clauseTitle: '状语成分（时间/条件/让步/对比/方式）',
        target: '交代主句动作的背景、原因、让步或方式',
        isMain: false
      };
    }

    if (/^([A-Za-z]+ing\b|to\s+[a-z]+\b|rather than\b)/i.test(trimmed) && (idx > 0 || total > 1)) {
      return {
        role: 'nonfinite',
        label: '非谓语短语',
        clauseTitle: '非谓语动词短语（伴随/结果/目的/条件）',
        target: '补充主句动作的目的、方式或自然结果',
        isMain: false
      };
    }

    if (!alreadyHasMain) {
      return {
        role: 'subject',
        label: '主句核心主干',
        clauseTitle: '主句核心主干',
        target: '全句核心语义载体',
        isMain: true
      };
    }

    return {
      role: 'object',
      label: '并列/补足成分',
      clauseTitle: '主句延续 / 补足成分',
      target: '承接并补全主句谓语与宾语信息',
      isMain: true
    };
  }

  function extractRoughSVO(skeletonEn) {
    const clean = skeletonEn.replace(/^(Yet|However|Therefore|Thus|Still|And|But)\s+/i, '').trim();
    const verbRegex =
      /\b(is|are|was|were|has|have|had|can|could|may|might|must|will|would|should|becomes?|remains?|seems?|appears?|finds?|makes?|shows?|demonstrates?|reveals?|demands?|requires?|creates?|produces?|yields?|transforms?|employs?|seeks?|imposes?|treats?|views?|fortifies?|survives?|delivers?|provides?|offers?|allows?|enables?|causes?|leads?|drives?|shapes?|challenges?|argues?|suggests?|[a-z]{3,}(?:ed|ize|ises|izes|ates|ated))\b/i;
    const m = verbRegex.exec(clean);
    if (!m || m.index < 2) {
      return {
        subject: '见上方高亮主句主语',
        verb: '锁定主句核心谓语动词',
        object: '主干宾语/表语补足部分'
      };
    }
    const subj = clean.slice(0, m.index).trim();
    const rest = clean.slice(m.index).trim();
    const restTokens = rest.split(/\s+/);
    const verbPart = restTokens.slice(0, /^(is|are|was|were|has|have|had|can|could|will|would|should|must|may|might)$/i.test(restTokens[0]) ? 2 : 1).join(' ');
    const objPart = restTokens.slice(verbPart.split(/\s+/).length).join(' ');
    return {
      subject: subj || '（承前省略/主语从句）',
      verb: verbPart || m[0],
      object: objPart || '（无宾语或见后续补足成分）'
    };
  }

  function collectSentenceWordHints(sent) {
    const dict = LexiRead.Dict;
    const seen = new Set();
    const hints = [];

    // Include matched multi-word phrases first for accurate reading comprehension
    const phHits = matchPhrasesInSentence(sent);
    for (let i = 0; i < phHits.length && hints.length < 4; i++) {
      const h = phHits[i];
      hints.push(`${h.matchedText} [短语:${h.entry.meaning.split('；')[0]}]`);
      h.entry.phrase.split(/\s+/).forEach((w) => seen.add(w));
    }

    const words = sent.match(/[A-Za-z][A-Za-z'-]*/g) || [];
    for (const raw of words) {
      const lower = raw.toLowerCase();
      if (lower.length < 3 || STOP_WORDS.has(lower) || seen.has(lower)) continue;
      const lemmas = getCandidateLemmas(lower);
      for (const lm of lemmas) {
        if (dict.POLYSEMY.has(lm)) {
          const e = dict.POLYSEMY.get(lm);
          hints.push(`${raw} [熟词生义:${e.unfamiliarMeaning.split('；')[0]}]`);
          seen.add(lower);
          break;
        }
        if (dict.RARE.has(lm)) {
          const e = dict.RARE.get(lm);
          hints.push(`${raw} (${e.meaning.replace(/\[[^\]]+\]\s*/, '').split('；')[0]})`);
          seen.add(lower);
          break;
        }
        if (dict.CET6.has(lm)) {
          const e = dict.CET6.get(lm);
          hints.push(`${raw} (${e.meaning.split('；')[0]})`);
          seen.add(lower);
          break;
        }
        if (dict.CET4.has(lm)) {
          const e = dict.CET4.get(lm);
          hints.push(`${raw} (${e.meaning.split('；')[0]})`);
          seen.add(lower);
          break;
        }
      }
      if (hints.length >= 8) break;
    }
    return hints;
  }

  function buildOfflineChunkHint(chunk, role) {
    const hints = collectSentenceWordHints(chunk).slice(0, 4);
    const roleHintMap = {
      attributive: '修饰前面中心名词；较短（≤6词）可前置为“……的”，较长时建议拆为后置分句。',
      adverbial: '交代时间/原因/让步/对比/方式，汉译时通常置于主句之前以符合中文先因后果习惯。',
      nonfinite: '非谓语动作（分词/不定式），可顺译为并列动词或用“通过/从而/为了”自然衔接。',
      parenthetical: '打断主句的插入说明，先跳过它抓主干，译文可前置句首或用中文破折号保留。'
    };
    const base = roleHintMap[role] || '与主句紧密衔接的功能意群。';
    return hints.length ? `${base} 关键词：${hints.join('，')}` : base;
  }

  function buildOfflineReorderGuide(segments, clauses, tags) {
    const steps = [
      '第 1 步（跨修饰找主干）：先用眼睛屏蔽掉所有插入语、定语从句和状语，只读蓝色主干，确认“谁 + 做什么/是什么”。'
    ];
    if (segments.some((s) => s.role === 'adverbial')) {
      steps.push('第 2 步（状语归位）：把表示时间、条件、对比、让步或方式的状语块理顺，中文习惯将其放在主句前作铺垫。');
    }
    if (segments.some((s) => s.role === 'attributive')) {
      steps.push('第 3 步（定语巧切分）：较短的定语（≤6词）放回名词前译为“……的”；较长的定语从句或后置短语单独切分为后置小句，补出“它/这些……”衔接。');
    }
    if (segments.some((s) => s.role === 'nonfinite')) {
      steps.push('第 4 步（非谓语动态化）：将 V-ing / V-ed / to do 非谓语短语转化为流畅的中文动词短句（如“从而……”“通过……”“为了……”）。');
    }
    steps.push('最后（通读润色）：去掉生硬的“的/被/一个”字眼，调整为符合中文流水句节奏的表达。');
    return steps;
  }

  function buildOfflineTranslationTechniques(sent, tags) {
    const list = [];
    if (tags.includes('定语从句') || tags.includes('that 修饰/从句')) {
      list.push({
        name: '定语从句“短前长后”拆分法',
        desc: '修饰语在 6–8 词以内可前置为“……的+名词”；若定语从句偏长或嵌套多层，果断拆成独立后置分句并重复先行词或用“这/其”衔接，避免头重脚轻。'
      });
    }
    if (tags.includes('状语从句')) {
      list.push({
        name: '状语语序调整法（先背景后结论）',
        desc: '英语常把原因、条件或让步状语后置，而汉语重“先因后果、先条件后结论”。翻译时可将句尾状语前置，或用“虽然……但……”“鉴于……因此……”理顺逻辑。'
      });
    }
    if (tags.includes('非谓语短语')) {
      list.push({
        name: '非谓语动词转分句法',
        desc: '英语大量使用现在分词（V-ing）、过去分词（V-ed）或不定式压缩信息；汉译时应将其还原为独立动宾小句，并用“从而、进而、通过、旨在”等词连接。'
      });
    }
    if (tags.includes('插入语/打断结构')) {
      list.push({
        name: '插入语“跨桥读句 + 灵活移位”法',
        desc: '遇到双逗号或双破折号隔开的插入语（如 however / 补充说明），拆句时先跨过去连读主谓；翻译时转折副词提前至句首，长解释保留破折号或另起分句。'
      });
    }
    if (tags.includes('被动语态')) {
      list.push({
        name: '被动转主动 / 无主句法',
        desc: '英语学术课文极爱用被动语态（is/are + V-ed），直译“被……”往往带有翻译腔。中文可转化为无主句、“人们/学界……”“得以……”或用“受到/遭到/由……”自然化解。'
      });
    }
    if (list.length < 2) {
      list.push({
        name: '词性转换法（抽象名词转动词）',
        desc: '英语偏静态（喜用抽象名词 + 介词），汉语偏动态（喜用动词短句）。将英文中的行为名词或介词短语转译成中文动词，译文会立刻生动自然。'
      });
    }
    return list;
  }

  /**
   * Main entry point for pure offline text analysis
   */
  function analyzeOffline(rawText, options) {
    const opts = options || {};
    const cleaned = LexiRead.OCR ? LexiRead.OCR.cleanOcrText(rawText) : String(rawText || '').trim();
    const rawParas = cleaned
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .filter((p) => p.length > 0);

    if (!rawParas.length) {
      throw new Error('课文内容为空，请先上传照片识别文字或粘贴英文课文。');
    }

    const totalWords = countWords(cleaned);
    const wordScores = buildWordScores(rawParas);

    // Build paragraph objects & select topic sentences
    const paragraphs = [];
    const keySentences = [];
    const complexCandidates = [];

    for (let pIdx = 0; pIdx < rawParas.length; pIdx++) {
      const pText = rawParas[pIdx];
      const sents = splitSentences(pText);
      let bestSent = sents[0] || pText;
      let bestScore = -1;
      let bestIdx = 0;

      for (let sIdx = 0; sIdx < sents.length; sIdx++) {
        const sc = scoreSentenceForTopic(sents[sIdx], sIdx, sents.length, pIdx, rawParas.length, wordScores);
        if (sc > bestScore) {
          bestScore = sc;
          bestSent = sents[sIdx];
          bestIdx = sIdx;
        }

        const cx = scoreSentenceComplexity(sents[sIdx]);
        if (cx.score >= 12) {
          complexCandidates.push({
            sent: sents[sIdx],
            paraIndex: pIdx,
            sentIndex: sIdx,
            score: cx.score,
            tags: cx.tags
          });
        }
      }

      const role = inferParagraphRole(pText, pIdx, rawParas.length, bestSent);
      paragraphs.push({
        index: pIdx,
        role,
        en: pText,
        zh: '【离线模式】已提取本段核心句、四六级/生僻词与熟词生义线索；点击顶部「✦ AI 深度重析」接入 Google Gemini 可自动生成整段地道中文精译。'
      });

      keySentences.push({
        paragraphIndex: pIdx,
        role: pIdx === 0 ? `P1 中心句 / 主旨句` : `P${pIdx + 1} 段落中心句`,
        en: bestSent,
        zh: '（离线规则引擎依据段落首尾权重、转折信号词与高频主题词自动定位；接入 Gemini 后可附完整语境中文精译与论证作用详解。）',
        reason:
          bestIdx === 0
            ? '位于段首且包含本段核心主题词，承担引出该段中心论点的作用。'
            : bestIdx === sents.length - 1
            ? '位于段尾，对本段展开的论述进行归纳总结或承上启下。'
            : '句中含高权重主题词及逻辑转折/强调信号，是把握本段核心观点的关键句。'
      });
    }

    // Select top 4–8 complex sentences (strictly in reading order: paragraph then sentence index)
    complexCandidates.sort((a, b) => b.score - a.score);
    const topComplex = complexCandidates
      .slice(0, Math.min(8, Math.max(3, rawParas.length + 2)))
      .sort((a, b) => a.paraIndex - b.paraIndex || (a.sentIndex || 0) - (b.sentIndex || 0));

    // Ensure at least the longest sentence is analyzed even for short texts
    if (!topComplex.length) {
      let longest = { sent: '', paraIndex: 0, tags: ['核心长句'] };
      rawParas.forEach((p, idx) => {
        splitSentences(p).forEach((s) => {
          if (countWords(s) > countWords(longest.sent)) {
            longest = { sent: s, paraIndex: idx, tags: ['理解关键句'] };
          }
        });
      });
      if (longest.sent) topComplex.push(longest);
    }

    const complexSentences = topComplex.map((item, idx) =>
      deconstructSentenceOffline(item.sent, item.paraIndex, item.tags, idx)
    );

    const vocabulary = extractVocabularyOffline(rawParas, opts.level || 'cet');
    const polyCount = vocabulary.filter((v) => v.category === 'polysemy').length;
    const cet4Count = vocabulary.filter((v) => v.category === 'cet4').length;
    const cet6Count = vocabulary.filter((v) => v.category === 'cet6').length;
    const rareCount = vocabulary.filter((v) => v.category === 'rare').length;

    // Extractive English summary from top topic sentences
    const summaryEn = keySentences
      .slice(0, Math.min(3, keySentences.length))
      .map((k) => k.en)
      .join(' ');

    // Top thematic keywords for Chinese overview
    const topThemes = Array.from(wordScores.entries())
      .filter(([w]) => w.length >= 4)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([w]) => {
        const d = LexiRead.Dict;
        const hit = d.POLYSEMY.get(w) || d.RARE.get(w) || d.CET6.get(w) || d.CET4.get(w);
        if (hit) {
          const zh = (hit.unfamiliarMeaning || hit.meaning || '').replace(/\[[^\]]+\]\s*/, '').split(/[；，]/)[0];
          return `${w}（${zh}）`;
        }
        return w;
      });

    const summaryZh = `【离线结构提要】全文共 ${rawParas.length} 段、约 ${totalWords} 词，围绕核心主题词「${topThemes.join('、') || '见英文摘要'}」展开论述。离线引擎已自动划出 ${keySentences.length} 句段落中心句、筛查出 ${polyCount} 处高频熟词生义警惕点、${cet4Count} 个四级词、${cet6Count} 个六级词、${rareCount} 个生僻/术语词，并拆解了 ${complexSentences.length} 个长难句结构。（如需地道流畅的中文大意精炼与逐段精译，可一键切换至 Google Gemini 或任意 AI 模型重新深度解析。）`;

    const inferredTitle =
      (opts.title || '').trim() ||
      (rawParas[0].length <= 85 && !/[.!?]$/.test(rawParas[0])
        ? rawParas[0]
        : `Textbook Passage (${new Date().toLocaleDateString()})`);

    return {
      id: LexiRead.uid('art'),
      isSample: false,
      engine: '⚡ 纯离线本地精读引擎',
      engineType: 'offline',
      createdAt: Date.now(),
      titleEn: inferredTitle,
      titleZh: '离线本地精读分析稿',
      level: opts.level === 'kaoyan' ? '考研 / 学术精读' : opts.level === 'gaokao' ? '高中 / 基础进阶' : '大学英语 / 四六级精读',
      wordCount: totalWords,
      readingMinutes: Math.max(1, Math.round(totalWords / 130)),
      summaryEn,
      summaryZh,
      paragraphs,
      keySentences,
      vocabulary,
      complexSentences
    };
  }

  function deconstructCustomSentenceOffline(sentenceEn, paraIndex, idx) {
    const clean = String(sentenceEn || '').trim();
    const cx = scoreSentenceComplexity(clean);
    return deconstructSentenceOffline(clean, paraIndex || 0, cx.tags.length ? cx.tags : ['自定义拆解句'], idx || 0);
  }

  LexiRead.OfflineEngine = {
    analyzeOffline,
    deconstructCustomSentenceOffline,
    splitSentences,
    getCandidateLemmas,
    lookupAnyWordOffline,
    countWords
  };
})();
