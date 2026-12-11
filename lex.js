// Worry lexicon. Each category lists Chinese and English terms.
// Scoring: every matched term adds its length (Chinese) or 3 (English words), so
// specific phrases beat single characters. Highest score wins; ties go to list order.
export const LEX = {
  work: [
    // 职场
    '工作','上班','下班','加班','通勤','打工','打工人','社畜','牛马','搬砖','老板','领导','上司','主管','经理','总监','老大','HR','人事',
    '同事','同组','组长','团队','部门','公司','单位','办公室','工位','会议','开会','例会','周会','晨会','早会','复盘','汇报','述职','PPT','ppt','报告','周报','日报','月报',
    '项目','需求','改需求','排期','上线','延期','deadline','ddl','DDL','截止','赶工','任务','指标','KPI','kpi','OKR','绩效','考核','评级','打绩效','背锅','甩锅',
    '客户','甲方','乙方','投诉','合同','谈判','出差','值班','夜班','轮班','排班','调休','年假','请假','辞职','离职','裸辞','跳槽','被裁','裁员','失业','找工作','求职',
    '面试','简历','offer','Offer','试用期','转正','升职','加薪','降薪','职场','卷','内卷','摸鱼','画饼','PUA','pua','邮件','回邮件','消息轰炸','钉钉','飞书','企业微信',
    '实习','创业','业绩','销售','开单','KPI没完成','被骂','挨骂','被批评','被说了一顿','背黑锅','领导找我','老板找我',
    // 学业
    '学习','考试','期末','期中','考研','考公','考编','雅思','托福','GRE','高考','中考','四六级','挂科','补考','重修','成绩','分数','排名','绩点','GPA','gpa',
    '作业','论文','毕业论文','开题','答辩','导师','老师','教授','学校','上课','网课','课程','小组作业','ddl赶不完','写不完','背书','复习','刷题','学分','毕业','留学','申请',
    // English
    'work','job','boss','manager','coworker','colleague','office','meeting','meetings','email','emails','inbox','project','deadline','deadlines','overtime','shift','commute',
    'client','clients','presentation','report','performance review','review','promotion','raise','layoff','laid off','fired','quit','resign','interview','resume','career',
    'exam','exams','test','finals','midterm','homework','assignment','essay','thesis','school','class','teacher','professor','grades','gpa','study','studying','monday',
    'workload','overworked','work stress','9 to 5','9-5','boss yelled','micromanage','micromanager','manager yelled','team lead','supervisor','ceo','hr','human resources','standup','stand-up','zoom','teams','slack','calendar','back to back','back-to-back','1:1','one on one','kpi','okr','target','targets','quota','sales','customer','customers','stakeholder','stakeholders','feedback','criticized','criticised','blamed','got yelled at','yelled at','scolded','written up','pip','probation','contract','freelance','side hustle','startup','coding','bug','bugs','production','launch','release','ship','crunch','on call','on-call','night shift','unpaid','underpaid','promotion denied','no raise','job hunt','job hunting','job search','applications','rejected','rejection email','unemployed','jobless','coworkers','office politics','toxic workplace','toxic boss','work drama','commuting','traffic','late for work','quiz','lecture','lab','group project','deadline tomorrow','due tomorrow','due today','cramming','cram','study session','sat','act','gre','gmat','ielts','toefl','college','university','uni','admissions','application','scholarship','professor','tutor','detention','report card','failed exam','failing','dissertation','research','paper','papers','grad school'
  ],
  money: [
    '钱','没钱','缺钱','穷','好穷','月光','存款','存不下钱','工资','薪水','发工资','工资低','奖金','年终奖','收入','开销','花销','花钱','乱花钱','超支','预算','记账',
    '房租','租金','交租','房贷','车贷','贷款','网贷','借钱','借款','欠钱','欠债','负债','还款','还钱','还不上','逾期','催收','信用卡','花呗','借呗','白条','分期','账单','水电费','物业费',
    '税','交税','报税','个税','罚款','罚单','保险','医药费','学费','生活费','物价','涨价','通胀','买不起','太贵','好贵','打折','理财','基金','股票','亏钱','亏了','被套','炒股','币圈','房价','首付','彩礼','红包','份子钱',
    'money','broke','rent','mortgage','loan','loans','debt','debts','bill','bills','tax','taxes','credit card','credit','salary','paycheck','budget','expensive','savings','bank','overdraft','tuition','insurance','stocks','crypto','inflation','fees','fine',
    'cash','funds','afford',"can't afford",'cant afford','cost','costs','price','prices','paying','payment','payments','pay off','payday','paycheque','wage','wages','income','expenses','spending','overspent','overspending','student loan','student loans','car payment','landlord','lease','deposit','utilities','electric bill','phone bill','groceries','gas prices','fees','late fee','penalty','fine','ticket','parking ticket','speeding ticket','irs','cra','refund','audit','interest','interest rate','minimum payment','collections','bankrupt','bankruptcy','poor','cheap','savings account','emergency fund','investment','investments','lost money','market crash','401k','retirement','housing','house prices','down payment','venmo','splitwise','owe','owes','owed','lend','borrow','borrowed'
  ],
  love: [
    '爱','喜欢','暗恋','单恋','表白','被拒','拒绝','恋爱','谈恋爱','脱单','单身','相亲','约会','暧昧','分手','失恋','复合','前任','前男友','前女友','前夫','前妻',
    '男朋友','女朋友','男友','女友','对象','另一半','老公','老婆','丈夫','妻子','媳妇','伴侣','他不回','她不回','不回消息','已读不回','冷战','吵架','吵了一架','闹别扭','生闷气',
    '异地','异地恋','出轨','劈腿','绿了','渣男','渣女','PUA我','不爱我','不在乎','不够爱','吃醋','嫉妒','结婚','婚礼','求婚','离婚','婚姻','感情','心动','失望','被甩','甩了',
    'crush','boyfriend','girlfriend','bf','gf','husband','wife','partner','ex','breakup','broke up','dating','date','love','relationship','divorce','cheated','cheating','jealous','ghosted','situationship','marriage','wedding','single','lonely',
    'crush on','he likes','she likes','likes me',"doesn't like me",'doesnt like me','heartbreak','heartbroken','broken heart','dumped','got dumped','left me','cheater','affair','fight with my','argument with my','arguing','argued','fought','toxic relationship','red flag','red flags','texts','texting','left on read','on read','no reply',"didn't text",'didnt text','ignoring me','ignored me','hinge','tinder','bumble','dating app','first date','talking stage','engaged','engagement','proposal','anniversary','valentine','valentines','sex life','intimacy','miss him','miss her','misses','long distance','ldr','fiance','fiancee','spouse','hubby','wifey','boo','babe','soulmate','unrequited','love life'
  ],
  tired: [
    '累','好累','太累','累死','累了','困','好困','困死','困了','疲','疲惫','疲倦','倦','乏','没劲','没力气','没精神','没精力','提不起劲','打不起精神','不想动','不想起床','起不来',
    '失眠','睡不着','睡不好','睡眠','熬夜','通宵','早醒','做噩梦','噩梦','睡太少','缺觉','补觉','躺平','摆烂','emo','EMO','内耗','精神内耗','倦怠','职业倦怠','心累','身心俱疲','电量不足','没电了','充电',
    'tired','exhausted','sleepy','sleep','insomnia','cant sleep','can\'t sleep','no sleep','burnout','burned out','burnt out','drained','fatigue','worn out','no energy','nap','all nighter',
    'sleepy','sleepless','insomniac','cant sleep',"can't fall asleep",'couldnt sleep',"couldn't sleep",'stayed up','up all night','all-nighter','woke up','waking up','woke up early','alarm','snooze','oversleep','overslept','no rest','need rest','need a nap','napping','yawn','low energy','lazy','unmotivated','no motivation','lethargic','sluggish','brain fog','foggy','mentally tired','emotionally drained','running on empty',"can't get up",'cant get up','dead tired','done','so done','zombie','jet lag','jetlag','caffeine','coffee'
  ],
  anger: [
    '气','生气','气死','气死了','好气','气炸','火大','冒火','暴躁','烦','好烦','烦死','烦死了','烦躁','心烦','讨厌','恨','怒','愤怒','发火','发脾气','吼','骂人','想骂人','崩溃','抓狂','炸毛',
    '憋屈','委屈','不公平','凭什么','无语','离谱','服了','醉了','受够了','忍不了','忍无可忍','恶心','膈应','傻逼','sb','SB','tmd','TMD','妈的','靠','操','神经病','有病','欺负','针对我','被插队','被冒犯','被怼','怼',
    'angry','mad','furious','pissed','annoyed','annoying','hate','rage','irritated','frustrated','unfair','fed up','sick of','wtf','ugh','argh',
    'angry at','mad at','so mad','pissed off','pissed at','livid','raging','seething','fuming','outraged','resent','resentment','disrespected','disrespect','rude','so rude','selfish','jerk','idiot','idiots','stupid','dumb','moron','asshole','a-hole','bitch','dick','bs','bullshit','fuck','fucking','fck','ffs','smh','screw','screw this','screw you','shut up',"can't stand",'cant stand','hate it','hate him','hate her','hate them','hate this','i hate','sick and tired','enough','last straw','betrayed','betrayal','lied','liar','cut me off','road rage','noisy','loud','neighbors','neighbours','customer service','scam','scammed','ripped off'
  ],
  anxiety: [
    '焦虑','好焦虑','压力','压力大','有压力','担心','担忧','害怕','怕','恐惧','紧张','好紧张','不安','心慌','慌','发慌','心悸','胸闷','喘不过气','透不过气',
    '迷茫','不知道怎么办','怎么办','未来','前途','选择困难','纠结','犹豫','后悔','自责','内疚','自卑','不自信','怕失败','失败','搞砸','搞砸了','做错','出错','犯错',
    '社恐','社交','尴尬','丢人','怕被骂','怕被讨厌','被讨厌','别人怎么看','比较','同龄人','落后','来不及','赶不上','不确定','等结果','等通知','等消息','惊恐','恐慌','想太多','胡思乱想','睡前想太多',
    'anxious','anxiety','worried','worry','worrying','stress','stressed','scared','afraid','fear','nervous','panic','panicking','overthinking','overwhelmed','uncertain','what if','messed up','failed','failure','guilty','insecure','embarrassed','awkward',
    'anxious about','nervous about','scared of','afraid of','terrified','dread','dreading','uneasy','on edge','tense','restless','racing thoughts','spiral','spiraling','spiralling','catastrophizing','ruminating',"can't stop thinking",'cant stop thinking','what if i','imposter','impostor','imposter syndrome','not good enough','self doubt','self-doubt','doubt','doubts','pressure','under pressure','expectations','judged','judgement','judgment','social anxiety','shy','embarrassing','cringe','regret','regrets','mistake','mistakes','screwed up','messed up','blew it','future','lost','confused','stuck','directionless','decision','decisions','choices','waiting for results','test results','results','unknown','deadline anxiety','fomo','comparison','comparing','behind','falling behind','running out of time','heart racing','chest tight',"can't breathe",'cant breathe','panic attack','shaking'
  ],
  family: [
    '妈','妈妈','老妈','我妈','爸','爸爸','老爸','我爸','爸妈','父母','家里','家人','家庭','老家','回家','亲戚','七大姑八大姨','长辈','爷爷','奶奶','外公','外婆','姥姥','姥爷',
    '哥哥','姐姐','弟弟','妹妹','兄弟姐妹','孩子','儿子','女儿','宝宝','娃','带娃','育儿','奶粉','辅导作业','家长会','婆婆','公公','岳父','岳母','丈母娘','婆媳',
    '催婚','催生','逼婚','家务','做饭','洗碗','打扫','过年','春节','团圆','养老','照顾','生病的家人','宠物','猫','狗','狗狗','猫咪','室友','邻居',
    'mom','mum','dad','parents','family','home','sister','brother','siblings','kid','kids','child','children','baby','son','daughter','grandma','grandpa','in-laws','mother-in-law','relatives','roommate','neighbor','neighbour','chores','pet','dog','cat',
    'mother','father','mommy','daddy','mama','papa','stepmom','stepdad','step mom','step dad','parent','parenting','toddler','teen','teenager','newborn','infant','nanny','daycare','school run','bedtime','tantrum','diapers','homework help','aunt','uncle','cousin','cousins','niece','nephew','grandparents','grandmother','grandfather','family drama','family fight','holiday','holidays','thanksgiving','christmas','chinese new year','visit home','going home','moving out','moved out','living with parents','caregiver','caregiving','elderly','old parents','nursing home','housework','laundry','dishes','cleaning','cooking','flatmate','housemate','landlady','puppy','kitten'
  ],
  body: [
    '病','生病','病了','疼','痛','头疼','头痛','头晕','偏头痛','肚子疼','胃','胃疼','胃痛','胃不舒服','腰疼','腰痛','背疼','脖子疼','颈椎','肩膀','膝盖','牙疼','牙','智齿','嗓子','喉咙',
    '感冒','发烧','咳嗽','鼻塞','过敏','痘','长痘','爆痘','皮肤','脱发','掉头发','秃','体重','胖','长胖','变胖','减肥','减肥失败','节食','健身','运动','身材','身体','不舒服','难受','恶心想吐','拉肚子','便秘',
    '医院','医生','看病','挂号','体检','检查','报告单','吃药','打针','手术','住院','牙医','经期','痛经','大姨妈','怀孕','视力','眼睛','近视','受伤','扭伤','骨折',
    'sick','ill','pain','hurts','headache','migraine','stomach','back pain','neck','cold','flu','fever','cough','allergy','allergies','acne','skin','hair loss','weight','diet','gym','doctor','hospital','dentist','surgery','injury','injured','period','cramps','health',
    'sore','aching','ache','aches','stomachache','stomach ache','toothache','tooth','teeth','throat','sore throat','runny nose','sneezing','covid','virus','infection','nausea','nauseous','vomit','threw up','dizzy','dizziness','tired eyes','eye strain','blurry','back ache','backache','shoulder','knee','wrist','ankle','sprain','sprained','broken','fracture','physio','physiotherapy','therapy appointment','appointment','checkup','check-up','blood test','lab results','meds','medication','pills','pharmacy','er','emergency room','clinic','nurse','overweight','gained weight','weight gain','lose weight','losing weight','fat','bloated','breakout','pimple','pimples','rash','eczema','dandruff','balding','pms','pregnant','pregnancy','ovulation','hangover','hungover','not feeling well','feel sick','feeling sick','unwell'
  ]
};
