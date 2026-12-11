/**
 * Verified Trilingual Dossier, Statutory Levers, Rally Directory,
 * 50-State ZIP Router & Anti-Deduplication Modular Constituent Letter Library
 * Fact-check baseline: December 10, 2026
 * Strict compliance: NY Civil Rights Law § 74 | NY Family Court Act § 166 | Presumption of Innocence
 */

export const SITE_BASE_URL = 'https://supercodeide.app/jacky-liang-memorial';

export const LANG_META = {
  'zh-Hans': {
    htmlLang: 'zh-CN',
    path: '/',
    title: '悼念梁杰财 Jacky Liang (1984–2026) · 推动司法公正与地铁安全改革',
    brand: '悼念梁杰财 (1984–2026)',
    shareTitle: '他只是想平安回家：悼念梁杰财 (1984–2026) · 司法监督与地铁安全修法行动指南',
    shareText: '铭记纽约布鲁克林42岁粤菜厨师、器官捐献者梁杰财。查阅权威信源核实档案、12.12全美71+城市集会名录，并使用防折叠选民致信工具合法推动司法监督与立法改革。'
  },
  'zh-Hant': {
    htmlLang: 'zh-Hant',
    path: '/zh-hant/',
    title: '沉痛悼念梁杰財 Jacky Liang (1984–2026) · 推動司法公義與地鐵安全改革',
    brand: '沉痛悼念梁杰財 (1984–2026)',
    shareTitle: '他只是想收工後平安歸家：悼念梁杰財 (1984–2026) · 司法監督與地鐵安全修法行動指南',
    shareText: '銘記紐約布碌崙42歲粵菜廚師、器官捐獻者梁杰財。查閱權威傳媒核實檔案、12.12全美71+城市集會名錄，並使用模組化選民致函工具推動法治與公義。'
  },
  en: {
    htmlLang: 'en-US',
    path: '/en/',
    title: 'Remembering Jacky Jie Cai Liang (1984–2026) · Equal Justice & Transit Safety Reform',
    brand: 'In Memory of Jacky Liang',
    shareTitle: 'He Just Wanted to Come Home Safely: Remembering Jacky Jie Cai Liang (1984–2026)',
    shareText: 'Fact-checked legal dossier, Dec 12 nationwide vigil directory (71+ cities), and ZIP-routed constituent letter builder for NY judicial oversight, statutory reform, and federal transit accountability.'
  }
};

export const SOURCES = {
  brooklyn_da: {
    id: 'brooklyn_da',
    chip: 'Brooklyn DA · 12/04',
    org: 'Kings County (Brooklyn) District Attorney\'s Office',
    date: '2026-12-04 & 12-07',
    title: 'Statement by Brooklyn DA Eric Gonzalez Following Today\'s Death of Jacky Jie Cai Liang',
    url: 'https://www.brooklynda.org/2026/12/04/statement-by-brooklyn-da-eric-gonzalez-following-todays-death-of-jacky-jie-cai-liang/',
    quote: '"This was a horrific and senseless act of violence. Every New Yorker, regardless of where they come from or what language they speak, deserves to feel safe in our neighborhoods and on our subways." — DA Eric Gonzalez (Dec. 7: "We will fight to keep this case in the Supreme Court, in adult court.")',
    summary: {
      'zh-Hans': '官方确认大陪审团起诉17岁被告 N.G.（后于12月7日升级为二级谋杀罪），排定2026年12月14日在布鲁克林最高法院青年分庭 Part YP1 提审。',
      'zh-Hant': '官方確認大陪審團起訴17歲被告 N.G.（後於12月7日升級為二級謀殺罪），排定2026年12月14日於布碌崙最高法院青年分庭 Part YP1 提審。',
      en: 'Confirms Grand Jury indictment of 17-year-old defendant N.G. (upgraded Dec. 7 to Second-Degree Murder) and Dec. 14 arraignment in Brooklyn Supreme Court, Part YP1.'
    }
  },
  capac_house: {
    id: 'capac_house',
    chip: 'U.S. House · 12/08',
    org: 'Congressional Asian Pacific American Caucus (CAPAC)',
    date: '2026-12-08',
    title: 'Chair Meng Leads Moment of Silence Honoring the Life of Jacky Liang',
    url: 'https://capac.house.gov/press-release/chair-meng-leads-moment-silence-honoring-life-jacky-liang',
    quote: '"As a chef, he worked six days a week for over 11 hours a day to provide for his wife, son, and mom, who still does not know of his death... He was preparing to open a food truck, studying English in hopes of one day becoming a U.S. citizen, and looking forward to visiting family in China this December." — Rep. Grace Meng',
    summary: {
      'zh-Hans': '收录12月8日美国众议院跨党派全场起立默哀全文，并联合非裔党团（CBC）与西语裔党团（CHC）呼吁跨族裔团结、反对挑动族裔分裂。',
      'zh-Hant': '收錄12月8日美國眾議院跨黨派全場起立默哀全文，並聯合非裔黨團（CBC）與西語裔黨團（CHC）呼籲跨族裔團結、反對挑動族裔分裂。',
      en: 'Official U.S. House record of the Dec. 8 bipartisan moment of silence led by Rep. Grace Meng alongside Tri-Caucus leaders urging unity against violence.'
    }
  },
  taaf_lep: {
    id: 'taaf_lep',
    chip: 'TAAF · 12/2026',
    org: 'The Asian American Foundation (TAAF)',
    date: '2026-12',
    title: 'TAAF Statement on NYC Subway Attack',
    url: 'https://www.taaf.org/news/taaf-statement-on-nyc-subway-attack',
    quote: '"Clarification: While the NYPD attempted to notify the family that night, they did not have a translator. As a result, the family did not know what happened until the next day."',
    summary: {
      'zh-Hans': '核实11月25日案发当晚 NYPD 曾试图联系家属，但因缺乏中文翻译人员未能沟通，导致英语受限家属延至次日才得知重伤噩耗。',
      'zh-Hant': '核實11月25日案發當晚 NYPD 曾試圖聯絡家屬，惟因缺乏中文傳譯人員未能溝通，致使英語受限家屬延至翌日方知悉重傷噩耗。',
      en: 'Documents that while the NYPD attempted to reach Mr. Liang\'s family on the night of Nov. 25, officers lacked a Chinese interpreter, delaying notice until Nov. 26.'
    }
  },
  ap_death: {
    id: 'ap_death',
    chip: 'AP · 12/05',
    org: 'Associated Press (AP)',
    date: '2026-12-05',
    title: 'A Chinese immigrant chef dies after an NYC subway attack',
    url: 'https://apnews.com/article/new-york-subway-attack-charges-death-f436c9c9b65d2c1e8428286f1fcf9c81',
    quote: 'AP confirmed Mr. Liang died at Maimonides Medical Center after nine days on life support following the Nov. 25 Fort Hamilton Parkway D-train assault, with his family donating his organs.',
    summary: {
      'zh-Hans': '美联社核实梁杰财在玛摩利医院昏迷9天后于12月4日离世、家属捐献器官，以及纽约市首席法医裁定死因为他杀。',
      'zh-Hant': '美聯社核實梁杰財於瑪摩利醫院昏迷9日後在12月4日離世、家屬無償捐獻器官，及紐約市首席法醫官裁定死因為他殺。',
      en: 'AP wire confirmation of Mr. Liang\'s Dec. 4 passing after nine days on life support, organ donation, and OCME homicide determination.'
    }
  },
  ap_correction: {
    id: 'ap_correction',
    chip: 'AP · 12/08',
    org: 'Associated Press (AP)',
    date: '2026-12-08',
    title: 'Correction & Coverage: New York Subway Attack — Charges Distinction',
    url: 'https://apnews.com/article/jacky-liang-new-york-subway-asian-american-c902a8190b87fc07cb9d7acd4c040b0c',
    quote: 'AP issued a formal Dec. 8 correction clarifying that the 15-year-old female juvenile respondent was charged with misdemeanor assault/menacing in the initial train-car altercation and was not accused of participating in the fatal platform beating.',
    summary: {
      'zh-Hans': '重要防诽谤事实校准：美联社12月8日专门刊发更正，明确15岁少女未参与月台致命围殴，控罪仅为三项轻罪。',
      'zh-Hant': '重要防誹謗事實校準：美聯社12月8日專門刊發更正，明確15歲少女未參與月台致命圍毆，控罪僅為三項輕罪。',
      en: 'Formal AP Dec. 8 factual correction confirming the 15-year-old girl faces misdemeanor charges from the train-car altercation and is not charged in the fatal platform beating.'
    }
  },
  ap_dec10: {
    id: 'ap_dec10',
    chip: 'AP · 12/10',
    org: 'Associated Press (AP)',
    date: '2026-12-10',
    title: 'New York City attorneys move to delay trial of youth arrested in subway violence',
    url: 'https://apnews.com/article/liang-jiecai-brooklyn-subway-beating-0957818169cbb579ef4f7de23dc515ed',
    quote: 'Brooklyn Family Court Judge Raymi V. Ramseur-Usher set Dec. 11 (2:30 PM EST) to rule on discovery and trial adjournment; cousin Jiming Wu confirmed funeral services are scheduled in Brooklyn the week of Dec. 14.',
    summary: {
      'zh-Hans': '核实12月10日布鲁克林家事法庭聆讯进展、12月11日证据开示排期，以及家属获批紧急签证赴美于12月14日当周举行葬礼。',
      'zh-Hant': '核實12月10日布碌崙家事法庭聆訊進展、12月11日證據開示排期，及家屬獲批緊急簽證赴美於12月14日當週舉行喪禮。',
      en: 'Details Dec. 10 Brooklyn Family Court proceedings, the Dec. 11 discovery hearing, and cousin Jiming Wu\'s confirmation of Brooklyn funeral services.'
    }
  },
  guardian_dec10: {
    id: 'guardian_dec10',
    chip: 'Guardian · 12/10',
    org: 'The Guardian',
    date: '2026-12-10',
    title: 'New York subway killing of chef leaves Asian Americans reeling in grief and outrage',
    url: 'https://www.theguardian.com/us-news/2026/dec/10/new-york-subway-killing-chef-asian-americans',
    quote: '"I want to tell every Jacky out there: Please, take good care of yourself … Buy the thing you like. Go eat the food you want to eat. And maybe if you like to sing, sing on the street." — Cousin Jiming "Jimmy" Wu',
    summary: {
      'zh-Hans': '深度记录梁杰财生前勤勉节俭、自学英语备考公民与热爱唱歌的细节，以及华埠餐馆提早打烊与全美跨方言侨社团结发声。',
      'zh-Hant': '深度紀錄梁杰財生前勤勉節儉、自學英文備考公民與熱愛唱歌的細節，及華埠餐館提早收舖與全美跨方言僑社團結發聲。',
      en: 'In-depth portrait of Jacky\'s life, his English textbooks and love of singing, cousin Jimmy Wu\'s tribute, and cross-community solidarity.'
    }
  },
  fox5_dec10: {
    id: 'fox5_dec10',
    chip: 'FOX 5 NY · 12/10',
    org: 'FOX 5 New York',
    date: '2026-12-10',
    title: 'Judge excuses 13-year-old suspect from court in Jacky Liang murder case, denies request for locked detention',
    url: 'https://www.fox5ny.com/news/teen-suspects-brooklyn-family-court-jacky-liang-fatal-beating',
    quote: 'Brooklyn Family Court Judge Raymi V. Ramseur-Usher excused the 13-year-old respondent\'s court appearance and denied the city\'s motion to move him to locked juvenile detention, keeping him in an unlocked non-secure group home.',
    summary: {
      'zh-Hans': '一手核实12月10日家事法庭裁定：批准13岁嫌犯豁免出庭并驳回封闭式拘留所申请（目前仍居无门锁的非封闭式寄宿机构，并非网传无罪释放）。',
      'zh-Hant': '一手核實12月10日家事法庭裁定：批准13歲嫌犯豁免出庭並駁回封閉式拘留所申請（目前仍居無門鎖非封閉式寄宿機構，並非網傳無罪釋放）。',
      en: 'Primary courtroom report confirming Judge Ramseur-Usher excused the 13-year-old respondent and denied locked detention, keeping him in a non-secure group home.'
    }
  },
  cbs_priors: {
    id: 'cbs_priors',
    chip: 'CBS News · 12/09',
    org: 'CBS News / CBS New York',
    date: '2026-12-07 & 12-09',
    title: 'NYC subway attack suspect had previous assault, gun and burglary arrests; family speaks out',
    url: 'https://www.cbsnews.com/news/jacky-liang-subway-suspect-prior-arrests/',
    quote: '"He\'s like a machine, work, work, and pay off every money he borrows... He has a big dream. His dream is make better life, to work with me... And now the dream is gone." — Jiming "Jimmy" Wu (CBS also documented NYC subway felony assaults rising 88% from 337 in 2019 to 633 in 2026.)',
    summary: {
      'zh-Hans': '披露17岁被告自2024年9月以来的7次封存被捕记录、13岁嫌犯2026年两宗未结暴力攻击案，以及纽约地铁重罪袭击较2019年激增88%。',
      'zh-Hant': '披露17歲被告自2024年9月以來的7次封存被捕紀錄、13歲嫌犯2026年兩宗未結暴力襲擊案，及紐約地鐵重罪襲擊較2019年激增88%。',
      en: 'Documents publicly reported prior sealed arrest histories, Jacky\'s rice-roll food cart dream, and an 88% surge in NYC subway felony assaults since 2019.'
    }
  },
  cbs_family: {
    id: 'cbs_family',
    chip: 'CBS · 12/07',
    org: 'CBS News',
    date: '2026-12-07',
    title: 'Family of immigrant chef killed in NYC subway attack speaks out on emergency visas & organ donation',
    url: 'https://www.cbsnews.com/news/jie-cai-liang-family-nyc-subway-attack-visas/',
    quote: '"On behalf of the entire family, we share the heartbreaking news that Liang Jie Cai has passed away today. In the midst of our profound grief, the family has decided to donate his organs so that he can continue helping others and give the gift of life."',
    summary: {
      'zh-Hans': '记录梁杰财家属捐献器官英文原文声明，以及12月6日获批紧急赴美奔丧签证。',
      'zh-Hant': '紀錄梁杰財家屬捐獻器官英文原文聲明，及12月6日獲批緊急赴美奔喪簽證。',
      en: 'Carries the Liang family\'s verbatim organ-donation statement and emergency travel visa approvals for relatives traveling from Guangdong.'
    }
  },
  time_dec08: {
    id: 'time_dec08',
    chip: 'TIME · 12/08',
    org: 'TIME Magazine',
    date: '2026-12-08',
    title: 'NYC Subway Killing of Jacky Liang Spurs Calls For Harsh Punishment',
    url: 'https://time.com/article/2026/12/08/jacky-liang-subway-killing-calls-for-harsh-punishment-trump-china-minors-crime-asian-violence/',
    quote: 'Chronicles the Dec. 5 Brooklyn Bridge march of ~10,000 people echoing the 1982 Vincent Chin movement and New York lawmakers\' introduction of "Jacky\'s Law."',
    summary: {
      'zh-Hans': '全景记录12月5日约万人跨布鲁克林大桥赴市政厅游行、各界呼吁修补少年司法漏洞及州议员提出“Jacky\'s Law”。',
      'zh-Hant': '全景紀錄12月5日約萬人跨布碌崙大橋赴市政廳遊行、各界呼籲修補少年司法漏洞及州議員提出「Jacky\'s Law」。',
      en: 'Covers the ~10,000-person Dec. 5 Brooklyn Bridge march, national policy debates, and NY legislators\' proposal for "Jacky\'s Law."'
    }
  },
  brooklyn_eagle: {
    id: 'brooklyn_eagle',
    chip: 'Brooklyn Eagle · 12/08',
    org: 'Brooklyn Daily Eagle',
    date: '2026-12-08',
    title: 'Fallout continues following the fatal subway attack',
    url: 'https://brooklyneagle.com/434227/fallout-continues-following-the-fatal-subway-attack/',
    quote: 'Documents Rep. Nicole Malliotakis\'s referral citing 18 U.S.C. §§ 241, 245, 249, and 1992(a)(7) to the U.S. Attorney for EDNY and the Dec. 12 4:00 PM Fort Hamilton Pkwy vigil.',
    summary: {
      'zh-Hans': '核实联邦众议员致函纽约东区联邦检察官援引 18 U.S.C. § 1992(a)(7) 等法条，以及12月12日下午4时案发地烛光守夜。',
      'zh-Hant': '核實聯邦眾議員致函紐約東區聯邦檢察官援引 18 U.S.C. § 1992(a)(7) 等法條，及12月12日下午4時案發地燭光守夜。',
      en: 'Confirms federal statutory citations sent to EDNY prosecutors and the Dec. 12 4:00 PM candlelight vigil at Fort Hamilton Pkwy & 44th St.'
    }
  },
  nyt_syndicated: {
    id: 'nyt_syndicated',
    chip: 'NYT / Straits · 12/11',
    org: 'The New York Times (via The Straits Times Syndication)',
    date: '2026-12-11',
    title: 'Jacky Liang\'s killing puts a spotlight on New York\'s juvenile justice laws',
    url: 'https://www.straitstimes.com/world/united-states/jacky-liangs-killing-puts-a-spotlight-on-new-yorks-juvenile-justice-laws',
    quote: 'Examines how New York\'s 13-year-old statutory age threshold and pending-case structure under the Family Court Act cap initial placement at 18 months for a 12-year-old respondent.',
    summary: {
      'zh-Hans': '《纽约时报》记者 Miles G. Cohen 与 Nate Schweber 深度解析纽约州少年司法年龄线与12月11日两宗前科聆讯。',
      'zh-Hant': '《紐約時報》記者 Miles G. Cohen 與 Nate Schweber 深度解析紐約州少年司法年齡線與12月11日兩宗前科聆訊。',
      en: 'Syndicated NYT analysis by Miles G. Cohen & Nate Schweber examining New York\'s juvenile justice age lines and statutory placement caps.'
    }
  },
  nypost_shdaily: {
    id: 'nypost_shdaily',
    chip: 'NY Post / CNS · 12/09',
    org: 'NY Post Courtroom Report (cited via Shanghai Daily / CNS)',
    date: '2026-12-09',
    title: 'More than 110,000 sign petition demanding new judge in Jacky Liang subway murder case',
    url: 'https://www.citynewsservice.cn/articles/shanghaidaily/news/more-than-110000-sign-petition-demanding-new-judge-in-jacky-liang-subway-murder-case-3n70vgjm',
    quote: 'Records Justice Craig S. Walker\'s Dec. 2–3 Youth Part arraignment remarks ("The charges here are very serious charges but again, they are just charges"; urging defendant to "keep a very open mind") and the resulting 110,000+ Change.org petition.',
    summary: {
      'zh-Hans': '记录最高法院青年庭 Craig Walker 法官12月2–3日无保还押决定及引发逾11万–14.2万人联署的当庭言论原文。',
      'zh-Hant': '紀錄最高法院青年庭 Craig Walker 法官12月2–3日無保還押決定及引發逾11萬–14.2萬人聯署的當庭言論原文。',
      en: 'Documents Justice Craig S. Walker\'s Dec. 2–3 courtroom transcript quotes during remand and the petition exceeding 110,000–142,000+ signatures.'
    }
  },
  world_journal: {
    id: 'world_journal',
    chip: '世界日报 · 12/10',
    org: 'World Journal (世界日报)',
    date: '2026-12-10',
    title: '梁杰财案15岁嫌犯审理延期 & 华裔声援者抵制极右翼人士借案操弄',
    url: 'https://www.worldjournal.com/wj/story/121470/9933473',
    quote: '12月10日布鲁克林家事法庭外，华人声援者和平理性要求法治问责，明确抵制极右翼政治人物到场举牌抢夺话语权。',
    summary: {
      'zh-Hans': '详尽记录12月10日家事法庭检辩交锋，以及华人社区坚决守护和平理性法治诉求、抵制极端声音劫持的立场。',
      'zh-Hant': '詳盡紀錄12月10日家事法庭檢辯交鋒，及華人社區堅決守護和平理性法治訴求、抵制極端聲音劫持的立場。',
      en: 'Chinese-American press coverage of Dec. 10 Brooklyn Family Court arguments and community members rejecting far-right attempts to hijack their peaceful vigil.'
    }
  },
  sinovision_qiaobao: {
    id: 'sinovision_qiaobao',
    chip: '美国中文网/侨报 · 12/10',
    org: 'SinoVision (美国中文网) & Qiaobao (侨报)',
    date: '2026-12-06 & 12-10',
    title: '纽约市长会见亚太裔社区领袖并公开致歉 · 法医裁定他杀',
    url: 'https://www.sinovision.net/home/new_flash/202612/t20261210_68214.html',
    quote: 'Mayor Zohran Mamdani met with 30+ AAPI organizations on Dec. 9, apologizing for the delayed response and committing to quarterly AAPI safety meetings; OCME ruled death a homicide on Dec. 5.',
    summary: {
      'zh-Hans': '核实12月9日市长 Mamdani 向30余个亚太裔团体闭门致歉、承诺每季度会晤，及12月5日法医办公室正式裁定他杀。',
      'zh-Hant': '核實12月9日市長 Mamdani 向30餘個亞太裔團體閉門致歉、承諾每季度會晤，及12月5日法醫官辦公室正式裁定他殺。',
      en: 'Documents Mayor Mamdani\'s Dec. 9 apology meeting with 30+ AAPI groups and the Dec. 5 OCME blunt-force head trauma homicide ruling.'
    }
  },
  gofundme_official: {
    id: 'gofundme_official',
    chip: 'GoFundMe · Official',
    org: 'Verified Sole Family GoFundMe Campaign',
    date: 'Created 2026-12-01 (Verified 12-10)',
    title: 'Help LIANG jiecai\'s Family After the Brutal Brooklyn Subway',
    url: 'https://www.gofundme.com/f/help-liang-jiecais-family-after-the-brutal-brooklyn-subway',
    quote: 'Organized by cousin Jiming "Jimmy" Wu (Brooklyn, NY). As of Dec. 10, 2026: $11,094,833 raised across 147,060 donations toward $12,000,000 goal.',
    summary: {
      'zh-Hans': '经主流媒体双重核实的唯一家属官方募款页。本站绝不代收或经手任何善款，请认准原始 URL 路径与14.7万笔以上真实捐款记录。',
      'zh-Hant': '經主流傳媒雙重核實之唯一家屬官方籌款專頁。本站絕不代收或經手任何善款，請認準原始 URL 路徑與14.7萬筆以上真實捐款紀錄。',
      en: 'Sole mainstream-verified fundraiser organized by cousin Jiming Wu. This memorial site collects zero funds and links directly here only.'
    }
  }
};

