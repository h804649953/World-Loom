import { createHash } from 'node:crypto'
import {
  BEAT_LABELS, CAMOUFLAGE_FLAGS, LIFE_STATUS, LINK_KIND_META, LORE_CATEGORIES,
  NATURE_TYPES, REGION_KINDS, RELATION_KINDS, STATUS_META, TIER_META, TIER_ORDER,
  TYPE_META, TYPES, SERIES_KINDS, TIME_RELIABILITY, ROUTE_KINDS, SPATIAL_LAYERS, DEFAULT_LAYER_ID,
} from './constants.js'

const nowIso = () => new Date().toISOString()
const str = (v) => (typeof v === 'string' ? v : v == null ? '' : String(v))
const arr = (v) => (Array.isArray(v) ? v : [])
const numOrNull = (v) => {
  if (v === null || v === undefined || v === '') return null
  const n = Number(v)
  return Number.isFinite(n) ? n : null
}
const uniq = (list) => [...new Set(list.filter(Boolean))]

export const getInspirationText = (insp) => {
  const processed = str(insp?.processedText).trim()
  return processed || str(insp?.text)
}

export const snippet = (text, max = 70) => {
  const clean = str(text).replace(/\s+/g, ' ').trim()
  return clean.length > max ? `${clean.slice(0, max)}…` : clean
}

export const getHighConcept = (world) => {
  const hc = world?.highConcept || {}
  return {
    statement: str(hc.statement),
    normal: str(hc.normal),
    twist: str(hc.twist),
    theme: str(hc.theme),
    stance: str(hc.stance),
    advice: str(hc.advice),
    exceptions: arr(hc.exceptions).map(str).filter(Boolean),
  }
}

export const regionName = (world, id) =>
  world?.regions?.find((r) => r.id === id)?.name || ''

export function effectiveChapterTimes(series, chapters = []) {
  const list = arr(chapters).filter((c) => c.seriesId === series.id).sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0) || String(a.createdAt || '').localeCompare(String(b.createdAt || '')))
  const start = numOrNull(series.timeline?.start) ?? 0
  const gapNum = numOrNull(series.timeline?.gap)
  const gap = gapNum !== null && gapNum > 0 ? gapNum : 1
  let cursor = start
  const out = []
  list.forEach((ch, i) => {
    const tf = numOrNull(ch.time?.from); const tt = numOrNull(ch.time?.to)
    let from; let to; let source
    if (tf !== null || tt !== null) {
      from = tf !== null ? tf : tt; to = tt !== null ? tt : from
      if (to < from) { const tmp = from; from = to; to = tmp }
      source = 'set'
    } else {
      from = cursor + (i === 0 ? 0 : gap); to = from; source = 'fuzzy'
    }
    const reliability = TIME_RELIABILITY[ch.time?.reliability] ? ch.time.reliability : (source === 'fuzzy' ? 'fuzzy' : 'approx')
    out.push({ chapterId: ch.id, order: Number(ch.order) || i, title: ch.title || '未命名章节', from, to, source, reliability, label: str(ch.time?.label), note: str(ch.time?.note), chapter: ch })
    cursor = to
  })
  return out
}

export function getSeriesTimeline(world, seriesId) {
  const series = arr(world?.series).find((s) => s.id === seriesId)
  if (!series) return null
  const chapterTimes = effectiveChapterTimes(series, world.chapters)
  const start = numOrNull(series.timeline?.start) ?? 0
  const coords = chapterTimes.flatMap((c) => [c.from, c.to])
  const min = coords.length ? Math.min(start, ...coords) : start
  const rawMax = coords.length ? Math.max(...coords) : start
  const max = rawMax > min ? rawMax : min + 1
  return {
    seriesId: series.id, kind: 'series', unit: str(series.timeline?.unit) || str(world?.time?.unit) || '年',
    start, gap: numOrNull(series.timeline?.gap) ?? 1, min, max, chapterTimes,
    fuzzyCount: chapterTimes.filter((c) => c.source === 'fuzzy').length,
    note: str(series.timeline?.note),
  }
}

export const isInspirationActive = (insp, t) => {
  if (!insp) return false
  const at = Number(t) || 0
  const from = numOrNull(insp.time?.from)
  const to = numOrNull(insp.time?.to)
  if (from !== null && at < from) return false
  if (to !== null && at > to) return false
  return true
}

/* ------------------------------------------------------------------ */
/* Terms and heuristic alignment                                       */
/* ------------------------------------------------------------------ */

const STOP_CHARS = new Set('的了是在和与及或而但却也都很更最就又还将会能要可有没不无个座种条位名些这那它他她你我其之所者得地着过吗呢吧啊把被让给跟比据按于由将已未曾正便即则且并若如因虽除非只所每任切东西事'.split(''))
const STOP_BIGRAMS = new Set([
  '世界', '故事', '一个', '一座', '一种', '没有', '人们', '自己', '他们', '我们', '你们',
  '可以', '因为', '所以', '以及', '但是', '或者', '不是', '这个', '那个', '其中', '之后',
  '之前', '如果', '怎样', '什么', '一座', '一条', '一位', '那些', '这些', '成为', '已经',
  '正在', '需要', '不会', '不能', '无法', '不是', '就是', '只是', '还是', '还有', '所有',
])

export function meaningfulBigrams(text) {
  const out = new Set()
  const segs = str(text).match(/[\u4e00-\u9fa5]+/g) || []
  for (const seg of segs) {
    for (let i = 0; i < seg.length - 1; i += 1) {
      const bg = seg.slice(i, i + 2)
      if (STOP_BIGRAMS.has(bg) || STOP_CHARS.has(bg[0]) || STOP_CHARS.has(bg[1])) continue
      out.add(bg)
    }
  }
  for (const w of str(text).match(/[A-Za-z]{3,}/g) || []) out.add(w.toLowerCase())
  return out
}

export function alignmentOf(world, insp) {
  if (insp.alignment === 'support' || insp.alignment === 'violate' || insp.alignment === 'neutral') {
    return { alignment: insp.alignment, matches: [], explicit: true }
  }
  const hc = getHighConcept(world)
  if (!hc.statement && !hc.theme && !hc.stance) return { alignment: 'neutral', matches: [], explicit: false }
  const hcTerms = meaningfulBigrams([hc.statement, hc.theme, hc.stance, hc.advice, hc.twist].join(' '))
  const textTerms = meaningfulBigrams(getInspirationText(insp))
  const matches = [...textTerms].filter((term) => hcTerms.has(term))
  return { alignment: matches.length >= 2 ? 'support' : 'neutral', matches: matches.slice(0, 6), explicit: false }
}

/* ------------------------------------------------------------------ */
/* Ranking and triage                                                  */
/* ------------------------------------------------------------------ */

export function buildRefs(world) {
  const storyRefs = new Map()
  const loreRefs = new Map()
  const charRefs = new Map()
  const push = (map, id, ref) => {
    if (!id) return
    if (!map.has(id)) map.set(id, [])
    map.get(id).push(ref)
  }
  for (const chapter of arr(world.chapters)) for (const id of arr(chapter.linkedInspirationIds)) push(storyRefs, id, chapter.id)
  for (const lore of arr(world.lore)) for (const id of arr(lore.linkedInspirationIds)) push(loreRefs, id, lore.id)
  for (const ch of arr(world.characters)) for (const id of arr(ch.linkedInspirationIds)) push(charRefs, id, ch.id)
  return { storyRefs, loreRefs, charRefs }
}

export function suggestScope(insp, refs) {
  const isStoryType = insp.type === '事件' || insp.type === '情节'
  const isWorldType = ['地点', '概念', '物件', '规则', '组织', '氛围'].includes(insp.type)
  const story = (refs.storyRefs.get(insp.id)?.length || 0) > 0 || isStoryType
  const worldish = (refs.loreRefs.get(insp.id)?.length || 0) > 0 || isWorldType || (insp.type !== '人物' && Boolean(insp.regionId))
  if (story && worldish) return 'both'
  if (story) return 'story'
  if (worldish) return 'world'
  return insp.type === '人物' ? 'both' : 'world'
}

