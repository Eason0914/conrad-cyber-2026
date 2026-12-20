/* ==========================================================================
   NextTurn Studio — Bilingual Dictionary (EN / ZH)
   Grounded directly in the Conrad Challenge 2026-27 project brief & Lean Canvas
   ========================================================================== */

export type Lang = 'en' | 'zh';
export type CanvasCategory = 'core' | 'market' | 'ops';

export interface CanvasItem {
  q: string;
  cat: CanvasCategory;
  catLabel: string;
  title: string;
  text: string;
}

export interface TranslationTree {
  meta: { title: string };
  a11y: { skip: string };
  brand: { sub: string };
  nav: {
    problem: string;
    walkthrough: string;
    safety: string;
    validation: string;
    canvas: string;
  };
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    lead: string;
    ctaPrimary: string;
    ctaSecondary: string;
    fact1Label: string;
    fact1Value: string;
    fact2Label: string;
    fact2Value: string;
    fact3Label: string;
    fact3Value: string;
    sketchTagA: string;
    sketchTagB: string;
    captionTitle: string;
    captionSub: string;
  };
  audio: {
    waterShort: string;
    doorbellShort: string;
    breezeShort: string;
  };
  problem: {
    kicker: string;
    title: string;
    intro: string;
    card1Title: string;
    card1Body: string;
    card2Title: string;
    card2Body: string;
    timelineTitle: string;
    timelineSub: string;
    day1: string;
    step1Title: string;
    step1Desc: string;
    day2: string;
    step2Title: string;
    step2Desc: string;
    day3: string;
    step3Title: string;
    step3Desc: string;
    day4: string;
    step4Title: string;
    step4Desc: string;
    hypothesisLabel: string;
    hypothesisText: string;
  };
  walkthrough: {
    kicker: string;
    title: string;
    intro: string;
    tab1: string;
    tab2: string;
    tab3: string;
    tab4: string;
    step1OpenBadge: string;
    step1Prompt: string;
    step1AudioBtn: string;
    step1LayerTag: string;
    step1Role: string;
    step1Title: string;
    step1Desc: string;
    step1Point1Title: string;
    step1Point1Body: string;
    step1Point2Title: string;
    step1Point2Body: string;
    step1Point3Title: string;
    step1Point3Body: string;
    nextTo2: string;
    prev: string;
    nextTo3: string;
    nextTo4: string;
    nextToTech: string;
    lobbySortLabel: string;
    sortSmart: string;
    sortTime: string;
    lobbyViewerLabel: string;
    viewerB: string;
    viewerC: string;
    lobbyPrivacyNote: string;
    step2RoleB: string;
    step2RoleC: string;
    step2Title: string;
    step2Desc: string;
    step2Point1Title: string;
    step2Point1Body: string;
    step2Point2Title: string;
    step2Point2Body: string;
    step2Point3Title: string;
    step2Point3Body: string;
    lobbyBridgeTitle: string;
    lobbyBridgePrompt: string;
    lobbyBridgeSmartReason: string;
    lobbyBridgeTimeReason: string;
    lobbyBridgeStatusB: string;
    lobbyBridgeStatusC: string;
    lobbyParkTitle: string;
    lobbyParkPrompt: string;
    lobbyParkSmartReason: string;
    lobbyParkTimeReason: string;
    lobbyParkStatusOpen: string;
    step3PinB: string;
    step3PinA: string;
    modeLayerA: string;
    modeHighlightB: string;
    modeReplay: string;
    step3Role: string;
    step3Title: string;
    step3Desc: string;
    reactionPrompt: string;
    react1: string;
    react2: string;
    react3: string;
    react4: string;
    reactIdle: string;
    reactReply: Record<'sparkle' | 'sound' | 'warm' | 'stroke', string>;
    optAName: string;
    optBName: string;
    optQuestion: string;
    optYes: string;
    optNo: string;
    optUnlockedTag: string;
    optUnlockedTitle: string;
    optUnlockedDesc: string;
    optClosedTag: string;
    optClosedTitle: string;
    optClosedDesc: string;
    step4Role: string;
    step4Title: string;
    step4Desc: string;
    step4Point1Title: string;
    step4Point1Body: string;
    step4Point2Title: string;
    step4Point2Body: string;
  };
  safety: {
    kicker: string;
    title: string;
    intro: string;
    pillar1Title: string;
    pillar1Body: string;
    pillar2Title: string;
    pillar2Body: string;
    pillar3Title: string;
    pillar3Body: string;
    tableTitle: string;
    tableSub: string;
    colDimension: string;
    colChild: string;
    colStaff: string;
    row1Dim: string;
    row1Child: string;
    row1Staff: string;
    row2Dim: string;
    row2Child: string;
    row2Staff: string;
    row3Dim: string;
    row3Child: string;
    row3Staff: string;
    row4Dim: string;
    row4Child: string;
    row4Staff: string;
  };
  compare: {
    kicker: string;
    title: string;
    intro: string;
    colTool: string;
    colAsync: string;
    colLayer: string;
    colOptIn: string;
    colOffline: string;
    row1Name: string;
    row1C1: string;
    row1C2: string;
    row1C3: string;
    row1C4: string;
    row2C1: string;
    row2C2: string;
    row2C3: string;
    row2C4: string;
    row3C1: string;
    row3C2: string;
    row3C3: string;
    row3C4: string;
    row4C1: string;
    row4C2: string;
    row4C3: string;
    row4C4: string;
    row5C1: string;
    row5C2: string;
    row5C3: string;
    row5C4: string;
    refLabel: string;
    ref1: string;
    ref2: string;
  };
  validation: {
    kicker: string;
    title: string;
    intro: string;
    roadmapHeading: string;
    p1Tag: string;
    p1Title: string;
    p1Body: string;
    p2Tag: string;
    p2Title: string;
    p2Body: string;
    p3Tag: string;
    p3Title: string;
    p3Body: string;
    modelHeading: string;
    m1Title: string;
    m1Body: string;
    m2Title: string;
    m2Body: string;
    m3Title: string;
    cost1: string;
    cost2: string;
    cost3: string;
    cost4: string;
  };
  canvas: {
    kicker: string;
    title: string;
    intro: string;
    filterAll: string;
    filterCore: string;
    filterMarket: string;
    filterOps: string;
    addInfoLabel: string;
    addInfoText: string;
    items: CanvasItem[];
  };
  footer: {
    workingTitle: string;
    tagline: string;
    meta: string;
    note: string;
  };
}

