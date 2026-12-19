export const APP_NAME = 'world-loom'
export const VERSION = '3.1.1'
export const SCHEMA_VERSION = 3

export const TYPE_META = {
  '人物': { color: '#d1668a', short: '人' },
  '地点': { color: '#3d9a8b', short: '地' },
  '概念': { color: '#7b6bd6', short: '概' },
  '物件': { color: '#c08a3e', short: '物' },
  '事件': { color: '#d97757', short: '事' },
  '情节': { color: '#c2557a', short: '情' },
  '氛围': { color: '#5e93c9', short: '氛' },
  '规则': { color: '#4c7f6b', short: '规' },
  '组织': { color: '#8b6f47', short: '组' },
}
export const TYPES = Object.keys(TYPE_META)

export const STATUS_META = {
  inbox: { label: '收件箱', color: '#5e93c9' },
  canon: { label: '已入典', color: '#3d9a8b' },
  draft: { label: '草稿箱', color: '#8796a8' },
  archived: { label: '已归档', color: '#8b8f98' },
}
export const STATUSES = Object.keys(STATUS_META)

export const TIER_META = {
  core: { label: '核心', color: '#e0a13a', weight: 4 },
  pillar: { label: '支柱', color: '#7b6bd6', weight: 3 },
  support: { label: '支撑', color: '#3d9a8b', weight: 2 },
  accent: { label: '点缀', color: '#8796a8', weight: 1 },
}
export const TIER_ORDER = ['core', 'pillar', 'support', 'accent']

export const LINK_KIND_META = {
  support: { label: '支撑', color: '#3d9a8b' },
  conflict: { label: '冲突', color: '#d16657' },
  echo: { label: '呼应', color: '#5e93c9' },
}

export const SCOPE_META = {
  story: { label: '故事', color: '#d97757' },
  world: { label: '故事世界', color: '#3d9a8b' },
  both: { label: '两者皆是', color: '#7b6bd6' },
  auto: { label: '自动判断', color: '#8796a8' },
}

export const SOURCE_KINDS = {
  original: '原创',
  excerpt: '作品片段',
  image: '图片/截图',
  other: '其他',
}

export const LIFE_STATUS = {
  alive: '在世',
  dead: '已故',
  missing: '失踪',
  unknown: '未知',
}

export const ALIGNMENTS = [
  '守序善良', '中立善良', '混乱善良',
  '守序中立', '绝对中立', '混乱中立',
  '守序邪恶', '中立邪恶', '混乱邪恶',
]

export const RELATION_KINDS = {
  ally: { label: '盟友', color: '#3d9a8b' },
  enemy: { label: '敌对', color: '#d16657' },
  family: { label: '亲属', color: '#c08a3e' },
  love: { label: '爱慕', color: '#d1668a' },
  rival: { label: '对手', color: '#7b6bd6' },
  mentor: { label: '师承', color: '#5e93c9' },
  other: { label: '其他', color: '#8796a8' },
}

export const REGION_KINDS = {
  continent: { label: '大陆/大洲', depth: 0 },
  country: { label: '国家', depth: 1 },
  province: { label: '省/州', depth: 2 },
  city: { label: '城市', depth: 3 },
  district: { label: '区/街区', depth: 4 },
  street: { label: '街道', depth: 5 },
  landmark: { label: '地标', depth: 5 },
  floor: { label: '楼层/房间', depth: 5 },
  nature: { label: '自然地理', depth: 2 },
}
export const NATURE_TYPES = {
  forest: '森林',
  desert: '沙漠/荒原',
  sea: '海洋/湖泊',
  mountain: '山脉',
  wetland: '沼泽',
  other: '其他',
}
export const REGION_COLORS = ['#3d9a8b', '#5b83c9', '#8a6fd1', '#c56d8e', '#c2903f', '#6a9b55', '#b96a52', '#6f8299']

export const LORE_CATEGORIES = ['植物', '动物', '势力', '文化', '规则', '历史', '地理', '道路', '总纲', '细节', '其他']

export const LORE_CATEGORY_META = {
  '植物': { short: '植', color: '#5f9b58' }, '动物': { short: '兽', color: '#b7793f' },
  '势力': { short: '势', color: '#8a6fd1' }, '文化': { short: '文', color: '#c56d8e' },
  '规则': { short: '规', color: '#4c7f6b' }, '历史': { short: '史', color: '#6f8299' },
  '地理': { short: '地', color: '#3d9a8b' }, '道路': { short: '路', color: '#8b7a63' },
  '总纲': { short: '纲', color: '#5e93c9' }, '细节': { short: '细', color: '#8796a8' },
  '其他': { short: '他', color: '#8796a8' },
}

export const SPATIAL_LAYERS = {
  ground: { label: '地表', color: '#5b83c9' },
  underground: { label: '地下', color: '#6b5bd6' },
  sky: { label: '天空/浮空', color: '#5e93c9' },
  interior: { label: '室内/楼层', color: '#c2903f' },
  custom: { label: '自定义', color: '#8796a8' },
}
export const DEFAULT_LAYER_ID = 'layer-surface'

export const ROUTE_KINDS = {
  road: { label: '道路', color: '#8b7a63' },
  water: { label: '水路', color: '#3f7fb5' },
  air: { label: '航路', color: '#5e93c9' },
  tunnel: { label: '地道', color: '#7b6bd6' },
  secret: { label: '密道 / 隐蔽通道', color: '#d97757' },
  other: { label: '其他', color: '#8796a8' },
}

export const SERIES_KINDS = {
  main: { label: '主线系列', color: '#3b6ea5' },
  pov: { label: 'POV 视角系列', color: '#7b6bd6' },
  side: { label: '支线系列', color: '#3d9a8b' },
  prequel: { label: '前传 / 外传', color: '#c2903f' },
  other: { label: '其他', color: '#8796a8' },
}

export const TIME_RELIABILITY = {
  exact: '精确',
  approx: '约略',
  fuzzy: '模糊',
  unreliable: '不可靠叙述',
}

export const EVENT_EFFECT_TYPES = {
  move: '移动区域',
  life: '生死状态',
  relation: '建立/变更关系',
  relationRemove: '解除关系',
  region: '区域状态',
  tag: '增删标签',
}

export const BEAT_LABELS = [
  '扰动事件 Monkey Wrench',
  '进入奇异世界 Enter Bizarre World',
  '巨大成功 Grounded Success',
  '全力以赴 All In',
  '巨大失败 Vanity Fair',
  '重返初心 Soft Box Revisited',
  '最终对决 Final Showdown',
]

export const CAMOUFLAGE_FLAGS = [
  { key: 'names', label: '替换人名', hint: '不复用原人物姓名，生成新的名字。' },
  { key: 'places', label: '替换地名', hint: '改换地点、机构、街道等专名。' },
  { key: 'concepts', label: '概念换壳', hint: '保留概念功能，换掉标志性名词与组合。' },
  { key: 'description', label: '重写描述', hint: '只迁移情绪与结构，不复用原句和段落。' },
  { key: 'transposition', label: '时代/场景移植', hint: '把素材平移到另一种时代或语境。' },
  { key: 'recombination', label: '角色重组', hint: '交换角色职能、立场或阵营。' },
]

export const GENERATE_MODES = {
  world: '世界观/设定',
  story: '故事',
  reconcile: '圆场建议',
}

export const MAX_TEXT = 200000