export function rankInspirations(world) {
  const refs = buildRefs(world)
  const result = {}
  for (const insp of arr(world.inspirations)) {
    const reasons = []
    let score = insp.anchor ? 55 : 15
    reasons.push(insp.anchor ? '主灵感锚点 +55' : '普通灵感 +15')
    const linkCount = arr(insp.links).filter((l) => l && l.targetId && LINK_KIND_META[l.kind] && l.kind !== 'conflict').length
    if (linkCount) {
      const add = Math.min(linkCount, 5) * 4
      score += add
      reasons.push(`与 ${linkCount} 条灵感相连 +${add}`)
    }
    const storyRefs = refs.storyRefs.get(insp.id)?.length || 0
    const loreRefs = refs.loreRefs.get(insp.id)?.length || 0
    const charRefs = refs.charRefs.get(insp.id)?.length || 0
    const refCount = storyRefs + loreRefs + charRefs
    if (refCount) {
      const add = Math.min(refCount, 6) * 4
      score += add
      const parts = []
      if (storyRefs) parts.push(`${storyRefs} 个章节`)
      if (loreRefs) parts.push(`${loreRefs} 条设定`)
      if (charRefs) parts.push(`${charRefs} 位角色`)
      reasons.push(`被 ${parts.join('、')}引用 +${add}`)
    }
    const status = STATUS_META[insp.status] ? insp.status : 'inbox'
    if (status === 'canon') { score += 10; reasons.push('已入典 +10') }
    else if (status === 'draft') { score -= 15; reasons.push('草稿箱中，不参与正典 -15') }
    else if (status === 'archived') { score -= 25; reasons.push('已归档 -25') }
    const effectiveScope = insp.scope && insp.scope !== 'auto' ? insp.scope : suggestScope(insp, refs)
    if (effectiveScope === 'both') { score += 4; reasons.push('同时属于故事与故事世界 +4') }
    const align = alignmentOf(world, insp)
    if (align.alignment === 'support') {
      score += 10
      reasons.push(align.matches.length ? `与高概念共享「${align.matches.join('」「')}」 +10` : '与高概念一致 +10')
    } else if (align.alignment === 'violate') {
      score -= 15
      reasons.push('违背高概念 -15')
    }
    const weight = numOrNull(insp.weight)
    if (weight !== null) {
      const delta = Math.round((Math.max(0, Math.min(100, weight)) - 50) / 10)
      if (delta !== 0) { score += delta; reasons.push(`重要性权重 ${weight}/100 ${delta > 0 ? '+' : ''}${delta}`) }
    }
    let tier = score >= 62 ? 'core' : score >= 44 ? 'pillar' : score >= 26 ? 'support' : 'accent'
    if (insp.anchor && tier === 'accent') tier = 'support'
    if ((status === 'draft' || status === 'archived') && tier === 'core') tier = 'pillar'
    result[insp.id] = {
      tier, score, reasons, alignment: align.alignment, alignmentMatches: align.matches,
      effectiveScope, autoScope: suggestScope(insp, refs),
      storyRefs, loreRefs, charRefs, linkCount, refCount: refCount,
    }
  }
  return result
}

/* ------------------------------------------------------------------ */
/* Conflict detection                                                  */
/* ------------------------------------------------------------------ */

const CONFLICT_LEXICON = [
  {
    label: '魔法的存在',
    a: /魔法|法术|灵力|咒术|超能力/,
    b: /(没有|不存在|禁止|无法使用|不能使用|不可使用).{0,4}(魔法|法术|灵力|咒术|超能力)|(魔法|法术|灵力|咒术|超能力).{0,4}(不存在|被禁止|已消失)/,
  },
  {
    label: '死者能否复生',
    a: /复活|死而复生|起死回生|死者复生/,
    b: /(不能|无法|不可|不会|不可能).{0,4}复活|死亡.{0,4}(不可逆|无法挽回|是终点)|没有复活/,
  },
  {
    label: '永生是否可能',
    a: /永生|长生不老|不死之身/,
    b: /死亡.{0,6}(必然|不可避)|凡人皆有一死|没有永生|无法永生/,
  },
  {
    label: '神明是否存在',
    a: /(神明|神灵|上帝|真神).{0,6}(存在|真实|确实)|神确实存在/,
    b: /无神论|没有神|神不存在|神明不存在/,
  },
  {
    label: '科技水平',
    a: /(科技|机械|电力|工业).{0,8}(发达|至上|统治|盛行)|蒸汽朋克|赛博/,
    b: /(科技|机械).{0,6}(落后|被禁止|无法使用|失效)|中世纪|原始部落|技术倒退/,
  },
  {
    label: '记忆能否被改写',
    a: /记忆.{0,6}(可以|能被|能够).{0,4}(修改|删除|抹去|篡改)|篡改记忆/,
    b: /记忆.{0,6}(不可|不能|无法).{0,4}(修改|删除|抹去|篡改)|记忆不可改/,
  },
  {
    label: '时间能否倒流',
    a: /时间(倒流|倒转|回溯|循环)/,
    b: /时间(不可逆|不能倒流|不会倒流|只能向前)/,
  },
  {
    label: '异族是否共存',
    a: /(兽人|精灵|妖怪|异族|非人).{0,8}(存在|共存|生活|统治)|与人类共存/,
    b: /(只有|仅有|唯有)人类|人类是唯一|没有(兽人|精灵|妖怪|异族)/,
  },
  {
    label: '和平还是战争',
    a: /永久的和平|长久和平|和平共处|已无战争/,
    b: /全面战争|战火不断|战争从未停止|永无止境的战争/,
  },
  {
    label: '权力体制',
    a: /(帝国|集权|专制|独裁).{0,8}(统治|体制|掌控)|皇帝统治/,
    b: /(共和|民主|自由城邦|无政府).{0,8}(体制|制度|统治)|废除王权/,
  },
  {
    label: '世界是否开放',
    a: /封闭(世界|城市|国度)|与世隔绝|无法离开/,
    b: /对外(开放|通商)|自由往来|开放边境|与外界通商/,
  },
  {
    label: '亡灵是否存在',
    a: /亡灵|幽灵|鬼魂|死者.{0,4}(游荡|归来|仍在)/,
    b: /没有(亡灵|幽灵|鬼魂)|灵魂.{0,4}(不存在|消散)|死者.{0,4}(安息|不再归来)/,
  },
]

const SEVERITY_RANK = { high: 3, medium: 2, low: 1 }

function negationTerms(statement) {
  const out = []
  const re = /(?:没有|不存在|禁止|无法|不能|不会|不可)([\u4e00-\u9fa5]{2,5}?)(?=的|了|，|。|；|、|,|;|\s|世界|时代|存在|$)/g
  let m
  while ((m = re.exec(statement)) !== null) {
    const term = m[1]
    if (term.length >= 2 && !/^(什么|任何|一切|这个|那个|自己|人们)$/.test(term)) out.push({ phrase: m[0].slice(0, m[0].length - term.length), term })
  }
  return out
}


export function conflictEvidenceSignature(world, conflict) {
  const facts = [conflict.aId, conflict.bId].filter(Boolean).sort().map((id) => {
    const i = arr(world.inspirations).find((item) => item.id === id)
    return [id, i?.title || '', i ? getInspirationText(i) : '', i?.alignment || '']
  })
  const concept = conflict.kind === 'highConcept' ? getHighConcept(world) : null
  const evidence = Object.entries(conflict.evidence || {}).sort(([a],[b]) => a.localeCompare(b))
  return createHash('sha256').update(JSON.stringify([conflict.kind, conflict.source, conflict.reason, evidence, facts,
    concept && [concept.statement, concept.theme, concept.stance, concept.advice, concept.twist]])).digest('hex')
}

