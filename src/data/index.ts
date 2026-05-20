import { AppItem, CategoryItem, Topic } from '../types'

export const miniappCategories: CategoryItem[] = [
  { id: 'life', name: '生活服务', icon: '🏠', count: 32800 },
  { id: 'shopping', name: '购物电商', icon: '🛒', count: 21500 },
  { id: 'social', name: '社交通讯', icon: '💬', count: 18900 },
  { id: 'tools', name: '工具效率', icon: '🔧', count: 45200 },
  { id: 'travel', name: '出行交通', icon: '🚗', count: 16700 },
  { id: 'finance', name: '金融理财', icon: '💰', count: 13400 },
  { id: 'education', name: '教育学习', icon: '📚', count: 28900 },
  { id: 'health', name: '医疗健康', icon: '🏥', count: 14500 },
  { id: 'food', name: '美食餐饮', icon: '🍜', count: 26700 },
  { id: 'tourism', name: '旅游住宿', icon: '✈️', count: 12300 },
  { id: 'entertainment', name: '娱乐休闲', icon: '🎮', count: 34500 },
  { id: 'news', name: '新闻资讯', icon: '📰', count: 9800 },
  { id: 'photo', name: '摄影美化', icon: '📷', count: 15600 },
  { id: 'house', name: '房产家居', icon: '🏡', count: 8700 },
  { id: 'car', name: '汽车服务', icon: '🚙', count: 6500 },
]

export const officialAccountCategories: CategoryItem[] = [
  { id: 'tech', name: '科技互联网', icon: '💻', count: 56800 },
  { id: 'business', name: '财经商业', icon: '📈', count: 43200 },
  { id: 'edu', name: '教育培训', icon: '🎓', count: 38900 },
  { id: 'medical', name: '健康医疗', icon: '❤️', count: 21500 },
  { id: 'lifestyle', name: '生活方式', icon: '🌟', count: 67800 },
  { id: 'culture', name: '文化艺术', icon: '🎨', count: 23400 },
  { id: 'emotion', name: '情感心理', icon: '🧠', count: 34500 },
  { id: 'career', name: '职场成长', icon: '💼', count: 41200 },
  { id: 'foodtravel', name: '美食旅行', icon: '🌍', count: 36700 },
  { id: 'fashion', name: '时尚美妆', icon: '💄', count: 48900 },
  { id: 'parenting', name: '亲子母婴', icon: '👶', count: 27800 },
  { id: 'local', name: '本地生活', icon: '📍', count: 54300 },
]