export const UI_COPY = {
  'zh-Hans': {
    kicker: '独立公益公民纪实档案 · 核实基准日 2026.12.10',
    heroTitle: '他只是想在下班后平安回家：悼念梁杰财（1984–2026），以法治守护每一程归途',
    heroLead: '一位每周六天、每天在布鲁克林厨房站满11小时的父亲、儿子与丈夫，一位自学英语准备入籍、热爱唱歌的普通劳动者。家人在至痛中捐出他的器官延续他人生命；今天，我们拒绝仇恨，以合宪的司法监督与立法改革为他讨回公道。',
    btnCandleOff: '点亮烛光 · 开启追思琴声',
    btnCandleOn: '烛光已亮 · 轻触静音暂停',
    btnJumpLetter: '3分钟生成防折叠选民致信',
    audioMutedNote: '默认静音（Web Audio 原生无版权合成 · D小调转F大调 50 BPM · 切出页面自动淡出暂停）',
    audioPlayingPrefix: '正在轻声演奏（约 -18 LUFS）：',
    audioBgPaused: '您刚才切换了窗口，追思琴声已自动淡出暂停——可随时轻触按钮继续聆听。',
    audioPillOff: '静音',
    audioPillOn: '琴声中',
    metrics: [
      { val: '18 个月', label: '案发时12岁嫌犯家事法庭法定初始安置上限 (FCA § 353.3)' },
      { val: '120,000+', label: '公民联署要求法院行政审查并依法改派主审法官' },
      { val: '71+ 城', label: '12月12日–13日「全美梁杰财纪念日」同步和平守夜集会' },
      { val: '$1,109万+', label: '唯一官方家属 GoFundMe 已获14.7万+笔全球善意支持' }
    ],
    secMemorialEyebrow: '01 · 人物纪实悼念 · IN LOVING MEMORY',
    secMemorialTitle: '铭记梁杰财（Jacky）：烟火灶台前的微光与生命馈赠',
    memorialParagraphs: [
      '梁杰财（Jacky），1984年生于中国广东江门恩平市圣堂镇。2022年，肩负养家重担的他持美国永久居民绿卡来到纽约，在布鲁克林一家粤菜馆担任厨师。在身为美军退伍军人的表弟吴继明眼中，他像一台不知疲倦的机器：天未亮出门，深夜才收工，每周工作六天、每天在灶台前连续劳作超过十一个小时，不烟不酒，将省下的每一分血汗钱寄回故乡，奉养75岁体弱多病的老母亲，照料患慢性病的妻子与11岁的儿子。',
      '但梁杰财绝非一个模糊的统计符号，他拥有滚烫的生活梦想与温柔的善意。在他的房间里，留着翻旧的英语教材与手写笔记——他正一词一句自学英语，期盼早日宣誓成为美国公民；在繁忙的厨房里，女工友记得每当有人搬不动重物，他总会第一时间跑上前帮忙；工余之时，他最热爱唱歌。遇袭前不久，他刚与表弟获批营业许可、买齐厨房设备，准备合伙经营一辆售卖传统广式肠粉的餐车，并早已买好12月初回国探望老母与爱子的机票。',
      '2026年11月25日感恩节前夜，这趟刷卡进站、再寻常不过的D线地铁回家路，在 Fort Hamilton Parkway 站月台上被残酷的暴力永远截断。与死神搏斗九天后，梁杰财于12月4日在玛摩利医院离世。在撕心裂肺的悲痛中，梁家作出了感动全美的决定——捐献他的器官去挽救素不相识的生命。远在广东乡下的七旬老母至今仍不知爱子已逝，还在等他回家过年。铭记梁杰财，就是铭记千千万万靠双手诚实劳作的普通人——唯有推动制度改变，才能让下一趟夜归列车平安到站。'
    ],
    familyQuote: '“我们不要仇恨，我们不要报复，我们要爱，我们要正义，我们要每一个普通人都有平安回家的权利。”',
    familyQuoteAuthor: '—— 表弟吴继明（Jiming "Jimmy" Wu），2026年12月5日布鲁克林大桥万人游行',
    minorComplianceBanner: '<strong>【未成年人隐私合规与无罪推定声明】</strong>严格遵循《纽约州家庭法院法》第166条（FCA § 166）、22 NYCRR § 205.4 及公平报道特权（NY Civil Rights Law § 74），本专页对由家事法庭审理的13岁与15岁未成年人实行100%姓名与肖像匿名化处理；所有指控均显式归源至检方公报与公开法庭程序，任何被告在法庭依法定罪前均推定无罪。',
    secTracksEyebrow: '02 · 双轨司法审理与量刑断层 · JUDICIAL DISPARITY',
    secTracksTitle: '三名涉案未成年人的不同法定轨道与「18个月上限」三道法条锁',
    secTracksIntro: '本案之所以震动全美，在于涉案三人因案发当日的法定年龄与行为角色不同，进入互不隶属的司法管辖轨道；而“差几天未满13岁”直接锁死了纽约州三道制定法闸门。点击绿色胶囊角标即可调阅一手权威信源。',
    secTimelineEyebrow: '03 · 权威信源核实时间线 · FACT-CHECKED DOSSIER',
    secTimelineTitle: '全链条案件与司法进展（2026.11.25 – 12.14）',
    secTimelineIntro: '每条关键事实均交叉核验自检方公报、国会记录与主流媒体，并对早期社交网络混淆信息（日期、列车方向、15岁少女控罪、12月10日羁押裁定）作出透明校勘。',
    secGfmEyebrow: '04 · 零募款声明与唯一官方援助核验 · ANTI-SCAM SHIELD',
    secGfmTitle: '防仿冒钓鱼指南：唯一经核实的梁杰财家属 GoFundMe',
    secGfmDesc: '本站为独立纯公益信息专页，绝不募集、不代收、不经手任何捐款，亦无任何广告或赞助。若您希望直接援助梁杰财75岁老母亲、妻子与11岁幼子，请务必仅通过以下经主流媒体核实的唯一官方页面：',
    gfmBtn: '前往唯一官方认证 GoFundMe 页面 ↗',
    gfmLabels: { organizer: '唯一认证发起人', raised: '截至12月10日核实基数', path: '官方唯一路径校验' },
    scamWarnings: [
      '核验 URL 尾部路径固定为 /f/help-liang-jiecais-family-after-the-brutal-brooklyn-subway，且页面实时可见逾 147,000 笔真实捐赠；凡新建、仅数十笔记录的同名页均为仿冒。',
      '拒绝一切加密货币（Meme Coin / BTC / ETH / USDT）、Zelle、Venmo 或微信个人收款码：梁家与吴继明从未发行任何代币，也未授权任何场外点对点收款。',
      '认准公益网站与集会组织“零捆绑募捐”原则：切勿点击陌生短信（SMS）或私信（DM）发送的短链捐款。',
      '向纽约州法院行政管理办公室（OCA）与司法行为委员会（NYS CJC）提交审查投诉在法律上 100% 免费，警惕任何以“筹集律师费罢免法官”为名的二次敛财。'
    ],
    ctaEyebrow: '05 · 宪政理性行动工具包 · CONSTITUTIONAL ACTION',
    ctaTitle: '将悲痛锻造为改变制度的宪政行动',
    ctaBody: '真正的正义，不止于街头的烛光与泪水，更取决于写入法院监督案卷与议会法典的每一行严谨诉求。请即用3分钟行使您的法定请愿权：① 援引《纽约州司法行为准则》（22 NYCRR Part 100）向法院行政管理层申请独立笔录审查与案件改派，守护司法公正公信；② 向检方与纽约市法律部提交社区影响声明，支持最高法院成人庭留院公诉（CPL § 722.23）与家事法庭严格风险监管；③ 输入您的5位选民邮编（ZIP Code），向纽约州议会或您所在州的联邦参众议员发送个性化独立选民来信，推动修补少年凶杀案“18个月初始安置上限”的法条断层、落实深夜地铁常驻警力，并强制建立“危重伤受害者家属2小时多语种紧急通报制度”。',
    secLeversTitle: '四大法定管辖通道与精准投递指引',
    secLeversIntro: '在美国三权分立制度下，找对法定管辖机构、避免“要求未审先判（public clamor）”的外行表述，才能让每一封选民来信进入正式记录。',
    secBuilderEyebrow: '06 · 防政务折叠模块化选民致信引擎 · ANTI-SPAM LETTER BUILDER',
    secBuilderTitle: '3分钟生成您的独立选民英文诉求信（突破 IQ / Fireside21 折叠）',
    secBuilderIntro: '美国州长、议会及国会信箱（Intranet Quorum / Fireside21 / Indigov）会自动折叠数千封一字不差的复制模板信。本工具按您的 5位美国邮编（ZIP Code）自动匹配管辖通道，结合动态主题行、前置个人真实心声与多选法理模块（240+种非重复结构组合），助您生成高权重独立选民来信。',
    privacyPill: '🔒 100% 本地浏览器内存生成 · 零服务器存储 · 零 Cookie / 零第三方追踪',
    step1Title: '输入您的选民身份与 5 位美国邮编（自动识别纽约州 / 外州联邦管辖）',
    lblName: '英文全名（Full Name）*',
    phName: '例如：Wei Chen',
    lblZip: '5 位美国邮编（US ZIP Code）*',
    phZip: '如 11220（纽约）或 97086（俄勒冈）',
    lblCity: '所在城市（City）*',
    phCity: '如 Brooklyn 或 Happy Valley',
    lblAddress: '街道地址（可选，向 NYS CJC 书面申诉或议员表校验时建议填写）',
    phAddress: '例如：123 Main St',
    lblEmail: '联系邮箱（可选，落款展示）',
    phEmail: 'you@example.com',
    lblLawmaker: '联邦议员姓氏（仅通道④可选，如 Wyden / Merkley / Dexter）',
    phLawmaker: '留空则显示 [Senator / Representative Name]',
    zipPromptDefault: '请输入您的 5 位美国邮编（ZIP Code）：纽约州邮编将自动激活通道③（州长与奥尔巴尼州议会）；纽约以外 49 州及华盛顿特区邮编将自动推荐通道④（本州联邦参众议员 FTA/DOJ 监督），避免无效跨区投递。',
    step2Title: '选择法定投递通道（已按管辖权清晰分离）',
    step3Title: '写下 1–2 句您的个人英文真实心声（必填 60–250 字符，注入第 2 段以打破垃圾折叠）',
    step3Hint: '轻触下方写作灵感提示可获取思路，请务必用自己的真实话语修改，切勿原样照搬占位句：',
    phReflection: '请用 1–2 句英文写下为什么深夜通勤安全、对勤劳移民家庭的尊重或司法公信力对您个人很重要（至少 60 字符）...',
    step4Title: '勾选您希望强调的法理与立法论点模块（建议勾选 2–3 项）',
    step5Title: '预览个性化英文诉求信并无痕投递',
    btnShuffle: '🔀 切换主题与语序变体',
    consentText: '我已阅读并同意本页底部的《法律免责声明与和平法治发声准则》，确认本信件仅用于合法、和平、基于事实的公民请愿与司法/立法监督（本站不留存我的任何个人信息）。',
    btnCopy: '📋 复制完整英文信件',
    btnMailto: '✉️ 唤起邮箱直发官方',
    btnPortal: '🌐 复制全文并打开官方表单 ↗',
    secRalliesEyebrow: '07 · 12月12日–13日全美梁杰财纪念日 · NATIONWIDE VIGILS',
    secRalliesTitle: '全美 71+ 城市和平悼念集会与守夜核实名录',
    secRalliesIntro: '美国华人联盟（UCA）及各地侨团于 2026年12月12日–13日发起全美同步和平守夜。请出行前核对当地主办方最新天气与场地通知，并严守和平肃穆原则。',
    filterAll: '全部主要城市',
    filterEast: '美东（纽约/波士顿/DC）',
    filterWest: '美西（俄勒冈/西雅图/加州）',
    filterMidSouth: '美中与美南',
    phRallySearch: '搜索城市、州或场地（如 Portland / Brooklyn）',
    ucaMasterBtn: '前往 UCA 全美 71+ 城市完整总表与实时变更查询 ↗',
    secPortalsEyebrow: '08 · 官方核实直达入口 · OFFICIAL PORTALS',
    secPortalsTitle: '官方政府表单、公开联署与机构申诉入口',
    secSourcesEyebrow: '09 · 权威信源备查 · VERIFIED SOURCES ARCHIVE',
    secSourcesTitle: '一手司法公报、国会记录与主流媒体索引',
    secSourcesIntro: '依据《纽约州民权法》第74条，全站所有事实陈述均锚定以下经交叉核实的公开记录与权威报道。',
    legalFooterTitle: '法律免责声明与和平法治发声准则（US Legal Disclaimer & Civic Code）',
    legalCards: [
      {
        title: '1. 独立公益性质与非关联声明（First Amendment）',
        body: '本网站由独立志愿者依法行使美国宪法第一修正案（First Amendment）保障的言论自由与向政府请愿权（Right to Petition）创建并维护，系非营利、纯公益、无党派的公民纪念与法治倡议信息专页。本站不代表梁杰财（Jacky Jie Cai Liang）先生家属，亦不隶属或代表任何政治组织或非营利机构。本站绝不募集、代收或经手任何捐款，亦无任何商业广告；站内提供的唯一家属援助外链直接指向经主流媒体核实、由梁先生表弟吴继明（Jiming Wu）在 GoFundMe 设立的官方筹款页面。'
      },
      {
        title: '2. 公平报道特权与无罪推定声明（NY Civil Rights Law § 74）',
        body: '本站所载全部案件时间线与司法程序进展，均严格引述自纽约州法院公开聆讯记录、布鲁克林地区检察官办公室（Kings County DA）与纽约市法律部（NYC Law Department）官方通报、纽约市首席法医办公室裁定及经核实的权威新闻媒体报道，依法受《纽约州民权法》第74条“官方程序公平真实报道特权”（NY Civil Rights Law § 74）保护。根据美国宪法正当法律程序原则与纽约州法律，大陪审团起诉书或家事法庭少年越轨呈请书仅为正式指控，并非有罪证明；所有涉案被告在经法庭依法定罪前均推定无罪（Presumed Innocent）。'
      },
      {
        title: '3. 未成年人隐私合规与零数据留存（NY FCA § 166）',
        body: '严格遵循《纽约州家庭法院法》第166条（NY Family Court Act § 166）、法院规则 22 NYCRR § 205.4 及家事法庭未成年人隐私保护规范，本站对由家事法庭审理的涉案未成年人实行严格的姓名、肖像及身份信息匿名化处理。本站采用纯静态客户端架构，所有公民致信内容均仅在访客本地浏览器内存中实时生成；本站服务器绝不收集、不传输、不留存任何访客的姓名、电子邮箱、邮政编码（ZIP Code）或信件文本。'
      },
      {
        title: '4. 和平法治公民发声准则（Anti-Harassment & Unity）',
        body: '我们铭记梁先生家属“不要仇恨、不要报复，只要爱、正义与每个普通人平安回家的权利”的呼吁。本站坚决反对并严禁利用本平台信息从事任何网络暴力、人肉搜索（Doxxing）、骚扰或恐吓司法人员与案件相关方、散布针对任何族裔的歧视与仇恨言论，或任何逾越法治边界的行为。一切公民行动均严格限定于合法的司法行政程序监督、检方社区影响陈情与州及联邦立法修法倡议框架之内。'
      }
    ],
    colophonLeft: '独立公益纪念与法治倡议档案 · 事实核查基准日：2026年12月10日',
    colophonRight: '零募款 · 零广告 · 零数据追踪 · 愿逝者安息，愿每一程归途平安',
    thumbRally: '12.12 集会',
    thumbLetter: '生成选民致信',
    thumbShare: '转发',
    sheetOpenSource: '查看原始权威报道 / 官方公报 ↗',
    sheetClose: '关闭',
    toasts: {
      copied: '个性化英文诉求信已复制，可直接粘贴发送',
      copiedAndOpen: '已复制全文，正在新窗口打开官方表单…',
      shared: '声援摘要与链接已复制，欢迎理性转发',
      shuffled: '已重新组合主题行与段落结构，进一步降低折叠风险',
      needZip: '请先填写有效的 5 位美国邮编（例如 11220 或 97086）',
      needNameCity: '请填写您的英文姓名与所在城市（用于正式选民署名）',
      needReflection: '请在第 3 步用英文写下至少 60 字符的个人真实心声（用于打破政务信箱垃圾折叠）',
      editStarter: '请将刚才点选的灵感句用您自己的真实感受略作改写（哪怕改换一两句），避免政务系统识别为相同模板',
      needModule: '请至少勾选 1 项法理论点模块',
      needConsent: '请先勾选确认《和平法治发声与免责知情同意框》',
      noWebAudio: '当前浏览器暂不支持原生 Web Audio 音频合成'
    }
  },

  'zh-Hant': {
    kicker: '獨立公益公民紀實檔案 · 核實基準日 2026.12.10',
    heroTitle: '他只是想收工後平安歸家：沉痛悼念梁杰財（1984–2026），以法治與公義守護每一程夜歸路',
    heroLead: '一位每星期做足六日、每日在布碌崙粵菜館爐頭前站滿十一個鐘頭的孝子、慈父與丈夫，一位燈下自學英文準備入籍、熱愛唱歌的廣東恩平鄉親。家屬於至痛中捐出他的器官遺愛人間；今日，我們不訴諸仇恨，唯以莊重的憲政監督與修法行動，捍衛每位勤勞市民免於恐懼的尊嚴。',
    btnCandleOff: '點亮燭光 · 開啟追思琴聲',
    btnCandleOn: '燭光已亮 · 輕觸靜音暫停',
    btnJumpLetter: '3分鐘生成防折疊選民致函',
    audioMutedNote: '預設靜音（Web Audio 原生無版權合成 · D小調轉F大調 50 BPM · 切出頁面自動淡出暫停）',
    audioPlayingPrefix: '正在輕聲演奏（約 -18 LUFS）：',
    audioBgPaused: '您剛才切換了視窗，追思琴聲已自動淡出暫停——可隨時輕觸按鈕繼續聆聽。',
    audioPillOff: '靜音',
    audioPillOn: '琴聲中',
    metrics: [
      { val: '18 個月', label: '案發時12歲嫌犯家事法庭法定初始安置上限 (FCA § 353.3)' },
      { val: '120,000+', label: '公民聯署要求法院行政審查並依法改派主審法官' },
      { val: '71+ 城', label: '12月12日–13日「全美梁杰財紀念日」同步和平守夜集會' },
      { val: '$1,109萬+', label: '唯一官方家屬 GoFundMe 已獲14.7萬+筆全球善意支持' }
    ],
    secMemorialEyebrow: '01 · 人物紀實悼念 · IN LOVING MEMORY',
    secMemorialTitle: '銘記梁杰財（Jacky）：爐頭微光與遺愛人間的大愛',
    memorialParagraphs: [
      '梁杰財（Jacky），1984年生於廣東五邑恩平市聖堂鎮。2022年，肩負一家生計的他持綠卡赴美，於布碌崙一間粵菜館任職廚師。在身為美軍退伍軍人的表弟吳繼明眼中，Jacky 一向克己勤勉，每日天未光出門、入夜後收工，一星期做足六日、每日在廚房爐頭前辛勞逾十一個鐘頭，不煙不酒，將積蓄悉數寄返家鄉，奉養七十五歲體弱的老母親，照料患長期病患的妻子與十一歲的幼子。',
      '在這份沉默堅韌背後，他同樣懷抱著熱氣騰騰的美國夢。在他的住處，擺放著自學英文的課本與密密麻麻的筆記，只盼早日考取美國公民身分；在餐館廚房裡，工友記得每逢有人搬不動重物，他總會跑上前幫忙；工餘之時，他最愛唱歌。遇襲前夕，他剛與表弟獲批牌照、置辦好爐具，準備合夥開一架售賣地道廣式腸粉的餐車，更早已買好十二月初返鄉探望老母與愛子的機票。',
      '2026年11月25日感恩節前夕，這段付費入閘、再平凡不過的 D 線地鐵收工歸途，卻在 Fort Hamilton Pkwy 月台上被殘酷暴力永遠奪走。留醫昏迷九日後，Jacky 於12月4日在瑪摩利醫院離世。在滅頂之痛中，梁家作出了令全美動容的大愛抉擇——無償捐出他的器官延續他人生命。遠在恩平老家的七旬母親至今仍未知悉噩耗，依然日夜盼望愛子返鄉團年。在北美每一個辛勤打拚的家庭裡，都有一個 Jacky；他的生命絕不廉價，他的歸途必須得到法治的交代。'
    ],
    familyQuote: '「我們不要仇恨，不要報復，我們要愛，我們要公義，我們要每一個普通人都有平安回家的權利。」',
    familyQuoteAuthor: '—— 表弟吳繼明（Jiming "Jimmy" Wu），2026年12月5日布碌崙大橋萬人遊行',
    minorComplianceBanner: '<strong>【未成年人私隱合規與無罪推定聲明】</strong>嚴格遵守《紐約州家庭法院法》第166條（FCA § 166）、22 NYCRR § 205.4 及公平報道特權（NY Civil Rights Law § 74），本專頁對由家事法庭審理之13歲與15歲未成年人實行100%姓名及肖像匿名化處理；全部指控均顯式歸源至檢方公報與公開聆訊紀錄，任何被告於法庭依法定罪前均推定無罪。',
    secTracksEyebrow: '02 · 雙軌司法審訊與量刑斷層 · JUDICIAL DISPARITY',
    secTracksTitle: '三名涉案未成年人的不同法定軌道與「18個月上限」三道法條鎖',
    secTracksIntro: '本案震動全美的核心制度斷層，在於涉案三人因案發當日法定年齡與角色不同進入兩套互不隸屬的司法軌道；而「差數日未滿13歲」直接鎖死紐約州三道制定法條款。輕觸綠色膠囊角標即可查閱一手權威信源。',
    secTimelineEyebrow: '03 · 權威信源核實時間線 · FACT-CHECKED DOSSIER',
    secTimelineTitle: '全鏈條案件與司法進展（2026.11.25 – 12.14）',
    secTimelineIntro: '每項關鍵事實均交叉核驗自檢方公報、國會紀錄與主流傳媒，並對早期社交平台混淆訊息作出透明校勘。',
    secGfmEyebrow: '04 · 零募款聲明與唯一官方援助核驗 · ANTI-SCAM SHIELD',
    secGfmTitle: '防仿冒釣魚指南：唯一經核實之梁杰財家屬 GoFundMe',
    secGfmDesc: '本站為獨立純公益資訊專頁，絕不募集、不代收、不經手任何善款，亦無任何商業廣告。如欲直接援助梁杰財七旬老母、妻子與幼子，請務必認準以下經主流傳媒核實之唯一官方籌款專頁：',
    gfmBtn: '前往唯一官方認證 GoFundMe 專頁 ↗',
    gfmLabels: { organizer: '唯一認證發起人', raised: '截至12月10日核實基數', path: '官方唯一路徑校驗' },
    scamWarnings: [
      '核驗 URL 尾部路徑固定為 /f/help-liang-jiecais-family-after-the-brutal-brooklyn-subway，且頁面實時可見逾 147,000 筆真實捐款；凡新建、僅數十筆紀錄之同名連結均屬仿冒釣魚。',
      '拒絕一切加密貨幣代幣（Meme Coin / BTC / ETH / USDT）、Zelle、Venmo 或微信個人收款碼：梁家與吳繼明從未發行任何代幣，亦無授權場外點對點收款。',
      '認準公益網站與集會團體「零捆綁募捐」原則：切勿點擊陌生短訊（SMS）或私訊（DM）發來之短鏈捐款。',
      '向紐約州法院行政管理辦公室（OCA）及司法行為委員會（NYS CJC）遞交書面審查投訴在法律上完全免費，切勿輕信以「籌款聘律師罷免法官」為名的二次斂財。'
    ],
    ctaEyebrow: '05 · 憲政理性行動工具包 · CONSTITUTIONAL ACTION',
    ctaTitle: '將悲憤化為推動制度改革的憲政力量',
    ctaBody: '真正的公義，不止於街頭的燭光與淚水，更在於每一封直達法院行政管理層、檢察官與立法議員案頭的嚴謹選民陳情。請即花三分鐘採取合法合憲的公民行動：① 援引《紐約州司法行為準則》（22 NYCRR Part 100）促請法院管理層進行獨立聆訊紀錄審查及改派法官，維護法庭莊重與公信力；② 向布碌崙地檢署及紐約市法律部遞交社區影響聲明，全力支持成人法庭留院審理（CPL § 722.23）及全面依法問責；③ 輸入您的五位郵遞區號（ZIP Code），向紐約州議會或您所在州的聯邦參眾議員發出獨立選民信函，敦促修補少年兇殺案「十八個月初始安置上限」之法例漏洞、落實外圍社區深夜地鐵常駐巡邏，並立法確立「危重傷受害者家屬兩小時多語種緊急通報機制」。',
    secLeversTitle: '四大法定管轄通道與精準投遞指引',
    secLeversIntro: '在美國三權分立制度下，找對法定管轄機關、避免要求「未審先判（public clamor）」的外行口號，方能使每封選民來函納入正式紀錄。',
    secBuilderEyebrow: '06 · 防政務折疊模組化選民致函引擎 · ANTI-SPAM LETTER BUILDER',
    secBuilderTitle: '3分鐘生成您的獨立選民英文陳情函（突破 IQ / Fireside21 折疊）',
    secBuilderIntro: '美國州長、議會與國會信箱（Intranet Quorum / Fireside21 / Indigov）會自動折疊千篇一律的複製範本信。本工具按您的 5位美國郵遞區號自動分流管轄通道，配合動態主旨、前置個人真實心聲及多選法理模組（240+種結構組合），打造高權重獨立選民來函。',
    privacyPill: '🔒 100% 本地瀏覽器記憶體生成 · 零伺服器儲存 · 零 Cookie / 零追蹤器',
    step1Title: '輸入您的選民身分與 5 位美國郵遞區號（自動識別紐約州 / 外州聯邦管轄）',
    lblName: '英文全名（Full Name）*',
    phName: '例如：Wei Chen',
    lblZip: '5 位美國郵遞區號（US ZIP Code）*',
    phZip: '如 11220（紐約）或 97086（俄勒岡）',
    lblCity: '所在城市（City）*',
    phCity: '如 Brooklyn 或 Happy Valley',
    lblAddress: '街道地址（選填，向 NYS CJC 書面申訴或議員表單核驗時建議填寫）',
    phAddress: '例如：123 Main St',
    lblEmail: '聯絡電郵（選填，落款顯示）',
    phEmail: 'you@example.com',
    lblLawmaker: '聯邦議員姓氏（僅通道④選填，如 Wyden / Merkley / Dexter）',
    phLawmaker: '留空則顯示 [Senator / Representative Name]',
    zipPromptDefault: '請輸入您的 5 位美國郵遞區號：紐約州郵編將自動啟用通道③（州長與奧爾巴尼州議會）；紐約以外 49 州及華盛頓特區郵編將自動推薦通道④（本州聯邦參眾議員 FTA/DOJ 監督）。',
    step2Title: '選擇法定投遞通道（已按管轄權清晰劃分）',
    step3Title: '寫下 1–2 句您的個人英文真實心聲（必填 60–250 字元，置入第 2 段以打破折疊）',
    step3Hint: '輕觸下方寫作靈感提示可獲得思路，請務必以自己真實語句改寫：',
    phReflection: '請以 1–2 句英文寫下為何深夜通勤安全、對勤勞移民家庭的尊重或司法公信力對您重要（至少 60 字元）...',
    step4Title: '勾選您欲強調之法理與立法論點模組（建議勾選 2–3 項）',
    step5Title: '預覽個人化英文陳情函並無痕投遞',
    btnShuffle: '🔀 切換主旨與語序變體',
    consentText: '我已閱讀並同意本頁底部之《法律免責聲明與和平法治發聲準則》，確認本信函僅供合法、和平、建基於事實之公民請願與司法/立法監督（本站絕不留存任何個人資料）。',
    btnCopy: '📋 複製完整英文信函',
    btnMailto: '✉️ 喚起電郵直發官方',
    btnPortal: '🌐 複製全文並開啟官方表單 ↗',
    secRalliesEyebrow: '07 · 12月12日–13日全美梁杰財紀念日 · NATIONWIDE VIGILS',
    secRalliesTitle: '全美 71+ 城市和平悼念集會與守夜核實名錄',
    secRalliesIntro: '美國華人聯盟（UCA）及各地僑團於 2026年12月12日–13日發起全美同步和平守夜。出行前請核對當地主辦方最新公告，並恪守和平肅穆原則。',
    filterAll: '全部主要城市',
    filterEast: '美東（紐約/波士頓/DC）',
    filterWest: '美西（俄勒岡/西雅圖/加州）',
    filterMidSouth: '美中與美南',
    phRallySearch: '搜尋城市、州或場地（如 Portland / Brooklyn）',
    ucaMasterBtn: '前往 UCA 全美 71+ 城市完整總表與實時變更查詢 ↗',
    secPortalsEyebrow: '08 · 官方核實直達入口 · OFFICIAL PORTALS',
    secPortalsTitle: '官方政府表單、公開聯署與機構申訴入口',
    secSourcesEyebrow: '09 · 權威信源備查 · VERIFIED SOURCES ARCHIVE',
    secSourcesTitle: '一手司法公報、國會紀錄與主流傳媒索引',
    secSourcesIntro: '依據《紐約州民權法》第74條，全站所有事實陳述均錨定以下經交叉核實之公開紀錄與權威報道。',
    legalFooterTitle: '法律免責聲明與和平法治發聲準則（US Legal Disclaimer & Civic Code）',
    legalCards: [
      {
        title: '1. 獨立公益性質與非關聯聲明（First Amendment）',
        body: '本網站由獨立義工依法行使美國憲法第一修正案（First Amendment）保障之言論自由及向政府請願權（Right to Petition）建立並維護，屬非牟利、純公益、無黨派之公民悼念與法治倡議專頁。本站並不代表梁杰財（Jacky Jie Cai Liang）先生家屬，亦不隸屬任何政治團體或非牟利機構。本站絕不募集、代收或經手任何善款，亦無任何商業牟利；站內唯一家屬援助連結直接導向經主流傳媒核實、由梁先生表弟吳繼明（Jiming Wu）於 GoFundMe 設立之官方籌款專頁。'
      },
      {
        title: '2. 公平報道特權與無罪推定聲明（NY Civil Rights Law § 74）',
        body: '本站所載案件時間線及司法審訊進展，均嚴格引述自紐約州法院公開聆訊紀錄、布碌崙地區檢察官辦公室（Kings County DA）與紐約市法律部（NYC Law Department）官方公報、紐約市首席法醫官裁定及權威新聞傳媒報道，依法受《紐約州民權法》第74條「官方程序公平真實報道特權」（NY Civil Rights Law § 74）保障。依據美國憲法正當法律程序原則，大陪審團起訴書或家事法庭呈請書僅屬正式控罪指控而非定罪證明；所有涉案被告在法庭依法裁定罪名成立前，均享有法定的無罪推定權利（Presumed Innocent）。'
      },
      {
        title: '3. 未成年人私隱保護與零個人資料留存（NY FCA § 166）',
        body: '為嚴格遵守《紐約州家庭法院法》第166條（NY Family Court Act § 166）、法院規則 22 NYCRR § 205.4 及家事法庭私隱保護規範，本站對由家事法庭審理之涉案未成年人實行嚴格匿名化處理，絕不刊載其姓名、容貌影像或個人私隱資訊。本站採用純本地瀏覽器端生成架構，所有致函內容均僅於訪客個人設備內即時生成；本站伺服器絕不收集、不傳送、不留存任何訪客之姓名、電郵地址、郵遞區號（ZIP Code）或信件內容。'
      },
      {
        title: '4. 和平法治公民發聲準則（Anti-Harassment & Unity）',
        body: '我們銘記家屬「不要仇恨、不要報復，只要愛、公義與每位普通市民平安歸家的權利」之呼籲。本站堅決反對並嚴禁任何網絡欺凌、「起底」（Doxxing）、騷擾或恐嚇司法人員與案件相關人士、散播針對任何族裔之仇恨歧視言論，或任何逾越法治界線之行為。一切公民發聲均嚴格限定於合法合憲之司法行政監督、檢方社區影響陳情及州與聯邦修法倡議之內。'
      }
    ],
    colophonLeft: '獨立公益紀念與法治倡議檔案 · 事實核查基準日：2026年12月10日',
    colophonRight: '零募款 · 零廣告 · 零數據追蹤 · 願逝者安息，願每一程歸途平安',
    thumbRally: '12.12 集會',
    thumbLetter: '生成選民致函',
    thumbShare: '轉發',
    sheetOpenSource: '查閱原始權威報道 / 官方公報 ↗',
    sheetClose: '關閉',
    toasts: {
      copied: '個人化英文陳情函已複製，可直接貼上遞交',
      copiedAndOpen: '已複製全文，正在新分頁開啟官方表單…',
      shared: '聲援摘要與連結已複製，歡迎理性轉發',
      shuffled: '已重新組合主旨與段落結構，進一步降低折疊風險',
      needZip: '請先填寫有效的 5 位美國郵遞區號（例如 11220 或 97086）',
      needNameCity: '請填寫您的英文姓名與所在城市（供正式選民署名）',
      needReflection: '請於第 3 步以英文寫下至少 60 字元個人真實心聲（以打破政務信箱折疊）',
      editStarter: '請將剛才點選的靈感句以您個人真實感受略作改寫（哪怕改動一兩句），避免政務系統歸類為相同範本',
      needModule: '請至少勾選 1 項法理論點模組',
      needConsent: '請先勾選確認《和平法治發聲與免責知情同意框》',
      noWebAudio: '當前瀏覽器暫不支援原生 Web Audio 音訊合成'
    }
  },

  en: {
    kicker: 'INDEPENDENT PUBLIC MEMORIAL & CIVIC ARCHIVE · VERIFIED DEC 10, 2026',
    heroTitle: 'He Just Wanted to Come Home Safely: Remembering Jie Cai "Jacky" Liang (1984–2026) & Demanding Equal Justice Under Law',
    heroLead: 'Six days a week, for more than eleven hours a day, Jacky stood at a Brooklyn kitchen stove to support his family—studying English at night to become a U.S. citizen and dreaming of opening a Cantonese rice-roll cart. In unimaginable grief, his family donated his organs to give strangers the gift of life. Today, through principled judicial oversight and statutory reform, we honor his legacy by fighting for a city and nation where every working commuter makes it home.',
    btnCandleOff: 'Light a Candle · Play Memorial Elegy',
    btnCandleOn: 'Candle Lit · Tap to Mute & Pause',
    btnJumpLetter: 'Build Individualized Letter (3 min)',
    audioMutedNote: 'Muted by default (Zero-copyright Web Audio chamber synth · D minor to F major, 50 BPM · Auto-pauses when leaving tab)',
    audioPlayingPrefix: 'Softly playing (~ -18 LUFS): ',
    audioBgPaused: 'Elegy gently faded out while you were away — tap the candle button anytime to resume.',
    audioPillOff: 'Muted',
    audioPillOn: 'Playing',
    metrics: [
      { val: '18 Mos', label: 'Max initial Family Court placement cap for age-12 respondent (FCA § 353.3)' },
      { val: '120,000+', label: 'Public signatures requesting independent judicial review & reassignment' },
      { val: '71+ Cities', label: 'Dec 12–13 National Jacky Liang Day peaceful vigils & solidarity marches' },
      { val: '$11.09M+', label: 'Verified sole family GoFundMe raised across 147,060 donations (Dec 10)' }
    ],
    secMemorialEyebrow: '01 · BIOGRAPHICAL MEMORIAL · IN LOVING MEMORY',
    secMemorialTitle: 'Remembering Jie Cai "Jacky" Liang: Quiet Devotion & the Gift of Life',
    memorialParagraphs: [
      'Born in Shengtang Town, Enping, Guangdong Province in 1984, Jie Cai "Jacky" Liang came to New York in 2022 as a lawful permanent resident carrying the quiet devotion familiar to working immigrant families across America. Six days a week, leaving before sunrise and returning long after dark, he worked eleven- to thirteen-hour shifts as a Cantonese chef in Brooklyn. He neither drank nor smoked, wiring nearly every dollar home to care for his 75-year-old ailing mother, his chronically ill wife, and his 11-year-old son.',
      'Yet Jacky was defined by far more than relentless labor—he was a man of gentle generosity and living dreams. In his room sat English textbooks and handwritten notes as he studied to become a U.S. citizen. Coworkers recall a kind friend who rushed over whenever someone struggled to lift a heavy load in the kitchen, and who found pure joy in singing. Shortly before Thanksgiving, he and his cousin Jimmy Wu—a U.S. Army veteran—received approval and purchased kitchen gear to launch their own food cart serving traditional Cantonese rice rolls. His December plane ticket home to embrace his young son and elderly mother was already in hand.',
      'On November 25, 2026, Thanksgiving Eve, Jacky paid his fare after a full shift and boarded the D train home. He never arrived. Nine days after being chased onto the Fort Hamilton Parkway platform and beaten unconscious, Jacky died at Maimonides Medical Center on December 4. Through unbearable sorrow, his family chose to donate his organs so that strangers might live—asking America not for hatred or vengeance, but for love, justice, and the right of every ordinary worker to come home safely. Across the Pacific, his elderly mother still awaits a son she has not yet been told is gone. To honor Jacky is to insist that our courts and legislatures protect the dignity of every working life riding home in the night.'
    ],
    familyQuote: '"We do not want hatred. We do not want revenge. We want love. We want justice. And we want every ordinary person to have the right to return home safely."',
    familyQuoteAuthor: '— Cousin Jiming "Jimmy" Wu, Dec. 5, 2026 Brooklyn Bridge March to NYC City Hall',
    minorComplianceBanner: '<strong>[Juvenile Privacy & Presumption of Innocence Notice]</strong> In strict adherence to NY Family Court Act § 166, 22 NYCRR § 205.4, and NY Civil Rights Law § 74 (Fair Report Privilege), this archive strictly anonymizes the names and likenesses of the 13-year-old and 15-year-old Family Court juvenile respondents. All allegations are attributed directly to official filings and verified reporting; every accused individual is presumed innocent unless and until proven guilty in court.',
    secTracksEyebrow: '02 · DUAL-TRACK JURISDICTION & STATUTORY GAP · LEGAL DISPARITY',
    secTracksTitle: 'Three Separate Legal Tracks & the Three-Lock "18-Month Cap"',
    secTracksIntro: 'Because New York divides jurisdiction strictly by age on the date of the alleged offense and individual role, the three juvenile suspects face radically different statutory ceilings. Click any green source capsule to inspect primary verification.',
    secTimelineEyebrow: '03 · VERIFIED CASE TIMELINE · FACT-CHECKED DOSSIER',
    secTimelineTitle: 'Day-by-Day Verified Record (Nov. 25 – Dec. 14, 2026)',
    secTimelineIntro: 'Every entry is cross-verified against official prosecutorial statements, Congressional records, and mainstream news wire dispatches, with transparent calibration notes debunking viral misinformation.',
    secGfmEyebrow: '04 · ZERO-FUNDRAISING NOTICE & OFFICIAL CAMPAIGN VERIFICATION',
    secGfmTitle: 'Anti-Scam Guide: Sole Verified Family GoFundMe Campaign',
    secGfmDesc: 'This independent memorial website collects, solicits, and processes ZERO funds and displays ZERO advertising. If you wish to support Jacky Liang\'s 75-year-old mother, wife, and 11-year-old son directly, use ONLY the verified campaign below:',
    gfmBtn: 'Open Verified Official GoFundMe Campaign ↗',
    gfmLabels: { organizer: 'Verified Organizer', raised: 'Verified Benchmark (Dec 10)', path: 'Exact Official URL Path' },
    scamWarnings: [
      'Verify the exact URL slug (/f/help-liang-jiecais-family-after-the-brutal-brooklyn-subway) and live count exceeding 147,000 donations. Newly created lookalike pages with dozens of gifts are fraudulent.',
      'Zero crypto tokens or off-platform transfers: neither the Liang family nor Jiming Wu has launched any meme coin or authorized BTC/ETH/USDT wallets, Zelle, Venmo, or personal WeChat QR codes.',
      'Legitimate memorial websites and national rally organizers do not bundle private fundraising; never donate through unsolicited SMS or social-media DM short links.',
      'Filing judicial oversight complaints with NYS OCA or NYS CJC is 100% FREE by law—beware unauthorized fundraisers claiming to raise legal fees to remove a judge.'
    ],
    ctaEyebrow: '05 · CONSTITUTIONAL ACTION TOOLKIT · CIVIC LEVERS',
    ctaTitle: 'Turn Grief Into Constitutional Oversight & Statutory Reform',
    ctaBody: 'Lasting justice requires channeling public sorrow into precise, lawful petitions directed at the officials empowered to act. Take three minutes today to make your constituent voice count: (1) Request an independent administrative transcript review and judicial reassignment under the New York Rules Governing Judicial Conduct (22 NYCRR Part 100) to uphold public confidence in the courts; (2) Submit a Community Impact Statement supporting adult-court retention (CPL § 722.23), full prosecutorial accountability, and secure juvenile risk supervision; and (3) Enter your 5-digit ZIP Code to generate an individualized constituent letter to Albany lawmakers or your U.S. Senators and Representative demanding juvenile homicide statutory reform, dedicated late-night transit policing, and mandatory two-hour multilingual trauma notification for Limited English Proficient families.',
    secLeversTitle: 'Four Lawful Institutional Channels & Master Routing Directory',
    secLeversIntro: 'Under separation of powers, routing each request to the agency holding statutory authority—and framing oversight around judicial integrity rather than prejudging guilt ("public clamor")—ensures your correspondence enters the official record.',
    secBuilderEyebrow: '06 · ANTI-DEDUPLICATION CONSTITUENT LETTER ENGINE',
    secBuilderTitle: '3-Minute Individualized Letter Builder (Built to Beat IQ / Fireside21 Folding)',
    secBuilderIntro: 'Legislative and executive CRM systems (Intranet Quorum, Fireside21, Indigov) collapse identical copy-paste form emails into a single batch tally. This local client-side engine routes by your 5-digit U.S. ZIP Code, varies subject lines and structure (240+ permutations), and places your authentic personal voice in paragraph 2.',
    privacyPill: '🔒 100% Client-Side In-Memory · Zero Server Storage · Zero Cookies or Trackers',
    step1Title: 'Enter Your Constituent Details & 5-Digit U.S. ZIP Code (Auto-Routes NY vs. Out-of-State)',
    lblName: 'Full Name *',
    phName: 'e.g., Wei Chen',
    lblZip: '5-Digit U.S. ZIP Code *',
    phZip: 'e.g., 11220 (NY) or 97086 (OR)',
    lblCity: 'City *',
    phCity: 'e.g., Brooklyn or Happy Valley',
    lblAddress: 'Street Address (Optional; recommended for written NYS CJC filings & webforms)',
    phAddress: 'e.g., 123 Main St',
    lblEmail: 'Email Address (Optional; shown in signature block)',
    phEmail: 'you@example.com',
    lblLawmaker: 'U.S. Senator / Rep. Last Name (Channel ④ optional, e.g., Wyden, Merkley, Dexter)',
    phLawmaker: 'Leave blank for [Senator / Representative Name]',
    zipPromptDefault: 'Enter your 5-digit U.S. ZIP Code: New York ZIPs activate Channel ③ (NY Governor & Albany Legislature); all 49 other states & D.C. automatically highlight Channel ④ (your U.S. Senators & House Rep for FTA / DOJ Title VI oversight).',
    step2Title: 'Select Institutional Channel (Jurisdiction-Separated)',
    step3Title: 'Add 1–2 Authentic Sentences in Your Own Words (Required: 60–250 chars, placed in Paragraph 2)',
    step3Hint: 'Tap an inspiration prompt below for ideas, then personalize it in your own voice so CRM deduplicators classify your letter as unique:',
    phReflection: 'Write 1–2 genuine sentences explaining why safe late-night transit, equal protection for working families, or impartial courts matter to you (min. 60 characters)...',
    step4Title: 'Select Statutory & Policy Arguments to Include (2–3 Recommended)',
    step5Title: 'Review Personalized Letter & Deliver Directly',
    btnShuffle: '🔀 Shuffle Subject & Paragraph Order',
    consentText: 'I have read and agree to the Legal Disclaimer & Peaceful Civic Code of Conduct below, confirming this correspondence is strictly for lawful, peaceful constitutional petitioning (this site stores zero personal data).',
    btnCopy: '📋 Copy Personalized Letter',
    btnMailto: '✉️ Open Email App to Send',
    btnPortal: '🌐 Copy & Open Official Webform ↗',
    secRalliesEyebrow: '07 · DEC 12–13 NATIONAL JACKY LIANG DAY · VIGIL DIRECTORY',
    secRalliesTitle: 'Verified Nationwide Peaceful Vigils & Rallies (71+ Cities)',
    secRalliesIntro: 'Organized by United Chinese Americans (UCA) and local coalitions across 71+ cities. Please confirm weather and local organizer updates before traveling, and uphold a peaceful, dignified presence.',
    filterAll: 'All Key Cities',
    filterEast: 'East Coast (NYC / Boston / DC)',
    filterWest: 'West Coast (OR / WA / CA)',
    filterMidSouth: 'Midwest & South',
    phRallySearch: 'Search city, state, or venue (e.g. Portland / Brooklyn)',
    ucaMasterBtn: 'View UCA Full 71+ City Directory & Live Updates ↗',
    secPortalsEyebrow: '08 · VERIFIED OFFICIAL PORTALS · DIRECT ACCESS',
    secPortalsTitle: 'Official Government Portals, Petitions & Oversight Filings',
    secSourcesEyebrow: '09 · VERIFIED SOURCES ARCHIVE · FAIR REPORT CITATIONS',
    secSourcesTitle: 'Official Press Releases, Congressional Records & Mainstream Reporting',
    secSourcesIntro: 'Pursuant to NY Civil Rights Law § 74, every factual assertion on this archive traces directly to the primary records and verified news reports indexed below.',
    legalFooterTitle: 'Legal Disclaimer & Peaceful Civic Code of Conduct',
    legalCards: [
      {
        title: '1. Independent Public-Interest Notice & Non-Affiliation',
        body: 'This website is an independent, non-partisan, volunteer-operated public memorial and civic advocacy resource created in exercise of the rights of free speech and petition guaranteed by the First Amendment to the United States Constitution. This platform is not affiliated with, endorsed by, or acting as an agent for the family of Jie Cai "Jacky" Liang, nor is it affiliated with any political committee or nonprofit organization. This site solicits, collects, and processes zero donations or funds of any kind. The sole external family support link directs visitors exclusively to the verified GoFundMe campaign organized directly by Mr. Liang\'s cousin, Jiming Wu.'
      },
      {
        title: '2. Fair Report Privilege & Presumption of Innocence (NY CRL § 74)',
        body: 'All factual summaries and procedural timelines presented on this website are compiled directly from public court proceedings, official press releases and indictments issued by the Kings County District Attorney\'s Office, filings by the New York City Law Department, determinations by the NYC Office of Chief Medical Examiner, and verified mainstream news reporting, and are published pursuant to the Fair and True Report Privilege under New York Civil Rights Law § 74. Under the Due Process Clause of the U.S. Constitution and New York law, an indictment or juvenile delinquency petition is merely an accusation and is not proof of guilt. Every defendant or juvenile respondent is presumed innocent unless and until proven guilty in a court of law.'
      },
      {
        title: '3. Juvenile Confidentiality & Zero-Data-Retention (NY FCA § 166)',
        body: 'In strict adherence to the confidentiality principles of New York Family Court Act § 166, 22 NYCRR § 205.4, and Family Court privacy protections, this platform strictly anonymizes the identities, names, and likenesses of minor respondents whose proceedings are pending in Family Court. Furthermore, this website operates on a zero-storage client-side architecture: all constituent letters are assembled locally within your own web browser. Our servers never collect, transmit, or store your name, email address, ZIP code, or personal correspondence.'
      },
      {
        title: '4. Commitment to Peaceful, Lawful Civic Advocacy',
        body: 'Honoring the Liang family\'s plea—"We do not want hatred; we do not want revenge; we want love, justice, and the right of every ordinary person to return home safely"—this platform strictly prohibits doxxing, harassment, intimidation of judicial officers, counsel, or any individual, racial or ethnic scapegoating, or vigilante conduct. All civic engagement facilitated here is confined strictly to lawful administrative oversight petitions, community impact statements, and constitutional legislative reform.'
      }
    ],
    colophonLeft: 'Independent Public Memorial & Civic Advocacy Archive · Verified Baseline: Dec. 10, 2026',
    colophonRight: 'Zero Fundraising · Zero Ads · Zero Data Tracking · May He Rest in Peace',
    thumbRally: 'Dec 12 Vigils',
    thumbLetter: 'Build Letter',
    thumbShare: 'Share',
    sheetOpenSource: 'Open Primary Source / Official Record ↗',
    sheetClose: 'Close',
    toasts: {
      copied: 'Personalized constituent letter copied to clipboard',
      copiedAndOpen: 'Letter copied! Opening official webform in a new tab…',
      shared: 'Memorial summary & link copied for sharing',
      shuffled: 'Subject & paragraph sequence varied to defeat form-letter folding',
      needZip: 'Please enter a valid 5-digit U.S. ZIP Code (e.g., 11220 or 97086)',
      needNameCity: 'Please enter your Full Name and City for formal constituent signature',
      needReflection: 'Please write at least 60 characters of personal reflection in Step 3',
      editStarter: 'Please personalize at least a few words of the starter prompt in your own voice so official systems count your letter individually',
      needModule: 'Please select at least one statutory argument module',
      needConsent: 'Please check the Peaceful Advocacy & Disclaimer consent box first',
      noWebAudio: 'Web Audio API synthesis is unavailable in this browser'
    }
  }
};