export const I18N: Record<Lang, TranslationTree> = {
  zh: {
    meta: {
      title: 'NextTurn Studio — 从一幅画开始，认识下一个伙伴 | Conrad Challenge 2026–27',
    },
    a11y: {
      skip: '跳至正文内容',
    },
    brand: {
      sub: '上海随迁儿童同伴关系项目',
    },
    nav: {
      problem: '背景痛点',
      walkthrough: '接力演示',
      safety: '技术与安全',
      validation: '验证与模式',
      canvas: '精益画布',
    },
    hero: {
      eyebrow: 'Conrad Challenge China 2026–27 · 网络技术与安全赛道',
      titleLine1: '从一幅画开始，',
      titleLine2: '认识下一个伙伴',
      lead: '面向参加上海社区中心课后活动的小学低年级随迁儿童。即使到场日期错开，两个原本不熟悉的孩子也能通过一次安全的图画与声音接力开启互动，再由双方自主决定是否继续认识对方。',
      ctaPrimary: '体验四步接力演示',
      ctaSecondary: '阅读精益画布 (Lean Canvas)',
      fact1Label: '服务对象',
      fact1Value: '上海社区中心 · 小学低年级随迁儿童',
      fact2Label: '项目缘起',
      fact2Value: '铺路石 (Stepping Stones) 志愿服务观察',
      fact3Label: '核心机制',
      fact3Value: '错峰推荐 · 分层图音 · 双向同意',
      sketchTagA: '图层 A · 桥与水声',
      sketchTagB: '图层 B · 街角小店与门铃',
      captionTitle: '示例主题：「给我们的街道配声音」',
      captionSub: '两位错峰到场的孩子在同一画布上分两次接力完成',
    },
    audio: {
      waterShort: '水声',
      doorbellShort: '门铃声',
      breezeShort: '微风声',
    },
    problem: {
      kicker: '01 · 项目背景与真实痛点',
      title: '当孩子想交朋友，却总在社区中心擦肩而过',
      intro: '项目源自团队成员在上海公益组织「铺路石（Stepping Stones）」的志愿服务经历。在社区课后活动空间里，我们观察到两道看似细小、却反复阻断同伴关系的门槛。',
      card1Title: '初到中心，不知如何开口加入',
      card1Body: '随迁儿童第一次走进社区活动室时，往往看到别的孩子已经成群玩在一起。没有自然的共同任务作为桥梁，低年级孩子很难主动破冰、加入陌生群体。',
      card2Title: '到场日期错开，刚打过招呼就断联',
      card2Body: '即使两个孩子某天打过招呼，下次也可能因为家庭照护安排不同而错峰到场——例如 A 周六来、B 周四来。缺乏跨日衔接机制，刚刚萌芽的好感很快消散。',
      timelineTitle: '错峰到场，怎样变成一次作品接力？',
      timelineSub: '不必同一天出现在活动室，也能在下一个来访日收到彼此的回应。',
      day1: '周二 · 孩子 A 到场',
      step1Title: '画出开头并发布',
      step1Desc: '画一座桥，配水声，留任务卡进入小组大厅。',
      day2: '周四 · 孩子 B 到场',
      step2Title: '推荐命中并续作',
      step2Desc: '系统优先推荐给周四来的 B；画小店、加门铃并回传。',
      day3: '周六 · 孩子 A 返回',
      step3Title: '点开新增图层并回应',
      step3Desc: '单独试听门铃声、高亮看小店，发图标回应并决定是否继续。',
      day4: '后续同场 · 线下衔接',
      step4Title: '从共同作品走向面对面',
      step4Desc: '双方同意后开启下一作；同日到场时志愿者可邀两人同桌展示。',
      hypothesisLabel: '核心验证假设',
      hypothesisText: '我们想验证的是：孩子能否通过一次作品接力认识新同伴，并在以后主动和同一个伙伴聊天、玩耍或合作。',
    },
    walkthrough: {
      kicker: '02 · 交互式产品流程预览',
      title: '孩子怎样完成一次接力：「给我们的街道配声音」',
      intro: '以下按照康莱德初选演示脚本，分四步展示 A、B、C 三位模拟角色如何完成发布、错峰推荐与锁定、分层回传及双向确认。点击各环节控件即可亲自试听与切换视角。',
      tab1: 'A 留下开头',
      tab2: '大厅推荐与锁定',
      tab3: '分层回传与回应',
      tab4: '双向同意继续',
      step1OpenBadge: '留白续作区',
      step1Prompt: '「桥的另一边可以有什么？」',
      step1AudioBtn: '试听 A 选择的预制音效：溪水流动声',
      step1LayerTag: 'Layer 1 · 原作已独立归档',
      step1Role: '角色 A · 代号「小溪 #04」',
      step1Title: '画下故事的一半，发出一张安全邀请',
      step1Desc: 'A 在社区中心的共享平板或电脑上打开浏览器，画下一座石桥，从预制音效库中挑选「水声」，再留下一项任务「桥的另一边可以有什么？」，把作品发布进所属小组的大厅。',
      step1Point1Title: '无压力起步：',
      step1Point1Body: '只需要画出一半画面，留白天然邀请下一个人接着想。',
      step1Point2Title: '预制音效库：',
      step1Point2Body: '首版不使用麦克风自由录音，既保护声音隐私，又让低龄孩子秒速增添画面氛围。',
      step1Point3Title: '原作安全保留：',
      step1Point3Body: 'A 的笔触和音效存为独立底层，永远不会被后续创作者覆盖破坏。',
      nextTo2: '下一步：看看大厅如何推荐与锁定 →',
      prev: '← 上一步',
      nextTo3: '下一步：看看 A 如何查看新增图层 →',
      nextTo4: '下一步：双方独立选择是否继续 →',
      nextToTech: '继续查看安全与技术架构 ↓',

      lobbySortLabel: '排序策略对比',
      sortSmart: '兴趣 + 预计回传时间',
      sortTime: '仅按发布时间',
      lobbyViewerLabel: '三账号视角切换',
      viewerB: '角色 B（周四 · 接手中）',
      viewerC: '角色 C（大厅浏览）',
      lobbyPrivacyNote: '隐私边界：系统利用工作人员录入的到场排班计算「预计回传时间」，但儿童端大厅卡片绝不显示其他孩子的具体到场日期或真实姓名。',
      step2RoleB: '角色 B · 代号「橘子 #11」（接手中）',
      step2RoleC: '角色 C · 代号「云朵 #09」（大厅浏览视角）',
      step2Title: '错峰匹配 + 临时锁定，避免多人抢接冲突',
      step2Desc: '在小组大厅里，孩子通过缩略图、音效试听和任务卡自主挑选心仪作品。B 选中 A 的桥并开始续作时，系统会立即为该作品加临时保留锁。',
      step2Point1Title: '为什么不用简单时间排序？',
      step2Point1Body: 'B 周四来，接 A 周六回来就能看到的桥，2 天内就能收到回音；而最新发布的纸飞机作者下周五才来，等待周期长达 8 天。',
      step2Point2Title: '三账号并发锁演示：',
      step2Point2Body: '切换到「角色 C」可见 A 的作品显示「暂时保留中」，避免 C 同时接手同一邀请；B 可存草稿，若超时未交则自动释放回大厅。',
      step2Point3Title: '孩子保持自主权：',
      step2Point3Body: '系统只负责排序推荐，不强制指派搭档——由孩子自己听声音、看画作后做决定。',

      lobbyBridgeTitle: '河上的小石桥',
      lobbyBridgePrompt: '任务：「桥的另一边可以有什么？」',
      lobbyBridgeSmartReason: '高匹配 · 符合「城市故事」兴趣，原作者预计 2 天内回到中心查看',
      lobbyBridgeTimeReason: '发布于 2 天前（周二）',
      lobbyBridgeStatusB: 'B 正在续作（草稿已锁定）',
      lobbyBridgeStatusC: '暂时被保留（他人续作中）',

      lobbyParkTitle: '梧桐公园的纸飞机',
      lobbyParkPrompt: '任务：「纸飞机飞过长椅会落在哪里？」',
      lobbyParkSmartReason: '预计回传较慢 · 原作者下次到场需等待 8 天',
      lobbyParkTimeReason: '最新发布 · 1 小时前',
      lobbyParkStatusOpen: '可自由接手',

      step3PinB: 'B 新增图层 · 街角小店 + 门铃声',
      step3PinA: 'A 原作图层 · 石桥 + 溪水声',
      modeLayerA: '仅看 A 原作',
      modeHighlightB: '高亮 B 新增 + 门铃',
      modeReplay: '合层顺序回放',
      step3Role: '角色 A 回到中心 · 查收接力作品',
      step3Title: '一眼认出对方添了哪一笔，单听新音效也能全片回放',
      step3Desc: 'B 在桥的另一边画了一家温暖的小店，加上清脆的门铃声后传回给 A。因为图画和音效均按图层独立保存，系统会自动标出 B 新添的区域，让孩子清楚看见“另一个人认真回应了我的画”。',
      reactionPrompt: '安全图标回应（首版不含开放文字聊天）：',
      react1: '好有创意',
      react2: '门铃好听',
      react3: '谢谢续画',
      react4: '再添一笔',
      reactIdle: '点击上方任一图标，模拟 A 向 B 发送温和、无压力的回应。',
      reactReply: {
        sparkle: '已向代号「橘子 #11」发送「✦ 好有创意」回应图标！',
        sound: '已向代号「橘子 #11」发送「♪ 门铃好听」回应图标！',
        warm: '已向代号「橘子 #11」发送「♥ 谢谢续画」回应图标！',
        stroke: '已为这幅作品开启轻量“再添一笔”模式，继续接力！',
      },

      optAName: '孩子 A（小溪 #04）',
      optBName: '孩子 B（橘子 #11）',
      optQuestion: '完成这次接力后，还想和这位伙伴一起做下一幅作品吗？',
      optYes: '愿意一起继续',
      optNo: '这次先到这里',
      optUnlockedTag: '双向同意已达成',
      optUnlockedTitle: '开启下一件共同作品，并生成志愿者线下衔接提示',
      optUnlockedDesc: '只有 A 和 B 分别独立选择“愿意”时，系统才开启双人续集画布。当两人之后恰好同一天来到社区中心，工作人员端会收到轻提醒，可自然邀请他们一起展示《桥与街角小店》、坐到同一张活动桌或共同参加新活动。',
      optClosedTag: '未同时同意 · 温和保护收尾',
      optClosedTitle: '不开启双人续集，双方保留完整作品且无尴尬提示',
      optClosedDesc: '系统各自记录选择而不告知谁拒绝了谁。这幅《桥与街角小店》仍完整保存在各自的作品集里，两位孩子都能继续轻松回到大厅挑选其他作品。',
      step4Role: '关系闭环 · 从线上作品回到真实社区',
      step4Title: '把选择权还给孩子，没有尴尬拒绝，也没有强行配对',
      step4Desc: '传统破冰往往依赖老师点名分组。NextTurn Studio 用「双向确认（Double Opt-in）」保护低年级孩子敏感的社交心理：两人都点头才继续，单方未选则体面结束，保留作品各自回到大厅。',
      step4Point1Title: '试着切换上方选项：',
      step4Point1Body: '点击任一方的“这次先到这里”，观察系统如何温柔收尾而不暴露拒绝结果。',
      step4Point2Title: '线上只是起点：',
      step4Point2Body: '我们的目标不是延长屏幕时间，而是让两个已经合作过的孩子在下一次线下相遇时，拥有共同话题和打招呼的底气。',
    },
    safety: {
      kicker: '03 · 网络技术与儿童安全架构',
      title: '为低年级儿童设计的安全边界与系统机制',
      intro: '作为 Conrad Challenge Cyber-Technology & Security 赛道项目，NextTurn Studio 将儿童隐私保护、权限隔离与错峰调度引擎直接嵌入产品底层，而不是事后补丁。',
      pillar1Title: '错峰兴趣与回传时间推荐',
      pillar1Body: '先按所在社区小组过滤可接手作品，再结合孩子自选的兴趣标签与工作人员端维护的预计到场排班排序——缩短从接手到原作者看到回传的等待周期。',
      pillar2Title: '分层版本存储与并发保留锁',
      pillar2Body: 'A 与 B 的图画路径与音效分层独立存储，支持差异高亮与单独试听；接手时自动加临时保留锁防止并发覆盖，支持草稿保存与超时自动释放回大厅，原作永不丢失。',
      pillar3Title: '最小暴露与受控互动沙盒',
      pillar3Body: '机构建组并分配匿名代号，实行严格小组权限隔离。首版互动限定在作品、任务卡、预制音效库与图标回应内，零开放文本聊天、零陌生人跨组接触、零排班信息外泄。',
      tableTitle: '权限隔离矩阵：儿童端 vs. 机构工作人员端',
      tableSub: '把敏感排班与组管理留在工作人员侧，把纯粹、安全的创作体验留给孩子。',
      colDimension: '系统维度',
      colChild: '儿童端（大厅与创作视图）',
      colStaff: '机构与志愿者端（管理视图）',
      row1Dim: '身份与账号',
      row1Child: '仅使用机构分配的代号参与互动，不暴露真实姓名或联系方式',
      row1Staff: '统一创建活动小组、分配代号并记录监护人知情同意状态',
      row2Dim: '可见范围',
      row2Child: '仅限本社区中心当前小组内可接手的作品卡片',
      row2Staff: '按小组维度配置权限隔离，管理接力作品与超时归还状态',
      row3Dim: '到场排班',
      row3Child: '完全不可见——孩子不会看到其他同伴何时会来中心',
      row3Staff: '维护活动出勤安排，供推荐引擎计算回传时间与线下同桌衔接',
      row4Dim: '表达与通讯',
      row4Child: '图画图层 + 预制音效库 + 任务卡 + 图标回应（无开放文字聊天）',
      row4Staff: '接收双方均同意后的温和线下提示，协助组织作品展示或共同活动',
    },
    compare: {
      kicker: '04 · 创新差异与研究依据',
      title: '与现有做法相比，NextTurn Studio 补上了哪一环？',
      intro: 'Scratch 证明了基于他人作品再创作的吸引力，Seesaw 和 DrawnTogether 提供了作品分享或跨时拼画；NextTurn Studio 将异步接力放进真实的社区活动流程，专门解决「错峰相遇」与「从线上走向线下友谊」。',
      colTool: '现有方案 / 产品',
      colAsync: '错峰排班匹配',
      colLayer: '分层回传与单听',
      colOptIn: '双向意愿续作',
      colOffline: '衔接线下社区同伴',
      row1Name: '老师/工作人员人工配对',
      row1C1: '依赖同天到场',
      row1C2: '无数字留痕',
      row1C3: '易给孩子社交压力',
      row1C4: '强，但难以跨日延续',
      row2C1: '以展示汇报为主',
      row2C2: '以单人上传为主',
      row2C3: '无双向续作机制',
      row2C4: '偏家校作业档案',
      row3C1: '支持不同时间拼画',
      row3C2: '重拼合结果，无音效层',
      row3C3: '非结构化同伴关系流',
      row3C4: '未对接社区排班',
      row4C1: '开放全网，无排班',
      row4C2: '整项目克隆改写',
      row4C3: '无双人定向续约',
      row4C4: '纯线上开放社区',
      row5C1: '小组隔离 + 兴趣与回传时间匹配',
      row5C2: '图音分层高亮 + 独立试听 + 保留锁',
      row5C3: '独立双向确认（Double Opt-in）',
      row5C4: '自然衔接志愿者线下同桌/展示',
      refLabel: '参考资料与研究基础',
      ref1: 'Scratch 社区创作指南（Remix 协作机制参考）',
      ref2: '课堂相处机会与儿童友谊实验（PLOS ONE, 2021）',
    },
    validation: {
      kicker: '05 · 验证路线图、伦理规范与商业模式',
      title: '从三账号原型起步，在真实社区谨慎验证',
      intro: '我们坚持诚实、分阶段的验证路径：先与成年志愿者走通全流程，再依托铺路石合作社区中心在监护人知情同意下开展小规模试用，并同步探索可持续的公益反哺模式。',
      roadmapHeading: '三阶段验证计划',
      p1Tag: '阶段 1 · 初选演示',
      p1Title: '单机三账号端到端验证',
      p1Body: '用一台电脑模拟 A、B、C 三个角色，完整演示发布作品、大厅选中与锁定（C 看到暂时保留）、分层回传与单听新增图层、以及双方独立同意后开启下一件共同作品。',
      p2Tag: '阶段 2 · 指标对照',
      p2Title: '推荐效率与同伴互动双重检验',
      p2Body: '用同一批作品对照「发布时间排序」与「兴趣 + 预计回传时间排序」，记录选作耗时与顺利回传率；并追踪首次接力后双向愿意继续的比例，以及后续同场时无需成人催促的自发打招呼、聊作品与结伴行为。',
      p3Tag: '阶段 3 · 伦理试用',
      p3Title: '志愿者先行 + 社区中心合规试用',
      p3Body: '先由团队与成年志愿者走完完整流程，再接洽上海社区中心在一个课后小组试点。严格坚持机构协助、监护人知情同意、儿童完全自愿，且仅汇总必要活动记录；长期友谊与归属感将持续倾听孩子自身感受。',
      modelHeading: '使用方、成本结构与公益反哺模式',
      m1Title: '零硬件门槛交付（浏览器即用）',
      m1Body: '孩子是直接使用者，志愿者负责建组与交接；首版直接运行在社区中心与机构现有的电脑或平板浏览器上，大幅降低试点阻力。',
      m2Title: '按站点 / 班级年费 + 公益交叉补贴',
      m2Body: '面向课后托管班、儿童营地及定期组织儿童活动的儿童博物馆验证「按站点或班级收取软件年费（含初始设置与支持）」模式。收费覆盖运营成本后的结余，结合社会捐赠与社区伙伴支持，反哺公益社区中心免费使用。',
      m3Title: '核心持续性成本透明拆解',
      cost1: '监护人知情同意的获取与合规留档',
      cost2: '网站托管、分层作品安全存储与软件日常维护',
      cost3: '社区工作人员与志愿者的初期建组培训支持',
      cost4: '儿童友好预制音效库的原创制作或正版授权',
    },
    canvas: {
      kicker: '06 · Conrad Challenge Activation Stage',
      title: '精益画布总览（Q1–Q12 评审速览）',
      intro: '完整呈现初选阶段 Lean Canvas 的 12 项核心回答与三账号演示说明，便于评委快速核对商业可行性、技术壁垒与社会影响。',
      filterAll: '全部 12 项',
      filterCore: '痛点与方案',
      filterMarket: '市场与壁垒',
      filterOps: '指标与商业',
      addInfoLabel: '补充说明（Additional Information）：',
      addInfoText: '在计划中的三账号演示里，当一名孩子正在续作编辑时，第三位孩子在大厅会看到该作品处于「已被接手/暂时保留」状态；当作品回传后，原作者可以清楚看到新增了哪些变化，并单独回放新增图层。',
      items: [
        { q: 'Q1', cat: 'core', catLabel: '核心定位', title: '高层概念 (High Level Concept)', text: '从画作出发，建立一段新关系。（Start with art. Build a new relationship.）' },
        { q: 'Q2', cat: 'core', catLabel: '痛点与方案', title: '问题 (Problem)', text: '上海随迁家庭儿童初次参加社区中心活动时往往难以融入他人；即使想交朋友，不同日期错峰到场也让彼此很难进一步认识。' },
        { q: 'Q3', cat: 'core', catLabel: '痛点与方案', title: '现有替代方案 (Existing Alternatives)', text: '老师和工作人员人工为孩子配对交友；Seesaw 让同学分享画作；DrawnTogether 支持在不同时间拼合图画。' },
        { q: 'Q4', cat: 'core', catLabel: '痛点与方案', title: '解决方案 (Solution)', text: 'A 发布带音效的图画；应用在中心小组内按兴趣和排班推荐；B 选中续画并回传；A 可查看回应；双方均同意后即可继续合作。' },
        { q: 'Q5', cat: 'market', catLabel: '市场与壁垒', title: '独特价值主张 (Unique Value Proposition)', text: 'NextTurn 在安全的线上空间里帮助孩子借由艺术建立友谊——彼此续写作品、在创作中熟悉对方，并将关系自然延续到线下见面。' },
        { q: 'Q6', cat: 'market', catLabel: '市场与壁垒', title: '可持续优势 (Sustainable Advantage)', text: '基于与本地伙伴的实地调研和试用，我们将持续检验并优化错峰匹配算法，为不同到场日期的孩子推荐最契合的合作作品。' },
        { q: 'Q7', cat: 'market', catLabel: '市场与壁垒', title: '客户细分 (Customer Segments)', text: '核心面向小学生，首先服务上海随迁家庭儿童；潜在付费方包括课后托管项目及面向资源匮乏社区定期开展儿童活动的机构。' },
        { q: 'Q8', cat: 'market', catLabel: '市场与壁垒', title: '早期采用者 (Early Adopters)', text: '依托我们在铺路石（Stepping Stones）的志愿服务经历，先接洽一家上海社区中心开展单小组试点，并访谈错峰到场的课后机构验证付费意愿。' },
        { q: 'Q9', cat: 'market', catLabel: '市场与壁垒', title: '触达渠道 (Channels)', text: '直接向本地项目负责人演示系统；有兴趣的中心可在现有设备的浏览器里用单个小组试用，由我们协助建组并说明作品可见权限。' },
        { q: 'Q10', cat: 'ops', catLabel: '指标与商业', title: '关键指标 (Key Metrics)', text: '统计顺利回传给原作者的完成作品数与应用内回应等互动量；在双方之后线下相遇时，追踪无需成人提示便主动交流或共同玩耍的频次。' },
        { q: 'Q11', cat: 'ops', catLabel: '指标与商业', title: '成本结构 (Cost Structure)', text: '主要包括获取并记录监护人知情同意、网站托管、作品存储、软件维护、协助工作人员配置系统，以及原创或授权预制音效库。' },
        { q: 'Q12', cat: 'ops', catLabel: '指标与商业', title: '收入来源 (Revenue Streams)', text: '测试按站点或班级收取含部署与支持的年费模式；因项目服务资源匮乏社区儿童，也将同步争取社会捐赠与社区伙伴支持。' },
      ],
    },
    footer: {
      workingTitle: '（暂定名）',
      tagline: 'Start with art. Build a new relationship.',
      meta: 'Conrad Challenge China 2026–27 · Cyber-Technology & Security Category',
      note: '上海随迁儿童课后活动同伴关系创新项目 · 保护儿童隐私，从设计之初开始。',
    },
  },

  en: {
    meta: {
      title: 'NextTurn Studio — Start with art. Build a new relationship. | Conrad Challenge 2026–27',
    },
    a11y: {
      skip: 'Skip to main content',
    },
    brand: {
      sub: 'Shanghai Migrant Children Peer Project',
    },
    nav: {
      problem: 'Problem',
      walkthrough: 'Relay Demo',
      safety: 'Tech & Safety',
      validation: 'Validation & Model',
      canvas: 'Lean Canvas',
    },
    hero: {
      eyebrow: 'Conrad Challenge China 2026–27 · Cyber-Technology & Security',
      titleLine1: 'Start with art. ',
      titleLine2: 'Build a new relationship.',
      lead: 'Designed for early-primary children from migrant families attending Shanghai community centers. Even when kids visit on different days, a safe layered art-and-sound relay lets two unfamiliar peers co-create—and freely choose whether to keep getting to know each other.',
      ctaPrimary: 'Explore 4-Step Relay Demo',
      ctaSecondary: 'Read the Lean Canvas',
      fact1Label: 'Audience',
      fact1Value: 'Early-primary migrant children in Shanghai centers',
      fact2Label: 'Origin',
      fact2Value: 'Grounded in Stepping Stones volunteer experience',
      fact3Label: 'Core Mechanism',
      fact3Value: 'Schedule Match · Layered Art & Sound · Double Opt-in',
      sketchTagA: 'Layer A · Bridge & Water',
      sketchTagB: 'Layer B · Shop & Doorbell',
      captionTitle: 'Sample Theme: “Sound of Our Street”',
      captionSub: 'Co-created across staggered visits on one layered sketchbook canvas',
    },
    audio: {
      waterShort: 'Water',
      doorbellShort: 'Doorbell',
      breezeShort: 'Breeze',
    },
    problem: {
      kicker: '01 · Background & Real-World Gap',
      title: 'When children want to make friends, staggered schedules get in the way',
      intro: 'Born from our team’s volunteer work with Stepping Stones in Shanghai community centers, NextTurn Studio addresses two quiet barriers that repeatedly interrupt peer connection during after-school programs.',
      card1Title: 'Hard to break the ice on a first visit',
      card1Body: 'When migrant children walk into a community center for the first time, peers are often already playing in groups. Without a low-pressure shared activity, young students hesitate to step in and say hello.',
      card2Title: 'Staggered attendance breaks early momentum',
      card2Body: 'Even after two kids greet each other once, family routines mean they often attend on different days—such as Saturday versus Thursday. Without an asynchronous bridge, fragile early interest fades before friendship can grow.',
      timelineTitle: 'How staggered visits become an asynchronous creative relay',
      timelineSub: 'Two children never need to attend on the same day to exchange creative ideas.',
      day1: 'Tue · Child A Visits',
      step1Title: 'Start & publish a half-story',
      step1Desc: 'Draws a bridge, adds a water sound, and posts a prompt to the group lobby.',
      day2: 'Thu · Child B Visits',
      step2Title: 'Matched & continued',
      step2Desc: 'Recommended to Thursday attendee B, who draws a corner shop, adds a doorbell, and returns it.',
      day3: 'Sat · Child A Returns',
      step3Title: 'Inspect new layer & react',
      step3Desc: 'Plays the isolated doorbell, sees the highlighted shop, sends an icon reaction, and votes to continue.',
      day4: 'Next Shared Day · Offline',
      step4Title: 'From shared piece to real friendship',
      step4Desc: 'Mutual opt-in unlocks a sequel; when both attend together, volunteers invite them to share a table.',
      hypothesisLabel: 'Core Research Question',
      hypothesisText: 'We aim to test whether a single art-and-sound relay helps children meet a new peer—and later choose to chat, play, or collaborate with that same partner in person.',
    },
    walkthrough: {
      kicker: '02 · Interactive Product Walkthrough',
      title: 'How a child completes one relay: “Sound of Our Street”',
      intro: 'Walk through our Conrad preliminary three-account demo script (Accounts A, B, and C): publishing an opening, schedule-aware lobby ranking with concurrency locking, layered playback, and mutual opt-in.',
      tab1: 'A Leaves Opening',
      tab2: 'Lobby & Lock',
      tab3: 'Layered Return',
      tab4: 'Mutual Opt-In',
      step1OpenBadge: 'Open Relay Space',
      step1Prompt: '“What could be on the other side of the bridge?”',
      step1AudioBtn: 'Preview Child A’s preset sound: Gentle Canal Water',
      step1LayerTag: 'Layer 1 · Original safely archived',
      step1Role: 'Account A · Codename “Brook #04”',
      step1Title: 'Draw half the story and leave a welcoming prompt',
      step1Desc: 'Using a center’s existing browser on a tablet or computer, Child A sketches an arched stone bridge, picks a preset water sound, attaches the prompt “What could be on the other side of the bridge?”, and posts to their group lobby.',
      step1Point1Title: 'Low-pressure opening:',
      step1Point1Body: 'Leaving open space on the canvas naturally invites a peer to imagine what comes next.',
      step1Point2Title: 'Preset sound library:',
      step1Point2Body: 'Version 1 uses curated preset sounds instead of open microphone recording—protecting voice privacy while making scenes vivid.',
      step1Point3Title: 'Intact original layer:',
      step1Point3Body: 'Child A’s strokes and sound live on an immutable base layer that later edits can never overwrite.',
      nextTo2: 'Next: Explore Lobby Ranking & Lock →',
      prev: '← Previous',
      nextTo3: 'Next: Inspect Layered Return & Audio →',
      nextTo4: 'Next: Test Mutual Opt-In Decision →',
      nextToTech: 'Continue to Tech & Safety ↓',

      lobbySortLabel: 'Ranking Comparison',
      sortSmart: 'Interest + Return Time',
      sortTime: 'Publish Time Only',
      lobbyViewerLabel: '3-Account Perspective',
      viewerB: 'Account B (Thu · Active)',
      viewerC: 'Account C (Lobby View)',
      lobbyPrivacyNote: 'Privacy boundary: staff attendance schedules power the “estimated return time” ranker internally, while child-facing lobby cards never expose exact attendance dates or real names.',
      step2RoleB: 'Account B · Codename “Tangerine #11” (Active Draft)',
      step2RoleC: 'Account C · Codename “Cloud #09” (Browsing Lobby)',
      step2Title: 'Staggered schedule matching + temporary reservation lock',
      step2Desc: 'Inside the group lobby, children preview thumbnails, listen to preset sounds, read prompts, and pick a project themselves. Once B claims A’s bridge, the system locks it temporarily.',
      step2Point1Title: 'Why schedule-aware ranking matters:',
      step2Point1Body: 'B attends Thursday. Claiming A’s bridge means A sees the return on Saturday (2-day turnaround), whereas the newest paper-plane piece wouldn’t be viewed by its creator for 8 days.',
      step2Point2Title: '3-Account concurrency lock:',
      step2Point2Body: 'Switch to Account C to see A’s piece marked “Temporarily Reserved” so two kids never claim the same invite. B can save drafts; expired reservations return cleanly to the lobby.',
      step2Point3Title: 'Child autonomy first:',
      step2Point3Body: 'The engine sorts candidates rather than forcing pairings—children always choose which creative prompt excites them.',

      lobbyBridgeTitle: 'Little Stone Bridge',
      lobbyBridgePrompt: 'Prompt: “What could be on the other side of the bridge?”',
      lobbyBridgeSmartReason: 'Top Match · Fits “Street Stories” interest; creator returns within ~2 days',
      lobbyBridgeTimeReason: 'Posted 2 days ago (Tue)',
      lobbyBridgeStatusB: 'Claimed by B (Draft Locked)',
      lobbyBridgeStatusC: 'Temporarily Reserved',

      lobbyParkTitle: 'Paper Airplane in the Park',
      lobbyParkPrompt: 'Prompt: “Where does the paper plane land past the bench?”',
      lobbyParkSmartReason: 'Slower turnaround · Creator’s next session is ~8 days away',
      lobbyParkTimeReason: 'Newest post · 1 hour ago',
      lobbyParkStatusOpen: 'Open to Claim',

      step3PinB: 'Layer B Added · Corner Shop + Doorbell',
      step3PinA: 'Layer A Original · Bridge + Water',
      modeLayerA: 'Layer A Only',
      modeHighlightB: 'Highlight Layer B + Bell',
      modeReplay: 'Replay Full Piece',
      step3Role: 'Account A Returns · Inspecting Returned Relay',
      step3Title: 'See every new stroke highlighted and replay just the new sound',
      step3Desc: 'Child B draws a cozy corner shop across the bridge, adds a brass doorbell chime, and sends it back. Because drawing and audio are stored on separate layers, Child A can inspect B’s addition in isolation or replay the full co-created piece.',
      reactionPrompt: 'Safe icon reactions (no open text chat in v1):',
      react1: 'So creative',
      react2: 'Love the bell',
      react3: 'Thanks!',
      react4: 'Add one stroke',
      reactIdle: 'Tap any icon above to simulate Child A sending a warm, zero-pressure reply.',
      reactReply: {
        sparkle: 'Sent “✦ So creative” reaction icon to Codename “Tangerine #11”!',
        sound: 'Sent “♪ Love the bell” reaction icon to Codename “Tangerine #11”!',
        warm: 'Sent “♥ Thanks!” reaction icon to Codename “Tangerine #11”!',
        stroke: 'Opened a gentle “Add one more stroke” pass to keep the canvas alive!',
      },

      optAName: 'Child A (Brook #04)',
      optBName: 'Child B (Tangerine #11)',
      optQuestion: 'After this first relay, would you like to create another piece with this partner?',
      optYes: 'Yes, keep creating together',
      optNo: 'Stop here for now',
      optUnlockedTag: 'Mutual Opt-In Confirmed',
      optUnlockedTitle: 'Next shared project unlocked + subtle volunteer offline cue',
      optUnlockedDesc: 'Only when both Child A and Child B independently choose “Yes” does the system open their next shared canvas. When their schedules later overlap, staff receive a quiet cue to invite them to showcase their piece or share an activity table.',
      optClosedTag: 'Not Mutual · Graceful Closure',
      optClosedTitle: 'No follow-up pair opened—both kids keep their artwork privately',
      optClosedDesc: 'Individual choices stay private so no child feels rejected. The completed “Bridge & Corner Shop” remains in each child’s portfolio, and both remain free to browse new prompts in the lobby.',
      step4Role: 'Full Loop · Online Spark to Offline Friendship',
      step4Title: 'Agency without awkwardness, bridging straight to real life',
      step4Desc: 'Unlike adult-assigned groups, independent double opt-in protects young children’s emotional comfort: both must agree to continue, while non-mutual endings stay quiet and dignified.',
      step4Point1Title: 'Try toggling either choice:',
      step4Point1Body: 'Switch either child to “Stop here for now” to see how the system protects feelings without signaling rejection.',
      step4Point2Title: 'Screens are the bridge, not the destination:',
      step4Point2Body: 'Success means two children who first met through art walk up to each other and talk or play together without an adult prompting them.',
    },
    safety: {
      kicker: '03 · Cyber-Technology & Child Safety Architecture',
      title: 'Privacy-by-design boundaries engineered for young learners',
      intro: 'Built for the Cyber-Technology & Security category, NextTurn Studio embeds group-level access control, concurrency integrity, and schedule privacy into its core system architecture.',
      pillar1Title: 'Schedule- & Interest-Aware Recommender',
      pillar1Body: 'Filters strictly to open pieces within the child’s assigned group, then ranks candidates by self-selected interests and predicted return-time alignment so relays complete quickly across staggered days.',
      pillar2Title: 'Layered Versioning & Checkout Locking',
      pillar2Body: 'Artwork and preset audio save on distinct layers for visual diffing and isolated replay. Temporary checkout locks prevent conflicting edits while supporting saved drafts, timeout release, and immutable originals.',
      pillar3Title: 'Minimal-Exposure Safe Sandbox',
      pillar3Body: 'Organizations manage groups and pseudonymous codenames with strict group-scoped visibility. First-release interactions stay within artwork, task cards, preset audio, and icon reactions—zero open chat and zero leaked schedules.',
      tableTitle: 'Access Control Boundary: Child View vs. Organization Staff View',
      tableSub: 'Keeping attendance logistics and group governance on the staff side while keeping the child interface calm and safe.',
      colDimension: 'System Layer',
      colChild: 'Child Client (Lobby & Studio)',
      colStaff: 'Organization & Volunteer Portal',
      row1Dim: 'Identity & Accounts',
      row1Child: 'Pseudonymous group codenames only; real names and contact details never shown',
      row1Staff: 'Creates center groups, assigns codenames, and tracks parent/guardian consent records',
      row2Dim: 'Visibility Scope',
      row2Child: 'Strictly limited to open artwork cards inside the child’s assigned community group',
      row2Staff: 'Enforces group-level permissions and monitors active locks or timed-out releases',
      row3Dim: 'Attendance Schedules',
      row3Child: 'Completely hidden—children never see when another peer is scheduled to visit',
      row3Staff: 'Maintains visit schedules used solely by the matching ranker and offline table facilitation',
      row4Dim: 'Communication Surface',
      row4Child: 'Drawing layers + preset sound library + prompt cards + icon reactions (no free-text chat)',
      row4Staff: 'Receives quiet offline pairing cues only after both children mutually opt in',
    },
    compare: {
      kicker: '04 · Differentiation & Research Grounding',
      title: 'How NextTurn Studio complements and goes beyond existing alternatives',
      intro: 'Scratch proved the joy of remixing, while Seesaw and DrawnTogether enable classroom sharing and multi-session drawing. NextTurn Studio embeds layered relays directly inside a community center’s staggered workflow to spark real-world peer friendships.',
      colTool: 'Alternative / Product',
      colAsync: 'Staggered Schedule Match',
      colLayer: 'Layered Diff & Audio',
      colOptIn: 'Mutual Opt-In Flow',
      colOffline: 'Offline Center Bridge',
      row1Name: 'Manual Staff Pairing',
      row1C1: 'Requires same-day overlap',
      row1C2: 'No digital continuity',
      row1C3: 'Can feel forced for kids',
      row1C4: 'High, but breaks across days',
      row2C1: 'Portfolio sharing focus',
      row2C2: 'Mostly solo uploads',
      row2C3: 'No mutual sequel flow',
      row2C4: 'Classroom-home reporting',
      row3C1: 'Combines async drawings',
      row3C2: 'Merged visual, no audio layer',
      row3C3: 'Unstructured social loop',
      row3C4: 'Disconnected from attendance',
      row4C1: 'Open web, no schedules',
      row4C2: 'Full project fork/remix',
      row4C3: 'No 1-to-1 mutual continuation',
      row4C4: 'Purely online community',
      row5C1: 'Group-scoped interest & return-time ranker',
      row5C2: 'Visual highlight + isolated audio + lock',
      row5C3: 'Private double opt-in',
      row5C4: 'Volunteer cues for shared offline sessions',
      refLabel: 'Cited Guides & Research',
      ref1: 'Scratch Community Guide (Remix Collaboration Reference)',
      ref2: 'Classroom Proximity & Children’s Friendship Experiment (PLOS ONE, 2021)',
    },
    validation: {
      kicker: '05 · Validation Roadmap, Ethics & Business Model',
      title: 'Starting with a three-account demo, validating responsibly in the community',
      intro: 'We follow an honest, staged validation path: adult volunteer dry-runs first, then a guardian-consented single-group pilot with a Shanghai community center through Stepping Stones, alongside a sustainable cross-subsidy revenue model.',
      roadmapHeading: 'Three-Stage Validation Plan',
      p1Tag: 'Phase 1 · Preliminary Demo',
      p1Title: 'Single-Device Three-Account Prototype Verification',
      p1Body: 'Demonstrate Accounts A, B, and C on one computer: A publishes, B claims while C sees the temporary reservation lock, B returns a new layer for A’s isolated audio/visual replay, and independent A/B opt-ins unlock the next shared piece.',
      p2Tag: 'Phase 2 · Controlled Metrics',
      p2Title: 'Testing Recommendation Lift & Peer Interaction',
      p2Body: 'Compare chronological sorting versus interest + return-time ranking on the same pool of pieces (measuring selection time and return completion rate). Track mutual continuation rate and unprompted offline greeting, conversation, or play when pairs overlap.',
      p3Tag: 'Phase 3 · Ethical Community Pilot',
      p3Title: 'Volunteer Walkthrough & Consented Center Trial',
      p3Body: 'Run the full loop with team members and adult volunteers before partnering with a Shanghai community center for one after-school group trial—strictly under center oversight, guardian consent, voluntary child participation, and minimal aggregated logging.',
      modelHeading: 'Users, Cost Drivers & Cross-Subsidy Model',
      m1Title: 'Zero-Hardware Delivery on Existing Center Devices',
      m1Body: 'Children are direct users and volunteers guide group setup and handoffs. Version 1 runs in standard web browsers on devices centers already own.',
      m2Title: 'Annual Site/Class Fee + Nonprofit Cross-Subsidy',
      m2Body: 'We will test an annual per-site or per-class software subscription (including onboarding and support) with after-school programs, camps, and children’s museums. Operating surplus—alongside donations and community partners—helps subsidize free access for nonprofit centers.',
      m3Title: 'Transparent Ongoing Cost Structure',
      cost1: 'Obtaining and documenting parent or legal guardian consent',
      cost2: 'Web hosting, layered artwork storage, and ongoing maintenance',
      cost3: 'Helping staff set up groups and onboard volunteers smoothly',
      cost4: 'Creating or licensing child-friendly preset sound effects',
    },
    canvas: {
      kicker: '06 · Conrad Challenge Activation Stage',
      title: 'Lean Canvas Explorer (Q1–Q12)',
      intro: 'Every Activation Stage Lean Canvas answer in one scannable reference for judges—covering problem, security-conscious solution, pilot channels, metrics, and sustainability.',
      filterAll: 'All 12 Blocks',
      filterCore: 'Problem & Solution',
      filterMarket: 'Market & Edge',
      filterOps: 'Metrics & Model',
      addInfoLabel: 'Additional Information:',
      addInfoText: 'In our planned three-account demo, a third child sees that a project is taken while another child edits it. When the project comes back, the creator can see what changed and replay just the new layer.',
      items: [
        { q: 'Q1', cat: 'core', catLabel: 'Concept', title: 'High Level Concept', text: 'Start with art. Build a new relationship.' },
        { q: 'Q2', cat: 'core', catLabel: 'Problem & Solution', title: 'Problem', text: 'Children from migrant families may struggle to join others on their first visit to a community center in Shanghai. Even when they want to make friends, attending on different days makes it harder to get to know one another.' },
        { q: 'Q3', cat: 'core', catLabel: 'Problem & Solution', title: 'Existing Alternatives', text: 'Teachers and staff pair children to help them make friends. Seesaw lets classmates share their artwork, and DrawnTogether lets people combine drawings they create at different times.' },
        { q: 'Q4', cat: 'core', catLabel: 'Problem & Solution', title: 'Solution', text: 'A posts a picture with sound. The app recommends it within the center based on interests and schedules. B chooses it, adds to it, and sends it back. A can reply. If both agree, they can keep working together.' },
        { q: 'Q5', cat: 'market', catLabel: 'Market & Edge', title: 'Unique Value Proposition', text: 'NextTurn helps children build friendships through art in a secure online space. Children add to each other’s artwork and get to know one another along the way. Those connections can continue when they meet in person.' },
        { q: 'Q6', cat: 'market', catLabel: 'Market & Edge', title: 'Sustainable Advantage', text: 'In-person research and trials with local partners can help us match children who attend on different days. We’ll use what we learn to test and refine a matching algorithm that recommends projects suited to each child.' },
        { q: 'Q7', cat: 'market', catLabel: 'Market & Edge', title: 'Customer Segments', text: 'The app is mainly for primary school children, starting with children from migrant families in Shanghai. Potential buyers include after-school programs and organizations that run regular activities for children in underserved communities.' },
        { q: 'Q8', cat: 'market', catLabel: 'Market & Edge', title: 'Early Adopters', text: 'We’ll draw on our volunteer experience with Stepping Stones to approach a Shanghai community center for a trial with one group. We’ll ask local after-school programs where children attend on different days whether they would pay for it.' },
        { q: 'Q9', cat: 'market', catLabel: 'Market & Edge', title: 'Channels', text: 'We’ll show the system to local program directors. Interested centers can try it in a browser with one group on their existing devices. We’ll help staff set up groups and explain who can see each project.' },
        { q: 'Q10', cat: 'ops', catLabel: 'Metrics & Model', title: 'Key Metrics', text: 'We’ll count completed projects returned to their creators and in-app interactions, such as replies. When pairs later meet in person, we’ll track how often they start talking or playing together without an adult prompting them.' },
        { q: 'Q11', cat: 'ops', catLabel: 'Metrics & Model', title: 'Cost Structure', text: 'Our main costs include obtaining and recording parent or guardian consent, hosting the website, storing artwork, maintaining the software, and helping staff set up the system. We’ll also create or license preset sound effects.' },
        { q: 'Q12', cat: 'ops', catLabel: 'Metrics & Model', title: 'Revenue Streams', text: 'We’ll test an annual fee per site or class that includes setup and support. Because the project serves children in underserved communities, we may also seek donations and support from community partners.' },
      ],
    },
    footer: {
      workingTitle: '(Working Title)',
      tagline: 'Start with art. Build a new relationship.',
      meta: 'Conrad Challenge China 2026–27 · Cyber-Technology & Security Category',
      note: 'Peer relationship innovation for migrant children in Shanghai community centers · Privacy by design.',
    },
  },
};