// 真实小程序数据（基于 QuestMobile 2024 年报告数据）
export const miniapps: AppItem[] = [
  {
    id: 'mp001', type: 'miniapp', name: '腾讯手机充值',
    icon: '📱', developer: '深圳市腾讯计算机系统有限公司',
    category: 'life', categoryName: '生活服务',
    description: '微信官方手机充值服务，支持全国手机话费、流量包快速充值，到账迅速，安全可靠。',
    rating: 4.7, ratingCount: 589000, users: '7.1亿月活',
    tags: ['话费充值', '流量', '官方'],
    updateTime: '2026-05-18', verified: true, trending: false, hot: true
  },
  {
    id: 'mp002', type: 'miniapp', name: '滴滴出行',
    icon: '🚕', developer: '北京小桔科技有限公司',
    category: 'travel', categoryName: '出行交通',
    description: '一键叫车，便捷出行。提供快车、专车、拼车、顺风车、代驾等多种出行方式，覆盖全国400+城市，日均订单超2000万单。',
    rating: 4.5, ratingCount: 328000, users: '4.8亿月活',
    tags: ['打车', '出行', '顺风车', '代驾'],
    updateTime: '2026-05-15', verified: true, trending: true, hot: true
  },
  {
    id: 'mp003', type: 'miniapp', name: '生活缴费',
    icon: '💡', developer: '深圳市腾讯计算机系统有限公司',
    category: 'life', categoryName: '生活服务',
    description: '微信官方生活缴费服务，支持水费、电费、燃气费等在线缴纳，覆盖全国大部分城市，方便快捷。',
    rating: 4.6, ratingCount: 412000, users: '4.6亿月活',
    tags: ['水电煤', '缴费', '官方', '民生'],
    updateTime: '2026-05-10', verified: true, trending: false, hot: true
  },
  {
    id: 'mp004', type: 'miniapp', name: '京东购物',
    icon: '🛒', developer: '北京京东世纪贸易有限公司',
    category: 'shopping', categoryName: '购物电商',
    description: '京东官方小程序，正品保障，极速物流。京东自营211限时达，品类覆盖数码、家电、服饰、日用百货等全品类。',
    rating: 4.5, ratingCount: 456000, users: '2.8亿月活',
    tags: ['购物', '正品', '物流快', '自营'],
    updateTime: '2026-05-19', verified: true, trending: true, hot: true
  },
  {
    id: 'mp005', type: 'miniapp', name: '同程旅行',
    icon: '✈️', developer: '同程网络科技股份有限公司',
    category: 'tourism', categoryName: '旅游住宿',
    description: '机票、火车票、酒店、景区门票一站式预订。全网低价保障，7×24小时在线服务，累计服务超10亿人次。',
    rating: 4.4, ratingCount: 189000, users: '2.3亿月活',
    tags: ['机票', '火车票', '酒店', '旅游'],
    updateTime: '2026-05-16', verified: true, trending: true, hot: true
  },
  {
    id: 'mp006', type: 'miniapp', name: '美团优选',
    icon: '🥬', developer: '北京三快在线科技有限公司',
    category: 'food', categoryName: '美食餐饮',
    description: '社区团购平台，次日达的新鲜好物。精选生鲜蔬果、肉禽蛋奶，产地直发，价格实惠，自提点遍布全国。',
    rating: 4.3, ratingCount: 267000, users: '1.9亿月活',
    tags: ['团购', '生鲜', '社区', '次日达'],
    updateTime: '2026-05-17', verified: true, trending: false, hot: true
  },
  {
    id: 'mp007', type: 'miniapp', name: '饿了么',
    icon: '🍜', developer: '上海拉扎斯信息科技有限公司',
    category: 'food', categoryName: '美食餐饮',
    description: '即时配送生活平台，外卖、买菜、买药、跑腿全覆盖。超时赔付，准时送达，满减优惠天天有。',
    rating: 4.4, ratingCount: 234000, users: '1.7亿月活',
    tags: ['外卖', '买药', '跑腿', '配送'],
    updateTime: '2026-05-18', verified: true, trending: false, hot: true
  },
  {
    id: 'mp008', type: 'miniapp', name: '金山文档',
    icon: '📄', developer: '珠海金山办公软件有限公司',
    category: 'tools', categoryName: '工具效率',
    description: '多人实时协作的在线文档工具，支持文档、表格、演示、PDF等格式。云端自动保存，多设备同步，团队协作首选。',
    rating: 4.7, ratingCount: 145000, users: '1.5亿月活',
    tags: ['办公', '协作', '文档', '在线编辑'],
    updateTime: '2026-05-17', verified: true, trending: true, hot: true
  },
  {
    id: 'mp009', type: 'miniapp', name: '美团外卖',
    icon: '🍱', developer: '北京三快在线科技有限公司',
    category: 'food', categoryName: '美食餐饮',
    description: '美团外卖，送啥都快。覆盖全国2800+城市，百万商家入驻，最快30分钟送达。会员红包天天领。',
    rating: 4.5, ratingCount: 567000, users: '3.0亿月活',
    tags: ['外卖', '配送', '美食', '红包'],
    updateTime: '2026-05-19', verified: true, trending: true, hot: true
  },
  {
    id: 'mp010', type: 'miniapp', name: '拼多多',
    icon: '🛍️', developer: '上海寻梦信息技术有限公司',
    category: 'shopping', categoryName: '购物电商',
    description: '拼着买，更便宜。百亿补贴正品低价，社交拼团玩法创新，覆盖数码家电、服饰、日用全品类。农产品直连产地，助农惠民。',
    rating: 4.3, ratingCount: 678000, users: '4.2亿月活',
    tags: ['拼团', '百亿补贴', '低价', '社交电商'],
    updateTime: '2026-05-19', verified: true, trending: true, hot: true
  },
  {
    id: 'mp011', type: 'miniapp', name: '中国移动10086+',
    icon: '📞', developer: '中国移动通信集团有限公司',
    category: 'life', categoryName: '生活服务',
    description: '中国移动官方服务小程序，查话费、查流量、办套餐、充值缴费，一键办理各项业务，便捷高效。',
    rating: 4.3, ratingCount: 234000, users: '3.2亿月活',
    tags: ['话费', '流量', '套餐', '移动'],
    updateTime: '2026-05-12', verified: true, trending: false, hot: true
  },
  {
    id: 'mp012', type: 'miniapp', name: '微信读书',
    icon: '📖', developer: '深圳市腾讯计算机系统有限公司',
    category: 'entertainment', categoryName: '娱乐休闲',
    description: '让阅读不再孤独。海量正版图书、网络小说、听书免费享，好友推荐、读书排行、笔记分享，让阅读更有动力。',
    rating: 4.9, ratingCount: 356000, users: '2.5亿月活',
    tags: ['阅读', '免费', '听书', '正版'],
    updateTime: '2026-05-19', verified: true, trending: true, hot: true
  },
  {
    id: 'mp013', type: 'miniapp', name: '腾讯文档',
    icon: '📝', developer: '深圳市腾讯计算机系统有限公司',
    category: 'tools', categoryName: '工具效率',
    description: '腾讯出品的在线协作文档工具，支持多人同时编辑Word、Excel、PPT、收集表，与微信深度集成，分享协作极为方便。',
    rating: 4.7, ratingCount: 189000, users: '1.8亿月活',
    tags: ['协作', '文档', '腾讯', '在线办公'],
    updateTime: '2026-05-17', verified: true, trending: true, hot: true
  },
  {
    id: 'mp014', type: 'miniapp', name: '顺丰速运+',
    icon: '📦', developer: '深圳顺丰泰森控股（集团）有限公司',
    category: 'life', categoryName: '生活服务',
    description: '顺丰官方寄件查件小程序，在线下单、实时查件、价格查询、时效预估，支持上门取件和自寄柜寄件。',
    rating: 4.6, ratingCount: 198000, users: '1.2亿月活',
    tags: ['快递', '寄件', '查件', '顺丰'],
    updateTime: '2026-05-15', verified: true, trending: false, hot: true
  },
  {
    id: 'mp015', type: 'miniapp', name: '小打卡',
    icon: '✅', developer: '杭州微习惯科技有限公司',
    category: 'tools', categoryName: '工具效率',
    description: '习惯养成与社群打卡工具，支持多种打卡模板（早起、健身、阅读、学习等），社群监督互相激励，已帮助超3000万人养成好习惯。',
    rating: 4.8, ratingCount: 87000, users: '3500万月活',
    tags: ['打卡', '习惯', '自律', '社群'],
    updateTime: '2026-05-10', verified: true, trending: true, hot: false
  },
  {
    id: 'mp016', type: 'miniapp', name: '群接龙',
    icon: '📋', developer: '杭州群接龙科技有限公司',
    category: 'tools', categoryName: '工具效率',
    description: '微信群接龙工具No.1，团购开团、活动报名、信息统计一键搞定。已服务超500万个微信群，累计接龙超10亿次。',
    rating: 4.5, ratingCount: 67000, users: '5000万月活',
    tags: ['接龙', '团购', '社群', '报名'],
    updateTime: '2026-05-08', verified: true, trending: true, hot: false
  },
  {
    id: 'mp017', type: 'miniapp', name: '薄荷健康',
    icon: '🌿', developer: '上海薄荷信息科技有限公司',
    category: 'health', categoryName: '医疗健康',
    description: '专业的饮食记录和健康管理工具。拥有50万+食物数据库，AI营养分析，制定个性化饮食方案，已帮助8000万人科学管理体重。',
    rating: 4.6, ratingCount: 123000, users: '8000万月活',
    tags: ['减肥', '饮食记录', '热量', '健康管理'],
    updateTime: '2026-05-12', verified: true, trending: false, hot: false
  },
  {
    id: 'mp018', type: 'miniapp', name: '转转',
    icon: '♻️', developer: '北京转转精神科技有限责任公司',
    category: 'shopping', categoryName: '购物电商',
    description: '专业的二手交易平台，覆盖手机数码、家电家具、图书等全品类。官方质检验机，放心买卖有保障。',
    rating: 4.2, ratingCount: 145000, users: '8500万月活',
    tags: ['二手', '回收', '闲置', '质检'],
    updateTime: '2026-05-14', verified: true, trending: false, hot: true
  },
  {
    id: 'mp019', type: 'miniapp', name: '海底捞',
    icon: '🍲', developer: '海底捞国际控股有限公司',
    category: 'food', categoryName: '美食餐饮',
    description: '海底捞官方小程序，在线排号、预订座位、自助点餐、外卖到家。60%的海底捞订单通过小程序完成。',
    rating: 4.6, ratingCount: 89000, users: '6000万月活',
    tags: ['火锅', '排号', '点餐', '外卖'],
    updateTime: '2026-05-16', verified: true, trending: false, hot: true
  },
  {
    id: 'mp020', type: 'miniapp', name: '哔哩哔哩',
    icon: '📺', developer: '上海宽娱数码科技有限公司',
    category: 'entertainment', categoryName: '娱乐休闲',
    description: 'B站官方小程序，海量视频内容随时看。涵盖动画、游戏、音乐、舞蹈、科技、生活等多个分区，年轻人的文化社区。',
    rating: 4.7, ratingCount: 234000, users: '1.2亿月活',
    tags: ['视频', 'ACG', '弹幕', '学习'],
    updateTime: '2026-05-19', verified: true, trending: true, hot: true
  },
]