export const JUDICIAL_TRACKS = [
  {
    id: 'track_13',
    alert: true,
    wide: false,
    badgeClass: 'coral',
    badge: {
      'zh-Hans': '焦点断层 · 13岁家事法庭轨道（案发时12岁）',
      'zh-Hant': '焦點斷層 · 13歲家事法庭軌道（案發時12歲）',
      en: 'STATUTORY GAP · AGE-13 FAMILY COURT TRACK (12 ON NOV 25)'
    },
    title: {
      'zh-Hans': '被控二级谋杀，法定初始安置上限仅 18 个月',
      'zh-Hant': '被控二級謀殺，法定初始安置上限僅 18 個月',
      en: 'Charged With 2nd-Degree Murder — Capped at 18 Months Initial Placement'
    },
    meta: 'Kings County Family Court · NYC Law Dept · Penal Law §§ 10.00(18), 30.00(2) · FCA §§ 301.2(8), 353.3',
    body: {
      'zh-Hans': '因11月25日案发当晚为12周岁（差几天满13岁），纽约州《刑法典》§ 30.00(2) 将其完全排除在成人/少年重罪轨道外；又因检方披露的两宗2026年暴力前案（校园伤人与康尼岛围殴游民）尚未审结，连《家庭法院法》§ 353.5 限制性安置亦被排除，初始安置封顶仅18个月（期满须依 § 355.3 逐年申请延长）。12月10日法官批准其豁免出庭并驳回转入封闭式少年拘留所动议。',
      'zh-Hant': '因11月25日案發當晚為12周歲（僅差數日滿13歲），紐約州《刑法典》§ 30.00(2) 將其排除於成人/少年重罪軌道之外；復因檢方披露之兩宗2026年暴力前案尚未審結，連《家庭法院法》§ 353.5 限制性安置亦遭排除，初始安置封頂僅18個月（期滿須依 § 355.3 逐年申請延期）。12月10日法官批准其豁免出庭並駁回轉入封閉式少年拘留所之動議。',
      en: 'Because the youngest respondent was 12 on Nov. 25—days before turning 13—NY Penal Law §§ 30.00(2) and 10.00(18) bar Juvenile Offender adult prosecution. Because two publicly reported 2026 violent petitions remained pending rather than adjudicated, FCA § 301.2(8) also forecloses restrictive placement under § 353.5, leaving an 18-month initial cap under § 353.3. On Dec. 10, the Family Court excused his appearance and denied locked detention.'
    },
    rumor: {
      'zh-Hans': '<strong>事实辟谣（12月10日）：</strong>该少年<strong>并非</strong>网传“当庭无罪释放自由游荡”，而是获准豁免出庭并继续居住在无物理门锁限制的<strong>非封闭式集体寄宿之家（Non-secure group home）</strong>。请务必如实传播。',
      'zh-Hant': '<strong>事實闢謠（12月10日）：</strong>該少年<strong>並非</strong>網傳「當庭無罪釋放自由遊蕩」，而是獲准豁免出庭並繼續居住於無物理門鎖限制之<strong>非封閉式集體寄宿之家（Non-secure group home）</strong>。請務必如實傳播。',
      en: '<strong>Fact Check (Dec. 10):</strong> Contrary to viral rumors, the respondent was <strong>NOT</strong> acquitted or released free onto the street; his appearance was excused and he remains in juvenile custody at an unlocked <strong>non-secure group home</strong> rather than locked detention.'
    },
    cites: ['fox5_dec10', 'nyt_syndicated', 'cbs_priors']
  },
  {
    id: 'track_17',
    alert: false,
    wide: false,
    badgeClass: 'gold',
    badge: {
      'zh-Hans': '成人重罪轨道 · 17岁最高法院被告 N.G.',
      'zh-Hant': '成人重罪軌道 · 17歲最高法院被告 N.G.',
      en: 'ADULT SUPREME COURT TRACK · 17-YEAR-OLD DEFENDANT N.G.'
    },
    title: {
      'zh-Hans': '大陪审团起诉二级谋杀（25年至终身）· 12月14日留院听证与严防 YO 减刑',
      'zh-Hant': '大陪審團起訴二級謀殺（25年至終身）· 12月14日留院聆訊與嚴防 YO 減刑',
      en: 'Grand Jury Indicted for 2nd-Degree Murder (25-to-Life) · Dec. 14 Retention Hearing'
    },
    meta: 'Kings County Supreme Court, Part YP1 (320 Jay St) · Brooklyn DA · NY CPL §§ 722.23, Art. 720',
    body: {
      'zh-Hans': '17岁被告 N.G.（起诉书具名 Naizaya Gaddist，媒体披露其自2024年9月来有7次封存被捕记录）于12月7日被大陪审团正式起诉 A-I 级二级谋杀罪，定于12月14日提审并由布鲁克林地检署依 CPL § 722.23(2)(c) 力争留在成人庭。公众两大核心关注：① 对法官 Craig Walker 12月2–3日当庭言论依法申请独立笔录审查与行政改派（22 NYCRR Part 100）；② 敦促检方拒绝降格认罪协议，堵死次级罪名触发青少年罪犯豁免（YO, CPL Art. 720）大幅减刑与封存案底的可能。',
      'zh-Hant': '17歲被告 N.G.（起訴書具名 Naizaya Gaddist，傳媒披露其自2024年9月起有7次封存被捕紀錄）於12月7日被大陪審團起訴 A-I 級二級謀殺罪，定於12月14日提審並由布碌崙地檢署依 CPL § 722.23(2)(c) 力爭留於成人庭。公眾兩大核心關切：① 就法官 Craig Walker 12月2–3日當庭言論依法申請獨立筆錄審查及行政改派（22 NYCRR Part 100）；② 敦促檢方拒絕降格認罪協議，杜絕次級罪名觸發青少年罪犯豁免（YO, CPL Art. 720）減刑封存。',
      en: '17-year-old defendant N.G. (indicted as Naizaya Gaddist, with seven publicly reported prior sealed arrests since Sept. 2024) was indicted Dec. 7 for Class A-I Second-Degree Murder and faces a Dec. 14 arraignment and CPL § 722.23 adult-retention hearing. Key civic priorities: (1) lawful transcript review & administrative reassignment under 22 NYCRR Part 100 following Justice Walker\'s Dec. 2–3 remarks; and (2) opposing plea reductions below Class A-I murder or discretionary Youthful Offender (CPL Art. 720) leniency.'
    },
    rumor: null,
    cites: ['brooklyn_da', 'nypost_shdaily', 'cbs_priors']
  },
  {
    id: 'track_15',
    alert: false,
    wide: true,
    badgeClass: 'mint',
    badge: {
      'zh-Hans': '防诽谤关键区分 · 15岁家事法庭少女（严格匿名）',
      'zh-Hant': '防誹謗關鍵區分 · 15歲家事法庭少女（嚴格匿名）',
      en: 'ESSENTIAL FACTUAL DISTINCTION · 15-YEAR-OLD RESPONDENT (ANONYMIZED)'
    },
    title: {
      'zh-Hans': '未踏足月台参与致命围殴，控罪已降为三项轻罪（AP 12月8日正式更正）',
      'zh-Hant': '未踏足月台參與致命圍毆，控罪已降為三項輕罪（AP 12月8日正式更正）',
      en: 'Not Charged in Fatal Platform Beating — Faces Three Misdemeanor Counts (AP Dec. 8 Correction)'
    },
    meta: 'Kings County Family Court · NYC Law Dept · Next Discovery Ruling: Dec. 11, 2026 at 2:30 PM EST',
    body: {
      'zh-Hans': '据纽约市法律部法庭呈请及美联社12月8日正式更正，该15岁少女在列车停靠后留在车厢内，未被指控参与月台致命殴打，现面对三级企图伤害、三级恐吓及盗窃服务（逃票）三项轻罪；法官已驳回其母领回看管请求，并将于12月11日下午2:30就检方审理延期与证据开示作出裁定。严守三人控罪区分是受《纽约州民权法》第74条保护的关键。',
      'zh-Hant': '據紐約市法律部呈請及美聯社12月8日正式更正，該15歲少女於列車靠站後留在車廂內，未被指控參與月台致命圍毆，現面對三級企圖傷害、三級恐嚇及逃票三項輕罪；法官已駁回其母領回看管申請，並定於12月11日下午2:30就審訊延期與證據開示作出裁定。嚴守三人控罪區分屬《紐約州民權法》第74條保護關鍵。',
      en: 'Per NYC Law Department filings and the Associated Press\'s formal Dec. 8 correction, the 15-year-old girl remained inside the train car and is not accused of participating in the fatal platform beating. She faces three misdemeanor counts (attempted 3rd-degree assault, 3rd-degree menacing, theft of services); a discovery/adjournment ruling is set for Dec. 11 at 2:30 PM EST.'
    },
    rumor: null,
    cites: ['ap_correction', 'ap_dec10', 'world_journal']
  }
];

