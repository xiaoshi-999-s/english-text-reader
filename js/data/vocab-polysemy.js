/* ============================================================================
   High-Frequency Polysemy / 熟词生义 Curated Database (180+ Entries)
   Format: word|ipa|pos|commonMeaning|unfamiliarMeaning|contextCues|tip
   ============================================================================ */
(function () {
  'use strict';

  const RAW_POLYSEMY = `
address|/əˈdres/|v.|地址；写地址|解决、处理（问题）；发表演说|issue,problem,challenge,concern,crisis,question,audience,nation|在学术/议论文中作动词，极少表示“写地址”，多译为“着手解决、应对、探讨”或“向…发表演说”。
account|/əˈkaʊnt/|v./n.|账户；账目|解释、说明；占（一定比例）(account for)|for,of,phenomenon,percent,proportion,difference,discrepancy|搭配 account for 是四六级最高频熟词生义：既可译为“解释…的原因”，也可译为“占…比例”。
appreciate|/əˈpriːʃieɪt/|v.|欣赏；感激|充分意识到、理解；增值|complexity,nuance,significance,value,extent,risk,fully|后接抽象名词（如 complexity/risk/extent）时，切勿译成“欣赏”，应译为“充分认识/深刻理解”。
acquire|/əˈkwaɪə/|v.|买到|（经由努力）习得、获得、养成；收购|habit,skill,taste,reputation,knowledge,meaning|在教材阅读中常表示逐渐“习得（能力/语言）”或“获得（特质/名声）”。
air|/eə/|n./v.|空气|神态、氛围；公开表达、播送|grievance,view,concern,opinion,mystery,authority|作动词 air views/grievances 表示“公开表达意见/诉苦”；an air of 表示“一种…的气息/氛围”。
anchor|/ˈæŋkə/|v./n.|船锚|使稳固、扎根于；新闻主播；精神支柱|in,to,identity,memory,community,reality|学术文本中作动词表示“使依托于、牢牢固定于”。
arrest|/əˈrest/|v.|逮捕|阻止、抑制；吸引（注意力）|attention,decline,growth,progress,development,eye|arrest attention 意为“吸引注意力”，arrest the decline 意为“遏制衰退”。
article|/ˈɑːtɪkl/|n.|文章|条款；物品；冠词|of,faith,clothing,treaty,constitution|an article of faith 意为“信条/铁律”；法律语境中指“条款”。
attend|/əˈtend/|v.|出席、参加|专心处理、照料、伴随发生 (attend to)|to,risk,detail,patient,consequence,problem|attend to 表示“专注处理/照料”；be attended by 表示“伴随着…”。
authority|/ɔːˈθɒrəti/|n.|权力|权威专家；官方当局；可靠依据|on,local,scientific,moral,cite|an authority on sth. 指“某领域的权威专家”。
balance|/ˈbæləns/|n./v.|平衡|余额；差额；权衡|sheet,account,trade,competing,weigh|金融语境指“余额/收支差额”，作动词指“权衡利弊”。
bear|/beə/|v.|熊|忍受、承担、带有（印记）、结出（果实/结果）|fruit,witness,resemblance,burden,cost,brunt,mark,responsibility|bear witness to（见证）、bear resemblance to（相似）、bear the brunt（首当其冲）、bear fruit（结出硕果）。
bed|/bed/|n.|床|河床、海床、岩层、花坛|river,sea,rock,ocean,coal,flower|生态/地理教材中常指“河床/海床/地层”。
betray|/bɪˈtreɪ/|v.|背叛|无意中流露出、显露出|anxiety,lack,sign,emotion,ignorance,bias|后接情绪或抽象名词时，常译为“不经意间流露出、暴露出”。
bill|/bɪl/|n.|账单|法案、议案；钞票；海报；鸟喙|pass,law,congress,senate,parliament,introduce|政治/社会类课文中几乎都指“议案、法案”。
blue|/bluː/|adj.|蓝色的|忧郁的、沮丧的；色情的|mood,feel,feeling,monday|描写心理状态时指“忧郁的、情绪低落的”。
board|/bɔːd/|n./v.|木板|董事会、委员会；伙食；登上（交通工具）|director,editorial,across,on,room|across the board 表示“全面地、一刀切地”；board of directors 指“董事会”。
body|/ˈbɒdi/|n.|身体|机构、团体；大量、主体 (a body of)|of,evidence,research,knowledge,work,governing,water|a growing body of evidence 指“越来越多/大量证据”；governing body 指“管理机构”。
book|/bʊk/|v.|书|预订；登记立案|ticket,room,flight,table,advance|作动词时通常表示“预订”。
bridge|/brɪdʒ/|v.|桥|弥合（分歧）、消除（差距）、连接|gap,divide,difference,chasm,between|bridge the gap/divide 为高频表达：“弥合鸿沟、缩小差距”。
brush|/brʌʃ/|v./n.|刷子|轻擦；敷衍忽略 (brush aside)；小冲突|aside,off,past,against,with|brush aside 意为“不予理会、置之不理”。
bug|/bʌɡ/|n./v.|虫子|软件漏洞；窃听器；烦扰；热衷|software,system,me,him,travel|科技或日常语境中指“故障/漏洞”或“使烦恼”。
calculate|/ˈkælkjuleɪt/|v.|计算|旨在、刻意安排；估算、指望|to,be,designed,effect,risk|be calculated to do 表示“旨在、蓄意达到某种效果”。
capital|/ˈkæpɪtl/|n./adj.|首都|资本、资金；极好的；死刑的|investment,human,social,punishment,venture,market|social/human capital 指“社会/人力资本”；capital punishment 指“死刑”。
capture|/ˈkæptʃə/|v.|捕获、俘虏|准确描绘、捕捉（神韵/数据）；赢得（市场/注意力）|essence,imagination,attention,market,nuance,data,complexity|在评论与科技课文中多译为“精准捕捉、刻画、占据（市场/注意力）”。
case|/keɪs/|n.|箱子、案例|论据、理由；实情 (in case / the case)|for,against,make,build,compelling,that|make a case for 表示“提出支持…的充分理由”。
cast|/kɑːst/|v.|投掷|投射（阴影/目光）；把…归类为；引起（怀疑）|doubt,light,shadow,role,as,vote,net|cast doubt on（对…提出质疑）、cast light on（阐明）、cast sb. as（把某人塑造成…）。
cement|/sɪˈment/|v.|水泥|巩固、加强（关系/地位）|relationship,alliance,position,bond,reputation,tie|作动词绝非“涂水泥”，而是比喻“巩固、牢牢确立”。
champion|/ˈtʃæmpiən/|v.|冠军|大力提倡、捍卫、拥护|cause,reform,right,idea,policy,freedom|作动词时意为“积极倡导、坚定捍卫”。
channel|/ˈtʃænl/|v./n.|电视频道|将（精力/资源/情绪）引导至；渠道、途径|energy,attention,effort,resource,into,toward,emotion|channel A into B 为阅读核心高频：“将 A 引导/倾注到 B 中”。
character|/ˈkærəktə/|n.|人物角色|性格品质；独特性质；文字、符号|moral,national,distinctive,building,chinese|在议论文中常指“品格、特质、特色”。
charge|/tʃɑːdʒ/|n./v.|充电、收费|指控；负责 (in charge)；充满情绪 (charged)；冲锋|with,emotionally,politically,in,take|emotionally/politically charged 表示“充满情绪/政治火药味的”。
check|/tʃek/|v./n.|检查|遏制、抑制、牵制 (in check / checks and balances)|in,keep,hold,growth,inflation,power|keep sth. in check 意为“控制住、遏制住某物”。
claim|/kleɪm/|v.|声称|夺去（生命）；赢得、认领；要求获得|life,lives,victim,credit,right,territory,attention|claim lives 意为“夺去生命”；claim credit 意为“邀功/揽功”。
climate|/ˈklaɪmət/|n.|气候|社会风气、舆论氛围、政治/经济环境|political,economic,intellectual,social,cultural,moral|intellectual/political climate 译为“思想氛围/政治风气”。
cloud|/klaʊd/|v.|云|使模糊、蒙上阴影、干扰（判断）|judgment,vision,issue,memory,future,mind|cloud one's judgment 意为“蒙蔽/干扰某人的判断力”。
coin|/kɔɪn/|v.|硬币|创造（新词、新表达）|term,phrase,word,expression,concept|coin a term/phrase 意为“首创/杜撰一个术语或短语”。
color|/ˈkʌlə/|v.|颜色|（带有偏见地）影响、渲染、扭曲|judgment,view,perception,memory,interpretation,attitude|作动词时常带贬义或中性：“使带有主观色彩、影响看法”。
command|/kəˈmɑːnd/|v./n.|命令|博得（尊重/关注）；精通掌握；居高临下俯瞰|respect,attention,price,language,view,high|command respect（赢得尊重）、command a high price（卖高价）、a good command of（精通）。
commit|/kəˈmɪt/|v.|犯（罪）|投入（资源/时间）；承诺；铭记于心|to,resource,memory,oneself,funding,time|commit to 表示“致力于/承诺”；commit to memory 表示“牢记”。
company|/ˈkʌmpəni/|n.|公司|陪伴、同伴；一群人|keep,in,good,enjoy,human|in the company of（在…的陪伴下）、keep sb. company（陪伴某人）。
complex|/ˈkɒmpleks/|n.|复杂的|建筑群、综合体；心理情结|building,industrial,inferiority,residential,shopping|作名词时指“综合建筑群”或心理学“情结”。
compromise|/ˈkɒmprəmaɪz/|v.|妥协|损害、危及、削弱（安全/原则/健康）|integrity,safety,security,health,quality,privacy,principle|后直接跟安全、健康、原则等宾语时，译为“损害、危及、使打折扣”。
conceive|/kənˈsiːv/|v.|怀孕|构想、设想、形成（概念）|of,idea,plan,as,notion,project|学术文中几乎都译为“构想、设想、将…理解为”。
concern|/kənˈsɜːn/|n.|关心、担忧|企业、商行；切身利害关系|business,commercial,going,primary,matter|a going concern 指“正常运营的企业”；of concern to 指“与…息息相关”。
concrete|/ˈkɒŋkriːt/|adj.|混凝土|具体的、切实的、有形的|evidence,example,step,action,result,detail,plan|作形容词修饰名词时意为“具体的、实实在在的”，反义词是 abstract。
condition|/kənˈdɪʃn/|v./n.|条件|使习惯于、长期潜移默化地影响；健康状况/疾病|to,social,medical,mental,human,us|be conditioned to do 意为“在潜移默化中被训练/习惯于做某事”。
conduct|/kənˈdʌkt/|v./n.|举止|实施（实验/调查）；传导（热/电）；指挥|study,research,experiment,survey,electricity,heat|conduct research/experiments 译为“开展研究/实验”。
consume|/kənˈsjuːm/|v.|消费|耗尽、吞噬；使充满某种强烈情绪 (consumed by)|by,with,time,energy,grief,guilt,passion,fire|be consumed by anxiety/curiosity 表示“被焦虑/好奇心彻底占据”。
contain|/kənˈteɪn/|v.|包含|遏制、控制、克制（蔓延/情绪）|spread,virus,crisis,anger,excitement,damage,cost|contain the spread/crisis 意为“遏制蔓延/控制危机”。
corner|/ˈkɔːnə/|v./n.|角落|垄断（市场）；把…逼入绝境|market,into,cut,tight|corner the market 意为“垄断市场”。
count|/kaʊnt/|v.|数数|有价值、重要；算作、被视为；指望 (count on)|on,for,as,most,really,matter|What counts is... 意为“真正重要的是…”。
course|/kɔːs/|n.|课程|进程、历程；方针、做法；一道菜；河道|of,history,action,time,nature,disease,change|in the course of（在…过程中）、course of action（行动方案）。
court|/kɔːt/|v./n.|法庭、球场|招致（风险/灾难）；刻意讨好、争取|disaster,danger,controversy,public,favor,voter|court disaster/controversy 意为“自招灾难/招致争议”。
cover|/ˈkʌvə/|v.|覆盖|报道（新闻）；涵盖（内容）；足够支付；走完（路程）|story,topic,cost,expense,distance,ground,media|新闻语境指“采访报道”，经济语境指“足以支付/覆盖成本”。
craft|/krɑːft/|v./n.|手工艺|精心打造、巧妙构思（政策/论点/文章）|policy,argument,narrative,strategy,solution,carefully|作动词表示“精心打磨、巧妙制定”。
credit|/ˈkredɪt/|n./v.|信用、学分|赞誉、功劳；把…归功于 (credit A with B)；相信|with,to,give,take,deserve,hardly|credit sb. with sth. 意为“把某事归功于某人”；take credit for 意为“把功劳归于自己”。
critical|/ˈkrɪtɪkl/|adj.|批评的|至关重要的、决定性的；危急的；批判性思考的|role,factor,moment,thinking,infrastructure,condition,junction|play a critical role 意为“起决定性作用”；in critical condition 意为“病危”。
crop|/krɒp/|v./n.|农作物|突然出现 (crop up)；修剪、裁剪（图片）|up,out,image,photo,issue,problem|crop up 意为“突然冒出/意想不到地出现”。
crown|/kraʊn/|v./n.|王冠|使达到顶峰、为…加冕、给…画上圆满句号|achievement,effort,with,success,glory|be crowned with success 意为“以圆满成功告终”。
cultivate|/ˈkʌltɪveɪt/|v.|耕种|培养（习惯/能力/关系）、陶冶|habit,skill,relationship,taste,mind,trust,attention|在人文与教育课文中几乎均译为“悉心培养、培育”。
currency|/ˈkʌrənsi/|n.|货币|流行、通用、广泛传播；被认可度 (gain currency)|gain,wide,idea,concept,theory,social,attention|gain currency 意为“流行起来、广为流传”；也常喻指“通货/硬通货”（如注意力成为数字时代的通货）。
current|/ˈkʌrənt/|n./adj.|当前的|水流、气流、电流；社会思潮、趋势|ocean,electric,under,cultural,political,intellectual|作名词时多译为“水流/电流”或抽象的“思想潮流”。
cushion|/ˈkʊʃn/|v./n.|靠垫|缓冲、减轻（冲击/损失）|impact,blow,shock,effect,fall,economic|cushion the blow/impact 意为“缓冲打击/减轻冲击”。
dampen|/ˈdæmpən/|v.|弄湿|抑制、削弱、泼冷水（热情/需求/增长）|enthusiasm,demand,growth,spirit,hope,expectation|常搭配抽象名词，译为“抑制、削弱、给…降温”。
dawn|/dɔːn/|v./n.|黎明|开始被理解、突然明白 (dawn on)；开端|on,upon,era,age,civilization,realization|It dawned on me that... 意为“我恍然大悟…”。
deliver|/dɪˈlɪvə/|v.|送快递|发表（演讲）；兑现（承诺）；产出（成果）；接生|speech,lecture,promise,result,value,goods,verdict|deliver a speech（发表演讲）、deliver on a promise（履行诺言）、deliver results（交出成果）。
desert|/ˈdezət/|v.|沙漠|抛弃、背弃、离弃|post,family,friend,village,principle,courage|作动词重音在后 /dɪˈzɜːt/，意为“抛弃、背叛、离开”。
develop|/dɪˈveləp/|v.|发展|患上（疾病）；逐渐形成（习惯/观点）；冲洗（胶片）|disease,symptom,habit,cancer,taste,interest,skill|develop a disease/habit 意为“患病/养成习惯”。
digest|/daɪˈdʒest/|v./n.|消化食物|领悟、理解吸收（信息/知识）；文摘、摘要|information,idea,concept,news,lesson,reader|阅读语境中指“消化吸收知识、领会复杂信息”。
discipline|/ˈdɪsəplɪn/|n./v.|纪律|学科、学术领域；自我约束、训练|academic,scientific,across,mental,self,intellectual|在大学教材中高频指“学科”（如 across disciplines 跨学科）。
discount|/ˈdɪskaʊnt/|v.|打折|低估、不予重视、排除某种可能性|possibility,risk,factor,evidence,claim,role|作动词在学术论述中意为“忽视、低估、不采信”。
dismiss|/dɪsˈmɪs/|v.|解雇、解散|驳回、不予考虑、轻视、消除（念头）|as,idea,claim,notion,criticism,fear,concern|dismiss A as B 为超高频句型：“把 A 轻率地斥为/当成 B 而不予理会”。
doctor|/ˈdɒktə/|v.|医生|篡改、伪造（数据/文件）|data,evidence,photo,record,figure,document|作动词时带贬义，意为“篡改、在…上动手脚”。
dog|/dɒɡ/|v.|狗|长期困扰、紧紧尾随|by,problem,controversy,scandal,trouble,failure|be dogged by sth. 意为“长期深受某事困扰”。
double|/ˈdʌbl/|v.|两倍|兼作、身兼两职 (double as)；加倍|as,duty,back,down|double as 意为“兼作、同时充当”；double down 意为“加倍押注/变本加厉”。
draft|/drɑːft/|n./v.|草稿|起草；征召；穿堂风；汇票|legislation,policy,into,cold,military|作动词常表示“起草（法案/报告）”或“征召”。
drain|/dreɪn/|v./n.|排水沟|消耗殆尽、耗干（精力/资源/人才）；负担|energy,resource,brain,attention,budget,economy|brain drain（人才流失）、a drain on resources（对资源的巨大消耗）。
draw|/drɔː/|v.|画画|得出（结论）；吸引；汲取；拉近|conclusion,attention,distinction,line,lesson,upon,from|draw a distinction（加以区分）、draw upon（借鉴/利用）。
drive|/draɪv/|v./n.|开车|驱动、推动、迫使；强烈干劲、动力；运动|growth,innovation,change,force,home,ambition,campaign|drive home a point（把观点讲透）、driving force（驱动力）。
echo|/ˈekəʊ/|v.|回声|附和、呼应、重现、产生共鸣|sentiment,concern,view,theme,past,finding|在议论文中译为“与…相呼应、附和某种观点”。
eclipse|/ɪˈklɪps/|v.|日食/月食|使黯然失色、远超、遮蔽|by,rival,achievement,importance,shadow|be eclipsed by 意为“被…盖过风头、相形见绌”。
edge|/edʒ/|n./v.|边缘|优势、竞争力；缓慢移动|competitive,over,give,gain,out,ahead|competitive edge 意为“竞争优势”。
effect|/ɪˈfekt/|v.|影响、效果|实现、促成、引起（变革）|change,reform,cure,transition,settlement|作及物动词时，effect change 意为“促成变革、使变化发生”。
employ|/ɪmˈplɔɪ/|v.|雇佣|采用、运用（方法/策略/技术）|method,strategy,technique,tool,approach,language|学术文中常译为“运用、采用某种方法”。
engage|/ɪnˈɡeɪdʒ/|v.|订婚|参与、从事；吸引（注意力/兴趣）；与…交锋|in,with,attention,reader,mind,public,debate|engage with 意为“深入参与/与…互动思考”。
engineer|/ˌendʒɪˈnɪə/|v.|工程师|精心策划、操纵促成；设计改造|change,crisis,deal,genetic,solution,system|作动词时常表示“巧妙策划、人为设计”。
entertain|/ˌentəˈteɪn/|v.|娱乐、款待|怀有、考虑（某种想法/怀疑/可能性）|idea,notion,thought,doubt,possibility,hope|entertain the idea/doubt 意为“抱有某种想法/心存疑虑”。
escape|/ɪˈskeɪp/|v.|逃跑|被遗忘、未被注意到；避免|notice,attention,memory,me,reality,trap|escape one's notice/attention 意为“被某人忽视、逃过注意”。
even|/ˈiːvn/|adj.|甚至|均匀的、平稳的、偶数的；扯平的|temper,pace,surface,number,score,playing|on an even keel（平稳运转）、even-handed（公正不偏的）。
exercise|/ˈeksəsaɪz/|v.|锻炼|行使（权利）、运用（判断/克制）；使担忧|power,right,caution,control,judgment,restraint,influence|exercise caution/control/judgment 意为“保持谨慎/加以控制/运用判断力”。
exhaust|/ɪɡˈzɔːst/|v.|使筋疲力尽|耗尽（资源）；详尽探讨（话题）|resource,supply,option,topic,subject,possibility|exhaust all options 意为“穷尽所有选择”。
exploit|/ɪkˈsplɔɪt/|v.|剥削|充分开发、有效利用（优势/资源/技术）|potential,resource,opportunity,advantage,technology,weakness|中性或褒义语境下译为“开发利用、发掘潜力”。
express|/ɪkˈspres/|adj.|表达|明确的、特意的；特快的|purpose,wish,consent,permission,intent|for the express purpose of 意为“特意为了…目的”。
fabric|/ˈfæbrɪk/|n.|布料、织物|（社会/制度/文化的）基本结构、肌理|social,society,moral,urban,community,cultural|the social fabric 意为“社会结构/社会肌理”。
faculty|/ˈfæklti/|n.|大学学院/教员|（心智或感官的）官能、天赋能力|mental,critical,cognitive,human,memory,reasoning|mental/cognitive faculties 意为“心智/认知能力”。
fair|/feə/|adj.|公平的|相当大的、尚可的；晴朗的；白皙的|share,amount,number,degree,chance,weather|a fair amount/share of 意为“相当多的/应有的一份”。
fan|/fæn/|v.|风扇、粉丝|煽动、助长、激起（情绪/火焰）|flame,fear,anger,resentment,tension,enthusiasm|fan the flames of 意为“火上浇油、煽动情绪”。
fashion|/ˈfæʃn/|n./v.|时尚|方式、方法；塑造、制作|in,manner,after,into,identity,policy|in a similar fashion 意为“以类似的方式”；作动词表示“塑造、打造”。
fast|/fɑːst/|adj./v.|快的|牢固的、紧紧的；禁食、斋戒|hold,stand,asleep,friend,color|hold fast to（牢牢坚持）、fast asleep（熟睡）。
feature|/ˈfiːtʃə/|v.|特征|以…为特色、起重要作用、专题展示|prominently,in,heavily,article,design|feature prominently 意为“占据突出位置、起重要作用”。
feed|/fiːd/|v.|喂食|助长、加剧；向…提供（信息/数据）|into,on,cycle,anxiety,growth,data,algorithm|feed into 意为“助长、汇入、推动某趋势”。
field|/fiːld/|v./n.|田野|研究领域；从容应对（提问）；派出（队伍）|question,research,study,expert,inquiry,candidate|field questions 意为“应答提问”。
figure|/ˈfɪɡə/|n./v.|数字、身材|重要人物；认为、估计；显得突出 (figure in)|public,key,prominently,out,that,historical|figure prominently 意为“扮演重要角色、引人注目”。
fine|/faɪn/|adj./n./v.|好的|精细的、微妙的；罚款|distinction,line,balance,detail,print,pay|a fine line/distinction 意为“微妙界限/细微差别”；fine print 指“合同小字条款”。
firm|/fɜːm/|adj./n.|公司|坚定的、稳固的、坚决的|grasp,belief,evidence,ground,commitment,stance|a firm grasp of 意为“牢固掌握”。
fix|/fɪks/|v./n.|修理|确定、固定；集中（目光）；困境；速效办法|price,attention,date,quick,in,eyes|a quick fix 意为“权宜之计/速效解药”。
flat|/flæt/|adj.|平的、公寓|平淡无奇的、断然的、停滞不前的、固定不变的|denial,refusal,rate,growth,tone,economy|a flat refusal（断然拒绝）、flat growth（增长停滞）。
flight|/flaɪt/|n.|航班、飞行|逃离、撤离；奇思妙想 (flight of fancy)|capital,from,fancy,imagination,stairs|capital flight（资本外逃）、flight of fancy（异想天开）。
flood|/flʌd/|v.|洪水|大量涌入、充斥、使应接不暇|market,with,information,memory,light,data|be flooded with 意为“充斥着、被海量…淹没”。
floor|/flɔː/|n./v.|地板|发言权 (take the floor)；下限；使惊呆|take,have,price,wage,completely|take the floor 意为“起立发言”；price floor 指“价格下限”。
foot|/fʊt/|v.|脚|承担费用、买单 (foot the bill)|bill,cost,expense|foot the bill 意为“承担费用、买单”。
forge|/fɔːdʒ/|v.|伪造|稳步建立、锻造（联系/身份/共识）；奋力前行|ahead,bond,alliance,identity,link,path,consensus|forge a bond/path 意为“铸就纽带/开辟道路”；forge ahead 意为“大步前进”。
frame|/freɪm/|v./n.|相框、框架|（用特定视角）表述、界定问题；构陷|issue,debate,question,problem,as,mind,reference|frame an issue as... 意为“将某一议题界定/表述为…”。
freeze|/friːz/|v./n.|结冰|冻结（资产/薪资/招聘）；僵住|asset,wage,hiring,price,funding,credit|hiring/wage freeze 意为“冻结招聘/冻结薪资”。
fuel|/ˈfjuːəl/|v.|燃料|刺激、助长、加剧（增长/争议/焦虑）|growth,debate,anxiety,inflation,innovation,demand,conflict|作动词在新闻与教材中极常见：“推波助澜、刺激、助长”。
game|/ɡeɪm/|v./n.|游戏|钻规则空子、操纵（体系）；猎物|system,algorithm,rule,fair,wild|game the system 意为“钻制度空子”。
gear|/ɡɪə/|v.|齿轮|使适合、以…为目标导向 (be geared toward)|toward,to,up,for,education,market|be geared toward 意为“面向…设计、旨在适应…”。
grave|/ɡreɪv/|adj.|坟墓|严峻的、严重的、庄重的|concern,risk,consequence,threat,mistake,doubt|作形容词绝非“坟墓”，意为“极其严重的、令人担忧的”。
ground|/ɡraʊnd/|n./v.|地面|理由、依据 (on the grounds of)；立场；使扎根于|on,for,common,middle,in,reality,evidence|common ground（共识）、on the grounds that（理由是…）、grounded in（立足于…）。
guard|/ɡɑːd/|v.|守卫|防范 (guard against)；谨慎保留的 (guarded)|against,optimism,response,secret,carefully|guarded optimism 意为“谨慎的乐观”。
hammer|/ˈhæmə/|v.|锤子|反复灌输、费力达成 (hammer out)；猛烈抨击|out,home,deal,agreement,point|hammer out an agreement 意为“经过艰苦谈判达成协议”。
harbor|/ˈhɑːbə/|v.|港口|心怀（疑虑/希望/怨恨）；庇护、藏匿|doubt,illusion,hope,resentment,fear,suspicion,belief|harbor doubts/illusions 意为“心存疑虑/抱有幻想”。
head|/hed/|v.|头|领导、主持；朝…方向行进；居首位|toward,for,department,list,off,committee|head off 意为“预先阻止、拦截”。
heavy|/ˈhevi/|adj.|重的|繁重的、大量的、严重的、沉闷的|reliance,toll,price,burden,traffic,investment,dose|heavy reliance on（严重依赖）、take a heavy toll（造成惨重代价）。
hedge|/hedʒ/|v.|树篱|规避风险、对冲；含糊其辞、留余地|against,bet,risk,inflation,word,claim|hedge against risk（规避风险）、hedge one's bets（两面下注/留后路）。
high|/haɪ/|adj./n.|高的|鼎盛的、强烈的、崇高的；高潮/高峰|stakes,standard,ideal,road,time,note|high stakes（高风险/利害攸关）、it is high time（早就该…）。
hit|/hɪt/|v./n.|打、撞击|重创、严重影响；突然想到；风靡一时的事物|hard,home,target,wall,record,peak|hit home 意为“切中要害、触动人心”。
hold|/həʊld/|v.|握住、举行|认为、主张；成立、有效；容纳；承担|that,true,view,back,key,accountable,sway|hold true（依然成立/适用）、hold that...（主张/认为…）、hold sway（占主导地位）。
home|/həʊm/|v.|家|精确聚焦、锁定目标 (home in on)|in,on,target,issue,problem,cause|home in on 意为“精准锁定、直指核心”。
horizon|/həˈraɪzn/|n.|地平线|眼界、视野；即将到来 (on the horizon)|on,broaden,expand,new,time,planning|on the horizon 意为“即将发生/初露端倪”。
host|/həʊst/|n./v.|主人、主持人|一大群、许多 (a host of)；宿主；主办|of,whole,problem,factor,challenge,organism|a host of 意为“一大批、许多”。
house|/haʊs/|v.|房子|收藏、安置、容纳、为…提供场所|collection,museum,data,archive,population,facility|作动词读 /haʊz/，意为“容纳、存放、安置”。
husband|/ˈhʌzbənd/|v.|丈夫|审慎管理、节约使用（资源）|resource,energy,strength,water,fund|作动词是非常地道的书面熟词生义：“精打细算地利用/节约资源”。
implement|/ˈɪmplɪment/|v./n.|工具|实施、贯彻执行（政策/方案）|policy,plan,reform,strategy,measure,system|作动词为大学英语核心高频：“落实、执行”。
import|/ˈɪmpɔːt/|n.|进口|重要性、深层含义|of,great,full,little,significance|of great import 意为“具有重大意义”。
inform|/ɪnˈfɔːm/|v.|通知|影响、渗透、为…提供依据和指导|policy,decision,design,approach,understanding,practice|在学术课文中极常见：inform policy/design 译为“为政策/设计提供依据、深刻影响…”。
instrument|/ˈɪnstrəmənt/|n.|乐器|手段、工具、仪器、促进因素|of,policy,change,financial,control,power|an instrument of change 意为“促成变革的手段”。
interest|/ˈɪntrəst/|n.|兴趣|利益、权益；利息；利害集团|vested,public,self,conflict,rate,national,best|conflict of interest（利益冲突）、vested interest（既得利益）、in the interest of（为了…的利益）。
invite|/ɪnˈvaɪt/|v.|邀请|招致（批评/麻烦）；引发、促使（思考）|criticism,comparison,disaster,reflection,scrutiny,trouble|invite criticism/scrutiny 意为“招致批评/引发审视”。
iron|/ˈaɪən/|v.|铁、熨斗|消除、妥善解决（分歧/小问题）(iron out)|out,difference,detail,problem,kink|iron out 意为“消除分歧、理顺细节”。
issue|/ˈɪʃuː/|v./n.|问题|颁布、发布、发行；流出、源自|statement,report,warning,license,from,bond|issue a warning/report 意为“发布警告/报告”。
jar|/dʒɑː/|v.|罐子|与…格格不入、刺耳、使震惊不快|with,against,nerve,sense,reality|jar with 意为“与…不协调/相抵触”。
just|/dʒʌst/|adj.|仅仅、刚刚|公正的、正义的、合理的|society,cause,war,reward,system,peace|a just society 意为“公正的社会”。
key|/kiː/|adj./v.|钥匙|关键的；使适应、调整 (keyed to)|to,role,factor,element,into,unlock|the key to 意为“…的关键所在”。
kill|/kɪl/|v.|杀死|否决（法案）、扼杀（热情/项目）；消磨（时间）|bill,proposal,project,time,mood,momentum|kill a proposal 意为“扼杀/否决一项提案”。
labor|/ˈleɪbə/|v.|劳动|苦思冥想、艰难行进；受（错误观念）支配 (labor under)|under,illusion,misconception,point,hard|labor under an illusion 意为“受某种错觉的蒙蔽”。
land|/lænd/|v.|陆地、着陆|成功赢得（工作/合同）；使陷入（困境）|job,contract,deal,in,trouble,role|land a job/contract 意为“顺利拿下工作/合同”。
launch|/lɔːntʃ/|v.|发射火箭|发起（运动）、推出（产品）、开办、发表（抨击）|campaign,initiative,product,career,attack,inquiry|在社科与商业文中多译为“启动、推出、发起”。
lead|/liːd/|n.|领导|线索；主角；领先地位；铅|follow,take,role,toxic,story|follow a lead 意为“顺着线索追查”。
lean|/liːn/|adj./v.|倾斜、倚靠|精干高效的、清瘦的、匮乏的；倾向于|year,budget,organization,toward,on,mean|lean years（困难/拮据时期）、lean organization（精益高效的组织）。
letter|/ˈletə/|n.|信、字母|字面意思、严格条文；文学素养 (letters)|of,law,spirit,man,strict|the letter of the law（法律的字面条文，常与 the spirit of the law 相对）。
level|/ˈlevl/|v./adj.|水平、等级|夷平；提出（指控/批评）；冷静理智的|against,at,criticism,charge,headed,playing|level criticism at sb. 意为“向某人提出批评”。
leverage|/ˈliːvərɪdʒ/|v./n.|杠杆|充分利用（优势/技术）；影响力、筹码|technology,data,advantage,power,negotiate|作动词译为“撬动、充分利用”。
license|/ˈlaɪsns/|n.|执照|放纵、自由发挥空间 (poetic license)|poetic,give,creative,freedom|give license to 意为“纵容/允许随意做…”。
light|/laɪt/|n.|光线|视角、角度 (in light of)；阐明 (shed light on)|in,of,shed,throw,cast,new|in light of（鉴于、考虑到）、in a new light（以全新视角）。
line|/laɪn/|n.|线、排|行业；立场观点；台词；底线 (bottom line)|of,work,thinking,reasoning,argument,bottom,party|line of reasoning（推理思路）、along these lines（循着这一思路）。
live|/laɪv/|adj.|居住|现场直播的；带电的；当下活跃有争议的|issue,debate,wire,broadcast,audience|a live issue 意为“当下仍悬而未决的热点问题”。
lock|/lɒk/|v.|锁|陷入（争执/循环）；锁定 (lock in)|in,into,battle,cycle,struggle,price|be locked in a cycle/battle 意为“深陷某种循环/激战之中”。
long|/lɒŋ/|v.|长的|渴望、向往 (long for)|for,to,return,peace,freedom|作动词时表示“深切渴望”。
lose|/luːz/|v.|丢失|使全神贯注 (lost in)；迷失；白费|in,thought,translation,sight,ground,touch|lost in thought（陷入沉思）、lose sight of（忽略、忘记）。
maintain|/meɪnˈteɪn/|v.|维持、保养|坚称、主张（后常接 that 从句）|that,view,position,claim,innocence,critic|在学术与议论文中后接 that 从句，必译为“坚称、主张”。
make|/meɪk/|n./v.|制作|品牌型号；成为、堪称；理解 (make of)|of,sense,good,way,up,headway|What do you make of...?（你对…怎么看？）、make good on（兑现承诺）。
map|/mæp/|v.|地图|详细规划、梳理映射、绘制（基因/结构）图谱|out,onto,genome,network,brain,strategy|map out 意为“精心规划/勾勒蓝图”。
margin|/ˈmɑːdʒɪn/|n.|页边空白|幅度、余地、利润率；社会边缘|of,error,profit,narrow,safety,society|margin of error（误差幅度）、by a narrow margin（以微弱优势）。
mark|/mɑːk/|v./n.|分数、记号|标志着、体现、以…为特征；值得注意|by,turning,point,shift,contrast,milestone|be marked by 意为“以…为显著特征”；mark a turning point 意为“标志着转折点”。
market|/ˈmɑːkət/|v.|市场|推销、营销、将…推向市场|to,product,as,strategy,consumer|作动词意为“推销、营销”。
marshal|/ˈmɑːʃl/|v.|元帅|调集、组织、梳理（论据/证据/资源）|evidence,argument,fact,resource,support,force|marshal evidence/arguments 意为“有条理地组织论据”。
master|/ˈmɑːstə/|v.|主人、硕士|精通、熟练掌握、克服控制|skill,art,language,emotion,complexity,craft|作动词指“彻底精通、驾驭”。
match|/mætʃ/|v./n.|火柴、比赛|媲美、匹敌、相配；旗鼓相当的对手|by,unmatched,equal,pace,demand,rival|few can match 意为“鲜有能与之媲美者”。
material|/məˈtɪəriəl/|adj.|材料|实质性的、重大的、物质的|impact,difference,change,world,benefit,fact|material difference/impact 意为“实质性差异/重大影响”。
matter|/ˈmætə/|v./n.|事情、物质|至关重要、有关系；问题|most,little,gray,subject,fact|It matters that... 意为“…至关重要”。
mean|/miːn/|adj./n.|意思是|吝啬的、刻薄的、卑鄙的；平均数；手段 (means)|by,no,means,average,spirited,way|by no means（绝不）、means to an end（达到目的的手段）。
measure|/ˈmeʒə/|n.|测量|措施、举措；衡量标准；一定程度 (in large measure)|take,beyond,in,large,success,safety|in large measure（在很大程度上）、beyond measure（无可估量）。
meet|/miːt/|v.|遇见|满足（需求/标准）、应对（挑战）、支付（费用）|need,demand,challenge,standard,requirement,cost,expectation|meet the needs/challenge 为极高频搭配：“满足需求/迎接挑战”。
milk|/mɪlk/|v.|牛奶|榨取、充分利用（以谋利）|for,profit,system,situation,public|milk sth. for all it's worth 意为“把某事的价值榨干用尽”。
mine|/maɪn/|v.|我的、矿山|深入挖掘（数据/资料/灵感）|data,archive,history,information,insight|data mining（数据挖掘）。
minute|/maɪˈnjuːt/|adj.|分钟|微小的、细致的、详尽无遗的|detail,fraction,difference,particle,examination|作形容词重音在后 /maɪˈnjuːt/，意为“极微小的、细致入微的”。
mirror|/ˈmɪrə/|v.|镜子|真实反映、映照、与…如出一辙|trend,reality,change,pattern,society,shift|作动词时优雅地译为“映射出、真实反映”。
model|/ˈmɒdl/|v.|模特、模型|模仿、以…为蓝本塑造 (model on/after)|on,after,behavior,system,policy|model A on B 意为“以 B 为蓝本构建 A”。
mount|/maʊnt/|v.|山峰|逐步增加、不断加剧；发起、组织（活动/挑战）|pressure,evidence,challenge,campaign,criticism,cost|mounting pressure/evidence 意为“日益增长的压力/越来越多的证据”。
move|/muːv/|n./v.|移动|举措、步骤；打动、促使|bold,strategic,toward,to,audience,step|a bold/strategic move 意为“大胆/战略性举措”。
narrow|/ˈnærəʊ/|v.|狭窄的|缩小（差距/范围）；险些 (narrowly)|gap,focus,down,range,margin,scope|narrow down 意为“逐步缩小范围”。
nature|/ˈneɪtʃə/|n.|大自然|本质、天性、性质 (by nature / in nature)|of,by,human,true,fundamental,second|by its very nature 意为“就其本质而言”。
navigate|/ˈnævɪɡeɪt/|v.|航海导航|妥善应对（复杂局面/关系）、在…中游刃有余|complexity,landscape,challenge,crisis,uncertainty,world|navigate a complex world 意为“在复杂世界中从容应对/摸索前行”。
nerve|/nɜːv/|n.|神经|勇气、胆量；厚颜无耻|lose,take,touch,raw,steel|touch a raw nerve 意为“戳到痛处”；lose one's nerve 意为“失去勇气”。
net|/net/|adj.|网|净的、最终的（扣除成本后）|effect,result,gain,loss,zero,income,worth|net effect/gain 意为“净效应/最终收益”。
note|/nəʊt/|v./n.|笔记、便条|特别指出、留意；语气、基调；纸币|that,worthy,caution,optimism,of,high|strike a note of caution（流露谨慎语气）、of note（值得关注的）。
novel|/ˈnɒvl/|adj.|小说|新颖的、新奇的、前所未有的|approach,idea,way,concept,solution,method,virus|作形容词修饰名词时必译为“新颖的、创新的”（绝非“小说”！）。
nurse|/nɜːs/|v.|护士|心怀（怨恨/希望）；悉心培育、照料|grudge,ambition,hope,doubt,back,health|nurse a grudge/hope 意为“心怀怨恨/暗藏希望”。
object|/əbˈdʒekt/|v./n.|物体|反对 (object to)；目标、目的|to,of,study,exercise,desire|作动词重音在后，意为“反对”；the object of the exercise 指“此举的目的”。
observe|/əbˈzɜːv/|v.|观察|遵守（规则/法律/习俗）；评论说|rule,law,tradition,custom,that,critic|observe the law（遵守法律）、observe that...（评论指出…）。
occasion|/əˈkeɪʒn/|v./n.|场合|引起、导致；时机、理由|rise,to,debate,concern,equal,on|rise to the occasion 意为“临危不乱、成功应对挑战”。
occupy|/ˈɒkjupaɪ/|v.|占领|使全神贯注、占据（时间/心神）；担任（职位）|mind,attention,position,space,time,central|occupy a central place 意为“占据核心地位”。
odd|/ɒd/|adj./n.|奇怪的|奇数的；零星的；胜算/可能性 (odds)|at,against,all,number,job,with|at odds with（与…格格不入/有分歧）、against all odds（克服重重困难）。
office|/ˈɒfɪs/|n.|办公室|公职、职务、任期；官方部门|hold,take,public,leave,in,run|hold public office 意为“担任公职”。
operate|/ˈɒpəreɪt/|v.|做手术、操作|起作用、运转、经营、遵循…机制运行|on,under,within,principle,level,market|operate under the assumption 意为“基于某种假设运作”。
order|/ˈɔːdə/|n.|命令、点餐|秩序、次序；等级、量级 (of the order of)；制度|social,moral,new,in,out,magnitude|of a higher order 意为“更高层次的”；social order 指“社会秩序”。
overlook|/ˌəʊvəˈlʊk/|v.|俯瞰|忽视、忽略、遗漏；宽容不计较|fact,detail,factor,role,importance,crucial|在议论文中 90% 以上译为“忽视、忽略”，而非“俯瞰”。
pace|/peɪs/|n./v.|步伐|速度、节奏；与…同步 (keep pace with)|keep,with,at,rapid,change,life|keep pace with 意为“跟上…的步伐”。
paint|/peɪnt/|v.|画画、油漆|（用语言）描绘、刻画成某种形象|picture,as,grim,rosy,portrait,bleak|paint a grim/rosy picture 意为“描绘出严峻/乐观的前景”。
paper|/ˈpeɪpə/|n.|纸|学术论文；报纸；官方文件；考卷|research,publish,white,over,crack|paper over the cracks 意为“掩盖裂痕/粉饰太平”。
passage|/ˈpæsɪdʒ/|n.|段落、文章|（时间的）流逝；法案的通过；通道|of,time,bill,law,rite,safe|the passage of time（时间流逝）、passage of a bill（法案获得通过）。
patent|/ˈpeɪtnt/|adj.|专利|显而易见的、昭然若揭的|absurdity,falsehood,fact,disregard,obvious|作形容词意为“明摆着的、显而易见的”。
pay|/peɪ/|v.|付钱|划算、值得、带来回报；付出代价；给予（注意）|off,price,attention,tribute,dividend,to|it pays to do sth. 意为“做某事是划算/值得的”；pay dividends 意为“带来丰厚回报”。
pedestrian|/pəˈdestriən/|adj.|行人|平淡乏味的、缺乏想象力的|prose,style,account,performance,approach|作形容词修饰作品/观点时译为“平庸乏味的”。
picture|/ˈpɪktʃə/|n./v.|图片|整体局面、态势 (the big picture)；想象、描绘|big,broader,larger,emerge,imagine,clear|the bigger picture 意为“大局、全局图景”。
pilot|/ˈpaɪlət/|n./adj./v.|飞行员|试点的、试验性的；引领推进|program,project,study,scheme,test|pilot program/study 意为“试点项目/先导研究”。
pin|/pɪn/|v.|别针|寄托（希望）；把责任归咎于；准确确定 (pin down)|down,hope,blame,on,exact|pin down 意为“准确界定、查明真相”。
pitch|/pɪtʃ/|v./n.|沥青、音高|极力推销、推介（想法）；定调；达到…程度|idea,to,fever,high,at,proposal|reach a fever pitch 意为“达到狂热/白热化程度”。
plain|/pleɪn/|adj.|平原、朴素的|显而易见的、明白清楚的、直率的|sight,in,truth,fact,language,view|in plain sight 意为“就在众目睽睽之下”。
plant|/plænt/|n./v.|植物|工厂、发电厂；暗中安插、灌输（想法）|power,manufacturing,seed,doubt,idea,in|power plant（发电厂）、plant a seed of doubt（埋下怀疑的种子）。
plastic|/ˈplæstɪk/|adj.|塑料|可塑的、能随环境重塑的（如大脑可塑性）|brain,neural,mind,adaptable,nature|在神经科学与教育文中指“可塑的、极富弹性的”。
plate|/pleɪt/|n.|盘子|地壳板块；金属板；摆在面前的任务 (on one's plate)|tectonic,shift,on,full,steel|on one's plate 意为“手头要处理的事务”。
play|/pleɪ/|v./n.|玩耍|发挥（作用）；起作用 (at play)；利用|role,part,at,into,down,out|forces at play 意为“在起作用的各种力量”；play down 意为“淡化”。
pocket|/ˈpɒkɪt/|n./v.|口袋|零星小片区域；侵吞、把…收入囊中|of,resistance,poverty,profit,money,deep|pockets of resistance/poverty 意为“局部/零星的抵制或贫困区域”。
point|/pɔɪnt/|n./v.|点、指向|论点、核心意义；临界点；指出、指向|in,case,tipping,turning,to,miss|a case in point（恰当的例证）、beside the point（离题）。
police|/pəˈliːs/|v.|警察|监管、维护秩序、审查监督|internet,border,content,behavior,market,speech|作动词时意为“监管、监督治理”。
pool|/puːl/|v./n.|泳池|汇集、共享（资源/资金/智慧）；资源池|resource,talent,gene,data,fund,knowledge|pool resources 意为“整合共享资源”；gene pool 指“基因库”。
poor|/pʊə/|adj.|穷的|拙劣的、缺乏的、可怜的、贫瘠的|substitute,performance,soil,indicator,health,judgment|a poor substitute for 意为“拙劣的替代品”。
post|/pəʊst/|n./v.|邮寄、帖子|职位、岗位；派驻；公布（业绩）|hold,senior,profit,growth,guard,warning|post strong growth 意为“公布强劲增长业绩”。
practice|/ˈpræktɪs/|n.|练习|惯例、常规做法；实际操作；执业|in,common,put,into,medical,legal,standard|in practice 意为“在实践中/实际上”；common practice 指“通行做法”。
present|/ˈpreznt/|v./adj.|礼物、现在|呈现、提出、造成（挑战）；在场的|challenge,opportunity,data,evidence,with,case|present a challenge 意为“带来挑战”。
press|/pres/|v./n.|按压|新闻界、媒体；催促、施压；紧迫的 (pressing)|freedom,issue,problem,for,ahead,into|pressing issue（紧迫问题）、the press（新闻媒体）。
pretty|/ˈprɪti/|adj./adv.|漂亮的|相当、颇为（副词用法）|much,well,clear,good,sure,penny|pretty much 意为“几乎、差不多”。
produce|/ˈprɒdjuːs/|n./v.|生产|农产品（不可数名词 /ˈprɒdjuːs/）；出示、引发|fresh,local,agricultural,evidence,effect,result|fresh produce 意为“新鲜农产品”。
project|/prəˈdʒekt/|v.|项目|预测、推算；投射（形象/情绪）；突出|growth,image,future,onto,by,deficit|作动词重音在后 /prəˈdʒekt/，经济文中高频意为“预测、预计”。
promise|/ˈprɒmɪs/|n./v.|承诺|潜力、前景、大有希望的迹象；预示|hold,show,great,future,technology,research|hold great promise 意为“前景光明、大有潜力”。
promote|/prəˈməʊt/|v.|升职|促进、推动、倡导、宣传推销|growth,health,understanding,idea,reform,cooperation|在学术课文中 80% 以上译为“促进、推动、倡导”。
pronounce|/prəˈnaʊns/|v.|发音|正式宣布、断言；显著的 (pronounced)|pronounced,effect,difference,shift,verdict,dead|a pronounced shift/effect 意为“显著的转变/明显的效果”。
provide|/prəˈvaɪd/|v.|提供|（法律/条约）规定；假如、以…为条件 (provided that)|that,for,law,treaty,contract,constitution|provided that 意为“只要、在…条件下”。
push|/pʊʃ/|v./n.|推|大力推动、推进；逼迫；攻势|for,reform,boundary,limit,back,ahead|push the boundaries 意为“突破边界”。
question|/ˈkwestʃn/|v./n.|问题|质疑、怀疑；议题、考量 (in question / out of the question)|in,out,of,assumption,validity,motive,authority|in question（正在讨论的）、out of the question（绝不可能）。
raise|/reɪz/|v.|举起|提出（问题/质疑）；筹集（资金）；引起（担忧）；抚养|question,concern,doubt,fund,issue,awareness,bar|raise awareness/concerns 意为“提高意识/引发担忧”。
range|/reɪndʒ/|v./n.|范围|变动、涵盖（range from A to B）；一系列；山脉|from,to,wide,across,broad,spectrum|range from A to B 意为“从 A 到 B 不等”。
rate|/reɪt/|v./n.|比率、速度|评价、评定；认为有价值|among,high,highly,as,performance,risk|rate highly 意为“高度评价”。
raw|/rɔː/|adj.|生的（食物）|原始未加工的（数据/材料）；赤裸的、痛彻的|data,material,emotion,power,nerve,talent|raw data 意为“原始数据”。
read|/riːd/|v.|阅读|解读、理解为；读出（某种含义）(read into)；显示读数|into,as,between,line,sign,signal|read too much into 意为“过度解读”；read between the lines 意为“领会言外之意”。
reason|/ˈriːzn/|v./n.|理由|推理、逻辑思考；理性、理智|that,out,human,within,beyond,age|within reason（合情合理）、reason that...（推理认为…）。
recall|/rɪˈkɔːl/|v.|回忆|召回（缺陷产品）；撤回、罢免|product,vehicle,batch,ambassador,safety|商业新闻中常指“召回问题产品”。
reflect|/rɪˈflekt/|v.|反射（光线）|深思、反思 (reflect on)；反映、体现|on,upon,change,value,reality,trend,shift|reflect on 意为“深入反思”。
register|/ˈredʒɪstə/|v.|注册|意识到、在脑海中留下印象；流露出；记录显示|in,mind,surprise,protest,concern,scale|fail to register 意为“没有引起注意/没反应过来”。
regular|/ˈreɡjələ/|adj./n.|有规律的|常规的、正常的、频繁的；常客|basis,customer,interval,feature,practice|on a regular basis 意为“定期地、经常性地”。
relate|/rɪˈleɪt/|v.|联系|叙述、讲述；感同身受、理解共鸣 (relate to)|to,story,experience,event,directly,closely|relate to sb. 意为“理解某人、产生共鸣”。
release|/rɪˈliːs/|v./n.|释放（囚犯）|发布（报告/软件）、发行；排放；缓解|report,study,data,carbon,tension,energy|release a report/study 意为“发布报告/研究成果”。
relief|/rɪˈliːf/|n.|宽慰|救济、援助；减轻；鲜明对比 (in sharp relief)|sharp,into,throw,disaster,debt,pain,tax|throw/bring into sharp relief 意为“使…形成鲜明反差、格外凸显”。
remark|/rɪˈmɑːk/|v./n.|评论|注意到、谈及；话语|on,upon,that,passing,notable|作动词常表示“评论说、注意到”。
remote|/rɪˈməʊt/|adj.|遥远的|微乎其微的、渺茫的（可能性）；远程的|chance,possibility,prospect,work,control|not the remotest chance 意为“毫无可能”。
render|/ˈrendə/|v.|渲染|使成为、致使；提供（服务/帮助）；翻译、表达|obsolete,useless,impossible,service,verdict,meaning|render + 宾语 + 形容词（如 render it obsolete 使之过时）是高阶阅读高频结构！
reserve|/rɪˈzɜːv/|v./n.|预订|保留（判断/权利）；储备；自然保护区；矜持|judgment,right,nature,energy,fuel,with|reserve judgment 意为“暂不作定论、保留意见”。
resolve|/rɪˈzɒlv/|v./n.|解决|下定决心；决心、毅力；分解|to,conflict,tension,issue,firm,test|作名词 test one's resolve 意为“考验某人的决心”。
rest|/rest/|v.|休息|取决于、建立在…基础上 (rest on/upon)；归咎于|on,upon,with,assumption,premise,shoulder,case|rest on/upon 意为“取决于、立足于”；the rest 意为“其余部分”。
resume|/rɪˈzjuːm/|v.|简历|重新开始、恢复（中断的活动）|work,talk,negotiation,normal,growth,activity|作动词读 /rɪˈzjuːm/，意为“恢复、重启”。
review|/rɪˈvjuː/|v./n.|复习|审查、评估、评审、评论文章|peer,literature,policy,under,critical,judicial|peer review（同行评审）、under review（正在审查中）。
revolution|/ˌrevəˈluːʃn/|n.|政治革命|彻底变革、颠覆性创新；公转|industrial,digital,scientific,cognitive,earth|digital/cognitive revolution 意为“数字/认知革命”。
rich|/rɪtʃ/|adj.|富有的|丰富的、肥沃的、内涵丰厚的、浓郁的|in,source,history,detail,soil,tradition,meaning|rich in 意为“富含…、充满…”。
ride|/raɪd/|v.|骑车|取决于、押在…上 (ride on)；安然度过 (ride out)|on,out,storm,crisis,wave,high|ride out the storm 意为“安全度过风暴/危机”。
right|/raɪt/|n./adv.|右边、正确的|权利；直接地、正好|human,civil,in,own,away,off|in its own right 意为“凭借自身实力/本身就…”。
ring|/rɪŋ/|v./n.|戒指、响铃|听起来（真实/空洞）；团伙；圈子|true,hollow,bell,alarm,inner|ring true（听起来合情合理）、ring hollow（听起来空洞虚伪）。
root|/ruːt/|n./v.|植物根|根源；扎根于 (rooted in)；彻底根除 (root out)|in,cause,deeply,out,of,problem|be deeply rooted in 意为“深深植根于…”。
round|/raʊnd/|n./v.|圆的|一轮、回合；四舍五入；完善 (round out)|of,negotiation,talk,out,off,up|a new round of talks 意为“新一轮谈判”。
rule|/ruːl/|v./n.|规则|裁决、统治、支配；排除 (rule out)|out,over,thumb,law,court,supreme|rule out 意为“排除…的可能性”；rule of thumb 指“经验法则”。
run|/rʌn/|v.|跑步|经营、运作；持续、延伸；竞选；冒（风险）；违背 (run counter to)|counter,risk,deep,short,business,course,into|run counter to（与…背道而驰）、run the risk of（冒…风险）、run its course（自然发展至结束）。
save|/seɪv/|prep.|拯救、省钱|除…之外（书面介词，相当于 except）|for,one,few,exception|save for 意为“除了…之外”。
scale|/skeɪl/|n./v.|秤、鱼鳞|规模、尺度；等级；攀登；按比例扩大 (scale up)|up,back,large,global,tip,economy|on a global scale（在全球范围内）、tip the scales（打破平衡/起决定作用）。
school|/skuːl/|n.|学校|学派、流派；鱼群|of,thought,classical,different,economic|school of thought 意为“思想流派/学派”。
score|/skɔː/|n./v.|分数|赢得、获得；二十；配乐；在…方面 (on that score)|on,that,of,dozen,film,point|scores of（大量、许多）、on that score（就那一点而言）。
season|/ˈsiːzn/|v.|季节|给…调味；使经受历练、经验丰富的 (seasoned)|seasoned,veteran,expert,professional,with|seasoned expert/traveler 意为“经验老到的专家/旅行者”。
second|/ˈsekənd/|v.|第二、秒|赞成、附议、支持|motion,proposal,view,nature,thought|second nature（第二天性/习惯成自然）、second a proposal（附议一项提案）。
see|/siː/|v.|看见|见证、经历；理解明白；确保 (see to it)|through,to,fit,century,decade,rise,decline|The past decade has seen... 译为“过去十年见证了…”（无灵主语高频翻译点！）。
sense|/sens/|n./v.|感觉|意义、理智、判断力；意识到、察觉到|of,make,in,common,shift,danger|in a sense（在某种意义上）、make sense of（理解弄懂）。
sentence|/ˈsentəns/|v./n.|句子|宣判、判刑；刑期|to,prison,death,life,court,serve|法律或比喻语境中指“判处、注定遭受”。
serve|/sɜːv/|v.|服务|充当、起…作用 (serve as)；满足、符合；服刑|as,purpose,interest,reminder,function,model|serve as 意为“充当、作为”；serve a purpose 意为“起到某种作用”。
set|/set/|v./n.|放置|设定、开创（先例）；凝固；引发 (set off / set in)|precedent,stage,motion,aside,apart,off,in|set the stage for（为…铺平道路）、set apart（使与众不同）。
settle|/ˈsetl/|v.|定居|解决（争端）、结清、安定下来；勉强接受 (settle for)|for,dispute,question,account,down,score|settle for 意为“勉强接受/退而求其次”。
shadow|/ˈʃædəʊ/|v./n.|影子|笼罩、给…蒙上阴影；尾随、跟班学习；一丝|of,doubt,cast,under,economic,over|beyond a shadow of a doubt 意为“毫无疑问”。
shape|/ʃeɪp/|v./n.|形状|塑造、深刻影响、决定…的发展方向；状况|future,policy,identity,attitude,take,good|shape our thinking（塑造我们的思维）、take shape（逐渐成形）。
sharp|/ʃɑːp/|adj.|锋利的|急剧的、剧烈的；敏锐的；鲜明的|contrast,decline,rise,focus,criticism,mind,increase|in sharp contrast（形成鲜明对比）、sharp rise（急剧上升）。
shed|/ʃed/|v.|棚屋|摆脱、摒弃；阐明 (shed light on)；流下、脱落|light,on,weight,job,habit,tear,skin|shed light on 意为“阐明、揭示、有助于理解”。
shift|/ʃɪft/|v./n.|移动|（根本性）转变、转移；推卸（责任）；轮班|paradigm,focus,blame,burden,from,to,away|paradigm shift（范式转移/思维巨变）、shift the blame（推卸责任）。
shoulder|/ˈʃəʊldə/|v.|肩膀|承担、肩负（责任/费用/重担）|burden,responsibility,cost,blame,task|作动词意为“扛起、承担”。
sight|/saɪt/|n.|视力|视野、景象；突然发现；目标 (in sight)|in,out,of,lose,set,plain|lose sight of（忽视、忘却）、in sight（在望、即将出现）。
solid|/ˈsɒlɪd/|adj.|固体的|扎实的、可靠的、确凿的；连续不断的|evidence,foundation,ground,understanding,proof,hour|solid evidence/foundation 意为“确凿证据/坚实基础”。
solution|/səˈluːʃn/|n.|解决方案|溶液（化学/生物教材中高频！）|chemical,salt,acid,dissolve,aqueous|理科/医学课文中注意区分“溶液”还是“解决方案”。
sound|/saʊnd/|adj./v.|声音|合理的、健全的、明智的、彻底的；听起来|argument,judgment,policy,basis,economic,sleep,alarm|sound judgment/policy 意为“明智判断/稳健政策”。
spare|/speə/|v./adj.|空闲的|免除、饶恕；抽出；不吝惜 (spare no effort)|no,effort,expense,thought,life,time|spare no effort 意为“不遗余力”。
spell|/spel/|v./n.|拼写|招致、意味着（灾难/终结）；一段时间、魔咒|disaster,trouble,end,doom,out,dry|spell disaster/trouble 意为“招致灾难/意味着麻烦”；spell out 意为“详细阐明”。
spirit|/ˈspɪrɪt/|n.|鬼魂、精神|实质、本意（与字面相对）；情绪氛围；烈酒|of,law,time,in,high,team|the spirit of the law 意为“法律的精神实质”。
spot|/spɒt/|v./n.|斑点、地点|发现、识别、认出；当场 (on the spot)|pattern,trend,error,flaw,on,blind|blind spot（盲区）、spot a trend（敏锐发现趋势）。
spring|/sprɪŋ/|v./n.|春天|源于 (spring from)；突然涌现 (spring up)；泉水、弹簧|from,up,into,action,surprise,source|spring from（源于）、spring up（如雨后春笋般涌现）。
square|/skweə/|v./adj.|正方形、广场|使一致、自圆其说 (square with)；结清；坦诚公平的|with,circle,deal,reality,fact,claim|square A with B 意为“使 A 与 B 相符/协调一致”。
stage|/steɪdʒ/|v./n.|舞台、阶段|策划、举行、上演（抗议/复出/活动）|protest,comeback,event,recovery,center,set|stage a comeback/protest 意为“上演复出/组织抗议”。
stake|/steɪk/|n.|木桩|利害关系、风险 (at stake)；股份、权益|at,high,have,claim,financial,in|at stake 意为“处于紧要关头/攸关生死存亡”。
stamp|/stæmp/|v./n.|邮票|彻底消除 (stamp out)；印上特征；盖章|out,authority,mark,approval,poverty|stamp out 意为“根除、扑灭”。
stand|/stænd/|v./n.|站立|忍受；立场；保持有效；处于某种境地 (stand to gain/lose)|to,for,out,ground,chance,test,time|stand the test of time（经受住时间考验）、stand to gain（有望获益）。
state|/steɪt/|v./n.|国家、州|陈述、声明；状态、状况|clearly,explicitly,of,mind,affair,art|state-of-the-art（最先进的）、state of affairs（事态现状）。
stem|/stem/|v./n.|植物的茎|源于 (stem from)；遏制、阻止（潮流/损失）|from,tide,flow,loss,decline,root|stem from（起源于）、stem the tide（遏制浪潮）。
still|/stɪl/|adj./v.|仍然|静止的、平静的；平息、使安静|water,air,night,voice,fear|still waters run deep 意为“静水流深”。
stock|/stɒk/|n./v.|股票|库存、储备；常备老套的 (stock phrase)；盘点 (take stock of)|take,of,in,phrase,answer,supply|take stock of 意为“全面审视、盘点评估”。
stomach|/ˈstʌmək/|v.|胃|忍受、容忍（不快或困难之事，多用于否定句）|idea,thought,loss,risk,criticism,sight|cannot stomach sth. 意为“无法忍受某事”。
story|/ˈstɔːri/|n.|故事|新闻报道；楼层；真实情况、来龙去脉|news,front,page,whole,real,behind|the real story behind 意为“背后的真相/实情”。
strain|/streɪn/|n./v.|拉伤|沉重压力、张力；变种、毒株；竭尽全力|under,on,system,budget,virus,relationship|put a strain on 意为“给…带来沉重压力”。
strike|/straɪk/|v.|打击、罢工|给…留下深刻印象；突然想到；达成（平衡/协议）|balance,deal,chord,as,me,note,gold|strike a balance（取得平衡）、strike a chord（引起共鸣）、strike sb. as（给某人以…印象）。
subject|/ˈsʌbdʒɪkt/|adj./v./n.|科目、主题|受…支配/易遭…的 (subject to)；使遭受；实验受试者|to,study,experiment,research,scrutiny,change|be subject to（受制于/易遭受）、study subjects（实验受试者）。
submit|/səbˈmɪt/|v.|提交|屈服、顺从 (submit to)；主张、认为|to,authority,will,that,pressure,control|submit to 意为“屈服于、接受（检查/管辖）”。
subscribe|/səbˈskraɪb/|v.|订阅（杂志/频道）|赞同、认同（某种观点或理论）(subscribe to)|to,view,theory,belief,idea,notion,philosophy|subscribe to a view/theory 是学术阅读必考熟词生义：“认同/信奉某种观点”。
substantial|/səbˈstænʃl/|adj.|物质的|大量的、可观的、实质性的、坚固的|amount,evidence,increase,progress,change,impact,cost|译为“可观的、大量的、实质性的”，而非“物质的”。
succeed|/səkˈsiːd/|v.|成功|继任、接替、紧随其后发生|to,by,in,throne,generation,previous|be succeeded by 意为“被…接替/紧接着是…”。
suffer|/ˈsʌfə/|v.|遭受痛苦|变差、受损、质量下降；容忍|from,quality,consequence,setback,fate,decline|主语为抽象事物（如 quality/focus suffers）时，译为“受损、大打折扣”。
suit|/suːt/|v./n.|西装|适合、满足需求；诉讼、起诉 (lawsuit / follow suit)|follow,need,purpose,taste,file,legal|follow suit 意为“效仿、照做”。
support|/səˈpɔːt/|v.|支持|证实（论点）；赡养、养活；维持（生态/生命）|claim,hypothesis,evidence,family,life,ecosystem|support a hypothesis/claim 意为“佐证/支持某项假设”。
suspend|/səˈspend/|v.|悬挂|暂停、中止；暂缓（怀疑）；停职/停学|disbelief,judgment,operation,rule,project,belief|suspend disbelief（暂且抛开怀疑）、suspend judgment（暂缓评判）。
sustain|/səˈsteɪn/|v.|维持|遭受（创伤/损失）；支撑、证实|damage,injury,loss,growth,attention,effort,life|sustain damage/losses 意为“蒙受损害/损失”；sustain attention 意为“保持持久专注”。
table|/ˈteɪbl/|v.|桌子|搁置提案（美语）/提交议案讨论（英语）；制表|proposal,motion,bill,plan,amendment|美英反义陷阱：美语 table a proposal 常指“搁置议案”，英语常指“正式提交讨论”。
tailor|/ˈteɪlə/|v.|裁缝|量身定制、专门调整以适应|to,need,audience,approach,solution,program|tailor A to B 意为“根据 B 的需求量身定制 A”。
tap|/tæp/|v.|水龙头、轻拍|开发、发掘利用 (tap into)；窃听|into,potential,resource,market,talent,network|tap into 意为“发掘利用、接入（潜力/资源）”。
tax|/tæks/|v.|税|使承受重压、过度消耗、考验|patience,memory,resource,system,capacity,brain|tax one's patience/memory 意为“考验耐心/让记忆不堪重负”。
tell|/tel/|v.|告诉|辨别、分辨；显露效果、产生显著影响；极具说明力的 (telling)|telling,apart,difference,effect,sign,story|a telling example/sign 意为“极具说服力/发人深省的例证”。
temper|/ˈtempə/|v.|脾气|缓和、调节、使不过激 (temper A with B)|with,optimism,enthusiasm,justice,mercy,expectation|temper optimism with caution 意为“以审慎来节制乐观”。
term|/tɜːm/|n./v.|学期|术语；条款、条件；任期；关系 (on good terms)；把…称为|in,of,long,short,technical,on,come|in terms of（就…而言）、come to terms with（逐渐接受现实）。
tie|/taɪ/|n./v.|领带、系|纽带、紧密联系；平局；束缚|to,between,social,economic,family,closely|social/cultural ties 意为“社会/文化纽带”。
title|/ˈtaɪtl/|n.|标题|头衔、职称；冠军；所有权、地契|hold,win,land,property,academic|hold title to 意为“拥有…的所有权”。
touch|/tʌtʃ/|v./n.|触摸|触动、涉及 (touch on)；略微、一丝；媲美|on,upon,tone,irony,nerve,in|touch on/upon 意为“简略提及、涉及（某话题）”。
track|/træk/|v./n.|轨道、跑道|追踪、记录、跟上进度；正轨 (on track)|on,off,keep,of,progress,change,record|track record（过往业绩记录）、on track（按计划推进）。
translate|/trænsˈleɪt/|v.|翻译语言|转化为、演变为、落实为 (translate into)|into,action,growth,success,gain,reality,result|translate into 为大学英语必考高频：“转化为（实际成效/行动）”。
treat|/triːt/|v./n.|对待、治疗|探讨、论述（课题）；把…视作；款待、乐事|as,subject,topic,issue,lightly,with|学术写作中 treat a subject 意为“论述/探讨某一课题”。
trial|/ˈtraɪəl/|n.|法庭审判|试验、临床测试；考验、磨难|clinical,and,error,run,period,test|trial and error（反复试错）、clinical trial（临床试验）。
trigger|/ˈtrɪɡə/|v./n.|枪的扳机|引发、触发、激起；诱因|response,crisis,change,memory,reaction,debate|在科技与社科文中几乎均译为“触发、引发”。
turn|/tɜːn/|v./n.|转动|转变、求助于 (turn to)；依次 (in turn)；证明是 (turn out)|to,in,out,point,tide,around|in turn（反过来/继而）、turn the tide（扭转局势）。
underline|/ˌʌndəˈlaɪn/|v.|画下划线|强调、凸显、突出重要性|importance,need,point,fact,urgency,role|新闻与议论文中多译为“凸显、着重强调”。
undertake|/ˌʌndəˈteɪk/|v.|从事|承担（艰巨任务）、承诺、着手开展|task,project,study,research,reform,responsibility|表示“郑重承担、着手进行”。
uniform|/ˈjuːnɪfɔːm/|adj.|制服|一致的、统一的、均匀的、整齐划一的|standard,pattern,across,rate,system,approach|作形容词绝非“制服”，译为“统一的、一致的”。
urge|/ɜːdʒ/|n./v.|敦促|强烈的冲动、内在欲望；极力主张|to,resist,impulse,natural,reform,caution|resist the urge to 意为“克制住做…的冲动”。
value|/ˈvæljuː/|v.|价值|珍视、高度重视；估价|highly,above,privacy,time,diversity,efficiency|作动词时译为“看重、珍视”。
vehicle|/ˈviːəkl/|n.|车辆|媒介、载体、传播工具、投资工具|for,of,expression,change,investment,communication|a vehicle for change/ideas 意为“变革/思想的载体”。
view|/vjuː/|v./n.|风景|看待、审视 (view A as B)；鉴于 (in view of)|as,in,of,point,with,take|in view of（鉴于）、take a dim view of（对…不以为然）。
voice|/vɔɪs/|v.|声音|公开表达、吐露（担忧/异议/想法）|concern,doubt,opinion,support,opposition,frustration|voice concerns 意为“表达担忧”。
volume|/ˈvɒljuːm/|n.|音量、体积|卷/册；大量、总量；意味深长 (speak volumes)|speak,of,data,trade,sheer,traffic|speak volumes about 意为“充分说明、意味深长地反映出”。
weather|/ˈweðə/|v.|天气|经受住、安全渡过（危机/风暴）；风化、经受日晒雨淋|storm,crisis,recession,change,pressure,difficulty|weather the storm/crisis 是考研与六级顶级高频熟词生义：“安全渡过难关/经受住考验”！
weigh|/weɪ/|v.|称体重|权衡、慎重考虑；沉重压迫 (weigh on)；有分量|against,on,heavily,option,cost,benefit,in|weigh A against B（权衡利弊）、weigh heavily on（沉重压在…心头）。
weight|/weɪt/|n.|重量|分量、说服力、影响力、重视度|carry,give,add,argument,evidence,moral|carry weight 意为“有分量/有说服力”。
well|/wel/|n./v.|好地|井、源泉；涌出、涌上心头 (well up)|up,spring,emotion,tear,oil,water|well up 意为“（情感/泪水）涌上心头”。
will|/wɪl/|n.|将要（助动词）|意志、意愿；遗嘱|political,free,power,against,strong,at|free will（自由意志）、political will（政治意愿）、at will（随意）。
wind|/waɪnd/|v.|风|蜿蜒曲折；结束、逐步收尾 (wind down)；最终落得 (wind up)|up,down,way,through,path,river|作动词读 /waɪnd/：wind down（逐步放缓/收尾）、wind up（最终沦为/落得）。
witness|/ˈwɪtnəs/|v.|目击者|见证、亲历、证明（常配无灵主语）|rise,decline,shift,transformation,decade,century|The city has witnessed... 译为“这座城市见证了…”。
word|/wɜːd/|n.|单词|措辞、话语；消息；诺言 (keep one's word)|of,keep,spread,in,other,choice|in other words（换言之）、keep one's word（信守承诺）。
work|/wɜːk/|v./n.|工作|奏效、起作用；作品；运转；逐步形成 (work out)|out,against,in,favor,magic,way,art|work against（对…不利）、work out（解决/计算出/锻炼）。
yield|/jiːld/|v./n.|农作物产量|产生、带来（结果/数据/进步）；屈服、让步 (yield to)|to,result,insight,data,benefit,temptation,pressure,progress,social,culture,fruit|yield insights/results/progress（产出洞见/带来成果/促进进步）、yield to pressure（向压力屈服）。
`;

  if (window.LexiRead) {
    const lines = RAW_POLYSEMY.split('\n');
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) continue;
      const p = line.split('|');
      const word = (p[0] || '').trim().toLowerCase();
      if (!word) continue;
      window.LexiRead.Dict.POLYSEMY.set(word, {
        word,
        ipa: (p[1] || '').trim(),
        pos: (p[2] || '').trim(),
        commonMeaning: (p[3] || '').trim(),
        unfamiliarMeaning: (p[4] || '').trim(),
        cues: (p[5] || '')
          .split(',')
          .map((c) => c.trim().toLowerCase())
          .filter(Boolean),
        tip: (p[6] || '').trim(),
        category: 'polysemy'
      });
    }
  }
})();