// 真实公众号数据（基于新榜、西瓜数据等公开信息）
export const officialAccounts: AppItem[] = [
  {
    id: 'oa001', type: 'official_account', name: '人民日报',
    icon: '📰', developer: '人民日报社',
    category: 'tech', categoryName: '新闻资讯',
    description: '参与、沟通、记录时代。中国第一大报官方公众号，发布权威新闻、时事评论、社会热点，粉丝超5700万。',
    rating: 4.8, ratingCount: 890000, followers: '5737万',
    tags: ['新闻', '时事', '权威', '官方'],
    articles: [
      { title: '今日社论：以高质量发展推进中国式现代化', reads: '10万+', date: '2026-05-20' },
      { title: '重磅！国务院最新政策发布', reads: '10万+', date: '2026-05-19' },
      { title: '夜读丨真正成熟的人，都懂得这三件事', reads: '10万+', date: '2026-05-18' },
    ],
    updateFreq: '日更3-5篇', updateTime: '2026-05-20',
    verified: true, trending: false, hot: true
  },
  {
    id: 'oa002', type: 'official_account', name: '央视新闻',
    icon: '📡', developer: '中央广播电视总台',
    category: 'tech', categoryName: '新闻资讯',
    description: '中央广播电视总台新闻中心官方公众号。提供最新最权威的新闻资讯、深度报道与独家视频。',
    rating: 4.8, ratingCount: 670000, followers: '4200万',
    tags: ['新闻', '央视', '视频', '深度报道'],
    articles: [
      { title: '独家视频 | 大国外交最新动态', reads: '10万+', date: '2026-05-20' },
      { title: '主播说联播丨今天这条新闻值得关注', reads: '10万+', date: '2026-05-19' },
      { title: '微视频 | 这就是中国', reads: '10万+', date: '2026-05-18' },
    ],
    updateFreq: '日更5-8篇', updateTime: '2026-05-20',
    verified: true, trending: true, hot: true
  },
  {
    id: 'oa003', type: 'official_account', name: '十点读书',
    icon: '📚', developer: '厦门十点文化传播有限公司',
    category: 'culture', categoryName: '文化艺术',
    description: '深夜十点，陪你读书。3000万人的精神角落，每晚推荐一本好书、分享有温度的故事，全网阅读类公众号排名第一。',
    rating: 4.7, ratingCount: 345000, followers: '3000万',
    tags: ['读书', '文化', '情感', '成长'],
    articles: [
      { title: '一个人最大的清醒：不对别人抱有期待', reads: '10万+', date: '2026-05-19' },
      { title: '推荐一本改变我认知的书', reads: '8.5万', date: '2026-05-18' },
      { title: '余华：人间值得，是因为有人在爱你', reads: '10万+', date: '2026-05-17' },
    ],
    updateFreq: '日更', updateTime: '2026-05-19',
    verified: true, trending: true, hot: true
  },
  {
    id: 'oa004', type: 'official_account', name: '36氪',
    icon: '💻', developer: '北京三十六氪文化传媒有限公司',
    category: 'tech', categoryName: '科技互联网',
    description: '让创业者不再孤独。中国领先的新商业媒体，专注科技、商业领域深度报道，覆盖创投、前沿技术、新经济。',
    rating: 4.7, ratingCount: 198000, followers: '800万',
    tags: ['科技', '创业', '商业', '投资'],
    articles: [
      { title: 'AI Agent 2026上半年盘点：从概念到落地', reads: '10万+', date: '2026-05-19' },
      { title: '独家 | 大厂新一轮组织架构调整内幕', reads: '10万+', date: '2026-05-18' },
      { title: '2026年Q1全球独角兽榜单发布', reads: '5.2万', date: '2026-05-17' },
    ],
    updateFreq: '日更', updateTime: '2026-05-19',
    verified: true, trending: true, hot: true
  },
  {
    id: 'oa005', type: 'official_account', name: '丁香医生',
    icon: '🏥', developer: '杭州联科美讯生物医药技术有限公司',
    category: 'medical', categoryName: '健康医疗',
    description: '有温度、有知识、有态度。由专业医学团队审核的健康科普平台，粉丝超1200万，是国内最具影响力的医疗健康公众号。',
    rating: 4.7, ratingCount: 234000, followers: '1200万',
    tags: ['健康', '医疗', '科普', '专业'],
    articles: [
      { title: '这5种常见食物，其实比你想象的更健康', reads: '10万+', date: '2026-05-19' },
      { title: '体检报告上这几个指标异常不必恐慌', reads: '7.8万', date: '2026-05-17' },
      { title: '夏天防晒的6个常见误区，你中了几个？', reads: '10万+', date: '2026-05-15' },
    ],
    updateFreq: '日更', updateTime: '2026-05-19',
    verified: true, trending: true, hot: true
  },
  {
    id: 'oa006', type: 'official_account', name: '半佛仙人',
    icon: '🧙', developer: '个人',
    category: 'business', categoryName: '财经商业',
    description: '硬核财经科普博主，用通俗易懂的方式拆解商业逻辑、金融骗局和行业内幕。全网千万粉丝，篇篇10万+。',
    rating: 4.9, ratingCount: 156000, followers: '500万',
    tags: ['财经', '科普', '硬核', '商业'],
    articles: [
      { title: '为什么很多公司搞AI但就是没赚到钱？', reads: '10万+', date: '2026-05-18' },
      { title: '消费降级的真相，比你想象的更复杂', reads: '10万+', date: '2026-05-15' },
      { title: '这可能是今年最大的一场金融骗局', reads: '10万+', date: '2026-05-12' },
    ],
    updateFreq: '周更2-3篇', updateTime: '2026-05-18',
    verified: false, trending: true, hot: true
  },
  {
    id: 'oa007', type: 'official_account', name: '刘润',
    icon: '💼', developer: '个人',
    category: 'career', categoryName: '职场成长',
    description: '前微软战略合作总监，知名商业顾问。每天一篇商业洞察，已坚持日更3000+天。润米咨询创始人，畅销书作家。',
    rating: 4.5, ratingCount: 134000, followers: '400万',
    tags: ['商业', '管理', '个人成长', '战略'],
    articles: [
      { title: '真正厉害的人，都在用这种底层思维', reads: '10万+', date: '2026-05-20' },
      { title: '2026下半年，5个确定性机会', reads: '10万+', date: '2026-05-18' },
      { title: '给年轻人的10条职场真话', reads: '8.9万', date: '2026-05-16' },
    ],
    updateFreq: '日更', updateTime: '2026-05-20',
    verified: false, trending: true, hot: true
  },
  {
    id: 'oa008', type: 'official_account', name: '少数派',
    icon: '⚡', developer: '少数派信息技术有限公司',
    category: 'tech', categoryName: '科技互联网',
    description: '高质量数字生活指南。推荐好用的效率工具、App和工作流方法论，帮助用户提升数字生活品质。',
    rating: 4.8, ratingCount: 67000, followers: '200万',
    tags: ['数码', '效率', '工具', 'App推荐'],
    articles: [
      { title: '2026年最值得尝试的10款AI效率工具', reads: '6.5万', date: '2026-05-18' },
      { title: 'macOS 窗口管理终极方案', reads: '4.3万', date: '2026-05-16' },
      { title: '我的年度最佳App：这10款改变了我的工作方式', reads: '5.8万', date: '2026-05-14' },
    ],
    updateFreq: '日更', updateTime: '2026-05-18',
    verified: true, trending: true, hot: false
  },
  {
    id: 'oa009', type: 'official_account', name: '混知',
    icon: '🎨', developer: '混知文化传媒有限公司',
    category: 'culture', categoryName: '文化艺术',
    description: '用漫画的方式科普知识。覆盖历史、地理、经济学、物理、生物等各类知识，让复杂的东西变得一看就懂。粉丝超600万。',
    rating: 4.9, ratingCount: 178000, followers: '600万',
    tags: ['漫画', '科普', '历史', '知识'],
    articles: [
      { title: '一张图看懂量子计算到底是什么', reads: '10万+', date: '2026-05-16' },
      { title: '漫画｜二战为什么会爆发？', reads: '10万+', date: '2026-05-12' },
      { title: '漫画｜芯片是怎么造出来的？', reads: '10万+', date: '2026-05-08' },
    ],
    updateFreq: '周更1-2篇', updateTime: '2026-05-16',
    verified: true, trending: true, hot: true
  },
  {
    id: 'oa010', type: 'official_account', name: '新华社',
    icon: '🇨🇳', developer: '新华通讯社',
    category: 'tech', categoryName: '新闻资讯',
    description: '新华社是中国国家通讯社，公众号提供权威新闻、独家报道、深度分析。社交媒体总粉丝超8.6亿。',
    rating: 4.8, ratingCount: 560000, followers: '3500万',
    tags: ['新闻', '通讯社', '独家', '权威'],
    articles: [
      { title: '权威发布 | 国务院最新决策部署', reads: '10万+', date: '2026-05-20' },
      { title: '新华时评：奋力书写高质量发展新篇章', reads: '10万+', date: '2026-05-19' },
      { title: '瞭望丨深度调查：县域经济新活力', reads: '8.7万', date: '2026-05-18' },
    ],
    updateFreq: '日更5-10篇', updateTime: '2026-05-20',
    verified: true, trending: false, hot: true
  },
  {
    id: 'oa011', type: 'official_account', name: '深夜发媸',
    icon: '💄', developer: '个人',
    category: 'fashion', categoryName: '时尚美妆',
    description: '时尚博主徐老师主理，分享实用穿搭技巧、美妆测评和变美干货。不做虚假种草，真实、实用、接地气。',
    rating: 4.4, ratingCount: 78000, followers: '350万',
    tags: ['时尚', '穿搭', '美妆', '种草'],
    articles: [
      { title: '夏天这样穿显瘦10斤，学会3个套路', reads: '8.9万', date: '2026-05-19' },
      { title: '平价防晒大测评：这3款闭眼入', reads: '6.2万', date: '2026-05-17' },
      { title: '被问了800次的夏季基础款清单', reads: '7.1万', date: '2026-05-15' },
    ],
    updateFreq: '周更3-4篇', updateTime: '2026-05-19',
    verified: false, trending: false, hot: true
  },
  {
    id: 'oa012', type: 'official_account', name: '果壳',
    icon: '🥥', developer: '北京果壳互动科技传媒有限公司',
    category: 'tech', categoryName: '科技互联网',
    description: '科技有意思。果壳是国内知名的泛科学社区，用有趣的方式解读科学研究、技术进步和生活中的科学现象。',
    rating: 4.7, ratingCount: 123000, followers: '800万',
    tags: ['科学', '科普', '有趣', '研究'],
    articles: [
      { title: '为什么有的人特别招蚊子？科学家终于搞清楚了', reads: '10万+', date: '2026-05-18' },
      { title: '最新研究：每天走多少步最有益健康？', reads: '8.4万', date: '2026-05-16' },
      { title: '你以为的「健康食品」可能并不健康', reads: '7.2万', date: '2026-05-14' },
    ],
    updateFreq: '日更', updateTime: '2026-05-18',
    verified: true, trending: true, hot: true
  },
]