export const TIMELINE = [
  {
    date: '2026-11-25 (Wed · Thanksgiving Eve)',
    upcoming: false,
    title: {
      'zh-Hans': 'D线夜归遇袭重伤 & NYPD 缺失中文翻译延误通报家属',
      'zh-Hant': 'D線夜歸遇襲重傷 & NYPD 缺失中文傳譯延誤通報家屬',
      en: 'D-Train Assault After 11-Hour Shift & NYPD Interpreter Gap Delays Family Notice'
    },
    body: {
      'zh-Hans': '晚约9:20–9:30，42岁粤菜厨师梁杰财下班乘布鲁克林D线地铁返家，遭三名涉嫌逃票青少年挑衅打掉帽子，逃出车厢至 Fort Hamilton Pkwy 站月台后遭17岁与12岁两男童追打并被猛踩头颈致颅骨骨折、脑出血送往玛摩利医院抢救。当晚 NYPD 因缺乏中文翻译未能联系上英语受限的家属，延至次日（11月26日）家属才获知惨剧。',
      'zh-Hant': '晚約9:20–9:30，42歲粵菜廚師梁杰財收工乘布碌崙D線地鐵返家，遭三名涉嫌逃票青少年挑釁打落帽子，逃出車廂至 Fort Hamilton Pkwy 月台後遭17歲與12歲兩名男童追打並猛踩頭頸致顱骨骨折、腦出血送往瑪摩利醫院搶救。當晚 NYPD 因缺中文傳譯未能通知英語受限家屬，延至翌日（11月26日）方知噩耗。',
      en: 'Around 9:20–9:30 PM after an 11+ hour shift, chef Jie Cai "Jacky" Liang was harassed by three alleged fare-evading youths on a northbound D train, chased onto the Fort Hamilton Pkwy platform, and allegedly beaten and stomped unconscious. Taken to Maimonides Medical Center with skull fractures, his LEP family was not notified until Nov. 26 because NYPD lacked a Chinese interpreter.'
    },
    note: {
      'zh-Hans': '校勘说明：警方公报与 AP 锁定案发时间为11月25日晚约9:20北行D线（早期12月1日 GoFundMe 文案误记为11月24日）。',
      'zh-Hant': '校勘說明：警方公報與 AP 鎖定案發時間為11月25日晚約9:20北行D線（早期12月1日 GoFundMe 文案誤記為11月24日）。',
      en: 'Calibration note: Police & AP confirm ~9:20 PM Nov. 25 on a northbound D train (reconciling an early Nov. 24 typo in the initial GoFundMe text).'
    },
    cites: ['ap_death', 'taaf_lep']
  },
  {
    date: '2026-11-27 – 12-03',
    upcoming: false,
    title: {
      'zh-Hans': '三名涉案未成年人先后被捕 · 官方 GoFundMe 启动 · 青年庭过堂言论引争议',
      'zh-Hant': '三名涉案未成年人先後被捕 · 官方 GoFundMe 啟動 · 青年庭過堂言論惹議',
      en: 'Three Youths Arrested · Official GoFundMe Launched · Youth Part Arraignment Remarks'
    },
    body: {
      'zh-Hans': '11月27日12岁男童被捕（身背2026年5月与9月两宗未结暴力呈请，12月3/4日满13岁）；12月1日17岁被告 N.G. 被捕（媒体披露7次封存被捕记录），同日表弟吴继明建妥唯一官方 GoFundMe；12月2日15岁少女自首；12月2–3日最高法院青年庭大法官 Craig S. Walker 下令将17岁被告无保还押，但当庭称“它们只是指控（they are just charges）”并鼓励其“保持非常开放的心态”，引发广泛质疑。',
      'zh-Hant': '11月27日12歲男童被捕（身背2026年5月與9月兩宗未結暴力呈請，12月3/4日滿13歲）；12月1日17歲被告 N.G. 被捕（傳媒披露7次封存被捕紀錄），同日表弟吳繼明設立唯一官方 GoFundMe；12月2日15歲少女自首；12月2–3日最高法院青年庭法官 Craig S. Walker 下令將17歲被告無保還押，惟當庭稱「它們只是指控（they are just charges）」並勉其「保持開放心態」，引發廣泛質疑。',
      en: 'Nov. 27: 12-year-old boy arrested (two pending 2026 violent petitions; turned 13 on Dec. 3/4). Dec. 1: 17-year-old N.G. arrested (seven reported prior sealed arrests); cousin Jimmy Wu launched sole official GoFundMe. Dec. 2–3: 15-year-old girl surrendered; Justice Craig S. Walker remanded N.G. without bail, but courtroom remarks calling the counts "just charges" sparked public alarm.'
    },
    note: {
      'zh-Hans': '法律前提：12月2–3日过堂当日梁杰财尚未离世，控罪为谋杀未遂，且法官实质裁决为无保还押羁押。',
      'zh-Hant': '法律前提：12月2–3日過堂當日梁杰財尚未離世，控罪為謀殺未遂，且法官實質裁決為無保還押羈押。',
      en: 'Legal context: On Dec. 2–3 Mr. Liang was still on life support, charges were attempted murder, and Justice Walker remanded the defendant in custody.'
    },
    cites: ['cbs_priors', 'nypost_shdaily', 'gofundme_official']
  },
  {
    date: '2026-12-04 – 12-06',
    upcoming: false,
    title: {
      'zh-Hans': '梁杰财离世捐献器官 · 法医裁定他杀 · 万人跨布鲁克林大桥游行 · 紧急签证获批',
      'zh-Hant': '梁杰財離世捐獻器官 · 法醫裁定他殺 · 萬人跨布碌崙大橋遊行 · 緊急簽證獲批',
      en: 'Jacky Passes Away & Donates Organs · Ruled Homicide · 10,000 March Across Brooklyn Bridge'
    },
    body: {
      'zh-Hans': '12月4日中午12:29梁杰财在玛摩利医院离世，家属在巨痛中捐献其器官；12月5日法医（OCME）裁定死于头部钝器外伤系他杀（Homicide），约10,000名各族裔民众跨越布鲁克林大桥赴市政厅和平游行；12月6日白宫批准梁家在中国的11岁儿子与兄姐紧急赴美奔丧签证，同日要求独立审查并改派主审法官的 Change.org 联署上线（迅速突破11万–14.2万+签名）。',
      'zh-Hant': '12月4日中午12:29梁杰財於瑪摩利醫院離世，家屬悲痛中無償捐獻器官；12月5日法醫官（OCME）裁定死於頭部鈍器外傷屬他殺，約10,000名各族裔市民跨過布碌崙大橋遊行至市政廳；12月6日白宮批准其在華11歲幼子及兄姐赴美奔喪緊急簽證，同日要求獨立審查並改派法官之 Change.org 聯署上線並迅速突破11萬–14.2萬+簽名。',
      en: 'Dec. 4 (12:29 PM): Jacky passed away; his family donated his organs. Dec. 5: OCME ruled his death a homicide; ~10,000 New Yorkers marched from Cadman Plaza across the Brooklyn Bridge to City Hall. Dec. 6: Emergency U.S. visas approved for Jacky\'s son and siblings; judicial review petition launched and surged past 110,000–142,000+ signatures.'
    },
    note: null,
    cites: ['brooklyn_da', 'cbs_family', 'time_dec08']
  },
  {
    date: '2026-12-07 – 12-09',
    upcoming: false,
    title: {
      'zh-Hans': '双轨升级二级谋杀 · 国会众议院全场默哀 · 地铁增警与“Jacky\'s Law”倡议 · 市长致歉',
      'zh-Hant': '雙軌升級二級謀殺 · 國會眾議院全場默哀 · 地鐵增警與「Jacky\'s Law」倡議 · 市長致歉',
      en: 'Murder Charges Upgraded · U.S. House Moment of Silence · Transit Surge & "Jacky\'s Law"'
    },
    body: {
      'zh-Hans': '12月7日布鲁克林地检署大陪审团以二级谋杀罪起诉17岁被告、市法律部在家事法庭将13岁少年升级为二级谋杀（15岁少女降为三项轻罪）；12月8日美国众议院跨党派全场起立默哀，州长 Hochul 增派国民警卫队至35座地铁站，州议员陈学理与郑永佳宣布拟提“Jacky\'s Law”，UCA 发起12月12日全美纪念日；12月9日纽约市长 Mamdani 向30余亚太裔团体致歉，联邦司法部长致函关注治安。',
      'zh-Hant': '12月7日布碌崙地檢署大陪審團以二級謀殺罪起訴17歲被告、市法律部於家事法庭將13歲少年升級為二級謀殺（15歲少女降為三項輕罪）；12月8日美國眾議院跨黨派起立默哀，州長增派國民警衛隊至35座地鐵站，州議員陳學理與鄭永佳宣布擬提「Jacky\'s Law」，UCA 發起12月12日全美紀念日；12月9日市長 Mamdani 向30餘亞太裔團體致歉。',
      en: 'Dec. 7: Grand Jury indicted 17-year-old for 2nd-degree murder; NYC Law Dept upgraded 13-year-old to 2nd-degree murder (15-year-old reduced to 3 misdemeanors). Dec. 8: U.S. House held bipartisan moment of silence; Gov. Hochul added National Guard to 35 more stations; lawmakers announced "Jacky\'s Law." Dec. 9: Mayor Mamdani apologized to 30+ AAPI organizations.'
    },
    note: null,
    cites: ['capac_house', 'ap_correction', 'brooklyn_eagle', 'sinovision_qiaobao']
  },
  {
    date: '2026-12-10 (Thu · Verified Baseline)',
    upcoming: false,
    title: {
      'zh-Hans': '家事法庭驳回封闭羁押并豁免13岁嫌犯出庭 · 白宫行政令 · 官方募款破 $1,109 万',
      'zh-Hant': '家事法庭駁回封閉羈押並豁免13歲嫌犯出庭 · 白宮行政令 · 官方籌款破 $1,109 萬',
      en: 'Family Court Denies Locked Detention & Excuses Age-13 Appearance · GoFundMe Passes $11.09M'
    },
    body: {
      'zh-Hans': '布鲁克林家事法庭法官 Raymi V. Ramseur-Usher 批准13岁嫌犯豁免出庭，并以寄宿表现及设施条件为由驳回检方将其转入封闭式少年拘留所动议（续留无门锁寄宿之家）；庭外华人声援者和平理性集会并抵制极右翼人士借案操弄。同日白宫签署行政令指示司法部45天内草拟各州参考示范法案；唯一官方 GoFundMe 筹款达 $11,094,833（147,060笔）。',
      'zh-Hant': '布碌崙家事法庭法官 Raymi V. Ramseur-Usher 批准13歲嫌犯豁免出庭，並以寄宿表現及設施條件駁回檢方轉入封閉式少年拘留所之動議（續留無門鎖寄宿之家）；庭外華人和平理性聲援並抵制極右翼人士借案炒作。同日白宮簽署行政令指示司法部45日內草擬示範法案；唯一官方 GoFundMe 籌款達 $11,094,833（147,060筆）。',
      en: 'Family Court Judge Raymi V. Ramseur-Usher excused the 13-year-old\'s appearance and denied the city\'s locked-detention request (remaining in an unlocked non-secure group home). Outside court, Asian American demonstrators rejected far-right disruption. White House directed DOJ to draft model state juvenile legislation within 45 days; sole official GoFundMe reached $11,094,833.'
    },
    note: null,
    cites: ['fox5_dec10', 'guardian_dec10', 'world_journal', 'gofundme_official']
  },
  {
    date: '2026-12-11 / 12-12 / 12-14 (Scheduled Key Dates)',
    upcoming: true,
    title: {
      'zh-Hans': '近期三大法定与社区节点：12/11家事庭证据开示 · 12/12全美71+城纪念日 · 12/14成人庭谋杀提审',
      'zh-Hant': '近期三大法定與社區節點：12/11家事庭證據開示 · 12/12全美71+城紀念日 · 12/14成人庭謀殺提審',
      en: 'Upcoming Statutory & Civic Milestones: Dec. 11 Discovery · Dec. 12 National Day · Dec. 14 Part YP1'
    },
    body: {
      'zh-Hans': '① 12月11日（周五）14:30 EST：家事法庭审查证据开示、15岁少女审理延期及13岁男童两宗未结前案；② 12月12日–13日：全美71+城市同步举行“全美梁杰财纪念日”守夜（12月12日16:00布鲁克林 Fort Hamilton Pkwy 案发地家属出席守夜）；③ 12月14日（周一）：布鲁克林最高法院青年分庭（320 Jay St, Part YP1）就二级谋杀起诉书对17岁被告正式提审并推进成人庭留院听证，梁杰财葬礼亦于当周在布鲁克林举行。',
      'zh-Hant': '① 12月11日（週五）14:30 EST：家事法庭審查證據開示、15歲少女延期申請及13歲男童兩宗未結前案；② 12月12日–13日：全美71+城市同步舉行「全美梁杰財紀念日」守夜（12月12日16:00布碌崙案發地家屬出席守夜）；③ 12月14日（週一）：布碌崙最高法院青年分庭（320 Jay St, Part YP1）就二級謀殺起訴書對17歲被告正式提審並推進成人庭留院聆訊，梁先生喪禮亦定於當週在布碌崙舉行。',
      en: '(1) Dec. 11 (2:30 PM EST): Family Court discovery/adjournment ruling & review of prior pending petitions; (2) Dec. 12–13: National Jacky Liang Day vigils across 71+ cities (4:00 PM Dec. 12 family vigil at 44th St & Fort Hamilton Pkwy); (3) Dec. 14: Formal Second-Degree Murder arraignment & CPL § 722.23 adult-retention proceedings for 17-year-old defendant at 320 Jay St, Part YP1, the same week as Jacky\'s Brooklyn funeral.'
    },
    note: null,
    cites: ['brooklyn_da', 'ap_dec10', 'brooklyn_eagle']
  }
];

