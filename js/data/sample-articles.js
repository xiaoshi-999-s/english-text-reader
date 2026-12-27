/* ============================================================================
   Built-in Gold-Standard Sample English Textbook Passages (Instant Demo)
   ============================================================================ */
(function () {
  'use strict';

  const SAMPLES = [
    {
      id: 'sample_attention_architecture',
      isSample: true,
      tag: '大学精读 · 议论文',
      engine: '精选范例（Gemini 精读标准示范）',
      engineType: 'sample',
      createdAt: Date.now() - 86400000 * 3,
      titleEn: 'The Architecture of Attention in the Digital Age',
      titleZh: '数字时代的注意力架构',
      level: 'CET-4 / CET-6 大学精读',
      wordCount: 318,
      readingMinutes: 3,
      summaryEn:
        'This passage argues that in an era of information abundance, human attention has become the scarcest economic currency. While digital platforms actively design algorithms to fragment focus and monetize distraction, reclaiming deep concentration requires treating attention not merely as a personal virtue, but as a fragile cognitive habitat that demands deliberate institutional and personal boundaries.',
      summaryZh:
        '本文指出，在信息极大丰富的时代，人类的注意力已成为最稀缺的经济“通货”。数字平台正通过算法主动切碎专注力并将分心变现；作者认为，要重拾深度专注，不能仅仅依靠个人意志力，而必须将注意力视作一种脆弱的认知“栖息地”，通过有意识的制度与个人边界来加以保护和重塑。',
      paragraphs: [
        {
          index: 0,
          role: 'P1 · 提出核心论点（注意力成为稀缺通货）',
          en: 'In an age defined by boundless information, human attention has quietly emerged as the most contested currency of the modern economy. Whereas earlier industrial societies struggled primarily to overcome material scarcity, contemporary citizens find themselves overwhelmed by an endless flood of notifications, headlines, and algorithmic feeds that compete relentlessly for every waking moment. To understand why sustained thinking feels increasingly arduous, we must first recognize that distraction is rarely accidental; rather, it is engineered with mathematical precision to keep users scrolling long after their original intention has faded.',
          zh: '在一个以海量信息为特征的时代，人类的注意力悄然成为现代经济中争夺最激烈的“通货”。早期工业社会主要致力于克服物质匮乏，而当代公民却发现自己被源源不断的通知、头条新闻和算法信息流所淹没，这些内容毫不留情地争夺着人们清醒时的每一刻。要理解为何持续深度思考变得愈发艰难，我们首先必须认识到：分心很少是偶然发生的，相反，它是被以数学般的精确度精心设计出来的，旨在让用户在最初的浏览意图消退很久之后依然不停地滑动屏幕。'
        },
        {
          index: 1,
          role: 'P2 · 剖析机制（科技平台如何重塑认知习惯）',
          en: 'Digital platforms, whose business models rest heavily on advertising revenue, routinely employ subtle psychological triggers to channel user curiosity into habitual engagement. Many readers still harbor the comforting illusion that willpower alone can weather this relentless storm of stimuli. Yet neuroscientific research demonstrates that each rapid switch between tasks imposes a hidden cognitive tax, eroding the prefrontal networks responsible for deep comprehension and critical reflection. Over time, what begins as a convenient habit of glancing at a screen can translate into a structural inability to dwell on complex ideas.',
          zh: '商业模式高度依赖广告收入的数字平台，惯常采用微妙的心理触发机制，将用户的好奇心引导为习惯性的高频互动。许多读者至今仍心存一种聊以自慰的幻想，以为单凭意志力就能经受住这场接连不断的刺激风暴。然而，神经科学研究表明，任务之间每一次快速的切换都会施加一笔隐形的认知“重税”，逐渐侵蚀负责深度理解与批判性反思的前额叶神经网络。久而久之，起初只是随手看一眼屏幕的便利习惯，可能会演变为无法沉下心来钻研复杂思想的结构性能力缺失。'
        },
        {
          index: 2,
          role: 'P3 · 解决路径（重建专注边界与结论升华）',
          en: 'Reclaiming intellectual depth therefore demands a novel approach that goes beyond solitary self-discipline. Just as public health campaigns addressed environmental pollution by reshaping physical spaces rather than blaming individual lungs, preserving our cognitive capacity requires redesigning both personal routines and technological norms. When we intentionally carve out device-free intervals and cultivate the discipline of slow, uninterrupted reading, we not only restore clarity to our own minds, but also yield a richer, more resilient culture capable of confronting the intricate challenges of our century.',
          zh: '因此，重拾思想深度需要一种超越孤立自我克制的全新路径。正如公共卫生运动是通过重塑物理空间而非苛责个人的肺部来解决环境污染一样，守护我们的认知能力也需要同时重塑个人日常习惯与技术规范。当我们有意识地开辟无电子设备的静心时段，并刻意培养缓慢而不被打断的阅读修养时，我们不仅能为自己的头脑恢复澄明，更能孕育出一种更加丰厚、更具韧性的文化，使其有能力直面我们这个世纪错综复杂的挑战。'
        }
      ],
      keySentences: [
        {
          paragraphIndex: 0,
          role: '全文主旨句 · P1 中心句',
          en: 'In an age defined by boundless information, human attention has quietly emerged as the most contested currency of the modern economy.',
          zh: '在一个以海量信息为特征的时代，人类的注意力悄然成为现代经济中争夺最激烈的“通货”。',
          reason: '开篇点题，将“注意力”隐喻为现代经济的“稀缺通货（currency）”，奠定全文的核心议题与论述基调。'
        },
        {
          paragraphIndex: 1,
          role: 'P2 中心句 · 机制剖析',
          en: 'Digital platforms, whose business models rest heavily on advertising revenue, routinely employ subtle psychological triggers to channel user curiosity into habitual engagement.',
          zh: '商业模式高度依赖广告收入的数字平台，惯常采用微妙的心理触发机制，将用户的好奇心引导为习惯性的高频互动。',
          reason: '本段首句即主题句，精准揭示了平台商业利益与“操纵注意力”之间的因果链条。'
        },
        {
          paragraphIndex: 1,
          role: 'P2 转折关键句 · 论证核心',
          en: 'Yet neuroscientific research demonstrates that each rapid switch between tasks imposes a hidden cognitive tax, eroding the prefrontal networks responsible for deep comprehension and critical reflection.',
          zh: '然而，神经科学研究表明，任务之间每一次快速的切换都会施加一笔隐形的认知“重税”，逐渐侵蚀负责深度理解与批判性反思的前额叶神经网络。',
          reason: '由 Yet 引出强转折，用科学证据直接反驳“单凭意志力即可抵抗分心”的普遍幻想，是理解全文深度的关键。'
        },
        {
          paragraphIndex: 2,
          role: 'P3 中心句 · 解决对策',
          en: 'Reclaiming intellectual depth therefore demands a novel approach that goes beyond solitary self-discipline.',
          zh: '因此，重拾思想深度需要一种超越孤立自我克制的全新路径。',
          reason: '用 therefore 承上启下，从“问题剖析”正式转向“解决方案”，提出超越单纯个人自律的新视角。'
        }
      ],
      vocabulary: [
        {
          word: 'currency',
          lemma: 'currency',
          ipa: '/ˈkʌrənsi/',
          pos: 'n.',
          category: 'polysemy',
          commonMeaning: '货币、通货（钱币）',
          meaning: '（比喻）被广泛争夺的稀缺“硬通货”/核心流通价值',
          tip: '本文用经济隐喻将注意力称为 contested currency，并非指纸币，而是强调它像货币一样具有极高交换价值与稀缺性。',
          context: 'human attention has quietly emerged as the most contested currency of the modern economy.'
        },
        {
          word: 'rest',
          lemma: 'rest',
          ipa: '/rest/',
          pos: 'v.',
          category: 'polysemy',
          commonMeaning: '休息、歇息',
          meaning: '依赖于、建立在…基础之上（rest on）',
          tip: '高频熟词生义搭配 rest heavily on 意为“高度依赖/立足于”，切忌望文生义译成“在广告收入上休息”。',
          context: 'whose business models rest heavily on advertising revenue'
        },
        {
          word: 'employ',
          lemma: 'employ',
          ipa: '/ɪmˈplɔɪ/',
          pos: 'v.',
          category: 'polysemy',
          commonMeaning: '雇佣（员工）',
          meaning: '采用、运用（策略、手段、机制）',
          tip: '宾语是 psychological triggers（心理触发机制）而非人，因此必译为“采用/运用”。',
          context: 'routinely employ subtle psychological triggers'
        },
        {
          word: 'channel',
          lemma: 'channel',
          ipa: '/ˈtʃænl/',
          pos: 'v.',
          category: 'polysemy',
          commonMeaning: '电视频道、海峡',
          meaning: '引导、将（好奇心/精力）导入特定方向',
          tip: 'channel A into B 是英语教材与考研阅读的高频表达：“将 A 引导/转化为 B”。',
          context: 'to channel user curiosity into habitual engagement.'
        },
        {
          word: 'harbor',
          lemma: 'harbor',
          ipa: '/ˈhɑːbə/',
          pos: 'v.',
          category: 'polysemy',
          commonMeaning: '港口、海港',
          meaning: '心怀、暗自抱有（幻想、疑虑等）',
          tip: '名词是“港口”，作及物动词搭配 illusion/doubt/hope 时译为“心怀/抱有”。',
          context: 'Many readers still harbor the comforting illusion'
        },
        {
          word: 'weather',
          lemma: 'weather',
          ipa: '/ˈweðə/',
          pos: 'v.',
          category: 'polysemy',
          commonMeaning: '天气、气象',
          meaning: '经受住、安全渡过（风暴、危机、考验）',
          tip: '极经典熟词生义！weather this relentless storm 意为“扛住/安全渡过这场猛烈风暴”。',
          context: 'willpower alone can weather this relentless storm of stimuli.'
        },
        {
          word: 'translate',
          lemma: 'translate',
          ipa: '/trænsˈleɪt/',
          pos: 'v.',
          category: 'polysemy',
          commonMeaning: '翻译（语言）',
          meaning: '转化为、演变为（translate into）',
          tip: 'translate into + 抽象结果名词，意为“转化为/演变成某种现实后果”。',
          context: 'can translate into a structural inability to dwell on complex ideas.'
        },
        {
          word: 'novel',
          lemma: 'novel',
          ipa: '/ˈnɒvl/',
          pos: 'adj.',
          category: 'polysemy',
          commonMeaning: '长篇小说',
          meaning: '新颖的、全新的、打破常规的',
          tip: '位于名词 approach 之前作定语，是形容词“新颖的”，绝不能译成“小说方法”！',
          context: 'demands a novel approach that goes beyond solitary self-discipline.'
        },
        {
          word: 'address',
          lemma: 'address',
          ipa: '/əˈdres/',
          pos: 'v.',
          category: 'polysemy',
          commonMeaning: '地址、写收件地址',
          meaning: '解决、处理、应对（问题）',
          tip: 'address pollution/issues 是议论文标配动词，译为“治理/应对/解决”。',
          context: 'public health campaigns addressed environmental pollution'
        },
        {
          word: 'yield',
          lemma: 'yield',
          ipa: '/jiːld/',
          pos: 'v.',
          category: 'polysemy',
          commonMeaning: '农作物产量；屈服',
          meaning: '产出、孕育出、带来（积极成果）',
          tip: '此处为及物动词，后接 a richer culture，译为“催生出/孕育出”。',
          context: 'but also yield a richer, more resilient culture'
        },
        {
          word: 'algorithmic',
          lemma: 'algorithmic',
          ipa: '/ˌælɡəˈrɪðmɪk/',
          pos: 'adj.',
          category: 'rare',
          meaning: '[科技/互联网术语] 算法驱动的、由算法推送生成的',
          context: 'an endless flood of notifications, headlines, and algorithmic feeds'
        },
        {
          word: 'prefrontal',
          lemma: 'prefrontal',
          ipa: '/ˌpriːˈfrʌntl/',
          pos: 'adj.',
          category: 'rare',
          meaning: '[神经科学术语] 大脑前额叶的（主司理性决策、专注控制与高阶思维）',
          context: 'eroding the prefrontal networks responsible for deep comprehension'
        },
        {
          word: 'arduous',
          lemma: 'arduous',
          ipa: '/ˈɑːdʒuəs/',
          pos: 'adj.',
          category: 'cet6',
          meaning: '艰巨的；费力的；艰难的',
          context: 'why sustained thinking feels increasingly arduous'
        },
        {
          word: 'relentless',
          lemma: 'relentless',
          ipa: '/rɪˈlentləs/',
          pos: 'adj.',
          category: 'cet6',
          meaning: '持续不断的；毫不留情的；不懈的',
          context: 'compete relentlessly for every waking moment.'
        },
        {
          word: 'resilient',
          lemma: 'resilient',
          ipa: '/rɪˈzɪliənt/',
          pos: 'adj.',
          category: 'cet6',
          meaning: '有韧性的；抗压恢复力强的',
          context: 'a richer, more resilient culture'
        },
        {
          word: 'intricate',
          lemma: 'intricate',
          ipa: '/ˈɪntrɪkət/',
          pos: 'adj.',
          category: 'cet6',
          meaning: '错综复杂的；精细繁复的',
          context: 'confronting the intricate challenges of our century.'
        },
        {
          word: 'eroding',
          lemma: 'erode',
          ipa: '/ɪˈrəʊd/',
          pos: 'v.',
          category: 'cet4',
          meaning: '侵蚀；逐渐削弱',
          context: 'eroding the prefrontal networks'
        },
        {
          word: 'scarcity',
          lemma: 'scarce',
          ipa: '/ˈskeəsəti/',
          pos: 'n.',
          category: 'cet4',
          meaning: '稀缺；匮乏；不足',
          context: 'overcome material scarcity'
        },
        {
          word: 'contemporary',
          lemma: 'contemporary',
          ipa: '/kənˈtemprəri/',
          pos: 'adj.',
          category: 'cet4',
          meaning: '当代的；现代的',
          context: 'contemporary citizens find themselves overwhelmed'
        },
        {
          word: 'subtle',
          lemma: 'subtle',
          ipa: '/ˈsʌtl/',
          pos: 'adj.',
          category: 'cet4',
          meaning: '微妙的；难以察觉的；巧妙的',
          context: 'routinely employ subtle psychological triggers'
        },
        {
          word: 'cultivate',
          lemma: 'cultivate',
          ipa: '/ˈkʌltɪveɪt/',
          pos: 'v.',
          category: 'cet4',
          meaning: '培养；培育；陶冶',
          context: 'cultivate the discipline of slow, uninterrupted reading'
        }
      ],
      complexSentences: [
        {
          id: 'cs1',
          paragraphIndex: 0,
          difficulty: '高难 · 38 词',
          grammarTags: ['对比状语从句', '过去分词作宾补', '定语从句'],
          en: 'Whereas earlier industrial societies struggled primarily to overcome material scarcity, contemporary citizens find themselves overwhelmed by an endless flood of notifications, headlines, and algorithmic feeds that compete relentlessly for every waking moment.',
          segments: [
            { text: 'Whereas earlier industrial societies struggled primarily to overcome material scarcity, ', role: 'adverbial', label: '对比状语从句' },
            { text: 'contemporary citizens ', role: 'subject', label: '主句主语' },
            { text: 'find ', role: 'verb', label: '主句谓语' },
            { text: 'themselves overwhelmed by an endless flood of notifications, headlines, and algorithmic feeds ', role: 'object', label: '宾语 + 过去分词宾补' },
            { text: 'that compete relentlessly for every waking moment.', role: 'attributive', label: '限制性定语从句' }
          ],
          skeleton: {
            en: 'Contemporary citizens find themselves overwhelmed by a flood of feeds.',
            zh: '当代公民发现自己被信息流所淹没。',
            subject: 'contemporary citizens（当代公民）',
            verb: 'find（发现）',
            object: 'themselves overwhelmed...（自己处于被淹没的状态）'
          },
          clauses: [
            {
              role: 'adverbial',
              label: '① 对比状语从句（Whereas 引导）',
              target: '与主句形成古今对比',
              en: 'Whereas earlier industrial societies struggled primarily to overcome material scarcity,',
              zh: '早期工业社会主要致力于克服物质匮乏，而……'
            },
            {
              role: 'object',
              label: '② 宾语补足语结构（find + 宾语 + 过去分词）',
              target: '补充说明 themselves 所处的被动状态',
              en: 'themselves overwhelmed by an endless flood of notifications, headlines, and algorithmic feeds',
              zh: '自己被源源不断的通知、头条和算法信息流所淹没'
            },
            {
              role: 'attributive',
              label: '③ 限制性定语从句（that 引导）',
              target: '修饰前面的 notifications, headlines, and algorithmic feeds',
              en: 'that compete relentlessly for every waking moment.',
              zh: '（这些信息流）毫不留情地争夺着人们清醒时的每一刻。'
            }
          ],
          reorderSteps: [
            '先译前置的 Whereas 对比状语，汉语常用“早期……，而当代……”来自然承接；',
            '再译主句主干“当代公民发现自己被……所淹没”；',
            '末尾较长的 that 定语从句如果强行放进“被……的算法信息流”前面会头重脚轻，应果断拆成独立后置分句，加指代词“这些内容……”。'
          ],
          literalZh: '鉴于早期工业社会主要挣扎于克服物质稀缺，当代公民发现他们自己被无尽的争夺每一个清醒时刻的通知、头条和算法信息流的洪水淹没。',
          polishedZh: '早期工业社会主要致力于克服物质匮乏，而当代公民却发现自己被源源不断的通知、头条新闻和算法信息流所淹没，这些内容毫不留情地争夺着人们清醒时的每一刻。',
          techniques: [
            {
              name: '拆译法（长定语后置断句）',
              desc: '英语中修饰并列长名词的 that 定语从句（10 词左右）若硬译成前置“的”字短语，会极其拗口。拆成后置分句并补出“这些内容”衔接，中文立刻流畅。'
            },
            {
              name: '对比逻辑显化（Whereas 巧译）',
              desc: '句首 Whereas 表鲜明对照，不必生硬译成“然而/鉴于”，在后半句加入“而……却……”即可精准传达古今反差。'
            },
            {
              name: '隐喻转译（endless flood）',
              desc: 'flood 直译为“洪水”略显生硬，在信息语境中转译为“源源不断的……（所淹没）”更贴合汉语习惯。'
            }
          ]
        },
        {
          id: 'cs2',
          paragraphIndex: 1,
          difficulty: '中高 · 26 词',
          grammarTags: ['非限制性定语从句', '目的状语', '多处熟词生义'],
          en: 'Digital platforms, whose business models rest heavily on advertising revenue, routinely employ subtle psychological triggers to channel user curiosity into habitual engagement.',
          segments: [
            { text: 'Digital platforms, ', role: 'subject', label: '主句主语' },
            { text: 'whose business models rest heavily on advertising revenue, ', role: 'attributive', label: 'whose 引导非限制性定语从句' },
            { text: 'routinely employ ', role: 'verb', label: '主句谓语（熟词生义）' },
            { text: 'subtle psychological triggers ', role: 'object', label: '主句宾语' },
            { text: 'to channel user curiosity into habitual engagement.', role: 'nonfinite', label: '不定式作目的状语' }
          ],
          skeleton: {
            en: 'Digital platforms employ psychological triggers to channel curiosity into engagement.',
            zh: '数字平台采用心理触发机制，将好奇心引导为习惯性互动。',
            subject: 'Digital platforms（数字平台）',
            verb: 'employ（采用、运用）',
            object: 'subtle psychological triggers（微妙的心理触发机制）'
          },
          clauses: [
            {
              role: 'attributive',
              label: '① 非限制性定语从句（夹在主谓之间）',
              target: '补充说明 Digital platforms 的商业本质',
              en: 'whose business models rest heavily on advertising revenue,',
              zh: '其商业模式高度依赖广告收入'
            },
            {
              role: 'nonfinite',
              label: '② 不定式目的状语（to channel ... into ...）',
              target: '说明 employ triggers 的目的',
              en: 'to channel user curiosity into habitual engagement.',
              zh: '以便将用户的好奇心引导为习惯性的参与/互动'
            }
          ],
          reorderSteps: [
            '跳过中间逗号隔开的 whose 从句，先秒抓主谓宾：Digital platforms employ triggers；',
            '识别三大熟词生义：rest on（依赖）、employ（采用）、channel...into...（将…引导至…）；',
            '将较短的 whose 从句前置化作定语“商业模式高度依赖广告收入的数字平台”，再顺译谓语和目的状语。'
          ],
          literalZh: '数字平台，它们的商业模式沉重地休息在广告收入上，惯常雇佣微妙的心理扳机来把用户好奇心频道化进习惯性订婚。',
          polishedZh: '商业模式高度依赖广告收入的数字平台，惯常采用微妙的心理触发机制，将用户的好奇心引导为习惯性的高频互动。',
          techniques: [
            {
              name: '熟词生义精准排雷',
              desc: '一句话连藏 4 个经典熟词生义陷阱（rest / employ / triggers / channel / engagement）。一旦按初中熟义（休息/雇佣/频道/订婚）直译就会彻底偏题，务必结合语境判定动宾搭配。'
            },
            {
              name: '前移融合法（短定语从句前置）',
              desc: '夹在主谓之间的非限制性定语从句（7 词）长度适中，直接整合前置为“……的数字平台”，结构紧凑不拖沓。'
            }
          ]
        },
        {
          id: 'cs3',
          paragraphIndex: 1,
          difficulty: '高难 · 30 词',
          grammarTags: ['宾语从句', '现在分词作结果状语', '形容词短语作后置定语'],
          en: 'Yet neuroscientific research demonstrates that each rapid switch between tasks imposes a hidden cognitive tax, eroding the prefrontal networks responsible for deep comprehension and critical reflection.',
          segments: [
            { text: 'Yet ', role: 'adverbial', label: '转折连接词' },
            { text: 'neuroscientific research ', role: 'subject', label: '主句主语' },
            { text: 'demonstrates ', role: 'verb', label: '主句谓语' },
            { text: 'that each rapid switch between tasks imposes a hidden cognitive tax, ', role: 'object', label: 'that 引导宾语从句' },
            { text: 'eroding the prefrontal networks ', role: 'nonfinite', label: '现在分词作结果状语' },
            { text: 'responsible for deep comprehension and critical reflection.', role: 'attributive', label: '形容词短语作后置定语' }
          ],
          skeleton: {
            en: 'Research demonstrates that each switch imposes a tax, eroding networks.',
            zh: '研究表明，每次切换都会施加代价，侵蚀神经网络。',
            subject: 'neuroscientific research（神经科学研究）',
            verb: 'demonstrates（表明、证实）',
            object: 'that ... imposes a hidden cognitive tax（宾语从句）'
          },
          clauses: [
            {
              role: 'object',
              label: '① 宾语从句（that 引导）',
              target: '充当 demonstrates 的宾语，陈述核心研究结论',
              en: 'that each rapid switch between tasks imposes a hidden cognitive tax,',
              zh: '任务之间每一次快速的切换都会施加一笔隐形的认知重税'
            },
            {
              role: 'nonfinite',
              label: '② 现在分词结果状语（逗号 + eroding...）',
              target: '表示前面“施加认知税”所带来的自然结果',
              en: 'eroding the prefrontal networks',
              zh: '从而逐渐侵蚀前额叶神经网络'
            },
            {
              role: 'attributive',
              label: '③ 形容词短语后置定语（responsible for...）',
              target: '修饰前面的名词 prefrontal networks',
              en: 'responsible for deep comprehension and critical reflection.',
              zh: '负责深度理解与批判性反思的（前额叶神经网络）'
            }
          ],
          reorderSteps: [
            '按英文顺序先译出主句与宾语从句：“然而，神经科学研究表明，任务之间每一次快速切换都会带来隐形认知代价”；',
            '遇到逗号后的 eroding...，加逻辑词“从而/逐渐”转为并列动宾分句；',
            '把末尾后置定语 responsible for... 前置到“前额叶神经网络”之前，形成“负责……的前额叶神经网络”。'
          ],
          literalZh: '然而神经科学研究证明任务之间的每次快速切换施加了一个隐藏的认知税，侵蚀了负责深度理解和批判反思的前额叶网络。',
          polishedZh: '然而，神经科学研究表明，任务之间每一次快速的切换都会施加一笔隐形的认知“重税”，逐渐侵蚀负责深度理解与批判性反思的前额叶神经网络。',
          techniques: [
            {
              name: '非谓语转并列分句（逗号 + V-ing）',
              desc: '句尾逗号后的现在分词短语表自然顺承的结果，翻译时直接顺译为“（从而）逐渐侵蚀……”，符合汉语流水句的动态表达。'
            },
            {
              name: '后置形容词短语前置法',
              desc: '英语习惯把带介词补足语的形容词短语（responsible for...）放在名词之后，汉译时需将其倒置放回中心名词“前额叶神经网络”之前。'
            }
          ]
        },
        {
          id: 'cs4',
          paragraphIndex: 2,
          difficulty: '高难 · 42 词',
          grammarTags: ['时间/条件状语从句', 'not only...but also 递进', '形容词短语后置定语'],
          en: 'When we intentionally carve out device-free intervals and cultivate the discipline of slow, uninterrupted reading, we not only restore clarity to our own minds, but also yield a richer, more resilient culture capable of confronting the intricate challenges of our century.',
          segments: [
            { text: 'When we intentionally carve out device-free intervals and cultivate the discipline of slow, uninterrupted reading, ', role: 'adverbial', label: 'When 时间/条件状语从句' },
            { text: 'we ', role: 'subject', label: '主句主语' },
            { text: 'not only restore clarity to our own minds, but also yield ', role: 'verb', label: '并列递进谓语结构' },
            { text: 'a richer, more resilient culture ', role: 'object', label: '主句宾语' },
            { text: 'capable of confronting the intricate challenges of our century.', role: 'attributive', label: '形容词短语后置定语' }
          ],
          skeleton: {
            en: 'We not only restore clarity, but also yield a resilient culture.',
            zh: '我们不仅恢复头脑澄明，更能孕育出有韧性的文化。',
            subject: 'we（我们）',
            verb: 'not only restore ... but also yield ...（不仅恢复……而且孕育……）',
            object: 'clarity / a richer, more resilient culture'
          },
          clauses: [
            {
              role: 'adverbial',
              label: '① 时间/条件状语从句（含两个并列动宾）',
              target: '交代达成后续积极结果的先决行动',
              en: 'When we intentionally carve out device-free intervals and cultivate the discipline of slow, uninterrupted reading,',
              zh: '当我们有意识地开辟无电子设备时段，并培养缓慢、不间断的阅读修养时，'
            },
            {
              role: 'attributive',
              label: '② 形容词短语后置定语（capable of...）',
              target: '修饰宾语 culture，说明该文化具备的能力',
              en: 'capable of confronting the intricate challenges of our century.',
              zh: '使其有能力直面我们这个世纪错综复杂的挑战'
            }
          ],
          reorderSteps: [
            '顺译前置的 When 状语从句，注意 carve out（开辟/留出）与 cultivate the discipline（培养修养/定力）的地道搭配；',
            '译出 not only...but also 递进主干；',
            '末尾 capable of... 较长且前面 culture 已有两个前置修饰语（richer, more resilient），切忌再堆叠在“文化”前面，应拆出后置分句“使其有能力直面……”。'
          ],
          literalZh: '当我们故意刻出无设备间隔并耕种缓慢、不间断阅读的纪律时，我们不仅恢复清晰到我们自己的头脑，而且产出一种能够面对我们世纪复杂挑战的更丰富、更有弹性的文化。',
          polishedZh: '当我们有意识地开辟无电子设备的静心时段，并刻意培养缓慢而不被打断的阅读修养时，我们不仅能为自己的头脑恢复澄明，更能孕育出一种更加丰厚、更具韧性的文化，使其有能力直面我们这个世纪错综复杂的挑战。',
          techniques: [
            {
              name: '避免“的”字堆砌（定语拆分后置）',
              desc: '名词 culture 前面已有 richer, more resilient，若再把 capable of... 挤到前面会变成“一种能够面对我们世纪复杂挑战的更丰富更有韧性的文化”。把后置定语拆为“，使其有能力……”，节奏立刻舒展！'
            },
            {
              name: '抽象名词具象化与文雅选词',
              desc: 'discipline 在此不译死板的“纪律”，而译为“修养/习惯”；yield 译为“孕育出”，与 culture 搭配浑然天成。'
            }
          ]
        }
      ]
    },

    {
      id: 'sample_memory_forgetting',
      isSample: true,
      tag: '认知心理学 · 科普阅读',
      engine: '精选范例（Gemini 精读标准示范）',
      engineType: 'sample',
      createdAt: Date.now() - 86400000 * 2,
      titleEn: 'Memory, Forgetting, and the Paradox of Mastery',
      titleZh: '记忆、遗忘与精通之悖论',
      level: 'CET-6 / 考研学术精读',
      wordCount: 274,
      readingMinutes: 3,
      summaryEn:
        'Contrary to the popular belief that forgetting represents a flaw in human cognition, modern cognitive psychology reveals that strategic forgetting actually strengthens long-term learning. By forcing the brain to struggle during active retrieval rather than relying on effortless rereading, learners trigger deeper synaptic consolidation and build flexible, transferable mastery.',
      summaryZh:
        '与“遗忘是人类认知缺陷”的普遍看法相反，现代认知心理学揭示：适度遗忘实际上能强化长期学习效果。与轻松重读不同，让大脑在主动提取过程中经历适度的“提取困难”，能触发更深层的神经突触巩固，从而构建出灵活且可迁移的真正精通。',
      paragraphs: [
        {
          index: 0,
          role: 'P1 · 颠覆常识（遗忘并非记忆的敌人）',
          en: 'Students frequently treat forgetting as an embarrassing malfunction of the mind, yet cognitive scientists increasingly view it as an essential partner of durable learning. When learners reread highlighted notes repeatedly in a single evening, the growing sense of familiarity often masquerades as genuine mastery. This deceptive fluency, however, rarely survives the passage of time because effortless review fails to signal to the hippocampus that the material warrants permanent consolidation.',
          zh: '学生们常常把遗忘视作大脑令人尴尬的故障，但认知科学家却越来越倾向于将其看作牢固学习不可或缺的伙伴。当学习者在同一个晚上反复重读画了重点的笔记时，不断增强的熟悉感往往会伪装成真正的掌握。然而，这种具有欺骗性的流畅感很少能经得起时间的流逝，因为毫不费力的重温无法向海马体发出信号，表明这些材料值得进行永久性的记忆巩固。'
        },
        {
          index: 1,
          role: 'P2 · 核心机制（合意困难与主动提取效应）',
          en: 'What truly fortifies a memory trace is the slight friction encountered when we attempt to retrieve an idea just as it begins to fade. Psychologists term this counterintuitive phenomenon "desirable difficulty," noting that the very effort required to reconstruct an answer from scratch strengthens the neural pathways connecting concepts. In practical terms, closing the textbook to explain a principle in one\'s own words—even when the initial attempt feels halting and incomplete—yields far deeper retention than passive highlighting ever could.',
          zh: '真正能加固记忆痕迹的，正是当一个知识点刚开始模糊时，我们试图将其主动提取出来所遭遇的轻微阻力。心理学家将这种反直觉的现象称为“合意困难”，并指出：从零开始重构答案所耗费的努力本身，恰恰强化了连接各个概念的神经通路。从实践角度来说，合上教材、尝试用自己的话复述一条原理——哪怕最初的尝试磕磕绊绊、残缺不全——所能带来的长期记忆留存，也远胜于被动的划重点。'
        }
      ],
      keySentences: [
        {
          paragraphIndex: 0,
          role: 'P1 中心句 · 颠覆常识',
          en: 'Students frequently treat forgetting as an embarrassing malfunction of the mind, yet cognitive scientists increasingly view it as an essential partner of durable learning.',
          zh: '学生们常常把遗忘视作大脑令人尴尬的故障，但认知科学家却越来越倾向于将其看作牢固学习不可或缺的伙伴。',
          reason: '以学生日常认知与科学家观点的反差（yet）直接引出文章“遗忘有助于深度学习”的核心悖论。'
        },
        {
          paragraphIndex: 1,
          role: 'P2 中心句 · 机制核心',
          en: 'What truly fortifies a memory trace is the slight friction encountered when we attempt to retrieve an idea just as it begins to fade.',
          zh: '真正能加固记忆痕迹的，正是当一个知识点刚开始模糊时，我们试图将其主动提取出来所遭遇的轻微阻力。',
          reason: '用 What 引导的主语从句强力聚焦，直指全文核心科学机制：适度阻力（提取努力）才是巩固记忆的关键。'
        }
      ],
      vocabulary: [
        {
          word: 'passage',
          lemma: 'passage',
          ipa: '/ˈpæsɪdʒ/',
          pos: 'n.',
          category: 'polysemy',
          commonMeaning: '文章、段落',
          meaning: '（时间的）流逝、推移',
          tip: 'the passage of time 是固定搭配，绝非“时间的段落”，意为“时间的推移/流逝”。',
          context: 'rarely survives the passage of time'
        },
        {
          word: 'warrants',
          lemma: 'warrant',
          ipa: '/ˈwɒrənt/',
          pos: 'v.',
          category: 'polysemy',
          commonMeaning: '逮捕令、搜查令',
          meaning: '值得、使…有必要、证明…正当',
          tip: '作及物动词在学术文章中极其高频，warrant attention/consolidation 意为“值得关注/值得巩固”。',
          context: 'that the material warrants permanent consolidation.'
        },
        {
          word: 'term',
          lemma: 'term',
          ipa: '/tɜːm/',
          pos: 'v.',
          category: 'polysemy',
          commonMeaning: '学期、术语',
          meaning: '把…称为、命名（term A B）',
          tip: '此处作谓语动词，“Psychologists term this...”，译为“心理学家将此称为……”。',
          context: 'Psychologists term this counterintuitive phenomenon "desirable difficulty"'
        },
        {
          word: 'hippocampus',
          lemma: 'hippocampus',
          ipa: '/ˌhɪpəˈkæmpəs/',
          pos: 'n.',
          category: 'rare',
          meaning: '[神经科学术语] 海马体（大脑中负责将短期记忆转化为长期记忆的核心结构）',
          context: 'fails to signal to the hippocampus'
        },
        {
          word: 'consolidation',
          lemma: 'consolidation',
          ipa: '/kənˌsɒlɪˈdeɪʃn/',
          pos: 'n.',
          category: 'rare',
          meaning: '[认知神经术语] 记忆巩固（短期神经信号稳定化为长期记忆的生理过程）',
          context: 'warrants permanent consolidation.'
        },
        {
          word: 'counterintuitive',
          lemma: 'counterintuitive',
          ipa: '/ˌkaʊntərɪnˈtjuːɪtɪv/',
          pos: 'adj.',
          category: 'cet6',
          meaning: '反直觉的；违背直觉的',
          context: 'term this counterintuitive phenomenon'
        },
        {
          word: 'masquerades',
          lemma: 'masquerade',
          ipa: '/ˌmæskəˈreɪd/',
          pos: 'v.',
          category: 'cet6',
          meaning: '伪装；假扮（masquerade as）',
          context: 'often masquerades as genuine mastery.'
        },
        {
          word: 'fortifies',
          lemma: 'fortify',
          ipa: '/ˈfɔːtɪfaɪ/',
          pos: 'v.',
          category: 'cet6',
          meaning: '加固；强化；增强',
          context: 'What truly fortifies a memory trace'
        },
        {
          word: 'retrieve',
          lemma: 'retrieve',
          ipa: '/rɪˈtriːv/',
          pos: 'v.',
          category: 'cet4',
          meaning: '提取；检索；找回',
          context: 'attempt to retrieve an idea'
        },
        {
          word: 'friction',
          lemma: 'friction',
          ipa: '/ˈfrɪkʃn/',
          pos: 'n.',
          category: 'cet4',
          meaning: '阻力；摩擦；分歧',
          context: 'the slight friction encountered'
        }
      ],
      complexSentences: [
        {
          id: 'mf1',
          paragraphIndex: 0,
          difficulty: '高难 · 30 词',
          grammarTags: ['原因状语从句', '宾语从句嵌套', '熟词生义'],
          en: 'This deceptive fluency, however, rarely survives the passage of time because effortless review fails to signal to the hippocampus that the material warrants permanent consolidation.',
          segments: [
            { text: 'This deceptive fluency, ', role: 'subject', label: '主句主语' },
            { text: 'however, ', role: 'parenthetical', label: '转折插入语' },
            { text: 'rarely survives ', role: 'verb', label: '主句谓语' },
            { text: 'the passage of time ', role: 'object', label: '主句宾语' },
            { text: 'because effortless review fails to signal to the hippocampus ', role: 'adverbial', label: '原因状语从句' },
            { text: 'that the material warrants permanent consolidation.', role: 'object', label: 'signal 的宾语从句' }
          ],
          skeleton: {
            en: 'This fluency rarely survives time because review fails to signal that the material warrants consolidation.',
            zh: '这种流畅感经不起时间考验，因为轻松重温没能发出需要巩固的信号。',
            subject: 'This deceptive fluency（这种具欺骗性的流畅感）',
            verb: 'rarely survives（很少能经受住/存续）',
            object: 'the passage of time（时间的流逝）'
          },
          clauses: [
            {
              role: 'parenthetical',
              label: '① 句中转折插入语（however）',
              target: '承接前文，形成逻辑反转',
              en: 'however,',
              zh: '然而（汉译时通常前置到句首）'
            },
            {
              role: 'adverbial',
              label: '② 原因状语从句（because 引导）',
              target: '解释“为何流畅感无法持久”',
              en: 'because effortless review fails to signal to the hippocampus',
              zh: '因为毫不费力的重温无法向海马体传递信号'
            },
            {
              role: 'object',
              label: '③ 嵌套宾语从句（that 引导，作 signal 的直接宾语）',
              target: '说明传递给海马体的具体信号内容',
              en: 'that the material warrants permanent consolidation.',
              zh: '表明这些学习材料值得进行永久性的记忆巩固'
            }
          ],
          reorderSteps: [
            '把句中插入语 however 挪到最前面：“然而，”；',
            '顺译主句：“这种具有欺骗性的流畅感很少能经得起时间的流逝”；',
            '顺译 because 原因从句，遇到动词 signal to A that... 时，补充动词“表明/告诉它”自然引出嵌套的 that 从句。'
          ],
          literalZh: '这种欺骗性的流利，然而，很少幸存于时间的段落，因为无努力的复习未能向海马体发信号说材料担保永久合并。',
          polishedZh: '然而，这种具有欺骗性的流畅感很少能经得起时间的流逝，因为毫不费力的重温无法向海马体发出信号，表明这些材料值得进行永久性的记忆巩固。',
          techniques: [
            {
              name: '插入语前置法（however）',
              desc: '英语喜欢把 however 插在主谓之间，汉语则习惯放在句首统领全句转折。'
            },
            {
              name: '动宾拆解与增译引导词',
              desc: 'signal to sb. that... 中间插了介词短语，翻译时拆作“向海马体发出信号，表明……”，避免句子过长喘不过气。'
            }
          ]
        },
        {
          id: 'mf2',
          paragraphIndex: 1,
          difficulty: '高难 · 38 词',
          grammarTags: ['动名词长主语', '破折号让步插入语', '比较级结构'],
          en: 'In practical terms, closing the textbook to explain a principle in one\'s own words—even when the initial attempt feels halting and incomplete—yields far deeper retention than passive highlighting ever could.',
          segments: [
            { text: 'In practical terms, ', role: 'adverbial', label: '视角状语' },
            { text: 'closing the textbook to explain a principle in one\'s own words', role: 'subject', label: '动名词短语作长主语' },
            { text: '—even when the initial attempt feels halting and incomplete—', role: 'parenthetical', label: '双破折号让步插入语' },
            { text: 'yields ', role: 'verb', label: '主句谓语（熟词生义）' },
            { text: 'far deeper retention than passive highlighting ever could.', role: 'object', label: '比较结构宾语' }
          ],
          skeleton: {
            en: 'Closing the textbook to explain a principle yields deeper retention than highlighting could.',
            zh: '合上书自己复述原理所带来的记忆留存，远胜于划重点。',
            subject: 'closing the textbook to explain a principle in one\'s own words',
            verb: 'yields（带来、产生）',
            object: 'far deeper retention than passive highlighting ever could'
          },
          clauses: [
            {
              role: 'subject',
              label: '① 动名词复合主语',
              target: '充当全句主语，描述“主动提取”的具体动作',
              en: 'closing the textbook to explain a principle in one\'s own words',
              zh: '合上教材、尝试用自己的话复述一条原理'
            },
            {
              role: 'parenthetical',
              label: '② 双破折号插入语（让步补充）',
              target: '打断主谓，补充让步条件，读长难句时必须先跳过它找谓语 yields！',
              en: '—even when the initial attempt feels halting and incomplete—',
              zh: '——哪怕最初的尝试磕磕绊绊、残缺不全——'
            },
            {
              role: 'object',
              label: '③ 比较级结构（省略了重复动词 yield）',
              target: '与“被动划重点”形成鲜明对比',
              en: 'far deeper retention than passive highlighting ever could.',
              zh: '所能带来的记忆留存远比被动划重点要深厚得多'
            }
          ],
          reorderSteps: [
            '第一眼先用“跳过双破折号大法”，直接把主语 closing... 和远处的谓语 yields 连上线！',
            '保留中文破折号，在主语后自然插入让步说明“——哪怕最初尝试磕磕绊绊——”；',
            '将 yields far deeper retention than... 润色为“所能带来的长期记忆留存，也远胜于被动的划重点”。'
          ],
          literalZh: '在实际术语里，关闭教科书去用一个人自己的词解释原则——甚至当最初尝试感觉结巴和不完整——产出远更深的保留比被动高亮曾经能的。',
          polishedZh: '从实践角度来说，合上教材、尝试用自己的话复述一条原理——哪怕最初的尝试磕磕绊绊、残缺不全——所能带来的长期记忆留存，也远胜于被动的划重点。',
          techniques: [
            {
              name: '双破折号“跨桥寻谓”法',
              desc: '英语长难句最爱在主语和谓语之间塞入破折号插入语。拆句时先用括号把破折号内部屏蔽，瞬间就能锁定真正的主句谓语 yields！'
            },
            {
              name: '成语/四字格润色',
              desc: 'halting and incomplete 译成“磕磕绊绊、残缺不全”，既忠实原意又富有中文节奏感。'
            }
          ]
        }
      ]
    },

    {
      id: 'sample_urban_ecosystems',
      isSample: true,
      tag: '生态与城市 · 说明文',
      engine: '精选范例（Gemini 精读标准示范）',
      engineType: 'sample',
      createdAt: Date.now() - 86400000,
      titleEn: 'Urban Ecosystems: Reimagining the Concrete Frontier',
      titleZh: '城市生态系统：重塑钢筋水泥的新前沿',
      level: 'CET-4 / CET-6 生态科技精读',
      wordCount: 256,
      readingMinutes: 2,
      summaryEn:
        'Historically viewed as biological deserts detached from nature, modern cities are being reimagined by planners as living ecosystems. Through permeable pavements, green roofs, and native pollinator corridors, urban retrofitting mitigates heat islands and stormwater runoff while turning concrete neighborhoods into resilient habitats shared by humans and wildlife.',
      summaryZh:
        '现代城市历来被视作与自然割裂的“生物荒漠”，但如今规划者正将其重新构想为鲜活的生态系统。通过透水路面、绿色屋顶与本土传粉动物生态廊道，城市生态改造既缓解了热岛效应与暴雨径流，也让钢筋水泥社区蜕变为人与野生生物共享的韧性栖息地。',
      paragraphs: [
        {
          index: 0,
          role: 'P1 · 破除旧观（城市正从生态孤岛转向生态网络）',
          en: 'For decades, urban planners treated cities and wilderness as mutually exclusive spheres, sealing vast expanses of soil beneath impermeable asphalt and steel. As climate volatility intensifies, however, this rigid model has begun to reveal its fragility: heavy downpours routinely overwhelm aging drainage pipes, while dark rooftops trap heat and drive summer temperatures to hazardous extremes. In response, a growing movement in ecological design seeks to bridge the divide between built infrastructure and living nature.',
          zh: '几十年来，城市规划者一直将城市与荒野视作彼此排斥的领域，将大片土壤封死在不透水的沥青与钢铁之下。然而，随着气候波动不断加剧，这种僵化的模式开始暴露出其脆弱性：强降雨动辄让老化的排水管道不堪重负，而深色屋顶不断蓄积热量，将夏季气温推向危险的极端水平。作为回应，一股日益壮大的生态设计浪潮正致力于弥合人工基础设施与鲜活自然之间的鸿沟。'
        },
        {
          index: 1,
          role: 'P2 · 实践成效（海绵设施与生物廊道的协同收益）',
          en: 'By retrofitting dense neighborhoods with permeable pavements, vegetated roofs, and native pollinator corridors, forward-thinking municipalities are transforming concrete streets into sponge-like landscapes that absorb stormwater and cool local microclimates. Far from serving merely as decorative amenities, these green interventions deliver measurable economic dividends by lowering energy demand, cushioning flood damage, and restoring biodiversity right outside residents\' doorsteps.',
          zh: '通过用透水路面、植被屋顶和本土传粉生物廊道对高密度街区进行改造升级，富有远见的市政当局正把钢筋水泥街道转化为海绵般的景观，既能吸纳雨水又能为局部微气候降温。这些绿色干预措施绝非仅仅充当装点门面的休闲设施，它们还通过降低能源消耗、缓冲洪涝损失以及在居民家门口恢复生物多样性，带来了可衡量的经济红利。'
        }
      ],
      keySentences: [
        {
          paragraphIndex: 0,
          role: 'P1 中心句 · 范式转变',
          en: 'In response, a growing movement in ecological design seeks to bridge the divide between built infrastructure and living nature.',
          zh: '作为回应，一股日益壮大的生态设计浪潮正致力于弥合人工基础设施与鲜活自然之间的鸿沟。',
          reason: '位于段尾的总结型主题句，回应前文旧城市模式的弊端，顺势引出下一段生态改造方案。'
        },
        {
          paragraphIndex: 1,
          role: 'P2 中心句 · 核心价值',
          en: 'Far from serving merely as decorative amenities, these green interventions deliver measurable economic dividends by lowering energy demand, cushioning flood damage, and restoring biodiversity right outside residents\' doorsteps.',
          zh: '这些绿色干预措施绝非仅仅充当装点门面的休闲设施，它们还通过降低能源消耗、缓冲洪涝损失以及在居民家门口恢复生物多样性，带来了可衡量的经济红利。',
          reason: '用 Far from... 强力驳斥“绿化只是花瓶”的偏见，点明生态改造兼具经济与生态双重价值。'
        }
      ],
      vocabulary: [
        {
          word: 'bridge',
          lemma: 'bridge',
          ipa: '/brɪdʒ/',
          pos: 'v.',
          category: 'polysemy',
          commonMeaning: '桥梁',
          meaning: '弥合（分歧/鸿沟）、架起沟通桥梁',
          tip: 'bridge the divide/gap 是议论文极常见动词熟词生义。',
          context: 'seeks to bridge the divide between built infrastructure and living nature.'
        },
        {
          word: 'deliver',
          lemma: 'deliver',
          ipa: '/dɪˈlɪvə/',
          pos: 'v.',
          category: 'polysemy',
          commonMeaning: '送快递、递送',
          meaning: '带来、产出（可衡量的红利/成效）',
          tip: 'deliver dividends/results 意为“带来红利/交出成效”。',
          context: 'deliver measurable economic dividends'
        },
        {
          word: 'cushioning',
          lemma: 'cushion',
          ipa: '/ˈkʊʃn/',
          pos: 'v.',
          category: 'polysemy',
          commonMeaning: '坐垫、靠垫',
          meaning: '缓冲、减轻（灾害/冲击造成的损失）',
          tip: '作动词表示像软垫一样“缓冲、削弱负面冲击”。',
          context: 'cushioning flood damage'
        },
        {
          word: 'impermeable',
          lemma: 'impermeable',
          ipa: '/ɪmˈpɜːmiəbl/',
          pos: 'adj.',
          category: 'rare',
          meaning: '[水文/城市术语] 不透水的、不可渗透的',
          context: 'beneath impermeable asphalt and steel.'
        },
        {
          word: 'retrofitting',
          lemma: 'retrofitting',
          ipa: '/ˌretrəʊˈfɪtɪŋ/',
          pos: 'n./v.',
          category: 'rare',
          meaning: '[工程/规划术语] 对既有建筑或街区进行升级改造',
          context: 'By retrofitting dense neighborhoods'
        },
        {
          word: 'microclimates',
          lemma: 'microclimate',
          ipa: '/ˈmaɪkrəʊklaɪmət/',
          pos: 'n.',
          category: 'rare',
          meaning: '[生态/气象术语] 局部微气候、小气候',
          context: 'cool local microclimates.'
        },
        {
          word: 'pollinator',
          lemma: 'pollinator',
          ipa: '/ˈpɒlɪneɪtə/',
          pos: 'n.',
          category: 'rare',
          meaning: '[生态术语] 传粉生物（如蜜蜂、蝴蝶等）',
          context: 'native pollinator corridors'
        },
        {
          word: 'volatility',
          lemma: 'volatile',
          ipa: '/ˌvɒləˈtɪləti/',
          pos: 'n.',
          category: 'cet6',
          meaning: '剧烈波动性；不稳定状态',
          context: 'As climate volatility intensifies'
        },
        {
          word: 'municipalities',
          lemma: 'municipal',
          ipa: '/mjuːˌnɪsɪˈpælətiz/',
          pos: 'n.',
          category: 'cet6',
          meaning: '市政当局；自治市',
          context: 'forward-thinking municipalities'
        },
        {
          word: 'infrastructure',
          lemma: 'infrastructure',
          ipa: '/ˈɪnfrəstrʌktʃə/',
          pos: 'n.',
          category: 'cet4',
          meaning: '基础设施',
          context: 'built infrastructure and living nature.'
        }
      ],
      complexSentences: [
        {
          id: 'ue1',
          paragraphIndex: 1,
          difficulty: '高难 · 33 词',
          grammarTags: ['方式状语（By + V-ing）', '定语从句含并列谓语'],
          en: 'By retrofitting dense neighborhoods with permeable pavements, vegetated roofs, and native pollinator corridors, forward-thinking municipalities are transforming concrete streets into sponge-like landscapes that absorb stormwater and cool local microclimates.',
          segments: [
            { text: 'By retrofitting dense neighborhoods with permeable pavements, vegetated roofs, and native pollinator corridors, ', role: 'adverbial', label: 'By 引导方式状语' },
            { text: 'forward-thinking municipalities ', role: 'subject', label: '主句主语' },
            { text: 'are transforming ', role: 'verb', label: '主句谓语' },
            { text: 'concrete streets into sponge-like landscapes ', role: 'object', label: '宾语 + 转换结果' },
            { text: 'that absorb stormwater and cool local microclimates.', role: 'attributive', label: 'that 引导定语从句' }
          ],
          skeleton: {
            en: 'Municipalities are transforming concrete streets into sponge-like landscapes.',
            zh: '市政当局正将水泥街道改造为海绵般的景观。',
            subject: 'forward-thinking municipalities（富有远见的市政当局）',
            verb: 'are transforming ... into ...（正在将…转化为…）',
            object: 'concrete streets → sponge-like landscapes'
          },
          clauses: [
            {
              role: 'adverbial',
              label: '① 方式状语（By retrofitting A with B）',
              target: '交代改造所采用的三项具体生态手段',
              en: 'By retrofitting dense neighborhoods with permeable pavements, vegetated roofs, and native pollinator corridors,',
              zh: '通过用透水路面、植被屋顶和本土传粉生物廊道对高密度街区进行改造升级，'
            },
            {
              role: 'attributive',
              label: '② 定语从句（修饰 landscapes，内含两个并列动作）',
              target: '说明“海绵景观”的两大生态功能',
              en: 'that absorb stormwater and cool local microclimates.',
              zh: '既能吸纳雨水，又能为局部微气候降温'
            }
          ],
          reorderSteps: [
            '英文把较长的 By 方式状语放句首，中文完全可以顺译为“通过用……对高密度街区进行改造升级”；',
            '顺译主句“富有远见的市政当局正把钢筋水泥街道转化为海绵般的景观”；',
            '句尾 that 定语从句表功能说明，拆出后置分句，并用“既能……又能……”连接两个并列谓语 absorb 与 cool。'
          ],
          literalZh: '通过用透水路面、植被屋顶和本土传粉者走廊改装密集社区，前瞻性的市政当局正在把混凝土街道转变为吸收暴风雨水和冷却局部微气候的海绵状景观。',
          polishedZh: '通过用透水路面、植被屋顶和本土传粉生物廊道对高密度街区进行改造升级，富有远见的市政当局正把钢筋水泥街道转化为海绵般的景观，既能吸纳雨水又能为局部微气候降温。',
          techniques: [
            {
              name: '并列功能定语后置 + 关联词增译',
              desc: '定语从句含两个并列动宾结构（absorb... and cool...）时，后置并补出“既能……又能……”，清晰利落。'
            },
            {
              name: '专业术语准确落地',
              desc: 'stormwater 不必死译“暴风雨的水”，译作城市水文常用词“雨水/暴雨径流”；retrofitting 译为“改造升级”。'
            }
          ]
        }
      ]
    }
  ];

  if (window.LexiRead) {
    window.LexiRead.Samples = SAMPLES;
  }
})();