export function detectConflicts(world, ranks) {
  const map = new Map()
  const active = arr(world.inspirations).filter((i) => i.status !== 'draft' && i.status !== 'archived')
  const byId = new Map(active.map((i) => [i.id, i]))
  const tierOf = (id) => ranks[id]?.tier || 'accent'
  const add = (conflict) => {
    const existing = map.get(conflict.key)
    if (!existing) { map.set(conflict.key, conflict); return }
    if (SEVERITY_RANK[conflict.severity] > SEVERITY_RANK[existing.severity]) existing.severity = conflict.severity
    if (conflict.source === 'explicit' && existing.source !== 'explicit') {
      existing.source = 'explicit'
      existing.reason = conflict.reason
      existing.evidence = conflict.evidence
    }
  }
  const pairKey = (a, b) => `pair:${a < b ? a : b}:${a < b ? b : a}`

  // Explicit conflict links, from either direction.
  for (const insp of active) {
    for (const link of arr(insp.links)) {
      if (link?.kind !== 'conflict') continue
      const other = byId.get(link.targetId)
      if (!other || other.id === insp.id) continue
      const a = insp.id < other.id ? insp.id : other.id
      const b = insp.id < other.id ? other.id : insp.id
      const bothStrong = ['core', 'pillar'].includes(tierOf(a)) && ['core', 'pillar'].includes(tierOf(b))
      add({
        key: pairKey(a, b), kind: 'pair', aId: a, bId: b,
        severity: bothStrong ? 'high' : (['core', 'pillar'].includes(tierOf(a)) || ['core', 'pillar'].includes(tierOf(b)) ? 'medium' : 'low'),
        source: 'explicit',
        reason: `你把「${byId.get(a)?.title}」与「${byId.get(b)?.title}」标记为互相冲突。`,
        evidence: { a: snippet(getInspirationText(byId.get(a)), 90), b: snippet(getInspirationText(byId.get(b)), 90) },
      })
    }
  }

  // Keyword-based heuristic conflicts, skipping pairs already marked explicitly.
  for (let i = 0; i < active.length; i += 1) {
    for (let j = i + 1; j < active.length; j += 1) {
      const a = active[i]; const b = active[j]
      const key = pairKey(a.id, b.id)
      if (map.has(key)) continue
      const ta = getInspirationText(a); const tb = getInspirationText(b)
      for (const lex of CONFLICT_LEXICON) {
        const aA = lex.a.test(ta); const aB = lex.b.test(ta)
        const bA = lex.a.test(tb); const bB = lex.b.test(tb)
        const matched = (aA && bB) || (aB && bA)
        if (!matched) continue
        const taTier = tierOf(a.id); const tbTier = tierOf(b.id)
        const severity = taTier === 'core' && tbTier === 'core' ? 'high' : (['core', 'pillar'].includes(taTier) || ['core', 'pillar'].includes(tbTier) ? 'medium' : 'low')
        add({
          key, kind: 'pair', aId: a.id, bId: b.id, severity, source: 'keyword',
          reason: `关键词「${lex.label}」指向相反的结论，可能互相冲突。`,
          evidence: { a: snippet(ta, 90), b: snippet(tb, 90), term: lex.label },
        })
        break
      }
    }
  }

  // High-concept violations: explicit flag, plus negation keywords in the high concept.
  const hc = getHighConcept(world)
  const negTerms = negationTerms(hc.statement)
  for (const insp of active) {
    const key = `hc:${insp.id}`
    if (insp.alignment === 'violate') {
      const tier = tierOf(insp.id)
      add({
        key, kind: 'highConcept', aId: insp.id, bId: null,
        severity: ['core', 'pillar'].includes(tier) ? 'high' : 'medium',
        source: 'flag',
        reason: `你把「${insp.title}」标记为违背高概念。`,
        evidence: { a: snippet(getInspirationText(insp), 90) },
      })
      continue
    }
    // An explicit support/neutral choice is the user's decision; only an
    // unjudged inspiration is checked against the high concept's negations.
    if (insp.alignment || !negTerms.length) continue
    const text = getInspirationText(insp)
    for (const { phrase, term } of negTerms) {
      if (!text.includes(term)) continue
      const negated = new RegExp(`(?:没有|不存在|禁止|无法|不能|不会|不可)${term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`).test(text)
      if (negated) continue
      const tier = tierOf(insp.id)
      add({
        key, kind: 'highConcept', aId: insp.id, bId: null,
        severity: ['core', 'pillar'].includes(tier) ? 'high' : 'medium',
        source: 'keyword',
        reason: `高概念强调「${phrase}${term}」，而这条灵感正面使用了「${term}」。`,
        evidence: { a: snippet(text, 90), term },
      })
      break
    }
  }

  const resolvedByKey = new Map(arr(world.resolutions).map((r) => [r.key, r]))
  const ignoredSet = new Set(arr(world.ignored))
  const dispositions = new Map(arr(world.conflictDispositions).filter(Boolean).map((d) => [d.key, d]))
  return [...map.values()].map((c) => ({
    ...c,
    disposition: dispositions.has(c.key) && dispositions.get(c.key).signature === conflictEvidenceSignature(world, c)
      ? dispositions.get(c.key).disposition : null,
    tierA: tierOf(c.aId),
    tierB: c.bId ? tierOf(c.bId) : null,
    resolved: resolvedByKey.has(c.key),
    resolution: resolvedByKey.get(c.key) || null,
    ignored: ignoredSet.has(c.key) && !resolvedByKey.has(c.key),
  })).sort((x, y) => {
    const ax = x.resolved || x.ignored ? 1 : 0
    const ay = y.resolved || y.ignored ? 1 : 0
    if (ax !== ay) return ax - ay
    return SEVERITY_RANK[y.severity] - SEVERITY_RANK[x.severity] || x.key.localeCompare(y.key)
  })
}

/* ------------------------------------------------------------------ */
/* Health check                                                        */
/* ------------------------------------------------------------------ */

export function evaluateHealth(world, analysisInput) {
  const analysis = analysisInput || analyzeWorld(world)
  const m = world.method || {}
  const hc = getHighConcept(world)
  const has = (v) => str(v).trim().length > 0
  const activeConflicts = analysis.conflicts.filter((c) => !c.resolved && !c.ignored)
  const highActive = activeConflicts.filter((c) => c.severity === 'high')
  const strongViolations = Object.entries(analysis.ranking).filter(([id, r]) => ['core', 'pillar'].includes(r.tier) && r.alignment === 'violate')
  const anchorCount = arr(world.inspirations).filter((i) => i.anchor).length
  const factionLore = arr(world.lore).filter((l) => l.category === '势力').length
  const beatsFilled = arr(m.beats).filter(has).length
  const detailsFilled = ['flora', 'fauna', 'language', 'culture'].filter((k) => has(m[k])).length
  const items = [
    {
      id: 'position', label: '故事世界定位', skill: '1 · 定位',
      pass: has(m.what) && has(m.why) && has(m.potential),
      detail: '写清这个世界是什么、为什么有趣、还能长出多少故事。',
    },
    {
      id: 'soapbox', label: '造核 soap box', skill: '2 · 造核',
      pass: has(hc.theme) && has(hc.stance) && has(hc.advice),
      detail: '主题 / 观点 / 建议三句完整，观点要具体到能判断取舍。',
    },
    {
      id: 'highConcept', label: '高概念', skill: '3 · 高概念',
      pass: has(hc.statement) && has(hc.normal) && has(hc.twist),
      detail: '一句话说完，并且写得出「常规认知 → 反差设定」的预期落差。',
    },
    {
      id: 'strangeness', label: '陌生感', skill: '4 · 陌生感',
      pass: has(m.strangenessMethod) && has(m.weirdness),
      detail: '说清用了哪种陌生感方法，以及「不对劲」具体在哪。',
    },
    {
      id: 'primaryPlace', label: '核心地点与地图', skill: '5 · 核心地点',
      pass: has(m.coreLocation) && has(m.boundary) && (has(m.landmarks) || has(m.infrastructure)),
      detail: '核心地点 + 边界 + 地标/基础设施。',
    },
    {
      id: 'secondary', label: '次要地点与不再外扩的边界', skill: '6 · 次要地点',
      pass: has(m.noExpand) && arr(world.regions).length >= 2,
      detail: '每项扩展符合高概念，并明确写出「不再往外扩」的边界和理由。',
    },
    {
      id: 'groups', label: '角色群组', skill: '7 · 角色群组',
      pass: arr(world.characters).length >= 3 && (has(m.factions) || factionLore > 0) && has(m.mainConflict),
      detail: '至少 3 个角色、势力构成和主要矛盾；尝试通过主角移除测试。',
    },
    {
      id: 'removeTest', label: '主角移除测试', skill: '7 · 验收',
      pass: has(m.removeTest),
      detail: '把主角拿走，世界仍然成立吗？写下你的判断和理由。',
    },
    {
      id: 'details', label: '世界细节', skill: '8 · 世界细节',
      pass: detailsFilled === 4,
      detail: `植物 / 动物 / 语言 / 文化 四项，已填写 ${detailsFilled}/4 项。`,
    },
    {
      id: 'macro', label: '宏观故事', skill: '9 · 宏观故事',
      pass: has(m.act1) && has(m.act2) && has(m.act3),
      detail: '三幕各一句；第二幕必须能直接说出高概念。',
    },
    {
      id: 'beats', label: '叙事七拍', skill: '10 · 叙事节拍',
      pass: beatsFilled === 7,
      detail: `七拍已填写 ${beatsFilled}/7，第 6 拍「重返初心」须回指造核。`,
    },
    {
      id: 'assembly', label: '组装：一切能回指造核', skill: '11 · 组装',
      pass: anchorCount >= 1 && highActive.length === 0 && strongViolations.length === 0,
      detail: `主灵感 ${anchorCount} 条；未处理的高冲突 ${highActive.length} 处；核心/支柱中的高概念违背 ${strongViolations.length} 项。`,
    },
  ]
  const passed = items.filter((i) => i.pass).length
  const unplaced = arr(world.inspirations).filter((i) => !i.regionId && i.type !== '人物' && i.status !== 'archived')
  return {
    items, passed, total: items.length,
    tips: {
      unplaced: unplaced.length,
      unclassified: arr(world.inspirations).filter((i) => !i.scope || i.scope === 'auto').length,
      drafts: arr(world.inspirations).filter((i) => i.status === 'draft').length,
      activeConflicts: activeConflicts.length,
      anchors: anchorCount,
    },
  }
}

export function analyzeWorld(world) {
  const ranking = rankInspirations(world)
  const conflicts = detectConflicts(world, ranking)
  const analysis = {
    generatedAt: nowIso(),
    ranking,
    tiers: Object.fromEntries(Object.entries(ranking).map(([id, r]) => [id, { tier: r.tier, score: r.score, reasons: r.reasons, alignment: r.alignment }])),
    conflicts,
    counts: {
      core: Object.values(ranking).filter((r) => r.tier === 'core').length,
      pillar: Object.values(ranking).filter((r) => r.tier === 'pillar').length,
      support: Object.values(ranking).filter((r) => r.tier === 'support').length,
      accent: Object.values(ranking).filter((r) => r.tier === 'accent').length,
    },
  }
  analysis.health = evaluateHealth(world, analysis)
  return analysis
}

/* ------------------------------------------------------------------ */
/* Local state machine                                                 */
/* ------------------------------------------------------------------ */