export const LEGAL_LEVERS = [
  {
    id: 'court',
    num: { 'zh-Hans': '通道 ① · 法院行政与司法纪律监督', 'zh-Hant': '通道 ① · 法院行政與司法紀律監督', en: 'CHANNEL 1 · JUDICIAL OVERSIGHT' },
    title: { 'zh-Hans': '独立笔录审查与 12/14 谋杀提审行政改派', 'zh-Hant': '獨立筆錄審查與 12/14 謀殺提審行政改派', en: 'Independent Transcript Review & Administrative Reassignment' },
    statutes: ['22 NYCRR §§ 100.1, 100.2(A)', '22 NYCRR § 100.3(B)(3)', '22 NYCRR § 100.3(E)(1)', 'People v. Novak (2017)'],
    desc: {
      'zh-Hans': '严忌要求“未审先判”（会被归入 22 NYCRR § 100.3(B)(1) 须抵制的 public clamor）。合规口径应肯定无罪推定与还押裁决，聚焦法官言辞庄重度与司法公正表象，请法院管理层调阅12月2–3日完整笔录并依法评估12月14日 Part YP1 谋杀案行政改派。',
      'zh-Hant': '切忌要求「未審先判」（會被視為 22 NYCRR § 100.3(B)(1) 須抵制之 public clamor）。合規口徑須肯定無罪推定與還押裁決，聚焦法庭莊重度與公正表象，促請法院管理層調閱12月2–3日完整筆錄並依法評估12月14日 Part YP1 謀殺案行政改派。',
      en: 'Never demand a predetermined verdict (dismissed as improper "public clamor" under 22 NYCRR § 100.3(B)(1)). Instead, affirm presumption of innocence and request a full Dec. 2–3 transcript review and administrative reassignment for the Dec. 14 murder arraignment to protect public confidence.'
    },
    contacts: {
      'zh-Hans': '<strong>NYS OCA 首席行政法官</strong> Hon. Joseph A. Zayas & Hon. Adam Silvera（25 Beaver St, NY 10004｜<code>question@nycourts.gov</code>）<br><strong>布鲁克林刑事庭行政法官</strong> Hon. Matthew J. D\'Emic & 候任 Hon. Dineen Ann Riviezzo（320 Jay St, Brooklyn, NY 11201）<br><strong>纽约州司法行为委员会（NYS CJC）</strong> Robert H. Tembeckjian（32 Old Slip, Ste 3600, NY 10005｜<code>cjc@cjc.ny.gov</code>｜须书面签名，免费）',
      'zh-Hant': '<strong>NYS OCA 首席行政法官</strong> Hon. Joseph A. Zayas & Hon. Adam Silvera（25 Beaver St, NY 10004｜<code>question@nycourts.gov</code>）<br><strong>布碌崙刑事庭行政法官</strong> Hon. Matthew J. D\'Emic & 候任 Hon. Dineen Ann Riviezzo（320 Jay St, Brooklyn, NY 11201）<br><strong>紐約州司法行為委員會（NYS CJC）</strong> Robert H. Tembeckjian（32 Old Slip, Ste 3600, NY 10005｜<code>cjc@cjc.ny.gov</code>｜須書面簽名，免費）',
      en: '<strong>NYS OCA:</strong> Chief Admin. Judge Hon. Joseph A. Zayas & Hon. Adam Silvera (25 Beaver St, NY 10004 · <code>question@nycourts.gov</code>)<br><strong>Brooklyn Supreme Ct. Criminal Term:</strong> Hon. Matthew J. D\'Emic & Incoming AJ Hon. Dineen Ann Riviezzo (320 Jay St, Brooklyn, NY 11201)<br><strong>NYS CJC:</strong> Robert H. Tembeckjian, Esq. (32 Old Slip, Ste 3600, NY 10005 · <code>cjc@cjc.ny.gov</code> · Signed written filing, 100% free)'
    },
    links: [
      { label: { 'zh-Hans': 'NYS CJC 中文投诉页 ↗', 'zh-Hant': 'NYS CJC 中文投訴頁 ↗', en: 'NYS CJC Online Form ↗' }, url: 'https://cjc.ny.gov/General.Information/Gen.Info.Pages/filecomplaint.html?locale=zh', urlEn: 'https://cjc.ny.gov/General.Information/Gen.Info.Pages/filecomplaint.html' },
      { label: { 'zh-Hans': 'Change.org 司法审查联署 ↗', 'zh-Hant': 'Change.org 司法審查聯署 ↗', en: 'Change.org Petition ↗' }, url: 'https://www.change.org/p/justice-for-jie-cai-liang-request-a-different-presiding-judge' }
    ]
  },
  {
    id: 'prosecution',
    num: { 'zh-Hans': '通道 ② · 成人庭与家事庭公诉陈情', 'zh-Hant': '通道 ② · 成人庭與家事庭公訴陳情', en: 'CHANNEL 2 · PROSECUTORIAL IMPACT' },
    title: { 'zh-Hans': '支持成人庭留院公诉、反对 YO 减刑与家事庭封闭羁押复议', 'zh-Hant': '支持成人庭留院公訴、反對 YO 減刑與家事庭封閉羈押覆議', en: 'Adult Retention, Opposing YO Leniency & Secure Detention Review' },
    statutes: ['NY CPL § 722.23(2)(c)', 'NY CPL §§ 720.10, 720.20', 'FCA §§ 320.5(3)(b), 325.3', 'FCA § 355.3'],
    desc: {
      'zh-Hans': '按法定权限分别陈情：支持布鲁克林地检署依 CPL § 722.23(2)(c)(i) 将17岁被告留在成人庭、拒绝低于 A-I 级二级谋杀的降格认罪协议以堵死青少年罪犯豁免（YO）；并支持纽约市法律部依 FCA §§ 320.5(3)(b), 325.3 申请13岁嫌犯封闭式羁押复议及未来逐年延期安置（§ 355.3）。',
      'zh-Hant': '按法定權限分別陳情：支持布碌崙地檢署依 CPL § 722.23(2)(c)(i) 將17歲被告留於成人庭、拒絕低於 A-I 級二級謀殺之降格認罪協議以堵死青少年罪犯豁免（YO）；並支持紐約市法律部依 FCA §§ 320.5(3)(b), 325.3 申請13歲嫌犯封閉式羈押覆議及未來逐年延期安置（§ 355.3）。',
      en: 'Route by jurisdiction: back Brooklyn DA Eric Gonzalez in retaining the 17-year-old in adult court under CPL § 722.23(2)(c)(i) and rejecting plea bargains below Class A-I murder (barring YO sealing); urge NYC Law Dept to seek secure detention review (FCA §§ 320.5(3)(b), 325.3) and full annual § 355.3 extensions.'
    },
    contacts: {
      'zh-Hans': '<strong>布鲁克林地区检察官</strong> Hon. Eric Gonzalez（350 Jay St, 16th Fl, Brooklyn, NY 11201｜<code>DAAction@Brooklynda.org</code>｜移民事务组 <code>IAU@BrooklynDA.org</code>｜热线 718-250-2340）<br><strong>纽约市法律部（家事法庭公诉）</strong> Hon. Steven Banks（350 Jay St, 9th Fl, Brooklyn, NY 11201｜718-724-5300）',
      'zh-Hant': '<strong>布碌崙地區檢察官</strong> Hon. Eric Gonzalez（350 Jay St, 16th Fl, Brooklyn, NY 11201｜<code>DAAction@Brooklynda.org</code>｜移民事務組 <code>IAU@BrooklynDA.org</code>｜熱線 718-250-2340）<br><strong>紐約市法律部（家事法庭公訴）</strong> Hon. Steven Banks（350 Jay St, 9th Fl, Brooklyn, NY 11201｜718-724-5300）',
      en: '<strong>Brooklyn DA:</strong> Hon. Eric Gonzalez (350 Jay St, 16th Fl, Brooklyn, NY 11201 · <code>DAAction@Brooklynda.org</code> · IAU: <code>IAU@BrooklynDA.org</code> · (718) 250-2340)<br><strong>NYC Law Dept (Family Court Div.):</strong> Hon. Steven Banks (350 Jay St, 9th Fl, Brooklyn, NY 11201 · (718) 724-5300)'
    },
    links: [
      { label: { 'zh-Hans': '布鲁克林地检署公报 ↗', 'zh-Hant': '布碌崙地檢署公報 ↗', en: 'Brooklyn DA Official Site ↗' }, url: 'https://www.brooklynda.org/2026/12/04/statement-by-brooklyn-da-eric-gonzalez-following-todays-death-of-jacky-jie-cai-liang/' }
    ]
  },
  {
    id: 'ny_legislature',
    num: { 'zh-Hans': '通道 ③ · 纽约州行政与奥尔巴尼修法（纽约选民专属）', 'zh-Hant': '通道 ③ · 紐約州行政與奧爾巴尼修法（紐約選民專屬）', en: 'CHANNEL 3 · NY GOVERNOR & LEGISLATURE (NY ZIPS)' },
    title: { 'zh-Hans': '修补 18 个月凶杀断层、推进“Jacky\'s Law”与 2 小时多语种通报立法', 'zh-Hant': '修補 18 個月兇殺斷層、推進「Jacky\'s Law」與 2 小時多語種通報立法', en: 'Close the 18-Month Homicide Gap, Advance "Jacky\'s Law" & 2-Hour LEP Notice' },
    statutes: ['Penal Law §§ 10.00(18), 30.00(2)', 'FCA §§ 301.2(8), 353.5', 'S8531A/A9316 · S6324/A1074', 'A8042 · S4525 · S9257'],
    desc: {
      'zh-Hans': '法官无权突破法定上限，唯有纽约州议会能修订《刑法典》与《家庭法院法》：堵住12岁蓄意凶杀及未结累犯仅18个月上限的断层，推进“Jacky\'s Law”、S8531A/A9316、S6324/A1074，把公交凶杀排除出 YO 扩张案（S4330A/A5293A），常驻夜间地铁警力（A8042）并立法强制危重伤2小时多语种通报。',
      'zh-Hant': '法官無權突破法定上限，唯有紐約州議會可修訂《刑法典》及《家庭法院法》：堵住12歲蓄意兇殺與未結累犯僅18個月上限之斷層，推動「Jacky\'s Law」、S8531A/A9316、S6324/A1074，將公交兇殺排除出 YO 擴張案（S4330A/A5293A），立法常駐深夜地鐵警力（A8042）及2小時多語種緊急通報。',
      en: 'Only Albany lawmakers can amend Penal Law §§ 10.00(18)/30.00(2) and FCA §§ 301.2(8)/353.5 to close the 18-month homicide cap, advance "Jacky\'s Law," S8531A/A9316, S6324/A1074, exclude transit homicides from YO expansion (S4330A/A5293A), mandate permanent late-night patrols (A8042), and enact a 2-hour multilingual trauma notification law.'
    },
    contacts: {
      'zh-Hans': '<strong>纽约州长</strong> Gov. Kathy Hochul（NYS Capitol, Albany, NY 12224｜518-474-8390）<br><strong>关键委员会主席</strong> Senate Codes (Sen. Zellnor Myrie) · Assembly Codes (Asm. Jeffrey Dinowitz) · Children & Families (Sen. Jabari Brisport / Asm. Andrew Hevesi)<br><strong>“Jacky\'s Law” 发起人</strong> Sen. Stephen Chan (<code>chan@nysenate.gov</code>) · Asm. Lester Chang (<code>changl@nyassembly.gov</code>)',
      'zh-Hant': '<strong>紐約州長</strong> Gov. Kathy Hochul（NYS Capitol, Albany, NY 12224｜518-474-8390）<br><strong>關鍵委員會主席</strong> Senate Codes (Sen. Zellnor Myrie) · Assembly Codes (Asm. Jeffrey Dinowitz) · Children & Families (Sen. Jabari Brisport / Asm. Andrew Hevesi)<br><strong>「Jacky\'s Law」發起人</strong> Sen. Stephen Chan (<code>chan@nysenate.gov</code>) · Asm. Lester Chang (<code>changl@nyassembly.gov</code>)',
      en: '<strong>Governor:</strong> Kathy Hochul (NYS Capitol, Albany, NY 12224 · (518) 474-8390)<br><strong>Key Chairs:</strong> Senate Codes (Sen. Zellnor Myrie) · Assembly Codes (Asm. Jeffrey Dinowitz) · Children & Families (Sen. Jabari Brisport / Asm. Andrew Hevesi)<br><strong>"Jacky\'s Law" Sponsors:</strong> Sen. Stephen Chan (<code>chan@nysenate.gov</code>) & Asm. Lester Chang (<code>changl@nyassembly.gov</code>)'
    },
    links: [
      { label: { 'zh-Hans': '州长官方表单 ↗', 'zh-Hant': '州長官方表單 ↗', en: 'Governor Contact Form ↗' }, url: 'https://www.governor.ny.gov/content/governor-contact-form' },
      { label: { 'zh-Hans': '查找纽约州参议员 ↗', 'zh-Hant': '查找紐約州參議員 ↗', en: 'NY Senate ↗' }, url: 'https://www.nysenate.gov' },
      { label: { 'zh-Hans': '纽约州众议院 ↗', 'zh-Hant': '紐約州眾議院 ↗', en: 'NY Assembly ↗' }, url: 'https://nyassembly.gov' }
    ]
  },
  {
    id: 'federal',
    num: { 'zh-Hans': '通道 ④ · 外州选民联邦监督通道（全美 49 州及 DC 专属）', 'zh-Hant': '通道 ④ · 外州選民聯邦監督通道（全美 49 州及 DC 專屬）', en: 'CHANNEL 4 · OUT-OF-STATE FEDERAL OVERSIGHT (ALL 50 STATES)' },
    title: { 'zh-Hans': '以本州联邦选民身份撬动 FTA 公交拨款审计与 DOJ Title VI 审查', 'zh-Hant': '以本州聯邦選民身分撬動 FTA 公交撥款審計與 DOJ Title VI 審查', en: 'Trigger FTA Transit Safety Audits & DOJ Title VI Language Access Reviews' },
    statutes: ['49 U.S.C. § 5329', '49 CFR Part 673', 'Title VI · 42 U.S.C. § 2000d', '18 U.S.C. § 1992(a)(7)'],
    desc: {
      'zh-Hans': '居住在俄勒冈州、加州、华州、德州等纽约以外全美各州的选民，给纽约州议员写信易因外州邮编被过滤；正确路径是致函您本州的 2 名联邦参议员与 1 名联邦众议员，督促联邦公交管理局（FTA）考核地铁治安拨款、促请司法部民权司依 Title VI 审查 NYPD 翻译缺失，并联合 CAPAC 推动联邦公交安全立法。',
      'zh-Hant': '居住於俄勒岡州、加州、華州、德州等紐約以外各州之選民，致函紐約州議員易因外州郵編遭過濾；最有效路徑為致函本州 2 名聯邦參議員及 1 名聯邦眾議員，促請聯邦公交管理局（FTA）審計地鐵治安撥款、要求司法部民權司依 Title VI 審查 NYPD 翻譯缺失，並聯合 CAPAC 推動聯邦立法。',
      en: 'Voters outside New York (e.g., Oregon, California, Washington, Texas) carry maximum institutional weight by writing their own 2 U.S. Senators and House Representative—demanding FTA Chapter 53 safety audits (49 U.S.C. § 5329), DOJ Civil Rights Title VI policing language reviews (42 U.S.C. § 2000d), and 18 U.S.C. § 1992(a)(7) oversight.'
    },
    contacts: {
      'zh-Hans': '<strong>致函对象：</strong>您所在州的 2 名 U.S. Senators + 1 名本选区 U.S. Representative<br><strong>示例（俄勒冈波特兰 / Happy Valley）：</strong>Sen. Ron Wyden · Sen. Jeff Merkley · Rep. Maxine Dexter (OR-03) 或 Rep. Janelle Bynum (OR-05)',
      'zh-Hant': '<strong>致函對象：</strong>您所在州之 2 名 U.S. Senators + 1 名本選區 U.S. Representative<br><strong>示例（俄勒岡波特蘭 / Happy Valley）：</strong>Sen. Ron Wyden · Sen. Jeff Merkley · Rep. Maxine Dexter (OR-03) 或 Rep. Janelle Bynum (OR-05)',
      en: '<strong>Target:</strong> Your state\'s 2 U.S. Senators + 1 U.S. House Representative<br><strong>Example (Portland / Happy Valley, OR):</strong> Sen. Ron Wyden · Sen. Jeff Merkley · Rep. Maxine Dexter (OR-03) or Rep. Janelle Bynum (OR-05)'
    },
    links: [
      { label: { 'zh-Hans': '查找本州联邦参议员 ↗', 'zh-Hant': '查找本州聯邦參議員 ↗', en: 'Find U.S. Senators ↗' }, url: 'https://www.senate.gov/senators/senators-contact.htm' },
      { label: { 'zh-Hans': '查找本选区联邦众议员 ↗', 'zh-Hant': '查找本選區聯邦眾議員 ↗', en: 'Find U.S. House Rep ↗' }, url: 'https://www.house.gov/representatives/find-your-representative' }
    ]
  }
];