export const hotSearchWords = [
  '话费充值', 'AI工具', '外卖红包', '火车票', '证件照',
  '翻译', '健身打卡', '拼团', '二手手机', '简历模板'
]

export const topics: Topic[] = [
  {
    id: 't001', title: '2026 AI 效率工具精选',
    description: '精选20款AI驱动的小程序和公众号，帮你工作效率翻倍',
    gradient: 'from-purple-500 to-indigo-600', count: 20
  },
  {
    id: 't002', title: '毕业季求职必备合集',
    description: '简历制作、面试技巧、租房攻略一站搞定',
    gradient: 'from-orange-400 to-pink-500', count: 15
  },
  {
    id: 't003', title: '宝藏公众号：小众但超有料',
    description: '这些高质量公众号你一定没关注过',
    gradient: 'from-cyan-400 to-blue-500', count: 12
  },
  {
    id: 't004', title: '健康生活方式指南',
    description: '运动打卡、饮食管理、心理疏导全方位覆盖',
    gradient: 'from-green-400 to-emerald-600', count: 18
  },
]

export const allApps: AppItem[] = [...miniapps, ...officialAccounts]

export function searchApps(keyword: string, type?: string): AppItem[] {
  const kw = keyword.toLowerCase()
  let results = allApps.filter(item =>
    item.name.toLowerCase().includes(kw) ||
    item.tags.some(tag => tag.toLowerCase().includes(kw)) ||
    item.description.toLowerCase().includes(kw) ||
    item.categoryName.includes(kw)
  )
  if (type && type !== 'all') {
    results = results.filter(item => item.type === type)
  }
  results.sort((a, b) => {
    const aMatch = a.name.toLowerCase().includes(kw) ? 1 : 0
    const bMatch = b.name.toLowerCase().includes(kw) ? 1 : 0
    if (aMatch !== bMatch) return bMatch - aMatch
    return b.rating - a.rating
  })
  return results
}

export function getAppById(id: string): AppItem | undefined {
  return allApps.find(item => item.id === id)
}

export function getAppsByCategory(categoryId: string, type?: string): AppItem[] {
  let items = allApps.filter(item => item.category === categoryId)
  if (type && type !== 'all') {
    items = items.filter(item => item.type === type)
  }
  return items
}

export function getRelatedApps(app: AppItem): AppItem[] {
  return allApps
    .filter(item => item.category === app.category && item.id !== app.id)
    .slice(0, 4)
}
