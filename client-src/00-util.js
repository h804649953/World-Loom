/* Shared client metadata, API access, and small pure helpers. */

const T = {
  types: {
    '人物': { color: '#d1668a', short: '人' }, '地点': { color: '#3d9a8b', short: '地' },
    '概念': { color: '#7b6bd6', short: '概' }, '物件': { color: '#c08a3e', short: '物' },
    '事件': { color: '#d97757', short: '事' }, '情节': { color: '#c2557a', short: '情' },
    '氛围': { color: '#5e93c9', short: '氛' }, '规则': { color: '#4c7f6b', short: '规' },
    '组织': { color: '#8b6f47', short: '组' },
  },
  typeList: ['人物', '地点', '概念', '物件', '事件', '情节', '氛围', '规则', '组织'],
  statuses: {
    inbox: { label: '收件箱', color: '#5e93c9' }, canon: { label: '已入典', color: '#3d9a8b' },
    draft: { label: '草稿箱', color: '#8796a8' }, archived: { label: '已归档', color: '#8b8f98' },
  },
  statusList: ['inbox', 'canon', 'draft', 'archived'],
  tiers: {
    core: { label: '核心', color: '#e0a13a' }, pillar: { label: '支柱', color: '#7b6bd6' },
    support: { label: '支撑', color: '#3d9a8b' }, accent: { label: '点缀', color: '#8796a8' },
  },
  tierList: ['core', 'pillar', 'support', 'accent'],
  linkKinds: { support: '支撑', conflict: '冲突', echo: '呼应' },
  scopes: {
    auto: { label: '自动判断', color: '#8796a8' }, story: { label: '故事', color: '#d97757' },
    world: { label: '故事世界', color: '#3d9a8b' }, both: { label: '两者皆是', color: '#7b6bd6' },
  },
  scopeList: ['auto', 'story', 'world', 'both'],
  sources: { original: '原创', excerpt: '作品片段', image: '图片/截图', other: '其他' },
  life: { alive: '在世', dead: '已故', missing: '失踪', unknown: '未知' },
  alignments: ['守序善良', '中立善良', '混乱善良', '守序中立', '绝对中立', '混乱中立', '守序邪恶', '中立邪恶', '混乱邪恶'],
  relationKinds: {
    ally: { label: '盟友', color: '#3d9a8b' }, enemy: { label: '敌对', color: '#d16657' },
    family: { label: '亲属', color: '#c08a3e' }, love: { label: '爱慕', color: '#d1668a' },
    rival: { label: '对手', color: '#7b6bd6' }, mentor: { label: '师承', color: '#5e93c9' },
    other: { label: '其他', color: '#8796a8' },
  },
  relationList: ['ally', 'enemy', 'family', 'love', 'rival', 'mentor', 'other'],
  regionKinds: {
    continent: '大陆/大洲', country: '国家', province: '省/州', city: '城市', district: '区/街区',
    street: '街道', landmark: '地标', floor: '楼层/房间', nature: '自然地理',
  },
  regionOrder: ['continent', 'country', 'province', 'city', 'district', 'street', 'landmark', 'floor', 'nature'],
  natureTypes: { forest: '森林', desert: '沙漠/荒原', sea: '海洋/湖泊', mountain: '山脉', wetland: '沼泽', other: '其他' },
  regionPalette: ['#3d9a8b', '#5b83c9', '#8a6fd1', '#c56d8e', '#c2903f', '#6a9b55', '#b96a52', '#6f8299'],
  loreCategories: ['植物', '动物', '势力', '文化', '规则', '历史', '地理', '道路', '总纲', '细节', '其他'],
  loreCategoryMeta: {
    '植物': { short: '植', color: '#5f9b58' }, '动物': { short: '兽', color: '#b7793f' },
    '势力': { short: '势', color: '#8a6fd1' }, '文化': { short: '文', color: '#c56d8e' },
    '规则': { short: '规', color: '#4c7f6b' }, '历史': { short: '史', color: '#6f8299' },
    '地理': { short: '地', color: '#3d9a8b' }, '道路': { short: '路', color: '#8b7a63' },
    '总纲': { short: '纲', color: '#5e93c9' }, '细节': { short: '细', color: '#8796a8' }, '其他': { short: '他', color: '#8796a8' },
  },
  layerKinds: {
    ground: { label: '地表', color: '#5b83c9' }, underground: { label: '地下', color: '#6b5bd6' },
    sky: { label: '天空/浮空', color: '#5e93c9' }, interior: { label: '室内/楼层', color: '#c2903f' }, custom: { label: '自定义', color: '#8796a8' },
  },
  layerKindList: ['ground', 'underground', 'sky', 'interior', 'custom'],
  defaultLayerId: 'layer-surface',
  routeKinds: {
    road: { label: '道路', color: '#8b7a63' }, water: { label: '水路', color: '#3f7fb5' }, air: { label: '航路', color: '#5e93c9' },
    tunnel: { label: '地道', color: '#7b6bd6' }, secret: { label: '密道 / 隐蔽通道', color: '#d97757' }, other: { label: '其他', color: '#8796a8' },
  },
  routeKindList: ['road', 'water', 'air', 'tunnel', 'secret', 'other'],
  seriesKinds: {
    main: { label: '主线系列', color: '#3b6ea5' }, pov: { label: 'POV 视角系列', color: '#7b6bd6' },
    side: { label: '支线系列', color: '#3d9a8b' }, prequel: { label: '前传/外传', color: '#c2903f' }, other: { label: '其他', color: '#8796a8' },
  },
  seriesKindList: ['main', 'pov', 'side', 'prequel', 'other'],
  reliability: { exact: '精确', approx: '约略', fuzzy: '模糊', unreliable: '不可靠叙述' },
  reliabilityList: ['exact', 'approx', 'fuzzy', 'unreliable'],
  beats: [
    '扰动事件 Monkey Wrench', '进入奇异世界 Enter Bizarre World', '巨大成功 Grounded Success',
    '全力以赴 All In', '巨大失败 Vanity Fair', '重返初心 Soft Box Revisited', '最终对决 Final Showdown',
  ],
  camouflage: [
    { key: 'names', label: '替换人名', hint: '不复用原人物姓名，生成新的名字。' },
    { key: 'places', label: '替换地名', hint: '改换地点、机构、街道等专名。' },
    { key: 'concepts', label: '概念换壳', hint: '保留概念功能，换掉标志性名词与组合。' },
    { key: 'description', label: '重写描述', hint: '只迁移情绪与结构，不复用原句和段落。' },
    { key: 'transposition', label: '时代/场景移植', hint: '把素材平移到另一种时代或语境。' },
    { key: 'recombination', label: '角色重组', hint: '交换角色职能、立场或阵营。' },
  ],
  effectTypes: { move: '移动区域', life: '生死状态', relation: '建立/变更关系', relationRemove: '解除关系', region: '区域状态', tag: '增删标签' },
  lifeList: ['alive', 'dead', 'missing', 'unknown'],
  tiers_color: { core: '#e0a13a', pillar: '#7b6bd6', support: '#3d9a8b', accent: '#8796a8' },
  severities: { high: '高', medium: '中', low: '低' },
}