export const RALLIES = [
  {
    region: 'east',
    featured: true,
    city: { 'zh-Hans': '纽约市 · 布鲁克林（案发地家属守夜）', 'zh-Hant': '紐約市 · 布碌崙（案發地家屬守夜）', en: 'Brooklyn, NY (Fort Hamilton Pkwy Family Vigil)' },
    time: 'Sat, Dec 12 · 4:00 PM – 5:00 PM EST',
    loc: '44th Street & Fort Hamilton Parkway Intersection, Brooklyn, NY',
    org: {
      'zh-Hans': '梁杰财家属（含兄姐与儿子）计划出席的烛光守夜，请保持肃穆并携带白花或防风蜡烛。',
      'zh-Hant': '梁杰財家屬（含兄姐與幼子）計劃出席之燭光守夜，請保持肅穆並攜帶白花或防風蠟燭。',
      en: 'Candlelight vigil expected to be attended by Jacky\'s family (siblings & son). Please bring white flowers or windproof candles and observe solemn peace.'
    },
    alert: null
  },
  {
    region: 'east',
    featured: false,
    city: { 'zh-Hans': '纽约市 · 曼哈顿市政厅', 'zh-Hant': '紐約市 · 曼哈頓市政廳', en: 'Manhattan, NY (City Hall / Foley Square)' },
    time: 'Sat, Dec 12 · 12:00 PM – 3:00 PM EST',
    loc: 'Manhattan City Hall Outer Sidewalk / Broadway Sidewalk (West Side of City Hall Park), New York, NY',
    org: {
      'zh-Hans': 'ICEC、Asian American Arts Alliance (A4) 及纽约侨团联盟（另 10:00 AM 于 29 W 38th St, Fl 9 有纪念艺术共创）。',
      'zh-Hant': 'ICEC、Asian American Arts Alliance (A4) 及紐約僑團聯盟（另 10:00 AM 於 29 W 38th St, Fl 9 設紀念藝術共創）。',
      en: 'ICEC, Asian American Arts Alliance (A4), and NYC community coalitions (10:00 AM art-making at 29 W 38th St, Fl 9).'
    },
    alert: null
  },
  {
    region: 'west',
    featured: true,
    city: { 'zh-Hans': '俄勒冈州 · 波特兰', 'zh-Hant': '俄勒岡州 · 波特蘭', en: 'Portland, OR' },
    time: 'Sat, Dec 12 · 2:30 PM – 4:30 PM PST',
    loc: 'Tom McCall Waterfront Park · 98 SW Naito Pkwy, Portland, OR',
    org: {
      'zh-Hans': '波特兰及华州温哥华华人社区响应场次（出行前建议复核 UCA 与本地社区当日公告）。',
      'zh-Hant': '波特蘭及華州溫哥華華人社區響應場次（出行前建議複核 UCA 與本地社區當日公告）。',
      en: 'Greater Portland & Vancouver, WA community solidarity gathering (please confirm local organizer day-of updates before travel).'
    },
    alert: null
  },
  {
    region: 'west',
    featured: false,
    city: { 'zh-Hans': '华盛顿州 · 大西雅图 / 贝尔维尤', 'zh-Hant': '華盛頓州 · 大西雅圖 / 貝爾維尤', en: 'Seattle / Bellevue, WA' },
    time: 'Sat, Dec 12 · 11:00 AM – 12:00 PM PST',
    loc: 'Bellevue Downtown Park · 10201 NE 4th St, Bellevue, WA',
    org: {
      'zh-Hans': 'United Hub（友和）、美国华人联盟华州分会（UCAWA）及大西雅图各华人社团。',
      'zh-Hant': 'United Hub（友和）、美國華人聯盟華州分會（UCAWA）及大西雅圖各華人社團。',
      en: 'United Hub, UCA Washington (UCAWA), and Greater Seattle Chinese American organizations.'
    },
    alert: null
  },
  {
    region: 'west',
    featured: false,
    city: { 'zh-Hans': '北加州 · 旧金山（华埠 & 市政厅）', 'zh-Hant': '北加州 · 三藩市（華埠 & 市政廳）', en: 'San Francisco, CA' },
    time: 'Sat, Dec 12 · 10:00 AM (Chinatown) · 11:00 AM Rally / 11:30 AM March (City Hall) PST',
    loc: 'Chinatown: 843 Stockton St (CCBA) · City Hall: Polk St Steps, 1 Dr Carlton B Goodlett Pl, SF, CA 94102',
    org: {
      'zh-Hans': '驻美中华总会馆（CCBA）及 CPA、CAA、CCDC、CYC 等旧金山多族裔与华埠组织（游行至 Embarcadero）。',
      'zh-Hant': '駐美中華總會館（CCBA）及 CPA、CAA、CCDC、CYC 等三藩市多族裔及華埠組織（遊行至 Embarcadero）。',
      en: 'CCBA, CPA, CAA, CCDC, CYC, and multiracial San Francisco coalitions (march from City Hall to Embarcadero).'
    },
    alert: null
  },
  {
    region: 'west',
    featured: false,
    city: { 'zh-Hans': '北加州 · 硅谷 / 东湾 / 沙加缅度', 'zh-Hant': '北加州 · 矽谷 / 東灣 / 沙加緬度', en: 'Bay Area & Sacramento, CA' },
    time: 'Sat, Dec 12 (Cupertino 10am · Sac 11am · Oakland 12pm · San José 12pm/3pm · Fremont 3:30pm) & Sun, Dec 13 (Dublin 3pm)',
    loc: 'Cupertino Library (10800 Torre Ave) · CA Capitol West Step (1315 10th St) · Oakland (388 9th St) · San José City Hall (200 E Santa Clara St) · Fremont (39439 Paseo Padre Pkwy) · Dublin (4201 Central Pkwy)',
    org: {
      'zh-Hans': 'OCA Sacramento、APAPA、AAUC、屋仑华埠、SVCA、CBC 等分别主办（San José 时间请核对当地海报）。',
      'zh-Hant': 'OCA Sacramento、APAPA、AAUC、屋崙華埠、SVCA、CBC 等分別主辦（San José 時間請核對當地海報）。',
      en: 'OCA Sacramento, APAPA, AAUC, Oakland Chinatown, SVCA, and CBC (verify San José 12 PM vs. 3 PM local poster).'
    },
    alert: null
  },
  {
    region: 'west',
    featured: false,
    city: { 'zh-Hans': '南加州 · 洛杉矶 / 尔湾 / 圣地亚哥', 'zh-Hant': '南加州 · 洛杉磯 / 爾灣 / 聖地牙哥', en: 'Los Angeles, Irvine & San Diego, CA' },
    time: 'Sat, Dec 12 · Irvine 10:30 AM · LA & San Diego 11:00 AM PST',
    loc: 'LA City Hall / Grand Park (200 N Spring St, LA 90012) · Irvine City Hall Lawn (1 Civic Center Plaza) · San Diego Waterfront Park (1600 Pacific Hwy)',
    org: {
      'zh-Hans': 'UCA、罗省中华总商会、加州亚裔律师协会（CAAAA）、UCA-OC、圣地亚哥华人联盟（LA 10am–1pm 设蒙市/圣盖博/华埠免费接驳车）。',
      'zh-Hant': 'UCA、羅省中華總商會、加州亞裔律師協會（CAAAA）、UCA-OC、聖地牙哥華人聯盟（LA 10am–1pm 設蒙市/聖蓋博/華埠免費接駁車）。',
      en: 'UCA, CCBALA, CAAAA, UCA-OC, ACA (free LA shuttle buses 10 AM–1 PM from Monterey Park, San Gabriel & Chinatown).'
    },
    alert: null
  },
  {
    region: 'east',
    featured: true,
    city: { 'zh-Hans': '马萨诸塞州 · 波士顿', 'zh-Hant': '麻省 · 波士頓', en: 'Boston, MA' },
    time: 'Sat, Dec 12 · 2:00 PM Gather / 3:00 PM Ceremony EST',
    loc: 'Liberty Mall at Boston Common · Beacon St & Park St, Boston, MA (Opposite State House)',
    org: {
      'zh-Hans': '新英格兰华人联盟（NECAA）、UCA、APAPA、波士顿市长吴弭办公室、市议员 Ed Flynn 办公室等50+组织。',
      'zh-Hant': '新英格蘭華人聯盟（NECAA）、UCA、APAPA、波士頓市長吳弭辦公室、市議員 Ed Flynn 辦公室等50+組織。',
      en: 'NECAA, UCA, APAPA, Mayor Michelle Wu\'s Office, Councilor Ed Flynn\'s Office, and 50+ co-sponsors.'
    },
    alert: {
      'zh-Hans': '⚠️ 官方场地已迁址：原定华埠牌楼因逾50团体参与，已正式迁至波士顿公园自由广场（Liberty Mall at Boston Common）。',
      'zh-Hant': '⚠️ 官方場地已遷址：原定華埠牌樓因逾50團體參與，已正式遷至波士頓公園自由廣場（Liberty Mall at Boston Common）。',
      en: '⚠️ VENUE RELOCATED: Moved from Chinatown Gate to Liberty Mall at Boston Common due to 50+ participating organizations.'
    }
  },
  {
    region: 'east',
    featured: false,
    city: { 'zh-Hans': '华盛顿特区', 'zh-Hant': '華盛頓特區', en: 'Washington, D.C.' },
    time: 'Sat, Dec 12 · 1:00 PM – 4:00 PM EST',
    loc: 'Lincoln Memorial · 2 Lincoln Memorial Cir NW, Washington, DC 20002',
    org: {
      'zh-Hans': '大华府地区侨团及社区组织联合发起。',
      'zh-Hant': '大華府地區僑團及社區組織聯合發起。',
      en: 'Greater Washington, D.C. Chinese American & civic community coalitions.'
    },
    alert: null
  },
  {
    region: 'midwest_south',
    featured: false,
    city: { 'zh-Hans': '伊利诺伊州 · 芝加哥', 'zh-Hant': '伊利諾州 · 芝加哥', en: 'Chicago, IL' },
    time: 'Sat, Dec 12 · 1:00 PM CST',
    loc: 'Allen Lee Plaza (2301 S Wentworth Ave, Chicago, IL 60616) → March to Chinatown Square (2130 S Archer Ave)',
    org: {
      'zh-Hans': '大芝加哥华联会（CAAGC）、UCA Illinois 及芝加哥社区组织。',
      'zh-Hant': '大芝加哥華聯會（CAAGC）、UCA Illinois 及芝加哥社區組織。',
      en: 'CAAGC, UCA Illinois, and Greater Chicago community coalitions.'
    },
    alert: null
  },
  {
    region: 'midwest_south',
    featured: false,
    city: { 'zh-Hans': '德州休斯顿 · 佐治亚亚特兰大 · 明州圣保罗', 'zh-Hant': '德州侯斯頓 · 喬治亞亞特蘭大 · 明州聖保羅', en: 'Houston, TX · Atlanta, GA · St. Paul, MN' },
    time: 'Sat, Dec 12 · Houston 1–4 PM CST · Atlanta 2–4 PM EST · St. Paul 2–4 PM CST',
    loc: 'Houston: Post Oak Blvd & Westheimer Rd (near Galleria) · Atlanta: Asian Square (5150 Buford Hwy NE) & Liberty Plaza (262 Capitol Ave SE) · St. Paul: MN State Capitol Upper Mall (75 Rev Dr MLK Jr Blvd)',
    org: {
      'zh-Hans': '大休斯顿侨团、亚特兰大华人社区、明州 CCC 等联合发起。',
      'zh-Hant': '大侯斯頓僑團、亞特蘭大華人社區、明州 CCC 等聯合發起。',
      en: 'Greater Houston, Atlanta, and Minnesota Chinese community coalitions.'
    },
    alert: null
  }
];