function applyEffect(effect, ctx) {
  const { chars, relations, regionStates, event, time } = ctx
  if (!effect || typeof effect !== 'object') return
  const type = effect.type
  if (type === 'move') {
    const c = chars[effect.characterId]
    if (c) c.regionId = effect.regionId || null
  } else if (type === 'life') {
    const c = chars[effect.characterId]
    if (c && LIFE_STATUS[effect.status]) {
      c.lifeStatus = effect.status
      if (effect.status === 'dead') c.deathAt = Number(event.at) || 0
      if (effect.status === 'alive') c.deathAt = null
    }
  } else if (type === 'tag') {
    const c = chars[effect.characterId]
    if (c) {
      const remove = new Set(arr(effect.remove))
      c.tags = c.tags.filter((t) => !remove.has(t))
      for (const t of arr(effect.add)) if (t && !c.tags.includes(t)) c.tags.push(t)
    }
  } else if (type === 'relation') {
    const from = effect.from; const to = effect.to
    if (!from || !to || from === to || !chars[from] || !chars[to]) return
    const kind = RELATION_KINDS[effect.kind] ? effect.kind : 'other'
    const label = str(effect.label) || RELATION_KINDS[kind].label
    const exists = relations.some((r) => r.active && r.from === from && r.to === to && r.kind === kind && r.label === label)
    if (!exists) {
      relations.push({ id: `ev:${event.id}:${relations.length + 1}`, from, to, kind, label, base: false, active: true, sourceEventId: event.id })
    }
  } else if (type === 'relationRemove') {
    for (const r of relations) {
      if (!r.active) continue
      const pair = (r.from === effect.from && r.to === effect.to) || (r.from === effect.to && r.to === effect.from)
      if (!pair) continue
      if (effect.kind && r.kind !== effect.kind) continue
      r.active = false
    }
  } else if (type === 'region') {
    if (!effect.regionId) return
    const prev = regionStates[effect.regionId] || {}
    regionStates[effect.regionId] = {
      control: effect.control !== undefined ? str(effect.control) : prev.control || '',
      note: effect.note !== undefined ? str(effect.note) : prev.note || '',
      eventId: event.id, at: Number(event.at) || 0,
    }
  }
}

export const eventBucketOf = (e) => Math.floor(Number(e && e.at) || 0)
export const eventSeqOf = (e, index = 0) => { const n = Number(e && e.seq); return Number.isFinite(n) ? n : index }

export function computeState(world, t, options = {}) {
  const time = Number.isFinite(Number(t)) ? Number(t) : 0
  const chars = {}
  for (const c of arr(world.characters)) {
    chars[c.id] = {
      id: c.id, name: c.name || '未命名', alias: str(c.alias), title: str(c.title), faction: str(c.faction),
      alignment: str(c.alignment), regionId: c.regionId || null, birth: numOrNull(c.birth),
      lifeStatus: LIFE_STATUS[c.lifeStatus] ? c.lifeStatus : 'alive', tags: [...arr(c.tags)],
      notes: str(c.notes), linkedInspirationIds: [...arr(c.linkedInspirationIds)],
      born: numOrNull(c.birth) === null || time >= Number(c.birth), deathAt: null,
    }
  }
  const relations = arr(world.relations).filter((r) => r.from && r.to && chars[r.from] && chars[r.to]).map((r) => ({
    id: r.id, from: r.from, to: r.to, kind: RELATION_KINDS[r.kind] ? r.kind : 'other',
    label: str(r.label) || RELATION_KINDS[r.kind]?.label || '关系', base: true, active: true,
  }))
  const regionStates = {}
  const indexed = arr(world.events).map((e, i) => ({ e, i, bucket: eventBucketOf(e), seq: eventSeqOf(e, i) }))
    .sort((x, y) => x.bucket - y.bucket || x.seq - y.seq || (Number(x.e.at) || 0) - (Number(y.e.at) || 0) || x.i - y.i)
  const cut = options && options.eventCut && Number.isFinite(Number(options.eventCut.bucket))
    ? {
      bucket: Number(options.eventCut.bucket),
      count: Math.max(0, Math.floor(Number(options.eventCut.count) || 0)),
      hasSeqLimit: Number.isFinite(Number(options.eventCut.seqLimit)),
      seqLimit: Number.isFinite(Number(options.eventCut.seqLimit)) ? Number(options.eventCut.seqLimit) : null,
    } : null
  // Per-bucket ordered events (used for event-mode statuses and count limits).
  const bucketCounters = new Map()
  const perBucketIndex = new Map()
  for (const item of indexed) { const k = item.bucket; const n = bucketCounters.get(k) || 0; perBucketIndex.set(item.i, n); bucketCounters.set(k, n + 1) }
  const appliedEventIds = []
  const eventStates = []
  for (const { e, i, bucket } of indexed) {
    const at = Number(e.at) || 0
    const end = numOrNull(e.end)
    let status; let include
    if (cut) {
      const inBucketIndex = perBucketIndex.get(i) || 0
      if (bucket < cut.bucket) { status = 'past'; include = true }
      else if (bucket > cut.bucket) { status = 'future'; include = false }
      else if (cut.hasSeqLimit) {
        const seq = eventSeqOf(e, i)
        if (seq < cut.seqLimit) { status = 'past'; include = true }
        else if (seq === cut.seqLimit) { status = 'active'; include = true }
        else { status = 'future'; include = false }
      }
      else if (inBucketIndex < cut.count) { status = inBucketIndex === cut.count - 1 ? 'active' : 'past'; include = true }
      else { status = 'future'; include = false }
    } else {
      if (time < at) status = 'future'
      else if (end !== null && end > at) status = time <= end ? 'active' : 'past'
      else status = time === at ? 'active' : 'past'
      include = at <= time
    }
    eventStates.push({ ...e, bucket, seq: eventSeqOf(e, i), status })
    if (include) {
      appliedEventIds.push(e.id)
      for (const ef of arr(e.effects)) applyEffect(ef, { chars, relations, regionStates, event: e, time })
    }
  }
  for (const c of Object.values(chars)) {
    c.age = c.birth !== null && c.born ? Math.max(0, Math.floor(time - c.birth)) : null
    c.ageAtDeath = c.deathAt !== null && c.birth !== null ? Math.max(0, Math.floor(c.deathAt - c.birth)) : null
    if (!c.born) c.lifeStatus = 'unknown'
  }
  const rels = relations.filter((r) => r.active && chars[r.from]?.born && chars[r.to]?.born)
  return { t: time, bucket: Math.floor(time), characters: chars, relations: rels, regionStates, events: eventStates, appliedEventIds, eventCut: cut }
}

export function getTimeRange(world, seriesId) {
  const unit = str(world?.time?.unit) || '年'
  if (seriesId) {
    const tl = getSeriesTimeline(world, seriesId)
    if (tl) return { min: tl.min, max: tl.max, unit: tl.unit, kind: 'series', seriesId: tl.seriesId }
  }
  const min = numOrNull(world?.time?.min) ?? 0
  const max = numOrNull(world?.time?.max) ?? Math.max(min + 10, 100)
  return { min, max: Math.max(min, max), unit, kind: 'world', seriesId: null }
}

/* ------------------------------------------------------------------ */
/* Reconcile plans                                                     */
/* ------------------------------------------------------------------ */

