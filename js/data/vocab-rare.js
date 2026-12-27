/* ============================================================================
   Rare Words, Academic / Domain Terminology & Everyday Basic Exclusion List
   Format: word|ipa|pos|meaning
   ============================================================================ */
(function () {
  'use strict';

  const RAW_RARE = `
algorithm|/ˈælɡərɪðəm/|n. [计算机术语]|算法；计算流程
algorithmic|/ˌælɡəˈrɪðmɪk/|adj. [科技/社科术语]|算法的；算法驱动的
amygdala|/əˈmɪɡdələ/|n. [神经科学术语]|杏仁核（大脑情绪中枢）
anthropocene|/ˈænθrəpəsiːn/|n. [地质/生态术语]|人类世（人类深刻影响地球生态的地质时代）
anthropomorphism|/ˌænθrəpəˈmɔːfɪzəm/|n. [哲学/心理术语]|拟人化；赋予非人类事物以人类特征
apoptosis|/ˌæpɒpˈtəʊsɪs/|n. [生物术语]|细胞凋亡；程序性细胞死亡
arbitrage|/ˈɑːbɪtrɑːʒ/|n. [金融术语]|套利；跨市场价差交易
astrophysics|/ˌæstrəʊˈfɪzɪks/|n. [物理术语]|天体物理学
autonomic|/ˌɔːtəˈnɒmɪk/|adj. [医学/神经术语]|自主神经系统的；非自主调节的
biogeography|/ˌbaɪəʊdʒiˈɒɡrəfi/|n. [生态术语]|生物地理学
biomimicry|/ˌbaɪəʊˈmɪmɪkri/|n. [工程/生态术语]|仿生学；模仿自然机制的设计
biophilic|/ˌbaɪəʊˈfɪlɪk/|adj. [建筑/生态术语]|亲生命设计的；亲近自然的
biosphere|/ˈbaɪəsfɪə/|n. [生态术语]|生物圈
bipartisan|/ˌbaɪpɑːtɪˈzæn/|adj. [政治术语]|两党的；跨党派合作的
bourgeoisie|/ˌbʊəʒwɑːˈziː/|n. [社会学术语]|资产阶级；中产阶层
capitalism|/ˈkæpɪtəlɪzəm/|n. [经济/社科术语]|资本主义
carbonaceous|/ˌkɑːbəˈneɪʃəs/|adj. [化学/地质术语]|含碳的；碳质的
carcinogen|/kɑːˈsɪnədʒən/|n. [医学术语]|致癌物质
catalysis|/kəˈtæləsɪs/|n. [化学术语]|催化作用
causality|/kɔːˈzæləti/|n. [哲学/科学术语]|因果关系；因果律
cognition|/kɒɡˈnɪʃn/|n. [心理学术语]|认知过程；认知能力
commodify|/kəˈmɒdɪfaɪ/|v. [经济/社会术语]|将…商品化
conflate|/kənˈfleɪt/|v. [学术高频]|混为一谈；将两事物不当合并
consolidation|/kənˌsɒlɪˈdeɪʃn/|n. [认知/神经/金融术语]|记忆巩固；整合；合并
constructivism|/kənˈstrʌktɪvɪzəm/|n. [教育/哲学术语]|建构主义
contagion|/kənˈteɪdʒən/|n. [医学/金融术语]|传染；金融风险蔓延
cortex|/ˈkɔːteks/|n. [神经科学术语]|大脑皮层；皮质
cosmology|/kɒzˈmɒlədʒi/|n. [物理/哲学术语]|宇宙学
counterfactual|/ˌkaʊntəˈfæktʃuəl/|adj./n. [逻辑/社科术语]|反事实的；假设性反推
cryptography|/krɪpˈtɒɡrəfi/|n. [计算机术语]|密码学
cybernetics|/ˌsaɪbəˈnetɪks/|n. [系统科学术语]|控制论
decarbonize|/diːˈkɑːbənaɪz/|v. [气候/能源术语]|脱碳；减少碳排放
deconstruction|/ˌdiːkənˈstrʌkʃn/|n. [文学/哲学术语]|解构主义；拆解分析
deflation|/dɪˈfleɪʃn/|n. [经济术语]|通货紧缩
demography|/dɪˈmɒɡrəfi/|n. [社会学术语]|人口统计学
deregulation|/ˌdiːreɡjuˈleɪʃn/|n. [经济/政策术语]|放松管制
determinism|/dɪˈtɜːmɪnɪzəm/|n. [哲学/科学术语]|决定论
dialectic|/ˌdaɪəˈlektɪk/|n./adj. [哲学术语]|辩证法；辩证的
diaspora|/daɪˈæspərə/|n. [历史/社科术语]|离散族群；海外侨民群体
digitalization|/ˌdɪdʒɪtəlaɪˈzeɪʃn/|n. [科技/经济术语]|数字化转型
dissonance|/ˈdɪsənəns/|n. [心理/音乐术语]|失调（cognitive dissonance 认知失调）；不和谐
dopamine|/ˈdəʊpəmiːn/|n. [神经科学术语]|多巴胺（大脑奖赏机制神经递质）
ecotone|/ˈiːkəʊtəʊn/|n. [生态术语]|生态交错带；群落过渡区
ecosystem|/ˈiːkəʊsɪstəm/|n. [生态/商业术语]|生态系统；产业生态
electromagnetism|/ɪˌlektrəʊˈmæɡnətɪzəm/|n. [物理术语]|电磁学
empiricism|/ɪmˈpɪrɪsɪzəm/|n. [哲学术语]|经验主义；实证主义
encoding|/ɪnˈkəʊdɪŋ/|n. [认知/计算机术语]|信息编码；记忆编码
endogenous|/enˈdɒdʒənəs/|adj. [经济/生物术语]|内生的；由内部因素产生的
entropy|/ˈentrəpi/|n. [物理/信息论术语]|熵；系统无序度
epidemiology|/ˌepɪˌdiːmiˈɒlədʒi/|n. [医学术语]|流行病学
epigenetics|/ˌepɪdʒəˈnetɪks/|n. [生物术语]|表观遗传学
epistemology|/ɪˌpɪstəˈmɒlədʒi/|n. [哲学术语]|认识论；知识论
ergonomics|/ˌɜːɡəˈnɒmɪks/|n. [工程术语]|人体工程学
ethnography|/eθˈnɒɡrəfi/|n. [人类学术语]|民族志；田野观察研究
eugenics|/juːˈdʒenɪks/|n. [历史/生物伦理]|优生学
evapotranspiration|/ɪˌvæpəʊˌtrænspəˈreɪʃn/|n. [生态/气象术语]|蒸散作用（蒸发与植物蒸腾总和）
exogenous|/ekˈsɒdʒənəs/|adj. [经济/生物术语]|外生的；外部因素驱动的
externality|/ˌekstɜːˈnæləti/|n. [经济术语]|外部性（行为对第三方产生的未计价影响）
falsifiable|/ˈfɔːlsɪfaɪəbl/|adj. [科学哲学]|可证伪的
fiduciary|/fɪˈdjuːʃəri/|adj./n. [法律/金融术语]|信托的；受托责任人
geopolitics|/ˌdʒiːəʊˈpɒlətɪks/|n. [国际关系术语]|地缘政治学
genome|/ˈdʒiːnəʊm/|n. [生物术语]|基因组
gentrification|/ˌdʒentrɪfɪˈkeɪʃn/|n. [城市规划/社会术语]|城市绅士化（中产迁入致旧区改造与原住民外迁）
gerontology|/ˌdʒerənˈtɒlədʒi/|n. [医学/社会术语]|老年学
globalization|/ˌɡləʊbəlaɪˈzeɪʃn/|n. [社科/经济术语]|全球化
greenhouse|/ˈɡriːnhaʊs/|n. [气候/生态术语]|温室（greenhouse gas 温室气体）
hermeneutics|/ˌhɜːməˈnjuːtɪks/|n. [哲学/文学术语]|诠释学；文本解释学
heuristic|/hjʊəˈrɪstɪk/|n./adj. [认知/计算机术语]|启发式规则；经验捷径
hippocampus|/ˌhɪpəˈkæmpəs/|n. [神经科学术语]|海马体（负责长期记忆形成）
historiography|/hɪˌstɔːriˈɒɡrəfi/|n. [历史学术语]|史学史；历史编纂学
homeostasis|/ˌhəʊmiəˈsteɪsɪs/|n. [生物/系统术语]|体内平衡；稳态调节
hydrology|/haɪˈdrɒlədʒi/|n. [地理/生态术语]|水文学
hyperconnectivity|/ˌhaɪpəkənekˈtɪvəti/|n. [数字社会术语]|超连接状态；全时互联
immunology|/ˌɪmjuˈnɒlədʒi/|n. [医学术语]|免疫学
impermeable|/ɪmˈpɜːmiəbl/|adj. [城市/水文术语]|不透水的（impermeable surface 硬质不透水路面）
interdisciplinary|/ˌɪntədɪsəˈplɪnəri/|adj. [学术高频]|跨学科的
interoperability|/ˌɪntərˌɒpərəˈbɪləti/|n. [计算机/工程术语]|互操作性；系统兼容互通能力
jurisprudence|/ˌdʒʊərɪsˈpruːdns/|n. [法学术语]|法理学；法学体系
keynesian|/ˈkeɪnziən/|adj. [经济术语]|凯恩斯主义的（主张政府宏观干预）
kinetic|/kɪˈnetɪk/|adj. [物理术语]|动能的；运动的
laissez-faire|/ˌleɪseɪ ˈfeə/|n./adj. [经济/政策术语]|自由放任主义
latency|/ˈleɪtnsi/|n. [计算机/心理术语]|延迟；潜伏期
liminal|/ˈlɪmɪnl/|adj. [人类学/文学术语]|阈限的；处于过渡边界状态的
linguistics|/lɪŋˈɡwɪstɪks/|n. [语言学术语]|语言学
liquidity|/lɪˈkwɪdəti/|n. [金融术语]|流动性；变现能力
lithosphere|/ˈlɪθəsfɪə/|n. [地质术语]|岩石圈
macroeconomics|/ˌmækrəʊˌiːkəˈnɒmɪks/|n. [经济术语]|宏观经济学
meritocracy|/ˌmerɪˈtɒkrəsi/|n. [政治/社会术语]|精英统治；唯才任用体制
metacognition|/ˌmetəkɒɡˈnɪʃn/|n. [教育/心理术语]|元认知（对自身认知过程的监控与反思）
metallurgy|/məˈtælədʒi/|n. [工程术语]|冶金学
metaphysics|/ˌmetəˈfɪzɪks/|n. [哲学术语]|形而上学
microbiome|/ˌmaɪkrəʊˈbaɪəʊm/|n. [生物/医学术语]|微生物群落
microclimate|/ˈmaɪkrəʊklaɪmət/|n. [城市/生态术语]|微气候；局部小气候
microeconomics|/ˌmaɪkrəʊˌiːkəˈnɒmɪks/|n. [经济术语]|微观经济学
monetize|/ˈmʌnɪtaɪz/|v. [商业/互联网术语]|变现；将…货币化
monoculture|/ˈmɒnəkʌltʃə/|n. [生态/农业术语]|单一栽培；文化单一化
morphology|/mɔːˈfɒlədʒi/|n. [语言/生物术语]|形态学；词形构造
multilateralism|/ˌmʌltiˈlætərəlɪzəm/|n. [国际关系术语]|多边主义
mutagenesis|/ˌmjuːtəˈdʒenəsɪs/|n. [生物术语]|诱变过程；基因突变机制
nanotechnology|/ˌnænəʊtekˈnɒlədʒi/|n. [科技术语]|纳米技术
neoliberalism|/ˌniːəʊˈlɪbərəlɪzəm/|n. [经济/政治术语]|新自由主义
neurogenesis|/ˌnjʊərəʊˈdʒenəsɪs/|n. [神经科学术语]|神经发生（新神经元生成）
neuroplasticity|/ˌnjʊərəʊplæˈstɪsəti/|n. [神经科学术语]|神经可塑性（大脑随学习重塑连接的能力）
neurotransmitter|/ˌnjʊərəʊtrænzˈmɪtə/|n. [神经科学术语]|神经递质
nihilism|/ˈnaɪəlɪzəm/|n. [哲学术语]|虚无主义
normative|/ˈnɔːmətɪv/|adj. [社科/伦理术语]|规范性的；建立价值标准的
oligopoly|/ˌɒlɪˈɡɒpəli/|n. [经济术语]|寡头垄断
ontology|/ɒnˈtɒlədʒi/|n. [哲学/信息学术语]|本体论；知识本体
paleontology|/ˌpæliɒnˈtɒlədʒi/|n. [地质/生物术语]|古生物学
pathology|/pəˈθɒlədʒi/|n. [医学术语]|病理学；病态机制
patriarchy|/ˈpeɪtriɑːki/|n. [社会学术语]|父权制
permafrost|/ˈpɜːməfrɒst/|n. [地理/气候术语]|永久冻土层
permeable|/ˈpɜːmiəbl/|adj. [城市/水文术语]|可渗透的；透水的
phenomenology|/fəˌnɒmɪˈnɒlədʒi/|n. [哲学术语]|现象学
photosynthesis|/ˌfəʊtəʊˈsɪnθəsɪs/|n. [生物术语]|光合作用
phylogeny|/faɪˈlɒdʒəni/|n. [生物术语]|系统发育；物种演化史
physiology|/ˌfɪziˈɒlədʒi/|n. [生物/医学术语]|生理学
plankton|/ˈplæŋktən/|n. [海洋生物术语]|浮游生物
plasticity|/plæˈstɪsəti/|n. [神经/材料术语]|可塑性；适应重塑能力
pollinator|/ˈpɒlɪneɪtə/|n. [生态术语]|传粉媒介（如蜜蜂、蝴蝶）
polyglot|/ˈpɒliɡlɒt/|n./adj. [语言学术语]|通晓多门语言的人；多语的
positivism|/ˈpɒzətɪvɪzəm/|n. [哲学/社科术语]|实证主义
pragmatics|/præɡˈmætɪks/|n. [语言学术语]|语用学（研究语言在具体语境中的真实含义）
prefrontal|/ˌpriːˈfrʌntl/|adj. [神经科学术语]|前额叶的（负责理性决策与专注控制）
proletariat|/ˌprəʊləˈteəriət/|n. [社科术语]|无产阶级
protectionism|/prəˈtekʃənɪzəm/|n. [经济术语]|贸易保护主义
psychometrics|/ˌsaɪkəʊˈmetrɪks/|n. [心理学术语]|心理测量学
quantum|/ˈkwɒntəm/|n./adj. [物理术语]|量子；重大飞跃
rationalism|/ˈræʃnəlɪzəm/|n. [哲学术语]|理性主义
reciprocity|/ˌresɪˈprɒsəti/|n. [社科/外交术语]|互惠原则；相互性
reductionism|/rɪˈdʌkʃənɪzəm/|n. [哲学/科学术语]|还原论（将复杂现象简化为底层组件解释）
reification|/ˌriːɪfɪˈkeɪʃn/|n. [哲学/社科术语]|物化；将抽象概念实体化
relativism|/ˈrelətɪvɪzəm/|n. [哲学术语]|相对主义
remediation|/rɪˌmiːdiˈeɪʃn/|n. [环境/教育术语]|环境修复；生态治理；补救教学
resilience|/rɪˈzɪliəns/|n. [生态/心理术语]|生态韧性；心理复原力
retrieval|/rɪˈtriːvl/|n. [认知/信息学术语]|记忆提取；信息检索（active retrieval 主动提取）
retrofitting|/ˌretrəʊˈfɪtɪŋ/|n. [工程/城市规划]|旧设施改造升级
rheology|/riˈɒlədʒi/|n. [物理/材料术语]|流变学
riparian|/raɪˈpeəriən/|adj. [生态/水文术语]|河岸的；滨河生态带的
semantics|/sɪˈmæntɪks/|n. [语言学术语]|语义学
semiotics|/ˌsemiˈɒtɪks/|n. [符号学/文学术语]|符号学
sequestration|/ˌsiːkwəˈstreɪʃn/|n. [气候/生态术语]|碳封存（carbon sequestration）；扣押隔离
serotonin|/ˌserəˈtəʊnɪn/|n. [神经科学术语]|血清素（调节情绪的神经递质）
sociolinguistics|/ˌsəʊsiəʊlɪŋˈɡwɪstɪks/|n. [语言学术语]|社会语言学
solipsism|/ˈsɒlɪpsɪzəm/|n. [哲学术语]|唯我论
speciation|/ˌspiːʃiˈeɪʃn/|n. [生物进化术语]|物种形成过程
stagflation|/stæɡˈfleɪʃn/|n. [经济术语]|滞胀（经济停滞与高通胀并存）
stochastic|/stəˈkæstɪk/|adj. [数学/统计术语]|随机过程的；概率分布的
stoicism|/ˈstəʊɪsɪzəm/|n. [哲学术语]|斯多葛主义；坚忍克己哲学
stratification|/ˌstrætɪfɪˈkeɪʃn/|n. [社科/地质术语]|社会分层；层级化
structuralism|/ˈstrʌktʃərəlɪzəm/|n. [社科/文学术语]|结构主义
subsidiarity|/səbˌsɪdiˈærəti/|n. [政治/治理术语]|辅助性原则（基层能解决的事务不上交高层）
sustainability|/səˌsteɪnəˈbɪləti/|n. [生态/经济术语]|可持续发展能力
synapse|/ˈsaɪnæps/|n. [神经科学术语]|神经突触（神经元传递信号的连接点）
synaptic|/sɪˈnæptɪk/|adj. [神经科学术语]|突触的；神经连接的
syntax|/ˈsɪntæks/|n. [语言学/计算机术语]|句法；句子结构规则
systemic|/sɪˈstemɪk/|adj. [经济/社科术语]|系统性的；体制性的
teleology|/ˌtiːliˈɒlədʒi/|n. [哲学术语]|目的论
thermodynamics|/ˌθɜːməʊdaɪˈnæmɪks/|n. [物理术语]|热力学
topographical|/ˌtɒpəˈɡræfɪkl/|adj. [地理术语]|地形的；地貌测绘的
totalitarianism|/təʊˌtælɪˈteəriənɪzəm/|n. [政治术语]|极权主义
transpiration|/ˌtrænspəˈreɪʃn/|n. [生态/植物术语]|植物蒸腾作用
trophic|/ˈtrɒfɪk/|adj. [生态学术语]|营养级的（食物链层级）
urbanization|/ˌɜːbənaɪˈzeɪʃn/|n. [地理/社会术语]|城市化进程
watershed|/ˈwɔːtəʃed/|n. [地理/历史术语]|流域；分水岭；重大历史转折点
zeitgeist|/ˈzaɪtɡaɪst/|n. [文化/历史生僻词]|时代精神；特定时代的思想风气
`;

  // High-frequency everyday English words excluded from auto-rare heuristics
  const BASIC_LIST = `
a about above across act active add after again against age ago agree air all allow almost alone along already also always am among an and animal another answer any anyone anything appear apple area arm around arrive art as ask at away
back bad bag ball bank base be bear beat beautiful because become bed before begin behind believe below beside best better between big bird bit black block blood blue board boat body book both bottom box boy break bring brother brown build burn bus business busy but buy by
call came can cannot car card care carry case cat catch cause center century certain chair chance change check child children choice choose church city class clean clear climb clock close clothes cloud cold collect color come common company compare complete computer condition consider continue control cook cool copy corner cost could count country course cover create cross cry cup cut
dad dance danger dark date daughter day dead deal dear death decide deep degree depend describe design desk detail develop did die difference different difficult dinner direct direction discuss disease do doctor dog dollar done door double doubt down draw dream dress drink drive drop dry during
each ear early earth east easy eat edge education effect effort egg eight either else empty end enemy energy enjoy enough enter entire environment equal especially even evening event ever every everybody everyone everything example except excite exercise exist expect experience explain express eye
face fact fail fair fall family famous far farm fast fat father fear feel feet fell felt few field fight figure fill film final finally find fine finger finish fire first fish five fix flat floor flower fly follow food foot for force foreign forest forget form former forward four free fresh friend from front fruit full fun future
game garden gas gate gave general get girl give glad glass go god gold gone good got government great green ground group grow guess gun
had hair half hall hand hang happen happy hard has hat have he head health hear heart heat heavy held help her here herself high hill him himself his history hit hold hole home hope horse hospital hot hotel hour house how however huge human hundred hurry hurt husband
i ice idea if ill imagine important impossible in include increase indeed industry influence information inside instead interest into introduce invent invite iron is island it its itself
job join joy judge jump just
keep kept key kid kill kind king kitchen knee knew knife knock know knowledge
lady laid lake land language large last late later laugh law lay lead leader learn least leave led left leg less let letter level lie life lift light like likely line lip list listen little live local lock long look lord lose loss lot loud love low luck lunch
machine mad made mail main make man manage many map mark market marry mass master match material matter may maybe me meal mean meaning meant measure meat media medical meet meeting member memory mention message metal method middle might mile milk million mind mine minute mirror miss mistake mix model modern moment money month moon more morning most mother mountain mouth move movement movie much music must my myself
name nation national natural nature near nearly necessary neck need neighbor neither never new news next nice night nine no nobody noise none nor normal north nose not note nothing notice now number nurse
object observe obtain obvious occur ocean of off offer office officer official often oh oil ok old on once one only open operate opinion opportunity opposite or order ordinary organ organization organize original other otherwise ought our ourselves out outside over own owner
page paid pain paint pair palace pale pan paper parent park part particular party pass past path patient pattern pay peace people per percent perfect perform perhaps period permit person personal phone photo pick picture piece pig pink place plan plane planet plant plastic plate play player pleasant please pleasure plenty pocket poem poet point police policy polite political poor popular population position positive possible post pot potato pound pour power practice praise pray prepare present president press pressure pretty prevent price pride primary prince princess principal print prison private prize probable probably problem process produce product profession professor profit program progress project promise promote proof proper property propose protect proud prove provide public pull pump punish pupil pure purple purpose push put
quality quarter queen question quick quickly quiet quite
race radio rail rain raise ran range rapid rare rate rather reach react read ready real reality realize really reason receive recent recognize recommend record red reduce refer reflect refuse regard region regular relate relation relationship relative relax release relevant relief religion rely remain remark remember remind remove rent repair repeat replace reply report represent republic request require research reserve resist resolve respect respond response rest restaurant result retain retire return reveal review revise revolution reward rice rich rid ride right ring rise risk river road rock role roll roof room root rope rose rough round route row royal rub rubber rude ruin rule run rush
sad safe safety said sail sake salad salary sale salt same sample sand sat satisfy save saw say scale scene schedule scheme school science scientific scientist score screen sea search season seat second secret secretary section sector security see seed seek seem seen seize select self sell send senior sense sensible sensitive sentence separate series serious serve service session set settle seven several severe sex shade shadow shake shall shallow shame shape share sharp she sheep sheet shelf shell shelter shift shine ship shirt shock shoe shoot shop shore short shot should shoulder shout show shut sick side sight sign signal silence silent silk silly silver similar simple simply since sing single sink sir sister sit site situation six size skill skin sky sleep slip slow slowly small smell smile smoke smooth snake snow so soap social society sock soft soil soldier solid solve some somebody somehow someone something sometimes somewhat somewhere son song soon sorry sort soul sound soup source south space spare speak speaker special speech speed spell spend spent spirit spite split spoke sport spot spread spring square stage stair stamp stand standard star stare start state station stay steady steal steam steel steep step stick still stock stomach stone stood stop store storm story straight strange stranger strategy stream street strength stress stretch strict strike string strip strong structure struggle student study stuff stupid style subject submit substance succeed success successful such sudden suddenly suffer sufficient sugar suggest suit suitable summer sun super supply support suppose sure surely surface surprise surround survey survive suspect sweet swim swing switch symbol sympathy system
table tail take tale talk tall tank tap tape target task taste tax tea teach teacher team tear tech technology tell ten tend tendency tennis tent term terrible test text than thank that the their them themselves then theory there therefore these they thick thin thing think third this those though thought thousand thread threat threaten three threw throat through throw thumb thus ticket tie tight till time tiny tip tire tired title to today toe together told tomorrow ton tone tongue tonight too took tool tooth top topic total touch tough tour toward towards tower town toy track trade tradition traffic train training transfer transform translate transport trap travel treat treatment tree trend trial tribe trick trip trouble truck true truly trust truth try tube Tuesday tune turn twelve twenty twice twin two type typical
ugly ultimate unable uncle under understand union unique unit unite universal universe university unless unlike unlikely until up upon upper upset upstairs urban urge us use used useful user usual usually
vacation valley valuable value variety various vary vast vegetable vehicle version very vessel via victim victory video view village violence violent virtual virtue virus visible vision visit visitor vital voice volume vote
wage wait wake walk wall want war warm warn wash waste watch water wave way we weak wealth wear weather web wedding week weekend weigh weight welcome well went were west western wet what whatever wheel when whenever where whereas wherever whether which while whisper white who whole whom whose why wide widely wife wild will willing win wind window wine wing winner winter wipe wire wise wish with within without witness woman women won wonder wonderful wood wooden wool word work worker world worry worse worst worth would wound wrap write writer wrong wrote
yard yeah year yellow yes yesterday yet you young your yours yourself youth
zero zone
`;

  if (window.LexiRead) {
    if (window.LexiRead.parsePipeDict) {
      window.LexiRead.parsePipeDict(RAW_RARE, window.LexiRead.Dict.RARE, 'rare');
    }
    const tokens = BASIC_LIST.trim().split(/\s+/);
    for (let i = 0; i < tokens.length; i++) {
      if (tokens[i]) window.LexiRead.Dict.BASIC.add(tokens[i].toLowerCase());
    }
  }
})();