export const OFFICIAL_PORTALS = [
  {
    title: { 'zh-Hans': '纽约州司法行为委员会（NYS CJC）官方投诉入口', 'zh-Hant': '紐約州司法行為委員會（NYS CJC）官方投訴入口', en: 'NYS Commission on Judicial Conduct (Official Filing)' },
    desc: { 'zh-Hans': '官方中文指引 · 书面签名提交独立司法行为审查（100% 免费）', 'zh-Hant': '官方中文指引 · 書面簽名遞交獨立司法行為審查（100% 免費）', en: 'Submit a signed written judicial conduct review request (100% free)' },
    url: 'https://cjc.ny.gov/General.Information/Gen.Info.Pages/filecomplaint.html?locale=zh',
    urlEn: 'https://cjc.ny.gov/General.Information/Gen.Info.Pages/filecomplaint.html'
  },
  {
    title: { 'zh-Hans': 'Change.org 司法独立审查与改派法官联署（12万+）', 'zh-Hant': 'Change.org 司法獨立審查與改派法官聯署（12萬+）', en: 'Change.org Judicial Review & Reassignment Petition (120,000+)' },
    desc: { 'zh-Hans': '扩大主流媒体能见度，配合官方渠道双轨并进', 'zh-Hant': '擴大主流傳媒能見度，配合官方渠道雙軌並進', en: 'Public signature campaign reinforcing formal OCA/CJC administrative filings' },
    url: 'https://www.change.org/p/justice-for-jie-cai-liang-request-a-different-presiding-judge'
  },
  {
    title: { 'zh-Hans': '纽约州州长 Kathy Hochul 官方选民表单', 'zh-Hant': '紐約州州長 Kathy Hochul 官方選民表單', en: 'NY Governor Kathy Hochul Official Contact Form' },
    desc: { 'zh-Hans': '粘贴通道③信件，呼吁修补18个月安置上限与2小时翻译通报法', 'zh-Hant': '貼上通道③信函，呼籲修補18個月安置上限與2小時傳譯通報法', en: 'Paste Channel ③ letter urging juvenile homicide reform & subway safety' },
    url: 'https://www.governor.ny.gov/content/governor-contact-form'
  },
  {
    title: { 'zh-Hans': '查找您的美国联邦参议员与众议员（全美 50 州）', 'zh-Hant': '查找您的美國聯邦參議員與眾議員（全美 50 州）', en: 'Find Your U.S. Senators & House Representative (All 50 States)' },
    desc: { 'zh-Hans': '粘贴通道④信件，促请 FTA 公交拨款安全审计与 DOJ Title VI 审查', 'zh-Hant': '貼上通道④信函，促請 FTA 公交撥款安全審計與 DOJ Title VI 審查', en: 'Paste Channel ④ letter for FTA safety audits & DOJ Title VI oversight' },
    url: 'https://www.house.gov/representatives/find-your-representative'
  },
  {
    title: { 'zh-Hans': 'UCA 12/12「全美梁杰财纪念日」71+ 城市官方总目录', 'zh-Hant': 'UCA 12/12「全美梁杰財紀念日」71+ 城市官方總目錄', en: 'UCA Dec 12 National Jacky Liang Day 71+ City Directory' },
    desc: { 'zh-Hans': '查询各州最新和平守夜海报、集合地点与实时变更', 'zh-Hant': '查詢各州最新和平守夜海報、集合地點與實時變更', en: 'Live nationwide rally directory and local organizer updates' },
    url: 'https://ucausa.org/national-rally'
  },
  {
    title: { 'zh-Hans': '唯一官方核实梁杰财家属 GoFundMe 页面', 'zh-Hant': '唯一官方核實梁杰財家屬 GoFundMe 專頁', en: 'Sole Verified Official GoFundMe for Jacky Liang\'s Family' },
    desc: { 'zh-Hans': '表弟吴继明发起 · 截至12/10已获147,060笔支持 · 本站零经手', 'zh-Hant': '表弟吳繼明發起 · 截至12/10已獲147,060筆支持 · 本站零經手', en: 'Organized by cousin Jiming Wu · 147,060+ gifts · Zero funds handled here' },
    url: 'https://www.gofundme.com/f/help-liang-jiecais-family-after-the-brutal-brooklyn-subway'
  }
];

export const REFLECTION_PROMPTS = [
  {
    label: { 'zh-Hans': '💡 思路 1：深夜通勤与劳动者尊严', 'zh-Hant': '💡 思路 1：深夜通勤與勞動者尊嚴', en: '💡 Prompt 1: Late-Night Commuter Safety' },
    starter: 'As someone whose family relies on public transit after long work shifts, seeing a hardworking chef beaten on his way home has shaken our sense of everyday safety and fairness.'
  },
  {
    label: { 'zh-Hans': '💡 思路 2：移民家庭与语言平等保护', 'zh-Hant': '💡 思路 2：移民家庭與語言平等保護', en: '💡 Prompt 2: Working Immigrant Families' },
    starter: 'Jacky Liang worked eleven-hour shifts while studying English to become a U.S. citizen; every working family—regardless of language—deserves equal protection and dignified court proceedings.'
  },
  {
    label: { 'zh-Hans': '💡 思路 3：器官捐献大爱与法治回应', 'zh-Hant': '💡 思路 3：器官捐獻大愛與法治回應', en: '💡 Prompt 3: Organ Donation & Equal Justice' },
    starter: 'Even in profound grief, Mr. Liang\'s family donated his organs to save strangers; the least our courts and lawmakers can do in return is uphold transparent, proportional accountability.'
  }
];

export const CLOSING_STYLES = [
  'Respectfully submitted,',
  'With respect and civic urgency,',
  'Sincerely and respectfully,',
  'Respectfully yours,'
];