const AppContext = React.createContext(null)
const useApp = () => React.useContext(AppContext)

const API_BASE = (() => {
  try { return new URL('world-loom/api', document.baseURI).pathname } catch { return '/world-loom/api' }
})()
const ASSET_BASE = (() => {
  try { return new URL('world-loom/asset/', document.baseURI).pathname } catch { return '/world-loom/asset/' }
})()

function loomEngine(){
 try{return JSON.parse(localStorage.getItem('loom-active-engine'))||null}catch{return null}
}
async function api(action, payload, opts = {}) {
  if(['ai.reviewChapter','ai.reviseChapter','ai.pipelineChapter','ai.generateBrief','ai.chat','ai.finalize','style.generateGuide'].includes(action)){
    const engine=loomEngine()||{model:'default',depth:'均衡'}
    if(engine.model?.startsWith('profile:')){
      const p=(await api('model.catalog',{})).profiles.find(x=>x.id===engine.model)
      if(!p)throw Error('连接已移除，请重新选择模型')
      if(['api','codex'].includes(p.kind)&&!window.confirm('向 '+(p.url||p.label)+' 发送本次任务所需章节与资料，可能产生费用。继续？'))throw Error('取消发送')
    }
    if(engine.model==='codex'&&!window.confirm('将所需章节与资料发送到 Codex CLI 处理？'))throw Error('取消发送')
    payload={...payload,engine}
  }
  let res
  try {
    res = await fetch(API_BASE, {
      method: 'POST', credentials: 'same-origin',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ action, payload: payload || {} }), signal: opts.signal,
    })
  } catch (err) {
    if (err && err.name === 'AbortError') throw err
    throw new Error('连接织境本地服务失败，请确认插件已启用后刷新页面。')
  }
  let data = null
  try { data = await res.json() } catch {}
  if (!res.ok || !data || data.ok === false) throw new Error((data && data.error) || `请求失败（HTTP ${res.status}）`)
  return data
}

