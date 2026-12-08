(() => {
const ASSETS = {
  chars: {
    yuan_normal: "./01_characters/01_yuan_shikai_presidential_uniform.png",
    yuan_robe: "./01_characters/02_yuan_shikai_hongxian_robe_normal.png",
    yuan_tired: "./01_characters/03_yuan_shikai_hongxian_robe_tired.png",
    yang_du: "./01_characters/04_yang_du.png",
    yuan_keding: "./01_characters/05_yuan_keding.png",
    liang_qichao: "./01_characters/06_liang_qichao.png",
    cai_e: "./01_characters/07_cai_e.png",
    feng_guozhang: "./01_characters/08_feng_guozhang.png",
    duan_qirui: "./01_characters/09_duan_qirui.png",
    xu_shichang: "./01_characters/10_xu_shichang.png",
    paul_reinsch: "./01_characters/11_paul_reinsch.png"
  },
  bgs: {
    montage: "./02_backgrounds/01_historical_background_montage.png",
    jurentang: "./02_backgrounds/02_beijing_jurentang.png",
    palace: "./02_backgrounds/03_hongxian_enthronement_hall.png",
    conference: "./02_backgrounds/04_beijing_military_conference.png",
    battlefield: "./02_backgrounds/05_southern_sichuan_battlefield.png",
    square: "./02_backgrounds/06_zhengyangmen_square.png",
    hankou: "./02_backgrounds/07_hankou_forward_headquarters.png",
    diplomatic: "./02_backgrounds/08_diplomatic_negotiation_room.png",
    xian_gate: "./02_backgrounds/09_xian_city_gate.png",
    xian_palace: "./02_backgrounds/10_western_capital_palace.png",
    map: "./02_backgrounds/11_republic_of_china_map.png",
    stage: "./02_backgrounds/12_curtain_call_stage.png",
    warlord_beijing: "./02_backgrounds/13_warlord_fragmentation_beijing.png"
  },
  crowds: {
    kneeling: "./03_crowd_silhouettes/01_kneeling_officials_silhouette.png",
    common: "./03_crowd_silhouettes/02_common_crowd_silhouette.png",
    soldiers: "./03_crowd_silhouettes/03_soldier_formation_silhouette.png"
  },
  flags: {
    five_color: "./04_flags/01_five_colored_flag.png",
    dragon: "./04_flags/02_hongxian_dragon_flag.png"
  },
  docs: {
    telegram: "./05_document_templates/01_blank_telegram.png",
    newspaper: "./05_document_templates/02_blank_newspaper.png",
    gov_doc: "./05_document_templates/03_blank_government_document.png",
    loan_contract: "./05_document_templates/04_foreign_loan_contract.png",
    ballot: "./05_document_templates/05_national_form_ballot_book.png",
    petition: "./05_document_templates/06_mass_petition_book.png"
  },
  props: {
    crown: "./06_props/01_hongxian_crown.png",
    banknote: "./06_props/02_hongxian_banknote.png",
    film_reel: "./06_props/03_enthronement_film_reel.png",
    military_map: "./06_props/04_china_military_map.png",
    torn_constitution: "./06_props/07_torn_provisional_constitution.png",
    warlord_map: "./06_props/08_warlord_factions_map.png"
  }
};

const CHARACTER_NAMES = {
  yuan_normal: "袁世凯",
  yuan_robe: "袁世凯",
  yuan_tired: "袁世凯",
  yang_du: "杨度",
  yuan_keding: "袁克定",
  liang_qichao: "梁启超",
  cai_e: "蔡锷",
  feng_guozhang: "冯国璋",
  duan_qirui: "段祺瑞",
  xu_shichang: "徐世昌",
  paul_reinsch: "芮恩施",
  officials: "群臣",
  officer: "护国军军官",
  secretary: "秘书"
};

const CURTAIN_CAST = [
  { key: "yuan_robe", name: "袁世凯" },
  { key: "yang_du", name: "杨度" },
  { key: "yuan_keding", name: "袁克定" },
  { key: "liang_qichao", name: "梁启超" },
  { key: "cai_e", name: "蔡锷" },
  { key: "feng_guozhang", name: "冯国璋" },
  { key: "duan_qirui", name: "段祺瑞" },
  { key: "xu_shichang", name: "徐世昌" },
  { key: "paul_reinsch", name: "芮恩施" }
];

const SUMMARY_ITEMS = [];

const ALL_ENDINGS_OVERVIEW = [
  {
    id: "ending_1",
    title: "结局一：铁皇冠沉没",
    routeLabel: "武力强压破产",
    summary: "你赢得了前线战斗，却失去了赖以统治的北洋军事联盟。",
    meaning: "试图靠枪杆强推帝制：北洋将领服从的是军饷、地盘与派系前途，绝不肯为袁氏一姓的家天下拼光老本，最终阵前停兵逼宫。"
  },
  {
    id: "ending_2",
    title: "结局二：纸做的天命",
    routeLabel: "君宪包装破产",
    summary: "你制造了最整齐的拥戴与立宪诺言，也完成了最彻底的信用崩盘。",
    meaning: "试图靠“君主立宪”折中与操控民意稳住大局：辛亥之后皇权神圣性已碎，强征来的朝贺与空头宪草换不来一张银元与半分认同。"
  },
  {
    id: "ending_3",
    title: "结局三：金皇冠的账单",
    routeLabel: "外债买命破产",
    summary: "你用主权买到了列强一纸承认，却瞬间失去了整个国内。",
    meaning: "试图靠出卖路矿盐税换取洋人银元与承认：密约曝光令国体之争变成主权危局，而列强见北京失势便立即转身寻找下一个代理人。"
  },
  {
    id: "ending_4",
    title: "结局四：五色旗下的割据",
    routeLabel: "退回旧式共和破产",
    summary: "你摘下皇冠、交还约法与国会，却只换来军阀割据混战的空壳民国。",
    meaning: "试图退回资产阶级议会共和：没有触动封建军阀与社会根基，拿掉皇帝也只意味着把一家朝廷拆成直、皖、奉、滇十几路督军的私产。"
  }
];

const NODES = {
  // ================= 开场：民国初年的死局 =================
  prologue: {
    meta: { date: "1911—1915", tag: "历史背景" },
    bg: ASSETS.bgs.montage,
    bgClass: "bw-filter",
    steps: [
      { type: "year", year: "1911", sfx: "gunfire", text: "1911年秋，武昌城头枪响。延续两千余年的帝制王朝，在各省起义与南北议和中轰然倒塌。" },
      { type: "year", year: "1912", sfx: "crowd", text: "1912年，南京临时政府仅维持了三个月。由于革命派手中无饷无兵，政权很快落入握有北洋六镇兵权的袁世凯手中。" },
      { type: "year", year: "1913", sfx: "train", text: "1913年，国会内政党争席位、闹内阁，国会外各省督军拥兵自重、截留税款。“二次革命”被北洋军轻易击溃，议会政治在枪杆前不堪一击。" },
      { type: "narration", prop: ASSETS.props.torn_constitution, text: "1914年，袁世凯干脆解散国会，废止《中华民国临时约法》，复行祭天尊孔——照搬西方的资产阶级共和国方案，在旧军阀与旧官僚手中已成一纸空文。" },
      { type: "year", year: "1915", sfx: "telegraph", text: "1915年，日本趁欧战逼签“二十一条”，中央国库见底，各省将领都在暗自观望北京还能撑多久。" },
      { type: "narration", bgClass: "sepia-filter", tint: "dark-gold", text: "既然半吊子的“共和”既筹不到钱、也压不住各省骄兵，袁世凯决意迈出最后一步：废除民国，登基称帝！" },
      { type: "title_end" }
    ]
  },

  // ================= 第一章：居仁堂摊牌 =================
  ch1_jurentang: {
    meta: { date: "1915年8月14日　北京居仁堂", tag: "史实背景" },
    bg: ASSETS.bgs.jurentang,
    bgClass: "night-filter",
    next: "ch2_vote",
    steps: [
      { type: "narration", right: "yuan_normal", enterRight: true, prop: ASSETS.props.torn_constitution, text: "八月的居仁堂闷热难当。案头一侧是被束之高阁的旧《约法》，另一侧是各省拖欠中央解款的急电。" },
      { type: "dialogue", speaker: "yuan_normal", side: "right", text: "江苏的协饷拖了三个月，江西、广东各自扩兵，倒反过来伸手向北京要钱！民国这四年，国会吵了两年，约法换了两本，政令连京畿都快出不去了！" },
      { type: "dialogue", speaker: "xu_shichang", side: "left", left: "xu_shichang", enterLeft: true, text: "辛亥以后，各省督军手握实兵，名义上挂着五色旗尊中央，实则把一省赋税都当成了自家军费。" },
      { type: "dialogue", speaker: "yuan_normal", side: "right", text: "病根就在‘大总统’这三个字上！总统五年一换，手底下握兵的人人都在算计下一任轮到谁。只要国体不定死，人心就永远定不下来！" },
      { type: "dialogue", speaker: "yuan_normal", side: "right", text: "我意已决——改行君主立宪，把这个位子彻底定在皇权上，绝了各路人马的觊觎之心！" },
      { type: "dialogue", speaker: "duan_qirui", side: "left", left: "duan_qirui", enterLeft: true, text: "大总统三思！北洋弟兄跟您出生入死，是因为民国总统之下，人人将来都有封疆拜相、甚至更进一步的指望。" },
      { type: "dialogue", speaker: "duan_qirui", side: "left", text: "您若改成袁氏一家一姓的皇位，往后前线将领提着脑袋去替太子守家业——底下几个师长，心里能痛快吗？" },
      { type: "dialogue", speaker: "xu_shichang", side: "left", left: "xu_shichang", text: "芝泉说的是实情。更难的是钱与外人：国库现银只够支应两月，关税盐税全攥在洋人银行团手里；东洋人正盯着北京的破绽。" },
      { type: "dialogue", speaker: "xu_shichang", side: "left", text: "南方革命党与立宪派原本水火不容；您若称帝，倒正好给了他们联手起兵的旗号。" },
      { type: "dialogue", speaker: "yang_du", side: "left", left: "yang_du", enterLeft: true, text: "正因兵骄财匮，才更要快刀斩乱麻！学生已联络发起‘筹安会’，请各省军民代表投票推戴。" },
      { type: "dialogue", speaker: "yang_du", side: "left", text: "只要办成‘天下公意、万民劝进’，列强只看谁能稳住条约，督军们见大势已定，谁敢冒天下之大不韪先动手？" },
      { type: "dialogue", speaker: "yuan_normal", side: "right", text: "没钱、兵骄、洋人卡脖子——没有一件事是顺手的。可继续守着这具空壳民国，北京迟早也要散架！" },
      { type: "dialogue", speaker: "yuan_normal", side: "right", text: "就按杨度说的办！让各省立刻推举代表投票，我要在年底前把这盘棋落子定局！" }
    ]
  },

  // ================= 第二章：造出来的民意与现实卡脖子 =================
  ch2_vote: {
    meta: { date: "1915年10月28日　北京", tag: "史实背景" },
    bg: ASSETS.bgs.jurentang,
    steps: [
      { type: "dialogue", speaker: "yuan_keding", side: "left", left: "yuan_keding", enterLeft: true, right: "yuan_normal", prop: ASSETS.docs.ballot, text: "父亲，各省国民代表国体投票已经汇总完毕——共一千九百九十三票，全票赞成君主立宪，无一票反对！" },
      { type: "dialogue", speaker: "yuan_normal", side: "right", text: "一张反对票都没有？克定，你们把戏做得太满了。各省督军在劝进电报上签了名，不代表他们肯把兵权和税款交回北京。" },
      { type: "dialogue", speaker: "yuan_keding", side: "left", text: "至少天下明面上没人敢说半个不字！只要父亲登基正位，名分一立，他们不服也得服。" },
      {
        type: "document",
        docBg: ASSETS.docs.newspaper,
        kicker: "京津报界震动",
        title: "梁启超发表《异哉所谓国体问题者》",
        body: "文章直斥筹安会制造假民意：“民国四年之乱，非共和之罪，乃执政者毁弃约法、纵兵干政之罪！今欲以伪造之投票行一家之帝制，天下必大乱！”与此同时，上海与天津商界传出拒购新公债的风声。",
        footer: "1915年秋 · 天津租界发刊"
      },
      { type: "voiceover", speaker: "liang_qichao", voiceChar: "liang_qichao", text: "若投票只能出现官府指定的一种答案，所谓民意，不过是刺刀穿上了百姓的衣裳！" },
      { type: "dialogue", speaker: "xu_shichang", side: "left", left: "xu_shichang", right: "yuan_normal", text: "文章一出，江南与津沪各大商会纷纷观望，原定本月底认购的八百万内国公债，至今无人交银。" },
      { type: "dialogue", speaker: "yuan_keding", side: "left", left: "yuan_keding", text: "一帮拿笔杆子的文人和见风使舵的商人！立刻派军警封了报馆，再按商号字号强行摊派公债！" },
      { type: "dialogue", speaker: "yang_du", side: "left", left: "yang_du", text: "不可全靠蛮干。不如由筹安会出面公开论战，同时许诺登基后立即开新议会、定君主宪法，先安住商界与立宪派的心。" },
      { type: "dialogue", speaker: "yuan_normal", side: "right", text: "还没正式登基，笔杆子和钱袋子就先卡了上来……这一关若压不住，各省督军立刻就会看清北京的虚实。" },
      {
        type: "choice",
        question: "报界公开讨袁、商界拒购公债，第一步如何处置？",
        options: [
          { label: "派军警查封报馆，向津沪商会强行摊派军需公债", next: "ch2_choice_a" },
          { label: "组织君宪派公开论战，许诺登基后立宪开议会安抚商界", next: "ch2_choice_b" }
        ]
      }
    ]
  },

  ch2_choice_a: {
    meta: { date: "1915年11月　北京", tag: "史实背景" },
    bg: ASSETS.bgs.square,
    crowd: ASSETS.crowds.common,
    next: "ch3_accept",
    steps: [
      { type: "narration", text: "京城十几家报馆一夜被封。然而梁启超的文章通过外国租界与电报传遍各省，津沪富商纷纷将现银转入英法汇丰银行避险。" },
      { type: "dialogue", speaker: "xu_shichang", side: "left", left: "xu_shichang", right: "yuan_normal", text: "街面上没人敢议论国体了，可摊派下去的公债只收上来两成纸票。商界宁肯歇业，也不肯拿真金白银押新朝。" },
      { type: "dialogue", speaker: "yuan_normal", side: "right", text: "嘴是封住了，钱却藏进了洋人租界……开弓没有回头箭，只能先把皇位坐实再说！" }
    ]
  },

  ch2_choice_b: {
    meta: { date: "1915年11月　北京", tag: "史实背景" },
    bg: ASSETS.bgs.jurentang,
    next: "ch3_accept",
    steps: [
      { type: "narration", text: "杨度等人在京师报端连发君宪救国长文，许诺“立宪限制皇权”。然而各省绅商私下反问：连《临时约法》说废就废，谁敢信皇帝自己写的宪法？" },
      { type: "dialogue", speaker: "yang_du", side: "left", left: "yang_du", right: "yuan_normal", text: "京城版面虽由我们占尽，可南方报纸反倒借着‘公开讨论’连篇累牍重提辛亥誓词，公债认购依旧寥寥无几。" },
      { type: "dialogue", speaker: "yuan_normal", side: "right", text: "嘴皮子终究吵不出军饷，也吵不来效忠。既然道理说不通，就用既成事实压服他们！" }
    ]
  },

  // ================= 第三章：强披龙袍与云南惊雷 =================
  ch3_accept: {
    meta: { date: "1915年12月12日　北京", tag: "史实节点" },
    bg: ASSETS.bgs.palace,
    next: "ch3_yunnan",
    steps: [
      { type: "narration", right: "yuan_robe", enterRight: true, crowd: ASSETS.crowds.kneeling, text: "1915年12月12日，袁世凯正式宣布接受帝位，定明年为“洪宪元年”。丹墀之下百官跪伏，筹备多时的皇冠终于落定。" },
      { type: "dialogue", speaker: "yuan_keding", side: "left", left: "yuan_keding", enterLeft: true, text: "臣等恭贺陛下正位九五！自今日起，民国党争一扫而空，天下重归一家一统！" },
      { type: "dialogue", speaker: "yuan_robe", side: "right", text: "穿上龙袍只是第一步。国库还空着，五国公使还没松口，南京的冯国璋和北京的段祺瑞更是一个都没来贺喜。" },
      { type: "dialogue", speaker: "yang_du", side: "left", left: "yang_du", text: "只要中央大位已定，观望的北洋旧部与各省督军权衡利弊，终究只能低头认这个新朝。" },
      { type: "dialogue", speaker: "officials", side: "center", flag: ASSETS.flags.dragon, flagAnim: "flag-rising", sfx: "salute", text: "万岁！万岁！万万岁！" },
      { type: "narration", crowd: ASSETS.crowds.soldiers, text: "礼炮齐鸣，洪宪龙旗升上宫城。然而大殿两侧的几名北洋实权将领始终僵立不跪——他们心里清楚，皇帝的江山，还得靠他们的兵去守。" }
    ]
  },

  ch3_yunnan: {
    meta: { date: "1915年12月25日　北京", tag: "史实节点" },
    bg: ASSETS.bgs.palace,
    steps: [
      {
        type: "document",
        docBg: ASSETS.docs.telegram,
        kicker: "昆明十万火急通电",
        title: "云南宣布独立 · 护国军起兵讨袁",
        body: "蔡锷、唐继尧通电全国：袁氏背弃民国誓词，毁弃约法，帝制自为。滇省即日独立，组护国军北上讨贼，誓复共和！",
        footer: "1915年12月25日 · 云南都督府"
      },
      { type: "voiceover", speaker: "cai_e", voiceChar: "cai_e", text: "辛亥流血换来的共和固然千疮百孔，但绝不容许倒退回一人一姓的皇权！帝制一日不除，护国军一日不退！" },
      { type: "dialogue", speaker: "yuan_robe", side: "right", right: "yuan_robe", rightEmotion: "angry", sfx: "telegraph", text: "称帝才十三天，蔡锷就敢在昆明扯旗反我！传令段祺瑞立刻挂帅南征，把护国军掐死在云南！" },
      { type: "dialogue", speaker: "duan_qirui", side: "left", left: "duan_qirui", enterLeft: true, text: "臣旧疾复发，恐难胜任征南统帅。况且陆军部刚核算过：国库现银只够前线开拔六周，川南山地无路无粮，大军根本展不开。" },
      { type: "dialogue", speaker: "yuan_robe", side: "right", text: "你不是有病，你是嫌朕改了帝制，断了你段芝泉将来做大总统的念想！" },
      { type: "dialogue", speaker: "feng_guozhang", side: "left", left: "feng_guozhang", enterLeft: true, text: "陛下明鉴。并非北洋旧部不念旧恩，只是底下官兵都在问：这一仗拼光了家底，打赢了是袁家的江山，打输了各师连防区都没了。" },
      { type: "dialogue", speaker: "feng_guozhang", side: "left", text: "更何况贵州、广西、广东的督军表面按兵不动，实则都在等——看北京拿不拿得出军饷，能不能一战压住昆明。" },
      { type: "dialogue", speaker: "yuan_keding", side: "left", left: "yuan_keding", text: "父亲！老将们推三阻四，我们自己调近畿北洋军打！或者立刻办登极大典、向洋人借大款，总有一条路能压垮云南！" },
      { type: "dialogue", speaker: "yuan_robe", side: "right", prop: ASSETS.props.military_map, text: "想立万世皇基，手里的枪杆要讲价钱，外头的洋人要看筹码，南边的各省要看风向……事已至此，先从哪一头破局？" },
      {
        type: "choice",
        question: "云南起兵、北洋老将推诿，优先采取哪条破局之策？",
        options: [
          { label: "绕开元老直接调军入川，以雷霆武力压服全国", next: "branch_a_1" },
          { label: "抢办元旦登极大典与立宪诏书，以法统瓦解讨袁", next: "branch_b_1" },
          { label: "急赴使馆区洽谈外债，靠列强银元与承认稳住军心", next: "branch_c_1" }
        ]
      }
    ]
  },

  // ================= 分支A：武力强压路线 =================
  branch_a_1: {
    meta: { date: "1916年1月7日　北京军政会议厅", tag: "架空推演" },
    bg: ASSETS.bgs.conference,
    prop: ASSETS.props.military_map,
    steps: [
      { type: "dialogue", speaker: "duan_qirui", side: "left", left: "duan_qirui", right: "yuan_robe", text: "先头部队虽已入川，但后续三个师停在汉口与保定不走。师长们回电只有一句话：不见三个月双饷，兵发不出营门。" },
      { type: "dialogue", speaker: "yuan_keding", side: "left", left: "yuan_keding", text: "临阵索饷形同兵谏！杀两个带头拖延的旅长，看谁还敢停在铁路上观望！" },
      { type: "dialogue", speaker: "feng_guozhang", side: "left", left: "feng_guozhang", text: "杀军官容易，可前线手握真枪实弹。逼急了他们通电倒向护国军，长江防线一夜就会塌掉。" },
      { type: "dialogue", speaker: "yuan_robe", side: "right", text: "当初民国国会调不动一兵一卒，如今朕穿了龙袍，难道也指挥不动自己练出来的北洋军？必须逼他们立刻开拔！" },
      {
        type: "choice",
        question: "前线将领拥兵索饷、迟迟不前，用什么手段逼北洋军出战？",
        options: [
          { label: "阵前处决迟延军官，派督战队以军法强压进军", next: "branch_a_fb1" },
          { label: "悬赏十万现洋与世袭公爵，重利驱使各师抢功", next: "branch_a_fb2" },
          { label: "准许各师就地截留地方厘金税款，换取立即南攻", next: "branch_a_fb3" }
        ]
      }
    ]
  },

  branch_a_fb1: {
    meta: { date: "1916年1月中旬　北京", tag: "架空推演" },
    bg: ASSETS.bgs.conference,
    next: "branch_a_2",
    steps: [
      { type: "narration", left: "feng_guozhang", right: "yuan_robe", text: "一名借故滞留的旅长被就地正法，三支北洋师被迫登车入川。但各师暗中串联自保，约定绝不替朝廷打硬仗拼消耗。" },
      { type: "dialogue", speaker: "feng_guozhang", side: "left", text: "兵是开进四川了，可将领们人人自危。今日他们怕皇上的执法队，明日就会琢磨怎么先捆住北京的手脚。" }
    ]
  },

  branch_a_fb2: {
    meta: { date: "1916年1月中旬　北京", tag: "架空推演" },
    bg: ASSETS.bgs.conference,
    next: "branch_a_2",
    steps: [
      { type: "narration", left: "feng_guozhang", right: "yuan_robe", text: "封爵悬赏令一下，前线各部争抢平坦大道，却把侧翼险地推给友军，虚报兵额冒领赏银之风席卷军营。" },
      { type: "dialogue", speaker: "feng_guozhang", side: "left", text: "银子砸下去，行军确实快了；可每个师长都把主力留在后头保存实力，谁也不肯真拿老本去啃蔡锷的硬骨头。" }
    ]
  },

  branch_a_fb3: {
    meta: { date: "1916年1月中旬　北京", tag: "架空推演" },
    bg: ASSETS.bgs.conference,
    next: "branch_a_2",
    steps: [
      { type: "narration", left: "feng_guozhang", right: "yuan_robe", text: "各军获准就地筹饷后迅速开拔，沿途强征商税厘金，川鄂商民怨声载道，地方财权彻底脱离北京财政部掌控。" },
      { type: "dialogue", speaker: "feng_guozhang", side: "left", text: "陛下本想借称帝收回各省兵财两权，如今为了催兵南下，反倒亲手教会了各师长怎么割据一方、自收自支。" }
    ]
  },

  branch_a_2: {
    meta: { date: "1916年1月29日—2月18日　川南至汉口", tag: "架空推演" },
    bg: ASSETS.bgs.battlefield,
    tint: "smoke",
    steps: [
      { type: "narration", sfx: "gunfire", crowd: ASSETS.crowds.soldiers, text: "一月底，北洋军凭重炮优势攻克泸州外围阵地。然而蔡锷率护国军退入川南崇山打起持久消耗战，北洋军死伤骤增、粮弹见底。" },
      { type: "dialogue", speaker: "cai_e", side: "left", left: "cai_e", enterLeft: true, text: "袁世凯以为攻下一两座城就能压服天下。他每多打一天，国库就多空一分，北洋将领就越看清这顶皇冠是个填不满的无底洞！" },
      {
        type: "document",
        docBg: ASSETS.docs.telegram,
        kicker: "汉口行营急电",
        title: "黔桂接连异动 · 北洋五将军联名请停战",
        body: "贵州宣布独立，广西拒绝供粮；前线北洋各师伤亡过半而后续军饷断绝，长江沿线五位北洋督军联名致电，要求停战议和、重议国体。",
        footer: "1916年2月18日 · 汉口前线行营"
      },
      { type: "dialogue", speaker: "yuan_tired", side: "right", bg: ASSETS.bgs.hankou, tint: "", left: "duan_qirui", right: "yuan_tired", sfx: "telegraph", text: "朕亲自坐镇汉口督战，他们竟敢联名发电阻兵！想靠枪杆立起皇朝，到头来最先拆台的竟是朕自己的北洋将领！" },
      { type: "dialogue", speaker: "duan_qirui", side: "left", text: "国库已空，各省督军都不愿再替洪宪流血。陛下若还想挽回危局，只剩最后一次决断。" },
      {
        type: "choice",
        question: "前线断饷、北洋各师联名拒战，最后一步如何抉择？",
        options: [
          { label: "抽空京畿禁卫军南下督战，强令三路总攻", next: "ending_1" },
          { label: "扣押观望将领在京家眷，以军法逼各师死战", next: "ending_1" },
          { label: "前线停火，在京赶办登极朝贺与颁宪挽回名分", next: "ending_2" },
          { label: "宣布取消帝制，恢复《临时约法》与国会共和", next: "ending_4" }
        ]
      }
    ]
  },

  // ================= 分支B：立宪与仪式路线 =================
  branch_b_1: {
    meta: { date: "1916年1月1日　北京大殿", tag: "架空推演" },
    bg: ASSETS.bgs.palace,
    steps: [
      { type: "dialogue", speaker: "yuan_robe", side: "right", left: "yang_du", right: "yuan_robe", text: "南方拿‘护国共和’当旗号，朕就要在京城摆出堂堂正正的‘君主立宪’新朝气象，把中间派和士绅商界全拉过来！" },
      { type: "dialogue", speaker: "yang_du", side: "left", text: "正该如此！只要元旦大典万民朝贺、再颁一道立宪诏书，天下人看见新朝既有皇权秩序、又有宪政规矩，蔡锷便师出无名。" },
      { type: "dialogue", speaker: "xu_shichang", side: "left", left: "xu_shichang", text: "可实际筹办起来处处掣肘：各国公使推脱不肯出席，京师自愿报名参拜的商民不足两万，各省督军更是只发贺电、不解分文皇室经费。" },
      { type: "dialogue", speaker: "yuan_keding", side: "left", left: "yuan_keding", text: "人不够就调军警、学生和商号伙计补齐十万！外国记者的摄影机已经架在正阳门外，场面绝不能冷清！" },
      { type: "dialogue", speaker: "yuan_robe", side: "right", text: "光有跪拜的场面还不够，得给天下各省开出一张能让他们闭嘴的价码。" },
      {
        type: "choice",
        question: "为瓦解护国军号召，开国诏书向全国开出什么政治承诺？",
        options: [
          { label: "承诺三年内颁布君主宪法，召集新议会限制皇权", next: "branch_b_fb1" },
          { label: "颁布洪宪大赦与减税诏，唯独严惩反帝制党人", next: "branch_b_fb2" },
          { label: "册封各省督军世袭爵位，承认其地方兵财自治权", next: "branch_b_fb3" }
        ]
      }
    ]
  },

  branch_b_fb1: {
    meta: { date: "1916年1月中旬　北京", tag: "架空推演" },
    bg: ASSETS.bgs.palace,
    next: "branch_b_2",
    steps: [
      { type: "voiceover", speaker: "liang_qichao", voiceChar: "liang_qichao", text: "亲手撕毁《临时约法》之人，今日披上龙袍又许诺三年立宪——天下岂有自己立宪限制自己专制之皇帝？" },
      { type: "dialogue", speaker: "xu_shichang", side: "left", left: "xu_shichang", right: "yuan_robe", text: "诏书发往各省，立宪派士绅无一人响应入京，上海银行界依旧拒收洪宪公债。" }
    ]
  },

  branch_b_fb2: {
    meta: { date: "1916年1月中旬　北京", tag: "架空推演" },
    bg: ASSETS.bgs.palace,
    next: "branch_b_2",
    steps: [
      { type: "narration", left: "xu_shichang", right: "yuan_robe", text: "大赦令放出普通囚犯，军警却在京津大肆搜捕议论国体的师生与报人，连温和士绅也开始闭门谢客。" },
      { type: "dialogue", speaker: "xu_shichang", side: "left", text: "减税只是空文，地方军饷摊派却翻了一倍。百姓没记住皇恩，只记住了洪宪元年比民国还要苛重。" }
    ]
  },

  branch_b_fb3: {
    meta: { date: "1916年1月中旬　北京", tag: "架空推演" },
    bg: ASSETS.bgs.palace,
    next: "branch_b_2",
    steps: [
      { type: "narration", left: "xu_shichang", right: "yuan_robe", text: "各省督军欣然收下侯伯爵位与自治特权，随即将本省税款悉数扣留，对出兵讨伐云南之事却依旧一兵不发。" },
      { type: "dialogue", speaker: "xu_shichang", side: "left", text: "他们收了皇上的爵位，却发现只要云南还在反抗，各省就能拿‘保境安民’向北京要更多的权。" }
    ]
  },

  branch_b_2: {
    meta: { date: "1916年2月　北京正阳门至居仁堂", tag: "架空推演" },
    bg: ASSETS.bgs.square,
    flag: ASSETS.flags.dragon,
    crowd: ASSETS.crowds.common,
    steps: [
      { type: "narration", prop: ASSETS.props.film_reel, text: "北京街头挂满洪宪龙旗，军警驱赶商号与学生排练万民朝贺；然而上海商界仍坚持书写“民国五年”，洪宪纸币在市面一再折价。" },
      { type: "dialogue", speaker: "yuan_tired", side: "right", bg: ASSETS.bgs.jurentang, bgClass: "night-filter", prop: ASSETS.docs.petition, left: "xu_shichang", right: "yuan_tired", text: "朕本想靠皇权与立宪名分把一盘散沙捏成铁板，可公文改了洪宪，银元、商号、督军却没有一个听指挥！" },
      { type: "dialogue", speaker: "xu_shichang", side: "left", text: "贵州、广西已在联络独立，北洋将领也在看明日朝贺的笑话。陛下，这场大典办还是不办，到了摊牌的时候了。" },
      {
        type: "choice",
        question: "各省抵制洪宪纪年、西南连省异动，明日如何收场？",
        options: [
          { label: "强征军警学生凑足十万人，如期完成正阳门朝贺", next: "ending_2" },
          { label: "发铜元雇人观礼，向全国放映登极胶片力证天命", next: "ending_2" },
          { label: "停办大典，严令北洋大军立即南下武力讨伐", next: "ending_1" },
          { label: "宣布取消帝制，恢复《临时约法》与国会共和", next: "ending_4" }
        ]
      }
    ]
  },

  // ================= 分支C：外交外债路线 =================
  branch_c_1: {
    meta: { date: "1916年1月5日　北京使馆区", tag: "架空推演" },
    bg: ASSETS.bgs.diplomatic,
    prop: ASSETS.docs.loan_contract,
    steps: [
      { type: "dialogue", speaker: "yuan_robe", side: "right", left: "paul_reinsch", enterLeft: true, right: "yuan_robe", text: "民国四年党争不断，条约与外债屡受拖延。如今朕建立洪宪新朝、大权统一，正是各国银行团最需要的稳定政府。" },
      { type: "dialogue", speaker: "paul_reinsch", side: "left", text: "各国公使看重的确是稳定。但云南已经起兵，北洋将领态度暧昧——在形势明朗之前，承认中华帝国是一笔高风险买卖。" },
      { type: "dialogue", speaker: "yuan_robe", side: "right", text: "只要五国银行团立刻放款两千万银元并承认新朝，北洋各师见军饷充足、洋人背书，三个月内朕就能平定西南！" },
      { type: "dialogue", speaker: "paul_reinsch", side: "left", text: "高风险需要高抵押。旧海关与盐税早已押满，贵国还能拿出什么新筹码，让外国银行愿意替这顶皇冠买单？" },
      {
        type: "document",
        docBg: ASSETS.docs.gov_doc,
        kicker: "财政部绝密呈文",
        title: "国库现银枯竭预警",
        body: "各省协饷断绝，国库现银仅足支应前线四旬。若无外债立即注入，北洋前线各师随时可能停饷哗变。",
        footer: "1916年1月 · 北京财政部"
      },
      {
        type: "choice",
        question: "国库见底、列强趁火打劫，拿什么条件换取紧急贷款与承认？",
        options: [
          { label: "质押全部盐税余款，准许外国稽核员监管财政部", next: "branch_c_fb1" },
          { label: "秘许川汉与粤汉路矿优先经营权，换取立即放款", next: "branch_c_fb2" },
          { label: "拒绝出让新权益，以停付旧债利息逼列强承认", next: "branch_c_fb3" }
        ]
      }
    ]
  },

  branch_c_fb1: {
    meta: { date: "1916年1月中旬　北京", tag: "架空推演" },
    bg: ASSETS.bgs.diplomatic,
    next: "branch_c_2",
    steps: [
      { type: "narration", left: "paul_reinsch", right: "yuan_robe", text: "首批应急垫款到账，外国稽核员随即进驻财政署卡死每笔支出，连京官俸禄都须经洋人签字核准。" },
      { type: "dialogue", speaker: "paul_reinsch", side: "left", text: "这笔钱只够贵军撑过初春。若三个月内打不下云南，银行团随时会冻结余款。" }
    ]
  },

  branch_c_fb2: {
    meta: { date: "1916年1月中旬　北京", tag: "架空推演" },
    bg: ASSETS.bgs.diplomatic,
    next: "branch_c_2",
    steps: [
      { type: "narration", left: "xu_shichang", right: "yuan_robe", text: "多条干线铁路与矿山优先权被写入秘密备忘录以换取军饷垫款，消息却很快从使馆译员口中走漏。" },
      { type: "dialogue", speaker: "xu_shichang", side: "left", text: "当年清廷就是因川汉路权激起保路风潮而亡；如今为保洪宪再押路矿，无异于抱薪救火。" }
    ]
  },

  branch_c_fb3: {
    meta: { date: "1916年1月中旬　北京", tag: "架空推演" },
    bg: ASSETS.bgs.diplomatic,
    next: "branch_c_2",
    steps: [
      { type: "narration", left: "paul_reinsch", right: "yuan_robe", text: "列强公使团随即联合施压，直接扣留关税盐税余款抵充旧债，并向北京发出劝告暂缓帝制的正式照会。" },
      { type: "dialogue", speaker: "paul_reinsch", side: "left", text: "没有足够担保，没有任何一国政府会替一个连国内督军都压不住的新皇朝冒险。" }
    ]
  },

  branch_c_2: {
    meta: { date: "1916年1月26日—2月中旬　上海至北京", tag: "架空推演" },
    bg: ASSETS.bgs.diplomatic,
    steps: [
      {
        type: "document",
        docBg: ASSETS.docs.newspaper,
        kicker: "上海报界头版号外",
        title: "洪宪朝廷秘密借款押权备忘录曝光",
        body: "北京在东交民巷洽谈紧急军费借款的密件见报，全国商会、学界与各省督军哗然，“反帝制、保主权”口号席卷南北。",
        footer: "1916年1月26日 · 上海公共租界"
      },
      { type: "voiceover", speaker: "liang_qichao", voiceChar: "liang_qichao", text: "昔日托言强国定乱而欲称帝，今日竟为保一顶皇冠而私押国脉！国体之争，至此已成亡国主权之争！" },
      { type: "dialogue", speaker: "paul_reinsch", side: "left", left: "paul_reinsch", right: "yuan_tired", text: "国内风潮太盛，银行团要求追加长期租借地担保才肯拨付尾款；否则各国将转而保持中立。" },
      { type: "dialogue", speaker: "yuan_tired", side: "right", text: "不签，前线明日断饷；签了，天下人骂朕卖国求荣！在这半殖民地的棋盘上，连当皇帝都要看洋人账房的脸色！" },
      {
        type: "choice",
        question: "密约曝光、列强追加苛刻条件，最后关头如何决断？",
        options: [
          { label: "咬牙签下租借协议，换取正式承认与救命军饷", next: "ending_3" },
          { label: "加押海关余款，恳请列强公使团出面压制西南", next: "ending_3" },
          { label: "断绝谈判，严令前线北洋军不惜代价决一死战", next: "ending_1" },
          { label: "废止密约、取消帝制，恢复《临时约法》重归共和", next: "ending_4" }
        ]
      }
    ]
  },

  // ================= 结局一：武力复辟破产 =================
  ending_1: {
    meta: { date: "1916年3月9日　汉口行营", tag: "推演结局" },
    bg: ASSETS.bgs.hankou,
    bgClass: "gloomy-filter",
    steps: [
      { type: "narration", sfx: "telegraph", text: "总攻严令发往前线，换来的却不是捷报，而是一封接一封按兵不动的通电。" },
      { type: "dialogue", speaker: "duan_qirui", side: "left", left: "duan_qirui", right: "yuan_tired", text: "前线第三师、第七师自行与护国军停火休整；调往南下的禁卫军军列，刚刚在保定被扣下了。" },
      { type: "dialogue", speaker: "yuan_tired", side: "right", rightEmotion: "angry", text: "反了！全反了！北洋六镇是朕一手练出来的兵，没有朕哪有他们的今天！" },
      { type: "dialogue", speaker: "feng_guozhang", side: "left", left: "feng_guozhang", enterLeft: true, text: "正因为北洋是大家伙儿的本钱，各省弟兄才不能陪着洪宪一块儿赔光。南京与长江五督军已联名通电，请陛下即日取消帝制。" },
      { type: "dialogue", speaker: "yuan_tired", side: "right", rightEmotion: "defeated", text: "朕没有输给蔡锷的几千滇军……朕是输给了自己手底下这帮只认地盘、不认皇位的北洋军阀！" },
      { type: "narration", crowd: ASSETS.crowds.soldiers, flag: ASSETS.flags.dragon, flagAnim: "flag-lowering", text: "行营辕门外，士兵默默扯下洪宪龙旗。依靠旧军阀武力强推帝制的迷梦，在枪杆的倒戈中彻底崩塌。" },
      { type: "narration", prop: ASSETS.props.crown, propAnim: "prop-sinking", text: "铁铸的皇冠沉入滚滚江水，无人打捞。" },
      { type: "ending", title: "铁皇冠沉没", text: "你想靠枪杆铸就万世皇权，却发现军阀的枪杆只认利益，从不效忠一家一姓的皇冠。" }
    ]
  },

  // ================= 结局二：君宪与民意包装破产 =================
  ending_2: {
    meta: { date: "1916年3月17日　北京居仁堂", tag: "推演结局" },
    bg: ASSETS.bgs.jurentang,
    bgClass: "gloomy-filter",
    steps: [
      { type: "narration", prop: ASSETS.docs.ballot, text: "登极朝贺与立宪诏书按期颁布了，正阳门前凑齐了十万跪拜队列，可紧接着便是全国性的摊牌抵制。" },
      {
        type: "document",
        docBg: ASSETS.docs.newspaper,
        kicker: "中外报刊齐发",
        title: "朝贺铜元凭条曝光 · 各省废除洪宪纪年",
        body: "外媒刊出军警发放铜元雇人跪拜的凭条与照片；津沪银行一律拒收洪宪公文，粤、桂、黔、浙连省通电脱离北京。",
        footer: "1916年3月17日"
      },
      { type: "voiceover", speaker: "liang_qichao", voiceChar: "liang_qichao", text: "辛亥之后，皇权天授之神话既破，任凭多少票册、宪草与彩牌楼，也糊不出一个真皇帝！" },
      { type: "dialogue", speaker: "yang_du", side: "left", left: "yang_du", right: "yuan_tired", text: "投票、劝进、立宪诏书……明明每一道程序都办得滴水不漏……" },
      { type: "dialogue", speaker: "yuan_tired", side: "right", rightEmotion: "defeated", text: "程序越整齐，越让人看清全是假的！朕能下令印洪宪年号、挂洪宪龙旗，却变不出一两军饷，更命令不了天下人真信！" },
      { type: "narration", prop: ASSETS.props.film_reel, propAnim: "prop-sinking", text: "袁世凯下令将成箱的“万民请愿册”与朝贺胶片付之一炬，纸糊的天命在火光中化为灰烬。" },
      { type: "ending", title: "纸做的天命", text: "你试图用君主立宪与操控投票给皇权披上合法外衣，却在觉醒的时代潮流面前输得精光。" }
    ]
  },

  // ================= 结局三：倚靠列强外债破产 =================
  ending_3: {
    meta: { date: "1916年3月21日　北京外交谈判室", tag: "推演结局" },
    bg: ASSETS.bgs.diplomatic,
    bgClass: "gloomy-filter",
    steps: [
      { type: "narration", prop: ASSETS.docs.loan_contract, text: "苛刻的抵押协议签字画押后，第一份外国承认照会终于送进北京。然而不到二十四小时，国内八省以“反帝保国”同时宣布独立。" },
      { type: "dialogue", speaker: "paul_reinsch", side: "left", left: "paul_reinsch", right: "yuan_tired", text: "很遗憾，鉴于北京政府已失去对南方与长江口岸的实际控制，银行团决定即刻冻结剩余全部贷款。" },
      { type: "dialogue", speaker: "yuan_tired", side: "right", rightEmotion: "angry", text: "字据墨迹未干！朕把盐税和路矿都押给了你们，你们现在说停就停？！" },
      { type: "dialogue", speaker: "paul_reinsch", side: "left", text: "外交承认买的是秩序，不是替您打内战。现在各国公使已经在和南京、昆明的实力派接触，商讨由新政府承接这笔旧债了。" },
      { type: "dialogue", speaker: "xu_shichang", side: "left", left: "xu_shichang", text: "对内丢尽了人心，对外也没买来靠山。列强要的从来不是哪位皇帝，而是一个能替他们收债的账房。" },
      { type: "dialogue", speaker: "yuan_tired", side: "right", rightEmotion: "defeated", text: "拿国脉去换洋人的银元保皇位……结果皇位没保住，账单却留在了中国头上！" },
      { type: "ending", title: "金皇冠的账单", text: "你指望靠列强外债与承认续命，却只换来主权沦丧、众叛亲离，连洋人也随时将你抛弃。" }
    ]
  },

  // ================= 结局四：退回旧式共和同样失败（军阀割据） =================
  ending_4: {
    meta: { date: "1916年3月—6月　北京", tag: "推演结局" },
    bg: ASSETS.bgs.warlord_beijing,
    steps: [
      { type: "narration", flag: ASSETS.flags.five_color, flagAnim: "flag-rising", text: "袁世凯脱下龙袍、换回大总统常服，正式颁令撤销洪宪帝制，宣布恢复“中华民国”年号、重开国会并发还《临时约法》。" },
      { type: "dialogue", speaker: "yuan_normal", side: "right", left: "xu_shichang", right: "yuan_normal", prop: ASSETS.props.torn_constitution, text: "皇冠朕摘了，《临时约法》和责任内阁也还给他们了。既然天下人都要共和，现在总该罢兵听命了吧？" },
      { type: "dialogue", speaker: "duan_qirui", side: "left", left: "duan_qirui", enterLeft: true, text: "帝制虽除，兵不能散。国务院与陆军部须由我全权组阁，北洋各师现有防区与军费一概不得更动，否则前线将士绝不答应。" },
      { type: "dialogue", speaker: "feng_guozhang", side: "left", left: "feng_guozhang", enterLeft: true, text: "长江各省督军也有言在先：苏、赣、鄂赋税今后留归本省养兵，北京国会发出的政令，须经各省督军联署方可执行。" },
      { type: "voiceover", speaker: "cai_e", voiceChar: "cai_e", text: "我们流血拼掉了洪宪皇冠，可南北各省的督军们，已经在打着‘共和自治’的旗号瓜分地盘了……" },
      { type: "dialogue", speaker: "xu_shichang", side: "left", left: "xu_shichang", prop: ASSETS.props.warlord_map, text: "您看这张地图：直系、皖系、奉系、滇系、桂系……国会成了军阀买票争权的戏台，约法成了谁枪多谁说了算的废纸。" },
      { type: "dialogue", speaker: "yuan_normal", side: "right", rightEmotion: "defeated", text: "当皇帝，压不住这帮骄兵悍将；退回共和，也不过是把一个人的朝廷，拆成了十几路督军的私产！" },
      { type: "narration", crowd: ASSETS.crowds.soldiers, sfx: "gunfire", text: "不久袁世凯在绝望中病逝。北京街头五色旗虽在，沙袋、铁丝网与各系军旗却将民国割得支离破碎——帝制死了，资产阶级共和国方案同样在军阀混战中归于破产。" },
      { type: "ending", title: "五色旗下的割据", text: "你退回了共和与约法，却只换来军阀混战的空壳民国——旧的社会与军政根基未变，换回共和招牌依然救不了中国。" }
    ]
  }
};

window.HONGXIAN_DATA = {
  ASSETS,
  CHARACTER_NAMES,
  CURTAIN_CAST,
  SUMMARY_ITEMS,
  ALL_ENDINGS_OVERVIEW,
  NODES
};
})();