export const LETTER_CHANNELS = {
  court: {
    id: 'court',
    tabTitle: { 'zh-Hans': '① 法院行政监督', 'zh-Hant': '① 法院行政監督', en: '① Court Oversight' },
    tabSub: { 'zh-Hans': 'OCA & NYS CJC', 'zh-Hant': 'OCA & NYS CJC', en: 'OCA & NYS CJC' },
    emailTo: 'question@nycourts.gov,cjc@cjc.ny.gov',
    portalUrl: 'https://cjc.ny.gov/General.Information/Gen.Info.Pages/filecomplaint.html',
    deliveryHint: {
      'zh-Hans': '直发邮箱：question@nycourts.gov（NYS OCA）及 cjc@cjc.ny.gov（NYS CJC）。NYS CJC 正式纪律投诉亦可点右侧打开官方在线表格提交并附签名。',
      'zh-Hant': '直發電郵：question@nycourts.gov（NYS OCA）及 cjc@cjc.ny.gov（NYS CJC）。NYS CJC 正式紀律投訴亦可點擊右側開啟官方表單遞交並附簽名。',
      en: 'Direct email: question@nycourts.gov (NYS OCA) & cjc@cjc.ny.gov (NYS CJC). You may also submit via the official NYS CJC webform (signed written filing required).'
    },
    subjects: [
      '[ZIP {{ZIP}}] Request for Administrative Transcript Review & Reassignment – People v. Naizaya Gaddist (Kings County Supreme Ct., Part YP1)',
      'Public Confidence Inquiry Under 22 NYCRR §§ 100.2(A) & 100.3(B)(3) – Kings County Youth Part Proceedings [{{CITY}}, {{STATE}}]',
      'Supervisory Review Request Regarding Dec. 2–3 Courtroom Remarks in the Jie Cai Liang Homicide Case ({{CITY}}, {{STATE}})'
    ],
    salutation: 'Dear Chief Administrative Judge Zayas, Administrative Judge D\'Emic, Incoming Administrative Judge Riviezzo, and Administrator Tembeckjian:',
    opening: 'I am writing as a resident of {{CITY}}, {{STATE}} (ZIP Code: {{ZIP}}) regarding the criminal prosecution pending in Kings County Supreme Court, Youth Part (Part YP1), arising from the November 25, 2026 Brooklyn subway platform assault and December 4, 2026 homicide death of 42-year-old chef Jie Cai "Jacky" Liang (People v. Naizaya Gaddist, scheduled for arraignment on the murder indictment on December 14, 2026).',
    modules: [
      {
        id: 'Mod-1A',
        defaultChecked: true,
        cite: '22 NYCRR § 100.2(A) · People v. Novak, 30 N.Y.3d 222 (2017)',
        label: { 'zh-Hans': '尊重无罪推定，聚焦司法公正表象（避免 public clamor 陷阱）', 'zh-Hant': '尊重無罪推定，聚焦司法公正表象（避免 public clamor 陷阱）', en: 'Affirm Presumption of Innocence & Appearance of Impartiality' },
        text: 'I fully respect judicial independence, the constitutional presumption of innocence, and the fact that Justice Craig S. Walker remanded the 17-year-old defendant into custody during the initial appearance prior to Mr. Liang\'s death. I am not asking the Court Administration to prejudge guilt or dictate any substantive ruling. Rather, under 22 NYCRR § 100.2(A), a judge must "act at all times in a manner that promotes public confidence in the integrity and impartiality of the judiciary." As the Court of Appeals affirmed in People v. Novak, 30 N.Y.3d 222, 226 (2017), judges must not only be neutral in fact, they must appear neutral to the public.'
      },
      {
        id: 'Mod-1B',
        defaultChecked: true,
        cite: '22 NYCRR §§ 100.1, 100.3(B)(3)',
        label: { 'zh-Hans': '法庭言辞庄重度与垂危受害者尊严对等', 'zh-Hant': '法庭言辭莊重度與垂危受害者尊嚴對等', en: 'Judicial Solemnity & Commensurate Respect for Victim Dignity' },
        text: 'While Mr. Liang lay paralyzed on life support at Maimonides Medical Center after an 11-hour kitchen shift, on-the-record remarks emphasizing to the accused that the allegations were "just charges," urging him to "keep a very open mind," and framing the proceeding around bringing the matter to "a positive cause"—without commensurate gravity acknowledging a catastrophic assault on a public transit commuter—created a widespread perception of diminished judicial solemnity under 22 NYCRR §§ 100.1 and 100.3(B)(3).'
      },
      {
        id: 'Mod-1C',
        defaultChecked: true,
        cite: '22 NYCRR Part 100 · Judiciary Law Art. 2-A',
        label: { 'zh-Hans': '调取 12 月 2–3 日完整庭审录音与逐字笔录独立审查', 'zh-Hant': '調取 12 月 2–3 日完整庭審錄音與逐字筆錄獨立審查', en: 'Review Complete Dec. 2–3 Audio & Verbatim Transcript' },
        text: 'I respectfully request that the Office of Court Administration and the Commission on Judicial Conduct obtain and review the complete verbatim transcript and audio recording of the December 2–3, 2026 Youth Part appearance in full context to evaluate whether the courtroom commentary met the standards of judicial temperament mandated by 22 NYCRR Part 100.'
      },
      {
        id: 'Mod-1D',
        defaultChecked: false,
        cite: '22 NYCRR § 100.3(E)(1)',
        label: { 'zh-Hans': '12 月 14 日升级二级谋杀提审节点的行政改派申请', 'zh-Hant': '12 月 14 日升級二級謀殺提審節點之行政改派申請', en: 'Administrative Reassignment for Dec. 14 Murder Arraignment' },
        text: 'Because a Kings County Grand Jury has now returned a Class A-I Second-Degree Murder indictment returning to Part YP1 on December 14, 2026, and public confidence in the proceeding has been deeply strained, I respectfully urge Administrative Leadership to exercise supervisory assignment authority—consistent with 22 NYCRR § 100.3(E)(1) where impartiality might reasonably be questioned—to reassign the murder trial proceedings to another qualified Supreme Court Justice so that due process for the accused and unquestioned fairness for the victim\'s family are equally protected.'
      }
    ]
  },

  prosecution: {
    id: 'prosecution',
    tabTitle: { 'zh-Hans': '② 检方社区影响', 'zh-Hant': '② 檢方社區影響', en: '② DA & Law Dept' },
    tabSub: { 'zh-Hans': '布鲁克林地检 & 市法律部', 'zh-Hant': '布碌崙地檢 & 市法律部', en: 'Brooklyn DA & NYC Law' },
    emailTo: 'DAAction@Brooklynda.org,IAU@BrooklynDA.org',
    portalUrl: 'https://www.brooklynda.org/contact-us/',
    deliveryHint: {
      'zh-Hans': '直发邮箱：DAAction@Brooklynda.org & IAU@BrooklynDA.org（布鲁克林地检署）。家事法庭部分亦可同时打印邮寄至 NYC Law Dept (350 Jay St, 9th Fl, Brooklyn, NY 11201)。',
      'zh-Hant': '直發電郵：DAAction@Brooklynda.org & IAU@BrooklynDA.org（布碌崙地檢署）。家事法庭部分亦可同時列印郵寄至 NYC Law Dept (350 Jay St, 9th Fl, Brooklyn, NY 11201)。',
      en: 'Direct email: DAAction@Brooklynda.org & IAU@BrooklynDA.org. For Family Court proceedings, you may also mail a printed copy to NYC Law Dept, 350 Jay St, 9th Fl, Brooklyn, NY 11201.'
    },
    subjects: [
      'Community Impact Statement – Homicide of Jie Cai "Jacky" Liang (Supreme Ct. Part YP1 & Family Ct.) [ZIP: {{ZIP}}]',
      'Support for Adult Court Retention (CPL § 722.23) & Full Statutory Accountability in the Killing of Jacky Liang [{{CITY}}, {{STATE}}]',
      'Public Transit Safety & Prosecutorial Accountability Statement – In Memory of Organ Donor Jacky Liang'
    ],
    salutation: 'Dear District Attorney Gonzalez and Corporation Counsel Banks:',
    opening: 'I submit this Community Impact Statement from {{CITY}}, {{STATE}} (ZIP Code: {{ZIP}}) regarding the proceedings arising from the fatal November 25, 2026 subway attack on Cantonese chef Jie Cai "Jacky" Liang at the Fort Hamilton Parkway D-train station. Even in profound grief, Mr. Liang\'s family donated his organs so that others might live—an extraordinary gesture of humanity that underscores our shared civic obligation to pursue full accountability under the law.',
    modules: [
      {
        id: 'Mod-2A',
        defaultChecked: true,
        cite: 'NY CPL § 722.23(2)(c)(i) & § 722.23(1)(d)',
        label: { 'zh-Hans': '支持 17 岁被告留在最高法院成人庭受审', 'zh-Hant': '支持 17 歲被告留於最高法院成人庭受審', en: 'Support Retaining 17-Year-Old Defendant in Adult Court' },
        text: 'In the Supreme Court Youth Part (Part YP1) retention hearing and arraignment scheduled for December 14, 2026, I strongly support the District Attorney\'s commitment to retain the Second-Degree Murder indictment in adult criminal court. Under NY CPL § 722.23(2)(c)(i), chasing a fleeing commuter onto a subway platform and inflicting fatal blunt-force head trauma clearly establishes "significant physical injury to a person other than a participant in the crime" as well as "extraordinary circumstances" under CPL § 722.23(1)(d) barring removal to Family Court.'
      },
      {
        id: 'Mod-2B',
        defaultChecked: true,
        cite: 'NY CPL §§ 720.10(2)(a), 720.20(1)(a), 720.35(2) · Penal Law § 60.02',
        label: { 'zh-Hans': '反对低于 A-I 级的降格认罪协议及反对授予 YO 豁免身份', 'zh-Hant': '反對低於 A-I 級之降格認罪協議及反對授予 YO 豁免身分', en: 'Reject Plea Reductions Below Class A-I Murder & Oppose YO Status' },
        text: 'While a conviction on Class A-I Second-Degree Murder statutorily bars Youthful Offender (YO) eligibility under NY CPL § 720.10(2)(a), any plea reduction or conviction solely on lesser Class B violent felony counts could reopen discretionary YO consideration—vacating the criminal conviction, sealing the record (CPL § 720.35(2)), and substituting reduced sentencing (Penal Law § 60.02). Given the fatal pursuit of a defenseless shift worker and public reporting of seven prior sealed arrests involving alleged gun and robbery offenses, I urge the District Attorney to reject any plea bargain below Class A-I murder and to oppose YO status on the record under CPL § 720.20(1)(a) as contrary to the interest of justice.'
      },
      {
        id: 'Mod-2C',
        defaultChecked: true,
        cite: 'NY FCA §§ 320.5(3)(b), 304.1, 325.3',
        label: { 'zh-Hans': '促请家事法庭复议 13 岁嫌犯封闭式羁押', 'zh-Hant': '促請家事法庭覆議 13 歲嫌犯封閉式羈押', en: 'Seek Reconsideration for Secure Detention of Age-13 Respondent' },
        text: 'Regarding the 13-year-old juvenile respondent in Kings County Family Court, I urge the NYC Law Department to build a thorough evidentiary record and seek reconsideration or appellate review for secure detention under Family Court Act §§ 320.5(3)(b), 304.1, and 325.3. Allegedly stomping an unconscious commuter\'s head and neck while two prior 2026 violent assault petitions (including an alleged boardwalk attack causing brain bleeding) remained pending demonstrates an acute risk of reoffending that an unlocked, non-secure group home cannot safely contain.'
      },
      {
        id: 'Mod-2D',
        defaultChecked: false,
        cite: 'NY FCA § 355.3',
        label: { 'zh-Hans': '严格执行年度安置延期与偏见动机核查', 'zh-Hant': '嚴格執行年度安置延期與偏見動機核查', en: 'Enforce Annual § 355.3 Extensions & Thorough Motive Investigation' },
        text: 'Should the Family Court enter a fact-finding determination of responsibility against the youngest respondent, we urge municipal authorities and placement agencies to petition rigorously for every lawful annual placement extension authorized under Family Court Act § 355.3 to safeguard the public, while continuing to examine all audio, video, and witness evidence to determine whether language-targeted or racial bias played a role in initiating the assault.'
      }
    ]
  },

  ny_legislature: {
    id: 'ny_legislature',
    tabTitle: { 'zh-Hans': '③ 纽约州长与议会', 'zh-Hant': '③ 紐約州長與議會', en: '③ NY Governor & Albany' },
    tabSub: { 'zh-Hans': '纽约州邮编专属修法', 'zh-Hant': '紐約州郵編專屬修法', en: 'NY ZIPs · Statutory Reform' },
    emailTo: 'chan@nysenate.gov,changl@nyassembly.gov',
    portalUrl: 'https://www.governor.ny.gov/content/governor-contact-form',
    deliveryHint: {
      'zh-Hans': '推荐点击“复制全文并打开州长官方表单”直投 Gov. Hochul，或唤起邮箱直发“Jacky\'s Law”发起议员（chan@nysenate.gov, changl@nyassembly.gov）并同步至您本选区纽约州参众议员。',
      'zh-Hant': '推薦點擊「複製全文並開啟州長官方表單」直投 Gov. Hochul，或喚起電郵直發「Jacky\'s Law」發起議員（chan@nysenate.gov, changl@nyassembly.gov）並同步致函您本選區紐約州參眾議員。',
      en: 'Click "Copy & Open Official Webform" for Gov. Hochul\'s official contact portal, or email "Jacky\'s Law" sponsors (chan@nysenate.gov, changl@nyassembly.gov) alongside your district NY legislators.'
    },
    subjects: [
      '[NY Constituent – ZIP {{ZIP}}] Urgent Statutory Reform: Close the Penal Law § 30.00 / FCA § 353.3 Homicide Gap & Mandate Subway Safety',
      'Constituent Appeal from {{CITY}}, NY: Juvenile Homicide Accountability, "Jacky\'s Law," and 2-Hour Multilingual Police Notification',
      'Legislative Action Requested for 2027 Session: Transit Policing & Family Court Act § 301.2(8) Reform (ZIP {{ZIP}})'
    ],
    salutation: 'Dear Governor Hochul and Members of the New York State Legislature:',
    opening: 'As your constituent residing in {{CITY}}, New York (ZIP Code: {{ZIP}}), I am writing following the Thanksgiving Eve subway killing of 42-year-old Brooklyn chef Jie Cai "Jacky" Liang. His death has laid bare concrete statutory gaps in New York law that temporary holiday patrols alone cannot resolve and that demand urgent legislative action in Albany as the 2027 session convenes.',
    modules: [
      {
        id: 'Mod-3A',
        defaultChecked: true,
        cite: 'Penal Law §§ 10.00(18), 30.00(2) · FCA §§ 301.2(8), 353.3, 353.5',
        label: { 'zh-Hans': '修补 12 岁蓄意凶杀与未结累犯的 18 个月安置断层', 'zh-Hant': '修補 12 歲蓄意兇殺與未結累犯之 18 個月安置斷層', en: 'Close the 18-Month Homicide & Pending-Recidivist Gap' },
        text: 'Because the youngest respondent accused of stomping Mr. Liang\'s head was 12 years old on November 25—just days before turning 13—Penal Law §§ 30.00(2) and 10.00(18) bar Juvenile Offender criminal responsibility (which carries 9 years to life), and Family Court Act § 301.2(8) even forecloses restrictive placement under FCA § 353.5 because his two prior 2026 violent assault petitions were still pending rather than adjudicated, leaving an initial placement cap of 18 months under FCA § 353.3. I urge the Codes and Children & Families Committees to amend Penal Law §§ 10.00(18) and 30.00(2) and FCA §§ 301.2(8) and 353.5 so that intentional or depraved-indifference murder—particularly by youth with pending violent felony petitions—mandates multi-year secure accountability.'
      },
      {
        id: 'Mod-3B',
        defaultChecked: true,
        cite: '"Jacky\'s Law" · S8531A/A9316 · S6324/A1074 · S4330A/A5293A',
        label: { 'zh-Hans': '推进“Jacky\'s Law”与累犯留院法案，拒绝公交凶杀纳入 YO 扩张', 'zh-Hant': '推進「Jacky\'s Law」與累犯留院法案，拒絕公交兇殺納入 YO 擴張', en: 'Advance "Jacky\'s Law" & Exclude Transit Homicide from YO Expansion' },
        text: 'I urge bipartisan committee hearings and floor votes on legislation addressing violent transit crimes committed by minors—including publishing bill text and holding hearings on "Jacky\'s Law" alongside S8531A/A9316 and S6324/A1074 to strengthen CPL § 722.23 adult-court retention for repeat violent offenders—while explicitly excluding violent transit homicides and felony assaults from any proposed expansion of Youthful Offender status (S4330A/A5293A).'
      },
      {
        id: 'Mod-3C',
        defaultChecked: false,
        cite: 'A8042 (Safe Subways Act)',
        label: { 'zh-Hans': '外围行政区深夜地铁常驻制服警力法定化（A8042）', 'zh-Hant': '外圍行政區深夜地鐵常駐制服警力法定化（A8042）', en: 'Mandate Permanent Late-Night Outer-Borough Transit Policing (A8042)' },
        text: 'With NYC subway felony assaults up 88% since 2019 (reaching 633 felony assaults and 10 transit murders this year), temporary holiday deployments cannot protect restaurant and healthcare workers riding outer-borough lines home after 9:00 p.m. I urge the Legislature to enact permanent statutory transit policing standards and coordinated safety commands (building on A8042) across late-night outer-borough trains and platforms.'
      },
      {
        id: 'Mod-3D',
        defaultChecked: true,
        cite: 'Local Law 30 · NYPD PG 212-90 · S4525/A1422 · S9257/A10404',
        label: { 'zh-Hans': '立法强制“危重伤受害者家属 2 小时多语种通报制”', 'zh-Hant': '立法強制「危重傷受害者家屬 2 小時多語種通報制」', en: 'Mandate 2-Hour Multilingual Trauma Notification Protocol' },
        text: 'Despite NYC Local Law 30 and NYPD Patrol Guide 212-90, NYPD officers failed to notify Mr. Liang\'s family on the night of November 25 due to the absence of a Chinese interpreter, leaving his family uninformed until the next day while he lay paralyzed on life support. Building on S4525/A1422 and S9257/A10404, I urge you to enact a statutory mandate requiring police and trauma hospitals to connect 24/7 certified interpreters (including Cantonese, Mandarin, and Toisanese) within two hours when notifying Limited English Proficient (LEP) next-of-kin of a life-threatening violent crime.'
      }
    ]
  },

  federal: {
    id: 'federal',
    tabTitle: { 'zh-Hans': '④ 外州联邦议员', 'zh-Hant': '④ 外州聯邦議員', en: '④ Federal Congress' },
    tabSub: { 'zh-Hans': '全美 50 州 FTA / DOJ', 'zh-Hant': '全美 50 州 FTA / DOJ', en: 'All 50 States · FTA / DOJ' },
    emailTo: '',
    portalUrl: 'https://www.senate.gov/senators/senators-contact.htm',
    deliveryHint: {
      'zh-Hans': '联邦参众议员强制要求通过带验证码的官方选民表单提交（不接受直发陌生邮箱）。请点右侧“复制全文并打开联邦议员入口”，同时投递本州 2 名联邦参议员与 1 名联邦众议员！',
      'zh-Hant': '聯邦參眾議員強制要求經官方選民表單提交。請點擊右側「複製全文並開啟聯邦議員入口」，同步遞交予本州 2 名聯邦參議員及 1 名聯邦眾議員！',
      en: 'Members of Congress require submission via their official constituent webforms. Click "Copy & Open Official Webform" to submit to both of your U.S. Senators and your House Representative.'
    },
    subjects: [
      '[{{STATE}} Constituent – ZIP {{ZIP}}] Request for FTA Transit Safety Grant Oversight (49 U.S.C. § 5329) & DOJ Title VI Language Access Review',
      'Following the Dec. 8 House Tribute to Jacky Liang: Federal Transit Safety & Civil Rights Enforcement Request ({{CITY}}, {{STATE}})',
      'Constituent Request Regarding Federal Mass-Transit Safety Standards & Police LEP Compliance [ZIP: {{ZIP}}]'
    ],
    salutation: 'Dear Senator / Representative {{LAWMAKER}}:',
    opening: 'As your constituent residing in {{CITY}}, {{STATE}} (ZIP Code: {{ZIP}}), I was deeply moved by the bipartisan moment of silence on the U.S. House floor on December 8, 2026 honoring Jie Cai "Jacky" Liang—a 42-year-old immigrant chef beaten to death on a Brooklyn subway platform after an 11-hour shift, whose grieving family donated his organs to save fellow Americans. Because federal tax dollars from {{STATE}} support urban mass-transit systems and municipal policing grants nationwide, Congress holds direct statutory oversight tools to prevent tragedies like this across the United States.',
    modules: [
      {
        id: 'Mod-4A',
        defaultChecked: true,
        cite: '49 U.S.C. § 5329(d)–(k) · 49 CFR Part 673',
        label: { 'zh-Hans': '启动 FTA 联邦公交拨款安全风险审计', 'zh-Hant': '啟動 FTA 聯邦公交撥款安全風險審計', en: 'Demand FTA Chapter 53 Transit Safety Audits' },
        text: 'Under 49 U.S.C. § 5329(d)–(k) and 49 CFR Part 673, transit agencies receiving federal Chapter 53 funding—from New York\'s MTA to transit systems across the country—must implement measurable Safety Risk Reduction Programs. I urge you to call on the Federal Transit Administration (FTA) to audit rider violent-assault mitigation benchmarks on federally funded rail platforms and tie federal transit safety funding to enforceable late-night platform security and fare-evasion violence prevention.'
      },
      {
        id: 'Mod-4B',
        defaultChecked: true,
        cite: 'Title VI · 42 U.S.C. § 2000d · 67 Fed. Reg. 41455',
        label: { 'zh-Hans': '促请司法部民权司启动 Title VI 警务语言通道审查', 'zh-Hant': '促請司法部民權司啟動 Title VI 警務語言通道審查', en: 'Request DOJ Civil Rights Title VI Police LEP Review' },
        text: 'On the night of the November 25 attack, the NYPD failed to notify Mr. Liang\'s family because officers did not have a Chinese translator, delaying notice until the next day. Because municipal police departments receive substantial DOJ grant funding, failing to provide immediate interpretation to Limited English Proficient (LEP) crime victims\' families implicates Title VI of the Civil Rights Act of 1964 (42 U.S.C. § 2000d) and DOJ LEP Guidance (67 Fed. Reg. 41455). I ask you to request a DOJ Civil Rights Division compliance review to enforce mandatory 24/7 multilingual trauma-notification protocols nationwide.'
      },
      {
        id: 'Mod-4C',
        defaultChecked: true,
        cite: '18 U.S.C. § 1992(a)(7) · CAPAC Bipartisan Initiatives',
        label: { 'zh-Hans': '联邦大众运输暴力法监督与跨党派立法协作', 'zh-Hant': '聯邦大眾運輸暴力法監督與跨黨派立法協作', en: 'Federal Mass-Transit Violence Oversight & Bipartisan Action' },
        text: 'I urge you to work across party lines with the Congressional Asian Pacific American Caucus (CAPAC) to advance federal legislation protecting multilingual emergency services, investing in youth violent-recidivism prevention, and ensuring the Department of Justice evaluates federal criminal and civil-rights jurisdiction—including 18 U.S.C. § 1992(a)(7) protecting passengers on mass transportation systems—whenever severe violent attacks occur on federally supported transit corridors.'
      }
    ]
  }
};

/**
 * Complete 50-State + DC 3-digit U.S. ZIP prefix router (100% static, zero network calls)
 */
const ZIP_RANGES = [
  [5, 5, 'NY', 'New York'],
  [6, 9, 'PR', 'Puerto Rico'],
  [10, 27, 'MA', 'Massachusetts'],
  [28, 29, 'RI', 'Rhode Island'],
  [30, 38, 'NH', 'New Hampshire'],
  [39, 49, 'ME', 'Maine'],
  [50, 59, 'VT', 'Vermont'],
  [60, 69, 'CT', 'Connecticut'],
  [70, 89, 'NJ', 'New Jersey'],
  [100, 149, 'NY', 'New York'],
  [150, 196, 'PA', 'Pennsylvania'],
  [197, 199, 'DE', 'Delaware'],
  [200, 200, 'DC', 'District of Columbia'],
  [201, 201, 'VA', 'Virginia'],
  [202, 205, 'DC', 'District of Columbia'],
  [206, 219, 'MD', 'Maryland'],
  [220, 246, 'VA', 'Virginia'],
  [247, 268, 'WV', 'West Virginia'],
  [270, 289, 'NC', 'North Carolina'],
  [290, 299, 'SC', 'South Carolina'],
  [300, 319, 'GA', 'Georgia'],
  [320, 349, 'FL', 'Florida'],
  [350, 369, 'AL', 'Alabama'],
  [370, 385, 'TN', 'Tennessee'],
  [386, 397, 'MS', 'Mississippi'],
  [398, 399, 'GA', 'Georgia'],
  [400, 427, 'KY', 'Kentucky'],
  [430, 459, 'OH', 'Ohio'],
  [460, 479, 'IN', 'Indiana'],
  [480, 499, 'MI', 'Michigan'],
  [500, 528, 'IA', 'Iowa'],
  [530, 549, 'WI', 'Wisconsin'],
  [550, 567, 'MN', 'Minnesota'],
  [570, 577, 'SD', 'South Dakota'],
  [580, 588, 'ND', 'North Dakota'],
  [590, 599, 'MT', 'Montana'],
  [600, 629, 'IL', 'Illinois'],
  [630, 658, 'MO', 'Missouri'],
  [660, 679, 'KS', 'Kansas'],
  [680, 693, 'NE', 'Nebraska'],
  [700, 714, 'LA', 'Louisiana'],
  [716, 729, 'AR', 'Arkansas'],
  [730, 731, 'OK', 'Oklahoma'],
  [733, 733, 'TX', 'Texas'],
  [734, 749, 'OK', 'Oklahoma'],
  [750, 799, 'TX', 'Texas'],
  [800, 816, 'CO', 'Colorado'],
  [820, 831, 'WY', 'Wyoming'],
  [832, 838, 'ID', 'Idaho'],
  [840, 847, 'UT', 'Utah'],
  [850, 865, 'AZ', 'Arizona'],
  [870, 884, 'NM', 'New Mexico'],
  [885, 885, 'TX', 'Texas'],
  [889, 898, 'NV', 'Nevada'],
  [900, 961, 'CA', 'California'],
  [967, 968, 'HI', 'Hawaii'],
  [970, 979, 'OR', 'Oregon'],
  [980, 994, 'WA', 'Washington'],
  [995, 999, 'AK', 'Alaska']
];

export function lookupStateByZip(rawZip) {
  const digits = String(rawZip || '').replace(/\D/g, '');
  if (digits.length !== 5) return null;
  if (digits === '06390') return { abbr: 'NY', name: 'New York' }; // Fishers Island, NY
  if (digits === '56901' || (digits >= '56900' && digits <= '56999')) return { abbr: 'DC', name: 'District of Columbia' };
  const p3 = parseInt(digits.slice(0, 3), 10);
  for (const [min, max, abbr, name] of ZIP_RANGES) {
    if (p3 >= min && p3 <= max) return { abbr, name };
  }
  return null;
}