const assetUrl = (assetId) => `${ASSET_BASE}${encodeURIComponent(assetId)}`
const uid = (prefix) => `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
const cls = (...parts) => parts.flat().filter(Boolean).join(' ')
const rawText = (insp) => ((insp && insp.processedText && insp.processedText.trim()) || (insp && insp.text) || '').trim()
const cleanText = (v) => (v == null ? '' : String(v))
const excerpt = (text, n = 90) => {
  const s = cleanText(text).replace(/\s+/g, ' ').trim()
  return s.length > n ? `${s.slice(0, n)}…` : s
}
const clamp = (v, min, max) => Math.max(min, Math.min(max, v))
const numOrNull = (v) => {
  if (v === null || v === undefined || v === '') return null
  const n = Number(v)
  return Number.isFinite(n) ? n : null
}
const fmtTime = (t, unit = '年') => (t === null || t === undefined ? '' : `${t} ${unit}`)
const regionOf = (world, id) => (world.regions || []).find((r) => r.id === id) || null
const regionLabel = (world, id) => { const r = regionOf(world, id); return r ? r.name : '未归属' }
const charOf = (world, id) => (world.characters || []).find((c) => c.id === id) || null
const inspOf = (world, id) => (world.inspirations || []).find((i) => i.id === id) || null
const storyOf = (world, id) => (world.stories || []).find((s) => s.id === id) || null
const seriesOf = (world, id) => (world.series || []).find((s) => s.id === id) || null
const chapterOf = (world, id) => (world.chapters || []).find((c) => c.id === id) || null
const layerOf = (world, id) => (world.layers || []).find((l) => l.id === id) || null
const layerName = (world, id) => { const l = layerOf(world, id); return l ? l.name : '地表' }
const routeOf = (world, id) => (world.routes || []).find((r) => r.id === id) || null
const num = (v, fallback = 0) => { const n = Number(v); return Number.isFinite(n) ? n : fallback }

function fuzzyScore(query, text) {
  const q = cleanText(query).toLowerCase().replace(/\s+/g, '')
  if (!q) return 1
  const t = cleanText(text).toLowerCase()
  if (!t) return 0
  const idx = t.indexOf(q)
  if (idx >= 0) return 110 - Math.min(30, Math.floor(idx / 8))
  let qi = 0; let streak = 0; let best = 0; let last = -2; let gaps = 0
  for (let i = 0; i < t.length && qi < q.length; i += 1) {
    if (t[i] === q[qi]) {
      qi += 1; streak += 1; best = Math.max(best, streak)
      if (last >= 0 && i - last > 3) gaps += 1
      last = i
    } else streak = 0
  }
  if (qi < q.length) return 0
  const coverage = qi / q.length
  return Math.round(coverage * 50 + best * 6 + Math.max(0, 18 - gaps * 4))
}

function parseNumField(v) {
  if (v === '' || v === null || v === undefined) return null
  const n = Number(v)
  return Number.isFinite(n) ? n : null
}

function effectiveChapterTimes(series, chapters = []) {
  const list = (chapters || []).filter((c) => c.seriesId === series.id).slice().sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0) || String(a.createdAt || '').localeCompare(String(b.createdAt || '')))
  const tl = series.timeline || {}
  const start = numOrNull(tl.start) ?? 0
  const gapNum = numOrNull(tl.gap)
  const gap = gapNum !== null && gapNum > 0 ? gapNum : 1
  let cursor = start
  return list.map((ch, i) => {
    const tf = numOrNull(ch.time && ch.time.from); const tt = numOrNull(ch.time && ch.time.to)
    let from; let to; let source
    if (tf !== null || tt !== null) {
      from = tf !== null ? tf : tt; to = tt !== null ? tt : from
      if (to < from) { const tmp = from; from = to; to = tmp }
      source = 'set'
    } else { from = cursor + (i === 0 ? 0 : gap); to = from; source = 'fuzzy' }
    const reliability = T.reliability[ch.time && ch.time.reliability] ? ch.time.reliability : (source === 'fuzzy' ? 'fuzzy' : 'approx')
    const out = { chapterId: ch.id, order: Number(ch.order) || i, title: ch.title || '未命名章节', from, to, source, reliability, label: (ch.time && ch.time.label) || '', note: (ch.time && ch.time.note) || '', chapter: ch }
    cursor = to
    return out
  })
}

function seriesTimeline(world, seriesId) {
  const series = seriesOf(world, seriesId)
  if (!series) return null
  const chapterTimes = effectiveChapterTimes(series, world.chapters)
  const start = numOrNull(series.timeline && series.timeline.start) ?? 0
  const coords = chapterTimes.flatMap((c) => [c.from, c.to])
  const min = coords.length ? Math.min(start, ...coords) : start
  const rawMax = coords.length ? Math.max(...coords) : start
  return {
    seriesId: series.id, unit: (series.timeline && series.timeline.unit) || (world.time && world.time.unit) || '年',
    start, min, max: rawMax > min ? rawMax : min + 1, chapterTimes,
    fuzzyCount: chapterTimes.filter((c) => c.source === 'fuzzy').length, note: (series.timeline && series.timeline.note) || '',
  }
}

function timeRange(world, seriesId) {
  const unit = (world.time && world.time.unit) || '年'
  if (seriesId) {
    const tl = seriesTimeline(world, seriesId)
    if (tl) return { min: tl.min, max: tl.max, unit: tl.unit }
  }
  const min = numOrNull(world.time && world.time.min) ?? 0
  const max = numOrNull(world.time && world.time.max) ?? 100
  return { min, max: Math.max(min, max), unit }
}

function isActiveAt(insp, t) {
  const from = insp.time && insp.time.from; const to = insp.time && insp.time.to
  if (from !== null && from !== undefined && t < from) return false
  if (to !== null && to !== undefined && t > to) return false
  return true
}

function rangeStatusAt(from, to, t) {
  if (t < from) return 'future'
  if (t > (to !== null && to !== undefined ? to : from)) return 'past'
  return 'active'
}
function formatTimeNumber(n, unit = '年') {
  if (n === null || n === undefined || Number.isNaN(Number(n))) return ''
  const v = Math.round(Number(n) * 100) / 100
  return `${v} ${unit}`
}

function compressImage(file) {
  return new Promise((resolve, reject) => {
    if (!file || !/^image\//.test(file.type || '')) { reject(new Error('请选择图片文件。')); return }
    if (file.size > 20 * 1024 * 1024) { reject(new Error('图片超过 20MB，请先压缩或裁剪。')); return }
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('读取图片失败。'))
    reader.onload = () => {
      const original = String(reader.result || '')
      if (file.size <= 650 * 1024) { resolve(original); return }
      const img = new Image()
      img.onload = () => {
        try {
          const maxSide = 1600
          const scale = Math.min(1, maxSide / Math.max(img.width, img.height))
          const cw = Math.max(1, Math.round(img.width * scale)); const ch = Math.max(1, Math.round(img.height * scale))
          const canvas = document.createElement('canvas'); canvas.width = cw; canvas.height = ch
          const c = canvas.getContext('2d')
          c.drawImage(img, 0, 0, cw, ch)
          resolve(canvas.toDataURL('image/webp', 0.86))
        } catch { resolve(original) }
      }
      img.onerror = () => resolve(original)
      img.src = original
    }
    reader.readAsDataURL(file)
  })
}

function loadPrefs() {
  try { return JSON.parse(localStorage.getItem('world-loom.prefs') || '{}') || {} } catch { return {} }
}
function savePrefs(patch) {
  try { localStorage.setItem('world-loom.prefs', JSON.stringify({ ...loadPrefs(), ...patch })) } catch {}
}

function downloadText(filename, text, mime = 'text/plain;charset=utf-8') {
  const blob = new Blob([text], { type: mime })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url; a.download = filename
  document.body.appendChild(a); a.click(); a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}


const ICON_PATHS = {
  plus: ['M12 5v14', 'M5 12h14'],
  search: ['M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z', 'm21 21-4.35-4.35'],
  star: ['m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z'],
  trash: ['M3 6h18', 'M8 6V4h8v2', 'M19 6l-1 14H6L5 6', 'M10 11v5', 'M14 11v5'],
  edit: ['M12 20h9', 'M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z'],
  close: ['M18 6 6 18', 'm6 6 12 12'],
  map: ['m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z', 'M9 3v15', 'M15 6v15'],
  people: ['M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2', 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z', 'M22 21v-2a4 4 0 0 0-3-3.87', 'M16 3.13a4 4 0 0 1 0 7.75'],
  sparkles: ['m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z', 'M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z'],
  book: ['M4 19.5A2.5 2.5 0 0 1 6.5 17H20', 'M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z'],
  inbox: ['M22 12h-6l-2 3h-4l-2-3H2', 'M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11Z'],
  anchor: ['M12 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z', 'M12 8v14', 'M5 12H2a10 10 0 0 0 20 0h-3'],
  chevronDown: ['m6 9 6 6 6-6'],
  chevronRight: ['m9 18 6-6-6-6'],
  chevronLeft: ['m15 18-6-6 6-6'],
  check: ['M20 6 9 17l-5-5'],
  alert: ['M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z', 'M12 9v4', 'M12 17h.01'],
  info: ['M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z', 'M12 16v-4', 'M12 8h.01'],
  layers: ['m12 2 10 5-10 5L2 7l10-5Z', 'm2 17 10 5 10-5', 'm2 12 10 5 10-5'],
  link: ['M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7', 'M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7'],
  image: ['M3 5h18v14H3z', 'M3 16l5-5 4 4 3-3 6 6', 'M9 10h.01'],
  upload: ['M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4', 'M17 8l-5-5-5 5', 'M12 3v12'],
  download: ['M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4', 'M7 10l5 5 5-5', 'M12 15V3'],
  zoomIn: ['M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z', 'm21 21-4.35-4.35', 'M8 11h6', 'M11 8v6'],
  zoomOut: ['M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z', 'm21 21-4.35-4.35', 'M8 11h6'],
  fit: ['M8 3H5a2 2 0 0 0-2 2v3', 'M21 8V5a2 2 0 0 0-2-2h-3', 'M3 16v3a2 2 0 0 0 2 2h3', 'M16 21h3a2 2 0 0 0 2-2v-3'],
  play: ['m7 4 13 8-13 8V4Z'],
  pause: ['M7 4h4v16H7z', 'M13 4h4v16h-4z'],
  filter: ['M22 3H2l8 9.46V19l4 2v-8.54L22 3Z'],
  clock: ['M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z', 'M12 6v6l4 2'],
  compass: ['M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z', 'm16.24 7.76-2.12 6.36-6.36 2.12 2.12-6.36 6.36-2.12Z'],
  target: ['M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z', 'M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z', 'M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z'],
  refresh: ['M21 12a9 9 0 1 1-2.64-6.36', 'M21 3v6h-6'],
  arrowRight: ['M5 12h14', 'm13 6 6 6-6 6'],
  more: ['M5 12h.01', 'M12 12h.01', 'M19 12h.01'],
  drag: ['M9 5h.01', 'M15 5h.01', 'M9 12h.01', 'M15 12h.01', 'M9 19h.01', 'M15 19h.01'],
  flag: ['M4 22V4', 'M4 4h12l-2 4 2 4H4'],
  eye: ['M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z', 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z'],
  shuffle: ['M16 3h5v5', 'M4 20 21 3', 'M21 16v5h-5', 'M15 15l6 6', 'M4 4l5 5'],
  undo: ['M9 14 4 9l5-5', 'M4 9h10a6 6 0 0 1 0 12h-3'],
  redo: ['m15 14 5-5-5-5', 'M20 9H10a6 6 0 0 0 0 12h3'],
  save: ['M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z', 'M17 21v-8H7v8', 'M7 3v5h8'],
  help: ['M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z', 'M9.1 9a3 3 0 0 1 5.8 1c0 2-3 2-3 4', 'M12 17h.01'],
  keyboard: ['M2 6h20v12H2z', 'M6 10h.01', 'M10 10h.01', 'M14 10h.01', 'M18 10h.01', 'M6 14h12'],
  route: ['M6 19a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z', 'M18 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z', 'M6 13V9a4 4 0 0 1 4-4h5'],
  panelLeft: ['M3 5h18v14H3z', 'M9 5v14'],
  chevronsUpDown: ['m7 15 5 5 5-5', 'm7 9 5-5 5 5'],
}

function Icon({ name, size = 16, fill = false, className = '' }) {
  const paths = ICON_PATHS[name] || ICON_PATHS.info
  return h('svg', {
    className: cls('wl-icon', className), width: size, height: size, viewBox: '0 0 24 24',
    fill: fill ? 'currentColor' : 'none', stroke: 'currentColor', strokeWidth: 1.8,
    strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true,
  }, paths.map((d, i) => h('path', { key: i, d })))
}

function LoomMark({ size = 22 }) {
  return h('svg', { width: size, height: size, viewBox: '0 0 32 32', fill: 'none', 'aria-hidden': true },
    h('path', { d: 'M5 20c4-7 8 7 12 0s7 3 10-3', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' }),
    h('path', { d: 'M5 12c4-7 8 7 12 0s7 3 10-3', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', opacity: 0.45 }),
    h('circle', { cx: 16, cy: 7.5, r: 2, fill: 'currentColor' }),
    h('path', { d: 'M16 11v13', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', opacity: 0.75 }),
    h('path', { d: 'M11 24h10', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' })
  )
}

/* ---------- v3 chronology helpers: year buckets + event sequence ---------- */
function eventBucketOf(e) { return Math.floor(Number(e && e.at) || 0) }
function eventSeqOf(e, i = 0) { const n = Number(e && e.seq); return Number.isFinite(n) ? n : i }
function sortEventsChronologically(events) {
  return (events || []).map((e, i) => ({ e, i, bucket: eventBucketOf(e), seq: eventSeqOf(e, i) }))
    .sort((a, b) => a.bucket - b.bucket || a.seq - b.seq || (Number(a.e.at) || 0) - (Number(b.e.at) || 0) || a.i - b.i)
    .map((x) => x.e)
}
function eventBucketsOf(events) {
  const map = new Map()
  for (const e of sortEventsChronologically(events)) {
    const b = eventBucketOf(e)
    if (!map.has(b)) map.set(b, [])
    map.get(b).push(e)
  }
  return [...map.entries()].map(([bucket, evs]) => ({ bucket, events: evs, count: evs.length }))
}

/* ---------- v3 custom categories: derive selectable types/categories from data, with deterministic fallback colors ---------- */
function hashColorFor(text, fallback = '#8796a8') {
  let h = 0; const s = String(text || '')
  for (let i = 0; i < s.length; i += 1) h = (h * 31 + s.charCodeAt(i)) >>> 0
  const palette = (T && T.regionPalette) || []
  return palette.length ? palette[h % palette.length] : fallback
}
function typeMetaFor(type, world) {
  if (T.types && T.types[type]) return T.types[type]
  const name = String(type || '概念')
  return { label: name, short: name.slice(0, 1), color: hashColorFor(name) }
}
function typeListFor(world) {
  const set = new Set(T.typeList)
  for (const i of (world && world.inspirations) || []) if (i.type) set.add(i.type)
  return [...set]
}
function loreMetaFor(cat) {
  if (T.loreCategoryMeta && T.loreCategoryMeta[cat]) return T.loreCategoryMeta[cat]
  const name = String(cat || '其他')
  return { label: name, short: name.slice(0, 1), color: hashColorFor(name) }
}
function loreCategoriesFor(world) {
  const set = new Set(T.loreCategories)
  for (const l of (world && world.lore) || []) if (l.category) set.add(l.category)
  return [...set]
}