export function buildReconcilePlans(world, conflictKey, customNote = '', options = {}) {
  const internal = options.internal === true
  const analysis = analyzeWorld(world)
  const conflict = analysis.conflicts.find((c) => c.key === conflictKey)
  if (!conflict) return null
  const note = str(customNote).trim()
  const byId = new Map(arr(world.inspirations).map((i) => [i.id, i]))
  const hc = getHighConcept(world)
  const tw = { core: 4, pillar: 3, support: 2, accent: 1 }
  const tierOf = (id) => analysis.ranking[id]?.tier || 'accent'
  const tierLabel = (tier) => TIER_META[tier]?.label || tier
  const dependentsOf = (inspId) => ({
    chapters: arr(world.chapters).filter((c) => arr(c.linkedInspirationIds).includes(inspId)),
    lore: arr(world.lore).filter((l) => arr(l.linkedInspirationIds).includes(inspId)),
  })
  const regionOf = (insp) => regionName(world, insp?.regionId)

  function makePlan(strategy, label, title, summary, recommended, risk) {
    const changes = []
    const add = (kind, titleText, description, payload, extra = {}) => {
      const id = `c${changes.length + 1}`
      const change = { id, kind, title: titleText, description, targetType: extra.targetType || null, targetId: extra.targetId || null, targetLabel: extra.targetLabel || '', before: extra.before, after: extra.after }
      if (internal) change.payload = payload
      changes.push(change)
      return id
    }
    return {
      strategy, label, title, summary, recommended: !!recommended, risk: risk || 'medium',
      changes,
      add,
      finalize() { return { strategy, label, title, summary, recommended: !!recommended, risk: risk || 'medium', changes, impactCount: changes.length } }
    }
  }

  function addDependentNotes(plan, deps, textFor, max) {
    let count = 0
    for (const s of deps.chapters) {
      if (count >= max) break
      plan.add('chapterNote', `为章节《${s.title}》添加连续性注记`, `在故事工坊的章节编辑器「连续性注记」中追加一条说明，不改动正文。`, { op: 'chapterNote', id: s.id, note: textFor('chapter', s.title) }, { targetType: 'chapter', targetId: s.id, targetLabel: `章节《${s.title}》` })
      count += 1
    }
    for (const l of deps.lore) {
      if (count >= max) break
      plan.add('loreNote', `为设定「${l.title}」添加调和注记`, `在设定条目中追加一条调和说明，不改动正文。`, { op: 'loreNote', id: l.id, note: textFor('lore', l.title) }, { targetType: 'lore', targetId: l.id, targetLabel: `设定「${l.title}」` })
      count += 1
    }
    return count
  }

  const plans = []

  if (conflict.kind === 'pair') {
    const A0 = byId.get(conflict.aId); const B0 = byId.get(conflict.bId)
    if (!A0 || !B0) return null
    const [primary, secondary] = tw[tierOf(A0.id)] >= tw[tierOf(B0.id)] ? [A0, B0] : [B0, A0]
    const regionA = regionOf(primary); const regionB = regionOf(secondary)
    const differentPlaces = regionA && regionB && regionA !== regionB
    const scopeSentence = differentPlaces
      ? `在${regionA}，${primary.title} 是常态；在${regionB}，${secondary.title} 才是当地的事实。两处并不矛盾，只是观察位置不同。`
      : `${primary.title} 说的是常态，${secondary.title} 说的是特殊条件下的例外；把例外限定在明确的时刻、地点或人物身上，两者就能同时为真。`
    const depsA = dependentsOf(primary.id); const depsB = dependentsOf(secondary.id)
    const allDeps = {
      chapters: uniq([...depsA.chapters, ...depsB.chapters].map((s) => s.id)).map((id) => world.chapters.find((s) => s.id === id)).filter(Boolean),
      lore: uniq([...depsA.lore, ...depsB.lore].map((l) => l.id)).map((id) => world.lore.find((l) => l.id === id)).filter(Boolean),
    }
    const strong = tw[tierOf(primary.id)] >= 3 || tw[tierOf(secondary.id)] >= 3

    // 1. Merge
    {
      const p = makePlan('merge', '折中融合', `给「${primary.title}」与「${secondary.title}」划出各自的成立范围`,
        '两者都保留，但限定各自的成立条件；同时写入一条可引用的调和条款，并给被牵连的故事/设定加上连续性注记。', true, 'medium')
      p.add('inspirationNote', `为「${primary.title}」划定常态范围`,
        `在灵感注记中写入调和边界，不改动原始灵感文本。`,
        { op: 'inspirationNote', id: primary.id, note: `【调和·常态】${scopeSentence}` },
        { targetType: 'inspiration', targetId: primary.id, targetLabel: `灵感「${primary.title}」` })
      p.add('inspirationNote', `为「${secondary.title}」划定例外范围`,
        `把次一项限定为局部例外/另一种视角，不改动原始灵感文本。`,
        { op: 'inspirationNote', id: secondary.id, note: `【调和·例外】${secondary.title} 仅在 ${primary.title} 的边界之外/特殊条件下成立。${note}` },
        { targetType: 'inspiration', targetId: secondary.id, targetLabel: `灵感「${secondary.title}」` })
      const loreBody = `【常态】${primary.title}：${snippet(getInspirationText(primary), 110)}\n【例外】${secondary.title}：${snippet(getInspirationText(secondary), 110)}\n【边界】${scopeSentence}\n【写法】先让读者相信常态，再在具体场景里让例外出现。${note ? `\n【补充】${note}` : ''}`
      p.add('addLore', '写入一条可引用的调和条款', '新增一条「规则」类世界设定，之后写作可以直接引用。',
        { op: 'addLore', lore: { title: `调和条款：${primary.title} × ${secondary.title}`, category: '规则', content: loreBody, regionId: primary.regionId || secondary.regionId || null, linkedInspirationIds: [primary.id, secondary.id] } },
        { targetType: 'lore', targetLabel: `新增设定「调和条款：${primary.title} × ${secondary.title}」` })
      const depCount = addDependentNotes(p, allDeps, (type, title) => `其涉及的「${primary.title}」与「${secondary.title}」已调和：${scopeSentence}`, strong ? 4 : 2)
      if (note) p.summary += ` 补充：${note}`
      p.summary += ` 预计修改 ${2 + 1 + depCount} 项。`
      plans.push(p.finalize())
    }

    // 2. Legend / unreliable account
    {
      const p = makePlan('legend', '降级为传说', `以「${primary.title}」为正典，把「${secondary.title}」降为城中的一种说法`,
        '只保留高阶项为事实，低阶项变成传说、误传或不可靠叙述；改动少于融合方案。', false, 'low')
      p.add('inspirationNote', `把「${secondary.title}」标为传说/误传`,
        '在灵感注记中注明它在正典中只作为传说成立，原文仍可留着当素材。',
        { op: 'inspirationNote', id: secondary.id, note: `【调和·降级】在《${world.title}》的正典中，这只是一则传说或误传；事实以「${primary.title}」为准。${note}` },
        { targetType: 'inspiration', targetId: secondary.id, targetLabel: `灵感「${secondary.title}」` })
      p.add('addLore', '写入一则「史料辨伪」', '新增一条「历史」类设定，说明为什么有人会相信这个说法。',
        { op: 'addLore', lore: { title: `史料辨伪：${secondary.title}`, category: '历史', content: `正典以「${primary.title}」为准。\n民间流传的「${secondary.title}」被学者视为误传或寓言：${snippet(getInspirationText(secondary), 100)}\n${note ? `整理者补记：${note}` : ''}`, regionId: secondary.regionId || null, linkedInspirationIds: [primary.id, secondary.id] } },
        { targetType: 'lore', targetLabel: `新增设定「史料辨伪：${secondary.title}」` })
      addDependentNotes(p, depsB, (type, title) => `其中涉及的「${secondary.title}」按传说/误传处理，正典事实见「${primary.title}」。`, strong ? 2 : 1)
      p.summary += ` 预计修改 ${p.changes.length} 项。`
      plans.push(p.finalize())
    }

    // 3. Revise the lower-tier item
    {
      const revised = `${str(secondary.text)}\n\n【修订】在《${world.title}》的正典中，${secondary.title} 不再是独立事实，而是「${primary.title}」在${regionOf(secondary) || '另一处'}的另一种表现或结果。${note ? `补充：${note}` : ''}`
      const p = makePlan('revise', '改写低阶项', `改写「${secondary.title}」，让它成为「${primary.title}」的延伸`,
        '保留高阶项原文，直接改写低阶项；被低阶项引用的故事/设定会收到连续性注记。', false, 'medium')
      p.add('inspirationSet', `改写「${secondary.title}」正文`,
        '在原文末尾追加一段修订说明，旧文本仍保留在前半部分，方便你回头删改。',
        { op: 'inspirationSet', id: secondary.id, fields: { text: revised } },
        { targetType: 'inspiration', targetId: secondary.id, targetLabel: `灵感「${secondary.title}」`, before: snippet(getInspirationText(secondary), 80), after: snippet(revised, 120) })
      p.add('inspirationNote', `在「${secondary.title}」上记录改写原因`,
        '把这次调和的来龙去脉留在注记里。',
        { op: 'inspirationNote', id: secondary.id, note: `【调和·改写】为与「${primary.title}」相容，本条的正文已改写。` },
        { targetType: 'inspiration', targetId: secondary.id, targetLabel: `灵感「${secondary.title}」` })
      addDependentNotes(p, depsB, (type, title) => `「${secondary.title}」的正文已按「${primary.title}」改写，请确认本${type === 'chapter' ? '章节' : '设定'}中的相关表述仍然一致。`, strong ? 3 : 2)
      p.summary += ` 预计修改 ${p.changes.length} 项。`
      plans.push(p.finalize())
    }

    // 4. Shelve
    {
      const p = makePlan('shelve', '暂放草稿箱', `把「${secondary.title}」先放进草稿箱`,
        '不修改任何正文，把低阶项移出正典分析；之后想用随时可以取回。', false, 'low')
      p.add('inspirationSet', `将「${secondary.title}」移入草稿箱`,
        '状态改为「草稿箱」，不再参与冲突与分级权重计算；原始文本和关联都保留。',
        { op: 'inspirationSet', id: secondary.id, fields: { status: 'draft' } },
        { targetType: 'inspiration', targetId: secondary.id, targetLabel: `灵感「${secondary.title}」`, before: STATUS_META[secondary.status]?.label || '收件箱', after: '草稿箱' })
      p.add('inspirationNote', `记录暂存原因`, '在灵感注记中写明它与哪条设定冲突。',
        { op: 'inspirationNote', id: secondary.id, note: `【调和·暂存】与「${primary.title}」冲突，暂放草稿箱。${note}` },
        { targetType: 'inspiration', targetId: secondary.id, targetLabel: `灵感「${secondary.title}」` })
      p.summary += ' 预计修改 2 项。'
      plans.push(p.finalize())
    }
    return { conflict, plans, primaryId: primary.id, secondaryId: secondary.id }
  }

  // High-concept conflict
  const A = byId.get(conflict.aId)
  if (!A) return null
  const tierA = tierOf(A.id)
  const depsA = dependentsOf(A.id)
  const aRegion = regionOf(A)
  const corePillarChapters = uniq(arr(world.inspirations).filter((i) => ['core', 'pillar'].includes(tierOf(i.id)) && i.id !== A.id).flatMap((i) => dependentsOf(i.id).chapters.map((s) => s.id))).map((id) => world.chapters.find((s) => s.id === id)).filter(Boolean)

  // 1. Exception
  {
    const p = makePlan('exception', '设为局部例外', `保留高概念，把「${A.title}」设为一条局部例外`,
      '高概念仍是主规则，但在特定地点/时刻/人物身上允许例外；例外条款会写入世界设定。', !['core', 'pillar'].includes(tierA), 'medium')
    const exText = `「${A.title}」：${snippet(getTextSafe(A), 90)}`
    p.add('highConcept', '在高概念下新增一条例外条款', '不重写高概念原句，只追加「例外」列表；分析时会把它当作已声明的边界。',
      { op: 'highConcept', fields: { exceptions: uniq([...hc.exceptions, exText]) } },
      { targetType: 'highConcept', targetLabel: '高概念' })
    p.add('inspirationNote', `标注「${A.title}」为例外`, '在灵感注记里说明它的例外身份。',
      { op: 'inspirationNote', id: A.id, note: `【调和·例外】作为高概念的局部例外保留；它只在特定条件下成立。${note}` },
      { targetType: 'inspiration', targetId: A.id, targetLabel: `灵感「${A.title}」` })
    p.add('addLore', '写入一条例外条款', '新增一条「规则」类设定，说明例外如何发生、代价是什么。',
      { op: 'addLore', lore: { title: `例外条款：${A.title}`, category: '规则', content: `高概念：「${hc.statement}」\n例外：「${A.title}」——${snippet(getTextSafe(A), 100)}\n边界：例外只能在${aRegion || '特定地点/时刻/人物'}成立，并且必须付出代价或留下痕迹。\n叙事用途：先建立主规则，再让例外成为转折点。${note ? `\n补充：${note}` : ''}`, regionId: A.regionId || null, linkedInspirationIds: [A.id] } },
      { targetType: 'lore', targetLabel: `新增设定「例外条款：${A.title}」` })
    addDependentNotes(p, depsA, () => `其中涉及的「${A.title}」按高概念的局部例外处理。`, 2)
    p.summary += ` 预计修改 ${p.changes.length} 项。`
    plans.push(p.finalize())
  }

  // 2. Rewrite high concept to absorb the tension (recommended for core/pillar)
  {
    const newStatement = `${hc.statement || '（尚未填写高概念）'}${/[。！？.!?]$/.test(hc.statement || '') ? '' : '。'}而「${A.title}」正是这套逻辑最危险的反例——它让人忍不住相信：${snippet(getTextSafe(A), 56)}`
    const p = makePlan('rewrite', '修订高概念', `修订高概念，把「${A.title}」的冲突变成世界的核心张力`,
      '冲突太大、或这条灵感本身已是核心/支柱时，把它写成高概念内部的裂缝，而不是删掉它。会影响所有核心/支柱设定的叙事口径，修改最多。', ['core', 'pillar'].includes(tierA), 'high')
    p.add('highConcept', '重写高概念主句', '在高概念原句后追加反例，把「违背」改写成「内在矛盾」。你之后可以继续手动润色。',
      { op: 'highConcept', fields: { statement: newStatement, exceptions: uniq([...hc.exceptions, `反例/张力：「${A.title}」——${snippet(getTextSafe(A), 70)}`]) } },
      { targetType: 'highConcept', targetLabel: '高概念', before: hc.statement, after: newStatement })
    p.add('inspirationSet', `把「${A.title}」标为高概念的张力项`,
      '把它从「违背高概念」改为「支撑高概念」，它不再被冲突分析反复提示。',
      { op: 'inspirationSet', id: A.id, fields: { alignment: 'support', reconcileNotes: [...arr(A.reconcileNotes), { text: `【调和·吸纳】被写入高概念，作为其内在张力。${note}`, conflictKey, at: nowIso() }] } },
      { targetType: 'inspiration', targetId: A.id, targetLabel: `灵感「${A.title}」`, before: '违背高概念', after: '高概念的张力项（支撑）' })
    p.add('addLore', '写入一条「高概念修订记」', '记录这次修订，后续写作可以回指。',
      { op: 'addLore', lore: { title: `高概念修订记：${A.title}`, category: '规则', content: `修订前：${hc.statement || '（空）'}\n修订后：${newStatement}\n被吸纳的张力：「${A.title}」——${snippet(getTextSafe(A), 100)}\n写法：高概念不是不能被反驳，而是它必须能承受最漂亮的反驳。${note ? `\n补充：${note}` : ''}`, regionId: A.regionId || null, linkedInspirationIds: [A.id] } },
      { targetType: 'lore', targetLabel: `新增设定「高概念修订记：${A.title}」` })
    addDependentNotes(p, { chapters: corePillarChapters, lore: [] }, () => `高概念已修订：新增了「${A.title}」作为内在反例/张力，请检查本章节的核心表达是否仍然一致。`, 4)
    p.summary += ` 预计修改 ${p.changes.length} 项。`
    plans.push(p.finalize())
  }

  // 3. Demote to heresy / legend
  {
    const p = makePlan('legend', '降级为异端/传说', `把「${A.title}」降为城中的异端学说或传说`,
      '高概念保持不变，这条灵感在世人口中只是一则危险的传闻或异端邪说。', false, 'low')
    p.add('inspirationNote', `把「${A.title}」标为异端/传说`, '在注记里说明它只是世界中的一种声音，不代表世界真相。',
      { op: 'inspirationNote', id: A.id, note: `【调和·降级】在正典中，这只作为异端学说或民间传说存在，不代表世界真相。${note}` },
      { targetType: 'inspiration', targetId: A.id, targetLabel: `灵感「${A.title}」` })
    p.add('addLore', '写入一则「异端档案」', '新增一条「历史」或「文化」类设定，让它成为可用的冲突资源。',
      { op: 'addLore', lore: { title: `异端档案：${A.title}`, category: '文化', content: `正典高概念：「${hc.statement}」\n被列为异端的说法：「${A.title}」——${snippet(getTextSafe(A), 100)}\n为什么仍有人相信：它说出了主规则不敢承认的东西。${note ? `\n补充：${note}` : ''}`, regionId: A.regionId || null, linkedInspirationIds: [A.id] } },
      { targetType: 'lore', targetLabel: `新增设定「异端档案：${A.title}」` })
    addDependentNotes(p, depsA, () => `其中涉及的「${A.title}」按异端/传说处理，不代表正典事实。`, 1)
    p.summary += ` 预计修改 ${p.changes.length} 项。`
    plans.push(p.finalize())
  }

  // 4. Revise inspiration to comply
  {
    const revised = `${str(A.text)}\n\n【修订】为符合高概念「${snippet(hc.statement, 60)}」，${A.title} 被改写为：它并非与高概念相反的事实，而是高概念在极端处境下投下的影子。${note ? `补充：${note}` : ''}`
    const p = makePlan('revise', '改写灵感以符合高概念', `改写「${A.title}」，让它不再与高概念相反`,
      '直接改写这条灵感；如果它被故事/设定引用，那些条目会收到连续性注记。', false, 'medium')
    p.add('inspirationSet', `改写「${A.title}」正文`, '在原文末尾追加修订说明，旧文本仍保留在前半部分。',
      { op: 'inspirationSet', id: A.id, fields: { text: revised, alignment: 'support' } },
      { targetType: 'inspiration', targetId: A.id, targetLabel: `灵感「${A.title}」`, before: snippet(getInspirationText(A), 80), after: snippet(revised, 120) })
    p.add('inspirationNote', `记录改写原因`, '把这次调和的来龙去脉留在注记里。',
      { op: 'inspirationNote', id: A.id, note: `【调和·改写】为符合高概念，本条的正文已改写，并改为支撑高概念。` },
      { targetType: 'inspiration', targetId: A.id, targetLabel: `灵感「${A.title}」` })
    addDependentNotes(p, depsA, () => `「${A.title}」的正文已按高概念改写，请确认本条目中的相关表述仍然一致。`, 2)
    p.summary += ` 预计修改 ${p.changes.length} 项。`
    plans.push(p.finalize())
  }

  // 5. Shelve
  {
    const p = makePlan('shelve', '暂放草稿箱', `把「${A.title}」先放进草稿箱`,
      '不修改正文，把它移出正典分析；之后想用随时可以取回。', false, 'low')
    p.add('inspirationSet', `将「${A.title}」移入草稿箱`, '状态改为「草稿箱」，原文和关联都保留。',
      { op: 'inspirationSet', id: A.id, fields: { status: 'draft' } },
      { targetType: 'inspiration', targetId: A.id, targetLabel: `灵感「${A.title}」`, before: STATUS_META[A.status]?.label || '收件箱', after: '草稿箱' })
    p.add('inspirationNote', '记录暂存原因', '在灵感注记中写明它与高概念冲突。',
      { op: 'inspirationNote', id: A.id, note: `【调和·暂存】与高概念冲突，暂放草稿箱。${note}` },
      { targetType: 'inspiration', targetId: A.id, targetLabel: `灵感「${A.title}」` })
    p.summary += ' 预计修改 2 项。'
    plans.push(p.finalize())
  }
  return { conflict, plans }
}

