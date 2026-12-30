/* ============================================================================
   High-Frequency Academic, Textbook & CET-4/6 Multi-Word Phrases / Collocations
   Format: phrase|meaning|tip
   ============================================================================ */
(function () {
  'use strict';

  const RAW_PHRASES = `
account for|解释…的原因；占（一定比例）|四六级阅读超高频：既可表因果解释，也可表数据占比。
apart from|除…之外（还有/不包括）|需结合语境判断是“除此之外还包含”还是“除了…之外别无”。
as opposed to|与…截然相反；而非|用于引出强烈对比，翻译时常译为“而非/而不是”。
at odds with|与…格格不入；与…有分歧|常用来表达理论、群体或事实之间的冲突矛盾。
at stake|处于紧要关头；攸关成败/存亡|字面非“木桩”，而是“利害攸关、悬于一线”。
at the expense of|以牺牲…为代价|议论文利弊权衡必考短语。
at the heart of|处于…的核心；是…的根本所在|用于点明问题本质或核心矛盾。
bear fruit|结出硕果；取得成效|熟词生义固定搭配，常指努力或改革见效。
bear the brunt of|首当其冲承受（冲击/损失）|多用于经济、气候或危机类课文。
bear witness to|见证；为…作证|书面语高频表达。
bridge the divide|弥合分歧；消除鸿沟|bridge 作动词表“架桥弥合”。
bridge the gap|缩小差距；弥合鸿沟|议论文对策段高频短语。
bring about|引发；促成；导致|中性偏书面，相当于 cause / lead to。
brush aside|不予理会；轻率搁置|常指忽视警告、反对意见或批评。
by contrast|相比之下；与之形成对比|段落或句间强对比信号词。
by no means|绝不；决非|放句首时主句需部分倒装！
by virtue of|凭借；由于；依靠|学术书面高频因果介词短语。
carve out|开辟；艰苦赢得（空间/时段/事业）|常搭配 niche / interval / career。
cast doubt on|对…提出质疑；使…受到怀疑|cast 在此意为“投下（阴影/疑虑）”。
cast light on|阐明；有助于理解|同义短语：shed light on。
come to terms with|逐渐接受（艰难现实）；妥协适应|不可直译为“来到学期”，指心理接纳现实。
come under fire|遭到猛烈抨击/批评|新闻与社评高频隐喻。
contrary to|与…相反|常放句首引出颠覆常识的论点。
cope with|妥善应对；克服（困难/压力）|强调成功应付棘手局面。
draw a distinction|加以区分；划清界限|常配 between A and B。
draw upon|借鉴；利用；汲取（经验/资源）|也写作 draw on。
drive home|把（观点）讲透；使人充分理解|drive home a point 为经典搭配。
dwell on|沉溺于；详尽思考/细究|既可表消极沉湎过去，也可表深入钻研复杂观念。
fall short of|达不到（标准/预期）；欠缺|常用于评估政策或方案的不足。
far from|绝非；远非；完全不是|Far from doing... 放句首表强否定对比！
feed into|助长；汇入；促成（循环/趋势）|分析恶性循环或系统机制高频词。
follow suit|效仿；照着做|源自纸牌“跟牌”，阅读中指“纷纷效仿”。
for the sake of|为了…的缘故；看在…的份上|交代目的或牺牲的对象。
from scratch|从零开始；白手起家|构建或重写某事物时常用。
gain currency|流行起来；广为流传；获得认可|currency 此处指“通用性/流行度”。
get rid of|摆脱；清除|口语与书面均高频。
give rise to|引起；导致；催生|因果论证书面高频动词短语。
give way to|让位于；被…取代；屈服于|描述时代更迭或情绪失控。
go beyond|超越；超出…的范围|表示不仅限于某一层面。
grapple with|努力应对；苦苦思索解决（难题）|比 deal with 更强调艰难搏斗感。
guard against|防范；警惕避免|议论文提防风险常用搭配。
hammer out|经过艰苦谈判达成（协议/方案）|形象表达反复敲定细节。
head off|预先阻止；拦截化解（危机）|防止事态进一步恶化。
hedge against|规避（风险）；对冲|经济与决策文本高频。
hit home|切中要害；发人深省；触动人心|常用于比喻言论或现实冲击深刻。
hold fast to|牢牢坚持（信念/原则）|fast 在此意为“牢固地”。
hold sway|占主导地位；支配影响|书面语，描述某种思想或力量盛行。
hold true|依然成立；同样适用|论证规律或结论普适性时高频。
home in on|精准锁定；直指（核心问题）|home 作动词表“自动归航聚焦”。
in accordance with|依照；符合（规定/原则）|法律、制度与学术文本高频。
in essence|本质上；实质上|引出概括提炼的中心判断信号词。
in large measure|在很大程度上|同义：to a large extent。
in light of|鉴于；考虑到（新证据/新情况）|正式因果/背景引导短语。
in pursuit of|为了追求…|常作目的状语或后置定语。
in response|作为回应|常衔接“前文问题 → 本段对策”。
in sharp contrast|形成鲜明对比|强调两者反差极大。
in terms of|就…而言；在…方面|切换分析维度的超高频短语。
in the face of|面对（困难/挑战/压力）|强调在逆境或阻力之下。
in the long run|从长远来看|与 short-term 相对。
in the wake of|继…之后；受…的波及影响|源自船尾波浪，常指重大事件后的余波。
in turn|反过来；继而；依次|揭示连锁因果或相互作用关系。
inasmuch as|鉴于；因为；在…程度上|正式学术原因/限定连词。
iron out|消除（分歧/小故障）；理顺|iron 作动词意为“熨平”。
keep pace with|跟上…的步伐；与…同步发展|科技与社会变迁类课文必考。
lay the foundation for|为…奠定基础|用于总结前驱条件的意义。
lose sight of|忽略；忘却（核心目标/本质）|切忌直译“看不见”，意为“顾此失彼而遗忘”。
make headway|取得进展；有所推进|常用于克服困难后取得突破。
make sense of|理解；弄懂（复杂事物）|强调理清头绪、找到意义。
narrow down|缩小（范围/选项）|逐步聚焦筛选时使用。
on behalf of|代表；为了…的利益|正式代表关系表达。
on the brink of|处于…的边缘；濒临|常配 collapse / crisis / breakthrough。
on the contrary|恰恰相反|强转折反驳信号词。
on the grounds that|理由是；基于…的根据|正式引出论据或判决理由。
on the whole|总体而言；大体上|归纳总结信号短语。
on track|按计划推进；步入正轨|反义：off track。
over time|随着时间的推移；久而久之|描述长期渐进演变。
owing to|由于；因为|书面原因介词短语，同 due to。
paper over|掩盖（裂痕/分歧）；粉饰太平|paper over the cracks 为常见习语。
pave the way for|为…铺平道路；创造先决条件|强调前事对后事的促成作用。
pay dividends|带来丰厚回报；见成效|比喻早期投入在后期收获红利。
pin down|准确界定；查明真相；迫使明确表态|强调消除模糊、钉牢细节。
play a role|发挥作用；扮演角色|常配 critical / pivotal / central role。
prior to|在…之前|正式时间介词短语，后接名词或动名词。
provided that|只要；在…条件下|条件状语从句连词，绝非“提供”！
push the boundaries|突破边界；开拓极限|创新与科研类文章高频。
put a strain on|给…带来沉重压力/负担|strain 意为“张力/重负”。
rather than|而不是；而非|表取舍对比，连接前后平行成分。
read between the lines|领会言外之意；读出潜台词|阅读理解高频习语。
regardless of|不管；不顾|让步介词短语，后接名词/从句。
reserve judgment|保留意见；暂不作定论|强调审慎客观的态度。
rest on|取决于；建立在…基础之上|熟词生义超高频搭配（也作 rest upon）。
rise to the occasion|临危不乱；成功应对严峻挑战|occasion 此处指“重大考验关头”。
root out|彻底根除；连根拔起|常搭配 corruption / bias / flaw。
rule out|排除…的可能性|rule 作动词表“裁定排除”。
run counter to|与…背道而驰；违背|counter 在此作副词“相反地”。
set the stage for|为…做好铺垫；创造条件|源自戏剧“搭好舞台”。
settle for|勉强接受；退而求其次|常带妥协不甘的语气。
shed light on|阐明；揭示；使更易于理解|学术论文解释机制最爱用短语之一。
shift the blame|推卸责任|shift 表“转移、转嫁”。
spare no effort|不遗余力；竭尽全力|spare 表“吝惜”，否定即“毫不吝惜”。
speak volumes|意味深长；充分说明|volume 不指音量，意为“胜过千言万语”。
spell disaster|招致灾难；意味着灾难|spell 作动词意为“招致/预示”。
spring from|源于；由…产生|spring 作动词表“涌出、起源”。
square with|与…相符；使…自圆其说|多用于否定或疑问语境（能否吻合）。
stamp out|彻底消除；扑灭|常搭配 poverty / disease / prejudice。
stand the test of time|经受住时间的考验|评价经典思想或制度常用。
stem from|起源于；由…造成|stem 作动词表“源于”，绝非“树茎”。
strike a balance|取得平衡；找到折中点|常配 between A and B。
strike a chord|引起共鸣；触动心弦|源自音乐“拨动和弦”。
subject to|受制于；易遭受…影响；以…为前提|学术与法律文本极高频！
subscribe to|赞同；认同（观点/理论）|切勿译为“订阅杂志”，议论文必译“认同”。
take a toll on|对…造成惨重代价/损害|也作 take a heavy toll。
take for granted|视作理所当然；不知珍惜|常用于批判习以为常的偏见。
take into account|将…纳入考量；考虑到|正式表达：take sth. into account。
take stock of|全面审视；盘点评估（现状）|stock 原指库存，引申为复盘局势。
tap into|开发利用；发掘（潜力/资源/需求）|tap 作动词意为“接通、发掘”。
throw into sharp relief|使…形成鲜明反差；格外凸显|relief 指浮雕般的立体反差。
tip the scales|打破平衡；起决定性作用|scales 指天平秤盘。
to a large extent|在很大程度上|修饰论断的程度副词短语。
to no avail|徒劳无功；毫无效果|书面语高频，常置句尾。
touch on|简略提及；涉及（话题）|也作 touch upon。
translate into|转化为；演变为；落实为|切忌死译“翻译成”，后常接抽象结果。
turn the tide|扭转局势；力挽狂澜|tide 指潮流大势。
ward off|抵挡；避开（危险/疾病/批评）|动词短语，表主动防范。
weather the storm|安全渡过风暴/危机|weather 作动词表“经受住考验”。
wind down|逐步放缓；收尾结束|wind 读 /waɪnd/。
wind up|最终落得；以…告终|常接不太理想的结局。
wipe out|彻底清除；毁灭|强调完全抹去。
wreak havoc|造成巨大破坏/混乱|wreak 常专配 havoc。
yield to|向…屈服；让步于|注意区分：及物 yield 表“产出”，yield to 表“屈服”。
`;

  if (window.LexiRead && window.LexiRead.Dict && window.LexiRead.Dict.PHRASES) {
    const lines = RAW_PHRASES.split('\n');
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) continue;
      const p = line.split('|');
      const phrase = (p[0] || '').trim().toLowerCase();
      if (!phrase) continue;
      window.LexiRead.Dict.PHRASES.set(phrase, {
        phrase,
        meaning: (p[1] || '').trim(),
        tip: (p[2] || '').trim(),
        category: 'phrase'
      });
    }
  }
})();