function getTextSafe(insp) { return getInspirationText(insp) }

function applyChange(world, payload) {
  if (!payload) return
  const op = payload.op
  if (op === 'inspirationNote') {
    const insp = arr(world.inspirations).find((i) => i.id === payload.id)
    if (insp) { insp.reconcileNotes = [...arr(insp.reconcileNotes), { text: str(payload.note), at: nowIso(), key: world.__activeConflictKey || '' }]; insp.updatedAt = nowIso() }
  } else if (op === 'inspirationSet') {
    const insp = arr(world.inspirations).find((i) => i.id === payload.id)
    if (insp) {
      const fields = payload.fields || {}
      for (const key of ['text', 'status', 'alignment', 'reconcileNotes']) {
        if (fields[key] !== undefined) insp[key] = fields[key]
      }
      insp.updatedAt = nowIso()
    }
  } else if (op === 'chapterNote') {
    const s = arr(world.chapters).find((x) => x.id === payload.id)
    if (s) { s.continuityNotes = [...arr(s.continuityNotes), { text: str(payload.note), at: nowIso() }]; s.updatedAt = nowIso() }
  } else if (op === 'loreNote') {
    const l = arr(world.lore).find((x) => x.id === payload.id)
    if (l) { l.reconcileNotes = [...arr(l.reconcileNotes), { text: str(payload.note), at: nowIso() }]; l.updatedAt = nowIso() }
  } else if (op === 'addLore') {
    const lore = payload.lore || {}
    arr(world.lore).push({
      id: `lore-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
      title: str(lore.title) || '未命名设定', category: LORE_CATEGORIES.includes(lore.category) ? lore.category : '其他',
      content: str(lore.content), regionId: lore.regionId || null,
      linkedInspirationIds: arr(lore.linkedInspirationIds), time: { from: null, to: null },
      createdAt: nowIso(), updatedAt: nowIso(), reconcileNotes: [],
    })
  } else if (op === 'highConcept') {
    const fields = payload.fields || {}
    world.highConcept = { ...getHighConcept(world), ...fields }
    if (fields.exceptions) world.highConcept.exceptions = uniq(fields.exceptions)
  }
}

export function applyReconcile(world, { conflictKey, planId, changeIds, note }) {
  const bundle = buildReconcilePlans(world, conflictKey, note || '', { internal: true })
  if (!bundle) throw new Error('找不到这条冲突，可能已经被处理或内容已更改。')
  const plan = bundle.plans.find((p) => p.strategy === planId)
  if (!plan) throw new Error('找不到这个调和方案。')
  const wanted = new Set(arr(changeIds))
  const selected = plan.changes.filter((c) => wanted.has(c.id))
  if (!selected.length) throw new Error('至少选择一项修改再确认。')
  world.__activeConflictKey = conflictKey
  try {
    for (const change of selected) applyChange(world, change.payload)
  } finally {
    delete world.__activeConflictKey
  }
  world.resolutions = arr(world.resolutions).filter((r) => r.key !== conflictKey)
  world.resolutions.push({
    key: conflictKey, strategy: plan.strategy, planTitle: plan.title, summary: plan.summary,
    changes: selected.map((c) => c.title), note: str(note).trim(), appliedAt: nowIso(), changeCount: selected.length,
  })
  world.ignored = arr(world.ignored).filter((k) => k !== conflictKey)
  world.updatedAt = nowIso()
  return { applied: selected.map((c) => c.title), planTitle: plan.title, changeCount: selected.length, resolution: world.resolutions[world.resolutions.length - 1] }
}

/* ------------------------------------------------------------------ */
/* Originality / camouflage preview                                    */
/* ------------------------------------------------------------------ */

const NAME_POOL = ['沈砚', '陆蘅', '顾潮', '林疏', '谢临', '苏晚', '裴照', '温辞', '江梧', '宋栖', '许青', '秦渡', '闻溪', '白榆', '孟遥', '阮宁']
const PLACE_POOL = ['雾隐渡', '白鹭洲', '青崖镇', '栖云原', '归墟海', '落星湾', '寒山渡', '兰汀城', '赤霞谷', '沉沙洲', '听涛街', '乌檐巷', '折柳港', '眠山驿']
const CONCEPT_POOL = ['灵契', '忆潮', '心火', '回声律', '浮光', '梦蚀', '潮约', '名契', '念砂', '影息', '誓纹', '空灯']

function hashStr(text) {
  let h = 2166136261
  for (let i = 0; i < text.length; i += 1) { h ^= text.charCodeAt(i); h = Math.imul(h, 16777619) }
  return Math.abs(h)
}

function parseMaskMap(raw) {
  const out = []
  for (const line of str(raw).split(/\r?\n/)) {
    const idx = line.indexOf('=')
    if (idx <= 0) continue
    const from = line.slice(0, idx).trim(); const to = line.slice(idx + 1).trim()
    if (from && to && from !== to) out.push({ from, to, kind: 'custom' })
  }
  return out
}

export function camouflagePreview(world, inspInput, options = {}) {
  const insp = { ...inspInput, ...options, camouflage: { ...(inspInput.camouflage || {}), ...(options.camouflage || {}) } }
  const flags = insp.camouflage || {}
  const activeFlags = CAMOUFLAGE_FLAGS.filter((f) => flags[f.key] === true)
  const text = str(insp.text)
  const edits = []
  const instructions = []
  if (!activeFlags.length) {
    return { text, changes: [], instructions: ['未开启原创化处理：生成时直接使用灵感原文。'], active: false }
  }
  const usedTo = new Set()
  const replacements = parseMaskMap(flags.maskMap)
  for (const r of replacements) usedTo.add(r.to)
  const addReplacement = (from, to, kind) => {
    if (!from || !to || from === to) return
    if (replacements.some((r) => r.from === from)) return
    replacements.push({ from, to, kind })
    usedTo.add(to)
  }
  const pick = (pool, from) => {
    let start = hashStr(from) % pool.length
    for (let i = 0; i < pool.length; i += 1) {
      const cand = pool[(start + i) % pool.length]
      if (!usedTo.has(cand) && cand !== from) return cand
    }
    return `${pool[start]}·新`
  }
  if (flags.names) {
    for (const c of arr(world.characters)) {
      for (const n of [c.name, c.alias].filter(Boolean)) if (text.includes(n)) addReplacement(n, pick(NAME_POOL, n), 'name')
    }
    instructions.push('替换人名：所有人物姓名都改用新名字，不复用原姓名。')
  }
  if (flags.places) {
    for (const r of arr(world.regions)) if (text.includes(r.name)) addReplacement(r.name, pick(PLACE_POOL, r.name), 'place')
    instructions.push('替换地名：地点、街道、机构等专名改用新名称，保留其叙事功能。')
  }
  if (flags.concepts) {
    for (const tag of arr(insp.tags)) if (text.includes(tag) && tag.length >= 2) addReplacement(tag, pick(CONCEPT_POOL, tag), 'concept')
    instructions.push('概念换壳：提炼灵感的核心功能，换掉标志性名词与组合，不复用原有概念名称。')
  }
  if (flags.description) instructions.push('重写描述：保留情绪、节奏和结构关系，但不复用原句、比喻和段落顺序。')
  if (flags.transposition) instructions.push('时代/场景移植：把素材平移到另一种时代、地域或媒介语境。')
  if (flags.recombination) instructions.push('角色重组：交换角色的职能、阵营或立场，重新分配谁承担什么。')
  let out = text
  const sorted = [...replacements].sort((a, b) => b.from.length - a.from.length)
  for (const r of sorted) {
    if (!out.includes(r.from)) continue
    out = out.split(r.from).join(r.to)
    edits.push({ from: r.from, to: r.to, kind: r.kind })
  }
  return { text: out, changes: edits, instructions, active: true }
}

/* ------------------------------------------------------------------ */
/* Markdown export                                                     */
/* ------------------------------------------------------------------ */

export function exportMarkdown(world) {
  const analysis = analyzeWorld(world)
  const hc = getHighConcept(world)
  const m = world.method || {}
  const lines = []
  const p = (s = '') => lines.push(s)
  const tl = (label, value) => { if (str(value).trim()) p(`- **${label}**：${value}`) }
  p(`# 世界观设定文档：${world.title || '未命名世界'}`)
  p()
  if (world.subtitle) p(`> ${world.subtitle}`)
  if (m.purpose) p(`> 用途：${m.purpose}`)
  p()
  p('---')
  p()
  p('## 1. 故事世界定位')
  tl('这个世界是什么', m.what); tl('为什么有趣', m.why); tl('还能长出多少故事', m.potential)
  p()
  p('## 2. 造核 soap box')
  tl('主题', hc.theme); tl('观点', hc.stance); tl('建议', hc.advice)
  p()
  p('## 3. 高概念 High Concept')
  p(`> ${hc.statement || '（未填写）'}`)
  p()
  tl('常规认知', hc.normal); tl('反差设定', hc.twist)
  if (hc.exceptions.length) { p(); p('**已声明的例外/张力**'); for (const ex of hc.exceptions) p(`- ${ex}`) }
  p()
  p('## 4. 陌生感')
  tl('方法', m.strangenessMethod); tl('不对劲在哪里', m.weirdness); tl('如果……会怎样', m.whatIf)
  p()
  p('## 5. 核心地点与地图')
  tl('核心地点', m.coreLocation); tl('边界', m.boundary); tl('地标', m.landmarks); tl('关键基础设施', m.infrastructure)
  if (arr(world.regions).length) {
    p(); p('### 地图区域'); p()
    for (const line of regionTreeLines(world)) p(line)
  }
  p()
  p('## 6. 次要地点与边界')
  tl('不再外扩的边界', m.noExpand)
  p()
  p('## 7. 角色群组')
  tl('势力构成', m.factions); tl('主要矛盾', m.mainConflict); tl('主角移除测试', m.removeTest)
  if (arr(world.characters).length) {
    p(); p('### 角色'); p()
    p('| 角色 | 身份 | 阵营 | 初始所在 | 九阵营 | 标签 |')
    p('|---|---|---|---|---|---|')
    for (const c of world.characters) p(`| ${c.name}${c.alias ? `（${c.alias}）` : ''} | ${c.title || ''} | ${c.faction || ''} | ${regionName(world, c.regionId) || '未归属'} | ${c.alignment || ''} | ${arr(c.tags).join('、')} |`)
    if (arr(world.relations).length) {
      p(); p('### 人物关系'); p()
      for (const r of world.relations) {
        const a = world.characters.find((c) => c.id === r.from)?.name || '?'
        const b = world.characters.find((c) => c.id === r.to)?.name || '?'
        p(`- ${a} — ${RELATION_KINDS[r.kind]?.label || r.kind}${r.label ? `（${r.label}）` : ''} — ${b}`)
      }
    }
  }
  p()
  p('## 8. 世界细节')
  tl('植物 flora', m.flora); tl('动物 fauna', m.fauna); tl('语言 language', m.language); tl('文化 culture', m.culture)
  p()
  p('## 9. 宏观故事')
  tl('第一幕（高概念之前）', m.act1); tl('第二幕（高概念全盛）', m.act2); tl('第三幕（终局）', m.act3)
  p()
  p('## 10. 叙事七拍')
  arr(m.beats).forEach((b, i) => { if (str(b).trim()) p(`${i + 1}. **${BEAT_LABELS[i]}**：${b}`) })
  p()
  p('## 11. 世界设定、空间层级与故事')
  if (arr(world.layers).length > 1 || arr(world.routes).length) {
    p(); p('### 空间层级与道路'); p()
    for (const l of arr(world.layers)) p(`- **${l.name}**（${SPATIAL_LAYERS[l.kind]?.label || l.kind}）${l.notes ? `：${l.notes}` : ''}`)
    for (const r of arr(world.routes)) {
      const a = regionName(world, r.fromRegionId) || '?'; const b = regionName(world, r.toRegionId) || '?'
      p(`- **${r.name}**（${ROUTE_KINDS[r.kind]?.label || r.kind}）：${a} ↔ ${b}${r.condition ? `；通行条件：${r.condition}` : ''}${r.notes ? `；${r.notes}` : ''}`)
    }
  }
  if (arr(world.lore).length) {
    p(); p('### 世界设定'); p()
    for (const l of world.lore) {
      const where = [regionName(world, l.regionId), world.layers?.find((x) => x.id === l.layerId)?.name].filter(Boolean).join(' · ')
      p(`#### ${l.title} <small>${l.category || '其他'}${where ? ` · ${where}` : ''}</small>`); p(); p(str(l.content)); p()
      if (l.reconcileNotes?.length) { for (const n of l.reconcileNotes) p(`> 调和注记：${n.text}`); p() }
    }
  }
  if (arr(world.series).length) {
    p(); p('### 系列与章节'); p()
    for (const s of arr(world.series).sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0))) {
      const tl = getSeriesTimeline(world, s.id)
      const pov = world.characters.find((c) => c.id === s.povCharacterId)?.name
      p(`#### 系列《${s.title}》${s.affectsWorld ? ' · 影响世界' : ''}`)
      p()
      if (s.description) p(`> ${s.description}`)
      p(`- 类型：${SERIES_KINDS[s.kind]?.label || s.kind}${pov ? `；主 POV：${pov}` : ''}；时间轴单位：${tl.unit}${tl.fuzzyCount ? `；其中 ${tl.fuzzyCount} 章为模糊顺延` : ''}`)
      if (tl.note) p(`- 时间轴说明：${tl.note}`)
      p()
      const chapters = arr(world.chapters).filter((c) => c.seriesId === s.id).sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0))
      for (const ch of chapters) {
        const et = tl.chapterTimes.find((x) => x.chapterId === ch.id)
        const cpov = world.characters.find((c) => c.id === ch.povCharacterId)?.name
        p(`##### 第 ${(Number(ch.order) || 0) + 1} 章 · ${ch.title}`)
        p()
        if (ch.summary) p(`> ${ch.summary}`)
        p()
        const timeText = ch.time?.label || (et && et.source === 'fuzzy' ? '模糊顺延' : `${et?.from}–${et?.to} ${tl.unit}`)
        p(`- 故事时间：${timeText}${et && et.source !== 'fuzzy' ? `（坐标 ${et.from}–${et.to} ${tl.unit}，${TIME_RELIABILITY[et.reliability] || et.reliability}${et.source === 'fuzzy' ? '，模糊顺延' : ''}）` : '（模糊顺延）'}${ch.time?.note ? `；${ch.time.note}` : ''}`)
        p(`- POV：${cpov || '未设置'}${ch.regionId ? `；地点：${regionName(world, ch.regionId)}` : ''}${ch.worldAt !== null && ch.worldAt !== undefined ? `；对应世界纪年：${ch.worldAt}` : ''}`)
        if (arr(ch.linkedInspirationIds).length) p(`- 关联灵感：${ch.linkedInspirationIds.map((id) => world.inspirations.find((i) => i.id === id)?.title || id).join('、')}`)
        p(); p(str(ch.content) || '（本章还没有正文）'); p()
        const evs = arr(world.events).filter((e) => e.chapterId === ch.id || (!e.chapterId && e.seriesId === s.id && chapters.length === 1))
        if (evs.length) { p('**事件**'); p(); for (const e of [...evs].sort((a, b) => (a.at || 0) - (b.at || 0))) p(`- ${e.at} · ${e.title}：${e.summary || ''}`); p() }
        if (ch.continuityNotes?.length) { for (const n of ch.continuityNotes) p(`> 连续性注记：${n.text}`); p() }
      }
      if (s.continuityNotes?.length) { for (const n of s.continuityNotes) p(`> 连续性注记：${n.text}`); p() }
    }
  }
  p()
  p('## 12. 灵感与锚定')
  for (const tier of TIER_ORDER) {
    const ids = Object.entries(analysis.ranking).filter(([, r]) => r.tier === tier).map(([id]) => id)
    if (!ids.length) continue
    p(); p(`### ${TIER_META[tier].label}`); p()
    for (const id of ids) {
      const insp = world.inspirations.find((i) => i.id === id); if (!insp) continue
      const r = analysis.ranking[id]
      p(`- ${insp.anchor ? '★ ' : ''}**${insp.title}**（${insp.type} · ${TYPES.includes(insp.type) ? TYPE_META[insp.type].short : ''}${STATUS_META[insp.status]?.label || ''}${insp.regionId ? ` · ${regionName(world, insp.regionId)}` : ''}）— ${r.score} 分；${r.reasons.join('；')}`)
      p(`  - ${snippet(getInspirationText(insp), 140)}`)
      if (insp.processedText) p('  - 已启用原创化加工文本。')
      if (insp.reconcileNotes?.length) for (const n of insp.reconcileNotes) p(`  - 调和注记：${n.text}`)
    }
  }
  const open = analysis.conflicts.filter((c) => !c.resolved && !c.ignored)
  p(); p('## 13. 未处理的冲突与违背')
  if (!open.length) p('无。')
  else {
    for (const c of open) {
      const a = world.inspirations.find((i) => i.id === c.aId)?.title || c.aId
      const b = c.bId ? world.inspirations.find((i) => i.id === c.bId)?.title || c.bId : '高概念'
      p(`- [${c.severity}] ${a} × ${b}：${c.reason}`)
    }
  }
  p(); p('---'); p(); p(`> 由织境 World Loom 导出于 ${nowIso()}。`)
  const health = analysis.health
  p(`> 世界观体检：${health.passed}/${health.total} 项通过。`)
  return lines.join('\n')
}

function regionTreeLines(world) {
  const out = []
  const children = new Map()
  for (const r of arr(world.regions)) {
    const k = r.parentId || '__root__'
    if (!children.has(k)) children.set(k, [])
    children.get(k).push(r)
  }
  const walk = (parent, depth) => {
    for (const r of children.get(parent) || []) {
      const kind = r.kind === 'nature' ? NATURE_TYPES[r.natureType] || '自然地理' : REGION_KINDS[r.kind]?.label || r.kind
      out.push(`${'  '.repeat(depth)}- **${r.name}**（${kind}）${r.notes ? `：${r.notes}` : ''}`)
      walk(r.id, depth + 1)
    }
  }
  walk('__root__', 0)
  const known = new Set(arr(world.regions).map((r) => r.id))
  for (const r of arr(world.regions)) if (r.parentId && !known.has(r.parentId)) out.push(`- **${r.name}**（${r.kind}）`)
  return uniq(out)
}
