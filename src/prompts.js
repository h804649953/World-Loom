import {
  BEAT_LABELS, CAMOUFLAGE_FLAGS, DEFAULT_LAYER_ID, LIFE_STATUS, LORE_CATEGORIES,
  NATURE_TYPES, REGION_KINDS, RELATION_KINDS, SERIES_KINDS, SPATIAL_LAYERS,
  TIER_META, TIME_RELIABILITY, TYPE_META, TYPES,
} from './constants.js'
import {
  analyzeWorld, buildReconcilePlans, camouflagePreview, effectiveChapterTimes,
  getHighConcept, getInspirationText, getSeriesTimeline, regionName, snippet, computeState,
} from './engine.js'
import { createDefaultChapter, createDefaultInspiration, nowIso, uid } from './factories.js'

const str = (v) => (typeof v === 'string' ? v : v == null ? '' : String(v))
const arr = (v) => (Array.isArray(v) ? v : [])
const num = (v, fallback = 0) => { const n = Number(v); return Number.isFinite(n) ? n : fallback }
const numOrNull = (v) => { if (v === null || v === undefined || v === '') return null; const n = Number(v); return Number.isFinite(n) ? n : null }
const uniq = (list) => [...new Set(list.filter(Boolean))]

export const WORLD_SYSTEM = `你是「织境 World Loom」的世界观与故事构建设计助手。你遵循 ArtPhoton《如何做一个游戏世界观》的十一歩方法：
1) 先区分「故事」（发生在某地的一个事件）与「故事世界」（孕育无数故事的容器），用真实性、趣味性、扩展性自检；
2) 造核 soap box 必须有具体的主题、观点、建议；
3) 高概念是一句话、有「常规认知 vs 反差设定」的预期落差；
4) 陌生感用现实陌生地点 / 改时间线 / 虚构世界三法之一；
5) 核心地点 + 边界 + 地标 + 关键基础设施；
6) 次要地点的扩展必须符合高概念，并写出不再外扩的边界；
7) 角色群组至少 3 股势力与主要矛盾，通过「主角移除测试」；
8) 世界细节（植物/动物/语言/文化）服务于可信性，并逐项回指高概念；
9) 宏观故事三幕，第二幕是高概念的全盛；
10) 七拍：扰动事件、进入奇异世界、巨大成功、全力以赴、巨大失败、重返初心（回指造核）、最终对决；
11) 组装：一切能回指造核，支线能与宏观故事交叉。
造核是唯一地基，高概念是唯一扩展许可。不要写空泛的口号，要给出可直接用于创作的具体名词、场景、冲突与细节。
写作时牢记：故事中的时间常常是模糊的（只知冬天、第三天、多年以后），时间可以回溯（回忆），叙述者的记忆可能不可靠，不同区域的时间流速也可能不同；不知道精确年数时用区间或模糊表述，不要编造精确年份。`

export function describeWorld(world, options = {}) {
  const hc = getHighConcept(world)
  const m = world.method || {}
  const a = analyzeWorld(world)
  const lines = []
  lines.push(`【世界】${world.title}${world.subtitle ? `（${world.subtitle}）` : ''}`)
  lines.push(`【高概念】${hc.statement || '（未填写）'}`)
  if (hc.normal || hc.twist) lines.push(`【常规认知 → 反差】${hc.normal || '（未填写）'} → ${hc.twist || '（未填写）'}`)
  if (hc.theme || hc.stance || hc.advice) lines.push(`【造核】主题：${hc.theme || '—'}；观点：${hc.stance || '—'}；建议：${hc.advice || '—'}`)
  if (hc.exceptions.length) lines.push(`【已声明的例外/张力】${hc.exceptions.join('；')}`)
  if (m.what) lines.push(`【世界定位】${m.what}${m.why ? `；${m.why}` : ''}`)
  if (m.coreLocation) lines.push(`【核心地点】${m.coreLocation}${m.boundary ? `；边界：${m.boundary}` : ''}`)
  if (m.mainConflict) lines.push(`【主要矛盾】${m.mainConflict}`)
  lines.push(`【世界时间轴】${world.time?.unit || '年'}，范围 ${world.time?.min ?? 0}–${world.time?.max ?? 100}，当前默认时间点 ${world.time?.now ?? 50}。事件的 at 字段用这个数值。`)
  if (arr(world.layers).length > 1) {
    lines.push('【空间层级】')
    for (const l of world.layers) lines.push(`- ${l.name}（${SPATIAL_LAYERS[l.kind]?.label || l.kind}）${l.scopeRegionId ? `，室内/局部层级属于 ${regionName(world, l.scopeRegionId) || '未知区域'}` : ''}${l.notes ? `：${snippet(l.notes, 60)}` : ''}`)
  }
  if (arr(world.regions).length) {
    lines.push('【地图区域】（引用时使用名称，系统会自动映射；可注明所属层级）')
    for (const r of world.regions) {
      const kind = r.kind === 'nature' ? NATURE_TYPES[r.natureType] || '自然地理' : REGION_KINDS[r.kind]?.label || r.kind
      const layer = arr(world.layers).find((l) => l.id === r.layerId)
      lines.push(`- ${r.name}（${kind}${r.parentId ? `，属于 ${regionName(world, r.parentId) || '未知'}` : ''}${layer && layer.id !== DEFAULT_LAYER_ID ? `，层级：${layer.name}` : ''}）`)
    }
  } else lines.push('【地图区域】（尚未建立区域）')
  if (arr(world.routes).length) {
    lines.push('【道路与连接】')
    for (const r of arr(world.routes)) lines.push(`- ${r.name}：${regionName(world, r.fromRegionId) || '?'} ↔ ${regionName(world, r.toRegionId) || '?'}${r.condition ? `（通行条件：${r.condition}）` : ''}`)
  }
  if (arr(world.characters).length) {
    lines.push('【已有角色】（引用时使用下列姓名）')
    for (const c of world.characters) {
      lines.push(`- ${c.name}${c.alias ? `（${c.alias}）` : ''}｜${c.title || '无头衔'}｜${c.faction || '无势力'}｜${c.alignment || ''}｜初始所在：${regionName(world, c.regionId) || '未归属'}｜出生年：${c.birth ?? '未设定'}｜初始状态：${LIFE_STATUS[c.lifeStatus] || '在世'}`)
    }
  } else lines.push('【已有角色】（尚无角色，状态变化中不要写角色）')
  if (arr(world.series).length && options.includeStories !== false) {
    lines.push('【已有系列与章节】')
    for (const s of world.series) {
      const tl = getSeriesTimeline(world, s.id)
      lines.push(`- 系列《${s.title}》${s.affectsWorld ? '（影响世界）' : ''}｜${SERIES_KINDS[s.kind]?.label || s.kind}｜时间轴单位：${tl?.unit || '年'}｜${s.description || ''}`)
      for (const et of tl?.chapterTimes || []) {
        lines.push(`  - 第 ${et.order + 1} 章《${et.title}》｜${et.label || (et.source === 'fuzzy' ? '模糊顺延' : `${et.from}–${et.to} ${tl.unit}`)}${et.source === 'fuzzy' ? '（模糊顺延）' : ''}${et.chapter?.worldAt !== null && et.chapter?.worldAt !== undefined ? `｜世界纪年 ${et.chapter.worldAt}` : ''}`)
      }
    }
  }
  if (arr(world.lore).length) {
    lines.push('【世界设定摘要】')
    for (const l of world.lore) lines.push(`- ${l.title}（${l.category}${l.regionId ? `，${regionName(world, l.regionId)}` : ''}）：${snippet(l.content, 110)}`)
  }
  if (options.includeAnalysis !== false) {
    const active = a.conflicts.filter((c) => !c.resolved && !c.ignored)
    if (active.length) {
      lines.push('【当前未处理的冲突】')
      for (const c of active) {
        const an = world.inspirations.find((i) => i.id === c.aId)?.title || c.aId
        const bn = c.bId ? world.inspirations.find((i) => i.id === c.bId)?.title || c.bId : '高概念'
        lines.push(`- [${c.severity}] ${an} × ${bn}：${c.reason}`)
      }
    }
  }
  return lines.join('\n')
}

export function describeInspirationForPrompt(world, insp, index) {
  const tier = analyzeWorld(world).ranking[insp.id]
  const flags = CAMOUFLAGE_FLAGS.filter((f) => insp.camouflage?.[f.key])
  const preview = camouflagePreview(world, insp)
  const text = getInspirationText(insp)
  const lines = []
  lines.push(`### 素材 ${index + 1}：${insp.title || '未命名'}（${insp.type}${tier ? ` · ${TIER_META[tier.tier]?.label || ''}` : ''}${insp.anchor ? ' · 主灵感' : ''}）`)
  if (insp.regionId) lines.push(`归属区域：${regionName(world, insp.regionId) || '未知'}`)
  if (insp.source?.kind && insp.source.kind !== 'original') lines.push(`来源类型：${insp.source.kind === 'excerpt' ? '作品片段/摘录' : insp.source.kind === 'image' ? '图片/截图' : '其他'}${insp.source.ref ? `（${insp.source.ref}）` : ''}`)
  if (insp.tags?.length) lines.push(`标签：${insp.tags.join('、')}`)
  lines.push(`原文：${text || '（无文字）'}`)
  if (insp.processedText) lines.push(`已加工的文本：${insp.processedText}`)
  if (flags.length) {
    lines.push(`【原创化处理要求（必须执行）】${preview.instructions.join(' ')}`)
    if (preview.changes.length) lines.push(`替换建议：${preview.changes.map((c) => `${c.from}→${c.to}`).join('；')}`)
  } else {
    lines.push('原创化处理：未开启。仍不得照搬原文表达。')
  }
  if (insp.alignment === 'violate') lines.push('注意：用户把这条灵感标记为「违背高概念」，不要忽略这个张力。')
  return lines.join('\n')
}

export function selectedInspirations(world, ids) {
  const set = new Set(arr(ids))
  const list = arr(world.inspirations).filter((i) => set.has(i.id))
  return list.length ? list : arr(world.inspirations).filter((i) => i.anchor)
}

function baseUserPrompt(world, args, intro) {
  const insp = selectedInspirations(world, args.inspirationIds)
  const lines = [describeWorld(world), '']
  lines.push(`【本次任务】${intro}`)
  if (args.direction) lines.push(`【用户的额外方向】${args.direction}`)
  if (args.conflictKey) lines.push(`【目标冲突】${args.conflictKey}`)
  lines.push('', `【选中的灵感素材（共 ${insp.length} 条）】`, '')
  insp.forEach((it, i) => lines.push(describeInspirationForPrompt(world, it, i), ''))
  return lines.join('\n')
}

const LORE_ENTRY_SPEC = `{ "title": "设定标题", "category": "植物|动物|势力|文化|规则|历史|地理|道路|总纲|细节|其他", "content": "具体内容", "region": "已有区域名或空", "mapVisible": true 或 false }`

const WORLD_JSON = `只输出一个 JSON 对象，不要代码围栏，不要额外解释。结构如下：
{
  "title": "标题",
  "logline": "一句话钩子",
  "kind": "world",
  "content": "Markdown 正文；按需包含：定位、造核、高概念、陌生感、核心地点与边界、次要地点、势力与角色群组、世界细节、宏观故事三幕、七拍。必须引用并转化选中的灵感，而不是复述。",
  "loreEntries": [ ${LORE_ENTRY_SPEC} ],
  "characterSuggestions": [ { "name": "新角色名", "title": "身份", "faction": "势力", "alignment": "九阵营之一", "region": "已有区域名或空", "notes": "一句人物钩子" } ]
}
提示：只有某地生长的植物/动物、只在特定区域成立的规则/势力/文化适合同时出现在设定列表与地图上（mapVisible 设为 true，并在 region 写出现有区域名）；泛用总纲可设为 false。`

const STORY_JSON = `只输出一个 JSON 对象，不要代码围栏，不要额外解释。你产出的是一个「系列」和它的若干章节；每一章都是一篇完整正文，不要在章节之间硬拆一段故事。结构如下：
{
  "title": "系列标题",
  "kind": "main|pov|side|prequel|other",
  "pov": "主视角角色名，或空",
  "description": "系列简介 / 这条叙事线的核心钩子",
  "affectsWorld": false,
  "timeline": { "unit": "天|月|年|其他", "gap": 1 },
  "chapters": [
    {
      "title": "章节标题",
      "summary": "本章一句话概要",
      "content": "本章完整正文，600-1200 字；有场景、动作、对白；不要写成大纲，也不要与其他章节共享同一段正文。",
      "pov": "本章主视角角色名或空",
      "region": "已有区域名或空",
      "timeLabel": "故事内的时间，如「冬天」「第三天夜里」「多年以后」「不明确」",
      "timeFrom": 0, "timeTo": 2,
      "reliability": "exact|approx|fuzzy|unreliable",
      "timeNote": "可选：为什么模糊 / 是否为回忆 / 时间流速是否异常",
      "worldAt": 20.03 或 null,
      "characters": ["只能使用已有角色名"],
      "events": [
        {
          "title": "事件名", "at": 20.03, "end": null,
          "summary": "事件一句话",
          "participants": ["只能使用已有角色名"],
          "region": "已有区域名或 null",
          "effects": [
            { "type": "move", "character": "角色名", "region": "区域名" },
            { "type": "life", "character": "角色名", "status": "alive|dead|missing|unknown" },
            { "type": "relation", "from": "角色名", "to": "角色名", "kind": "ally|enemy|family|love|rival|mentor|other", "label": "关系说明" },
            { "type": "relationRemove", "from": "角色名", "to": "角色名" },
            { "type": "region", "region": "区域名", "control": "区域状态短语", "note": "说明" },
            { "type": "tag", "character": "角色名", "add": ["标签"], "remove": ["标签"] }
          ]
        }
      ]
    }
  ],
  "loreEntries": [ ${LORE_ENTRY_SPEC} ]
}
硬性约束：
- 默认 1-4 章；每章独立完整正文，不要把一章的内容拆成多章，也不要为了凑章数编造时间跨度。章节之间可以是同一事件的不同阶段，也可以是跳跃到多年以后或另一角色 POV 的独立故事。
- 时间轴独立：timeFrom/timeTo 用 series.timeline.unit 的数字坐标，表示本章在故事时间轴上的位置，可以是区间、小数、回溯到更早（回忆）或留空表示模糊顺延；timeLabel 用自然语言写出模糊时间；reliability 标明精确/约略/模糊/不可靠叙述。不要把三天写成好几年。
- worldAt 可选：把本章对应到世界纪年（世界时间轴上的数字），用于角色/区域状态机跳转；没有把握就填 null。
- events 的 at/end 使用「世界时间轴」的数字范围，按时间顺序发生；effects 中的角色名/区域名必须来自已有角色/地图区域，否则系统会忽略该名称。
- 每章 events 0-3 个即可，整体系列 events 最多 8 个；不要说这是唯一写法，要给创作者留出继续写的空间。
- 不得照搬选中的灵感原文；如果灵感开启了原创化处理，必须满足对应要求。`

const RECONCILE_NOTE_FORMAT = `只输出 220-360 字的中文建议，直接可作为「补充说明」粘贴；不要列清单，不要用 Markdown 标题。要包含：如何让两边同时成立、代价或边界是什么、可以落到哪个具体场景/人物身上。`

function conflictContext(world, conflictKey) {
  const bundle = conflictKey ? buildReconcilePlans(world, conflictKey, '') : null
  const conflict = bundle?.conflict
  if (!conflict) return { bundle: null, conflict: null, text: '（未找到具体冲突）' }
  const a = world.inspirations.find((i) => i.id === conflict.aId)
  const b = conflict.bId ? world.inspirations.find((i) => i.id === conflict.bId) : null
  const lines = []
  lines.push(`类型：${conflict.kind === 'highConcept' ? '灵感 vs 高概念' : '灵感 vs 灵感'}；严重度：${conflict.severity}；原因：${conflict.reason}`)
  if (a) lines.push(`A「${a.title}」：${getInspirationText(a)}\n（分级：${TIER_META[conflict.tierA]?.label || conflict.tierA}${a.anchor ? '，主灵感' : ''}）`)
  if (b) lines.push(`B「${b.title}」：${getInspirationText(b)}\n（分级：${TIER_META[conflict.tierB]?.label || conflict.tierB}${b.anchor ? '，主灵感' : ''}）`)
  else lines.push(`高概念：${getHighConcept(world).statement}`)
  return { bundle, conflict, text: lines.join('\n') }
}

export function buildGenerationPrompt(world, args = {}) {
  const mode = args.mode || 'world'
  let system = WORLD_SYSTEM
  let user
  if (mode === 'story') {
    user = baseUserPrompt(world, args, '根据选中的灵感创作或续写一个「系列」：可以只有一章，也可以分成 1-4 个完整章节，允许切换 POV、跨越时间或并行多线。故事既要能独立成立，也要让世界状态随之改变。')
    user += `\n\n【输出格式】\n${STORY_JSON}`
    const styleRef = resolveStyleRef(world, args)
    if (styleRef) user += `\n\n${styleRef.guide || styleRef.summary || ''}`
    if (args.chapterId) {
      const cur = arr(world.chapters).find((c) => c.id === args.chapterId)
      if (cur) user += `\n\n【续写锚点：当前章节】《${cur.title}》的本章简报：${cur.brief || '（未填）'}\n本章结尾片段：${snippet(str(cur.content).slice(-800), 500)}`
    }
    if (args.affectsWorld) user += '\n用户希望这个系列影响世界：请让它重要到足以写入世界史（affectsWorld: true）。'
    if (args.targetSeriesId) {
      const ts = world.series.find((x) => x.id === args.targetSeriesId)
      if (ts) {
        const tl = getSeriesTimeline(world, ts.id)
        const existing = arr(world.chapters).filter((c) => c.seriesId === ts.id).sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0))
        user += `\n【续写目标：追加到已有系列《${ts.title}》】这次定稿只会把你输出的 chapters 追加为该系列的新章节，不会覆盖系列标题、简介或已有章节。请沿用该系列的故事时间轴单位「${tl?.unit || '年'}」；已有章节顺序：${existing.map((c, i) => `第 ${i + 1} 章《${c.title}》${c.time?.label ? `（${c.time.label}）` : ''}`).join('；') || '（暂无）'}。只输出本次新增的章节，不要重复已有章节；chapters 顺序按追加顺序排列。`
      }
    }
    if (args.seriesId) {
      const s = world.series.find((x) => x.id === args.seriesId)
      if (s) user += `\n【已有系列】《${s.title}》：${s.description || ''}；可以沿用这个系列继续写，也可以新建系列，由用户在入库前确认。`
    }
  } else if (mode === 'world') {
    user = baseUserPrompt(world, args, '根据选中的灵感，生成一份可直接落地的世界观/设定方案。优先填补当前世界最薄弱的环节，而不是重复已有内容。')
    user += `\n\n【输出格式】\n${WORLD_JSON}`
  } else if (mode === 'reconcile') {
    system = `${WORLD_SYSTEM}\n你现在的任务是「圆设定」：在不让世界变得平庸的前提下，把互相冲突的设定接住。好的圆场不是各打五十大板，而是找到让两边都成立、并且比原来更有戏剧性的边界、代价或叙事视角。`
    const cc = conflictContext(world, args.conflictKey)
    const lines = [describeWorld(world, { includeAnalysis: false }), '', '【需要你圆场的冲突】', cc.text]
    if (cc.bundle?.plans?.length) lines.push(`本地已生成 ${cc.bundle.plans.length} 个候选方案：${cc.bundle.plans.map((p) => `【${p.label}】${p.title}（预计修改 ${p.impactCount} 项）`).join('；')}。`, '请在它们的思路上再往前走一步，给出一个最具体、最有画面感的圆场表述。')
    if (args.direction) lines.push(`【用户补充】${args.direction}`)
    lines.push('', `【输出要求】${RECONCILE_NOTE_FORMAT}`)
    user = lines.join('\n')
  } else {
    throw new Error(`未知生成模式：${mode}`)
  }
  return { system, user, prompt: `${system}\n\n${user}` }
}

export function resolveStyleRef(world, args = {}) {
  const refs = arr(world.styleRefs)
  if (!refs.length) return null
  if (args.styleRefId) return refs.find((s) => s.id === args.styleRefId) || null
  const ch = args.chapterId ? arr(world.chapters).find((c) => c.id === args.chapterId) : null
  const sid = args.targetSeriesId || args.seriesId || ch?.seriesId
  const series = sid ? arr(world.series).find((s) => s.id === sid) : null
  const id = args.styleRefId || series?.styleRefId || ch?.styleRefId
  return id ? refs.find((s) => s.id === id) || null : null
}

/* ------------------------------------------------------------------ */
/* Parsing and normalization                                           */
/* ------------------------------------------------------------------ */

export function parseJsonLoose(raw) {
  let text = str(raw).trim()
  if (!text) return null
  text = text.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim()
  try { return JSON.parse(text) } catch {}
  const start = text.indexOf('{'); const end = text.lastIndexOf('}')
  if (start >= 0 && end > start) {
    const sliced = text.slice(start, end + 1)
    try { return JSON.parse(sliced) } catch {}
    try { return JSON.parse(sliced.replace(/,\s*([}\]])/g, '$1')) } catch {}
  }
  return null
}

function normalizeName(name) { return str(name).trim().toLowerCase().replace(/\s+/g, '') }
export function makeNameResolver(world) {
  const chars = new Map()
  for (const c of arr(world.characters)) for (const n of [c.name, c.alias]) if (n) chars.set(normalizeName(n), c.id)
  const regions = new Map()
  for (const r of arr(world.regions)) if (r.name) regions.set(normalizeName(r.name), r.id)
  return {
    char(name) { return chars.get(normalizeName(name)) || null },
    region(name) { return regions.get(normalizeName(name)) || null },
  }
}

function normalizeEffects(world, rawEffects, resolver, unresolved) {
  const out = []
  for (const ef of arr(rawEffects)) {
    if (!ef || typeof ef !== 'object') continue
    const type = ef.type
    if (type === 'move') {
      const cid = resolver.char(ef.character); const rid = resolver.region(ef.region)
      if (!cid) { unresolved.push(`角色「${str(ef.character)}」`); continue }
      if (!rid) { unresolved.push(`区域「${str(ef.region)}」`); continue }
      out.push({ type: 'move', characterId: cid, regionId: rid })
    } else if (type === 'life') {
      const cid = resolver.char(ef.character)
      if (!cid || !LIFE_STATUS[ef.status]) { if (!cid) unresolved.push(`角色「${str(ef.character)}」`); continue }
      out.push({ type: 'life', characterId: cid, status: ef.status })
    } else if (type === 'relation') {
      const from = resolver.char(ef.from); const to = resolver.char(ef.to)
      if (!from || !to) { unresolved.push(`角色「${str(ef.from)} / ${str(ef.to)}」`); continue }
      if (from === to) continue
      const kind = RELATION_KINDS[ef.kind] ? ef.kind : 'other'
      out.push({ type: 'relation', from, to, kind, label: str(ef.label) || RELATION_KINDS[kind].label })
    } else if (type === 'relationRemove') {
      const from = resolver.char(ef.from); const to = resolver.char(ef.to)
      if (!from || !to) { unresolved.push(`角色「${str(ef.from)} / ${str(ef.to)}」`); continue }
      out.push({ type: 'relationRemove', from, to, ...(RELATION_KINDS[ef.kind] ? { kind: ef.kind } : {}) })
    } else if (type === 'region') {
      const rid = resolver.region(ef.region)
      if (!rid) { unresolved.push(`区域「${str(ef.region)}」`); continue }
      out.push({ type: 'region', regionId: rid, control: str(ef.control), note: str(ef.note) })
    } else if (type === 'tag') {
      const cid = resolver.char(ef.character)
      if (!cid) { unresolved.push(`角色「${str(ef.character)}」`); continue }
      out.push({ type: 'tag', characterId: cid, add: arr(ef.add).map(str).filter(Boolean), remove: arr(ef.remove).map(str).filter(Boolean) })
    }
  }
  return out
}

function normalizeLoreEntries(world, rawList, resolver) {
  return arr(rawList).filter((l) => l && typeof l === 'object').map((l) => {
    const category = LORE_CATEGORIES.includes(l.category) ? l.category : '其他'
    const rid = l.region ? resolver.region(l.region) : null
    const autoPin = !!rid && ['植物', '动物', '道路'].includes(category)
    return {
      title: str(l.title) || '未命名设定', category, content: str(l.content), regionId: rid,
      mapVisible: l.mapVisible === true || (autoPin && l.mapVisible !== false),
    }
  })
}

export function normalizeGeneration(world, mode, raw, args = {}) {
  const parsed = parseJsonLoose(raw)
  const resolver = makeNameResolver(world)
  const unresolved = []
  if (mode === 'reconcile') {
    return { ok: true, mode, parsed: false, raw: str(raw), text: str(raw).trim() }
  }
  if (mode === 'world') {
    if (!parsed || typeof parsed !== 'object') {
      return {
        ok: true, mode, parsed: false, raw: str(raw), unresolved: [],
        draft: { title: str(args.direction).slice(0, 24) || '生成的世界观草案', logline: '', content: str(raw).trim(), loreEntries: [], characters: [] },
      }
    }
    const loreEntries = normalizeLoreEntries(world, parsed.loreEntries, resolver)
    const characters = arr(parsed.characterSuggestions).filter((c) => c && c.name).map((c) => ({
      name: str(c.name).slice(0, 30), title: str(c.title), faction: str(c.faction), alignment: str(c.alignment),
      regionId: resolver.region(c.region), notes: str(c.notes),
    }))
    return {
      ok: true, mode: 'world', parsed: true, raw: str(raw), unresolved,
      draft: {
        mode: 'world', title: str(parsed.title) || '生成的世界观草案', logline: str(parsed.logline), content: str(parsed.content),
        loreEntries, characters,
      },
    }
  }
  // story / series
  if (!parsed || typeof parsed !== 'object') {
    const now = Number(world.time?.now ?? 0)
    const chapter = createDefaultChapter()
    Object.assign(chapter, {
      id: uid('chp'), title: str(args.direction).slice(0, 24) || '第 1 章', content: str(raw).trim(), summary: '',
      time: { label: '未设定', from: null, to: null, reliability: 'fuzzy', note: '模型返回纯文本，章节时间默认模糊顺延。' },
    })
    return {
      ok: true, mode: 'story', parsed: false, raw: str(raw), unresolved: [],
      draft: {
        mode: 'story', title: str(args.direction).slice(0, 24) || '生成的故事草案', kind: 'main', description: '', affectsWorld: !!args.affectsWorld,
        timeline: { unit: world.time?.unit || '年', gap: 1 }, chapters: [chapter], loreEntries: [], _now: now,
      },
    }
  }
  const minT = world.time?.min ?? 0; const maxT = world.time?.max ?? 100
  const clamp = (v, fallback = minT) => Math.max(minT, Math.min(maxT, Math.round(num(v, fallback) * 100) / 100))
  const timeline = { unit: str(parsed.timeline?.unit) || world.time?.unit || '年', gap: Math.max(0.01, num(parsed.timeline?.gap, 1)) }
  const rawChapters = arr(parsed.chapters)
  const chapters = []
  for (let i = 0; i < rawChapters.length; i += 1) {
    const cst = rawChapters[i]
    if (!cst || typeof cst !== 'object') continue
    const chaptersEvents = []
    const chapterCharacters = []
    for (const n of arr(cst.characters)) {
      const id = resolver.char(n)
      if (id) { if (!chapterCharacters.includes(id)) chapterCharacters.push(id) } else if (str(n).trim()) unresolved.push(`角色「${str(n)}」`)
    }
    for (const e of arr(cst.events)) {
      if (!e || typeof e !== 'object') continue
      const participants = []
      for (const n of arr(e.participants)) {
        const id = resolver.char(n)
        if (id) { if (!participants.includes(id)) participants.push(id) } else if (str(n).trim()) unresolved.push(`角色「${str(n)}」`)
      }
      const rid = e.region ? resolver.region(e.region) : null
      if (e.region && !rid) unresolved.push(`区域「${str(e.region)}」`)
      chaptersEvents.push({
        id: uid('evt'), title: str(e.title) || '未命名事件', at: clamp(e.at, num(world.time?.now, minT)),
        end: e.end === null || e.end === undefined || e.end === '' ? null : clamp(e.end, num(e.at, minT)),
        regionId: rid, participantIds: participants, summary: str(e.summary),
        effects: normalizeEffects(world, e.effects, resolver, unresolved), createdAt: nowIso(), updatedAt: nowIso(),
      })
    }
    const regionId = cst.region ? resolver.region(cst.region) : null
    if (cst.region && !regionId) unresolved.push(`区域「${str(cst.region)}」`)
    let from = numOrNull(cst.timeFrom); let to = numOrNull(cst.timeTo)
    if (from === null && to !== null) from = to
    if (to === null && from !== null) to = from
    if (from !== null && to !== null && to < from) { const tmp = from; from = to; to = tmp }
    const reliability = TIME_RELIABILITY[cst.reliability] ? cst.reliability : (from === null ? 'fuzzy' : 'approx')
    const chapter = {
      id: uid('chp'), seriesId: '', order: i, title: str(cst.title) || `第 ${i + 1} 章`, summary: str(cst.summary), content: str(cst.content),
      povCharacterId: cst.pov ? resolver.char(cst.pov) : null, regionId, layerId: '',
      linkedInspirationIds: [], characterIds: uniq([...chapterCharacters, ...chaptersEvents.flatMap((e) => e.participantIds)]),
      time: { label: str(cst.timeLabel), from, to, reliability, note: str(cst.timeNote) },
      worldAt: cst.worldAt === null || cst.worldAt === undefined || cst.worldAt === '' ? null : clamp(cst.worldAt, num(world.time?.now, minT)),
      continuityNotes: [], createdAt: nowIso(), updatedAt: nowIso(), events: chaptersEvents,
    }
    if (cst.pov && !chapter.povCharacterId) unresolved.push(`角色「${str(cst.pov)}」`)
    chapters.push(chapter)
  }
  if (!chapters.length) {
    chapters.push({ ...createDefaultChapter(), id: uid('chp'), title: '第 1 章', content: str(parsed.content || raw), order: 0, seriesId: '', time: { label: '未设定', from: null, to: null, reliability: 'fuzzy', note: '' }, events: [] })
  }
  const topPovId = parsed.pov ? resolver.char(parsed.pov) : null
  if (parsed.pov && !topPovId) unresolved.push(`角色「${str(parsed.pov)}」`)
  const kind = SERIES_KINDS[parsed.kind] ? parsed.kind : (topPovId ? 'pov' : 'main')
  const draft = {
    mode: 'story', title: str(parsed.title) || '生成的故事草案', kind,
    povCharacterId: topPovId || chapters.find((c) => c.povCharacterId)?.povCharacterId || null,
    description: str(parsed.description), affectsWorld: args.affectsWorld !== undefined ? !!args.affectsWorld : parsed.affectsWorld === true,
    timeline, chapters,
    loreEntries: normalizeLoreEntries(world, parsed.loreEntries, resolver),
  }
  return { ok: true, mode: 'story', parsed: true, raw: str(raw), unresolved: uniq(unresolved), draft }
}

/* ------------------------------------------------------------------ */
/* Interactive AI studio                                               */
/* ------------------------------------------------------------------ */

export function buildAiChatSystem(world, args = {}) {
  const mode = args.mode || 'story'
  if (mode === 'reconcile') {
    const cc = conflictContext(world, args.conflictKey)
    return `${WORLD_SYSTEM}\n\n你现在处在一个多轮「圆设定共创」对话中：与创作者一起讨论如何把互相冲突的设定接住，而不是简单删掉。你可以比较已有方案的利弊、提出新的边界/代价/叙事视角、回答创作问题或设定知识，也可以向用户确认取舍。不要急着定稿；在用户点击「按格式定稿」前，不要输出 JSON。\n\n${describeWorld(world, { includeStories: false, includeAnalysis: false })}\n\n【正在讨论的冲突】\n${cc.text}\n\n${cc.bundle?.plans?.length ? `本地已有候选方案：${cc.bundle.plans.map((p) => `【${p.strategy} / ${p.label}】${p.title}（预计修改 ${p.impactCount} 项）`).join('；')}。` : ''}`
  }
  const insp = selectedInspirations(world, args.inspirationIds)
  const inspText = insp.map((it, i) => describeInspirationForPrompt(world, it, i)).join('\n\n')
  const styleRef = resolveStyleRef(world, args)
  const curChapter = args.chapterId ? arr(world.chapters).find((c) => c.id === args.chapterId) : null
  const chapterBlock = curChapter ? `\n\n【当前正在写的章节】《${curChapter.title}》\n本章简报：${curChapter.brief || '（未填）'}\n当前正文：\n${str(curChapter.content).slice(-2600) || '（还没有正文）'}` : ''
  return `${WORLD_SYSTEM}\n\n你现在处在「${mode === 'world' ? '世界观/设定' : '故事/系列'}共创」的多轮对话中：与创作者一起把灵感发展成${mode === 'world' ? '世界设定' : '一个系列与若干完整章节'}。你可以提出方案、比较方向、回答创作问题或设定知识、向用户确认取舍。不要急着定稿；在用户点击「按格式定稿」前，不要输出 JSON。只有当用户明确要求完整草案时，才用清晰的 Markdown 给出长篇内容。\n\n${describeWorld(world)}\n\n【当前选中的灵感素材】\n${inspText || '（尚未选择具体灵感，可基于主灵感或世界现状讨论）'}\n${args.direction ? `\n【用户最初的方向】${args.direction}` : ''}${chapterBlock}${styleRef ? `\n\n${styleRef.guide || ''}` : ''}`
  .replace('【当前选中的灵感素材】', args.targetSeriesId && world.series.some((s) => s.id === args.targetSeriesId) ? `【续写目标】这次定稿会追加到系列《${world.series.find((s) => s.id === args.targetSeriesId).title}》作为新章节。\n\n【当前选中的灵感素材】` : '【当前选中的灵感素材】')
}

export function buildAiFinalizePrompt(world, args = {}, messages = []) {
  const base = buildGenerationPrompt(world, args)
  const transcript = arr(messages).map((m) => `${m.role === 'assistant' ? '助手' : '用户'}：${m.content}`).join('\n\n')
  const user = `${base.user}\n\n【你们此前的多轮讨论记录（必须遵守，越靠后的用户要求越优先）】\n${transcript || '（没有讨论记录；请直接按上面的要求定稿。）'}\n\n【定稿要求】现在请把讨论中的共识、用户的最后决定与所有未解决的保留意见，按上面的 JSON 格式一次性落实为最终草案。只输出 JSON 对象，不要代码围栏。`
  return { system: base.system, user, prompt: `${base.system}\n\n${user}` }
}

export function buildReconcileFinalizePrompt(world, args = {}, messages = []) {
  const cc = conflictContext(world, args.conflictKey)
  if (!cc.bundle) return null
  const transcript = arr(messages).map((m) => `${m.role === 'assistant' ? '助手' : '用户'}：${m.content}`).join('\n\n')
  const plans = cc.bundle.plans.map((p) => `- strategy="${p.strategy}" / ${p.label}：${p.title}（预计修改 ${p.impactCount} 项）`).join('\n')
  const system = `${WORLD_SYSTEM}\n你是「圆设定」的定稿助手：把多轮讨论落实为织境可执行的圆设定包。只输出 JSON，不要代码围栏。`
  const user = `${describeWorld(world, { includeStories: false, includeAnalysis: false })}

【正在讨论的冲突】
${cc.text}

【可选方案 strategy】（只能从下面选一个）
${plans}

【必须遵守的冲突标识】${args.conflictKey}

【你们此前的多轮讨论记录（必须遵守；越靠后的用户要求越优先）】
${transcript || '（没有讨论记录；请直接选最合适的方案定稿。）'}

【输出格式】只输出一个 JSON 对象：
{
  "planId": "从上面选一个 strategy",
  "note": "补充说明：写清这次圆场的边界、代价或叙事落点，会写进调和注记与条款；200-400 字，中文",
  "extraLore": [
    { "title": "可选：需要额外写入的世界设定/条款标题", "category": "规则|植物|动物|势力|文化|历史|地理|道路|其他", "content": "具体内容" }
  ],
  "summary": "给创作者看的一句话落实说明"
}
要求：planId 必须是上面列出的可选 strategy 之一；extraLore 最多 3 条，没有就空数组；如果讨论里用户明确否定了某个方案，不要选它；如果用户提出了方案之外的新边界/代价，写进 note 或 extraLore。`
  return { system, user, prompt: `${system}\n\n${user}` }
}

export function normalizeReconcileFinalize(world, conflictKey, raw) {
  const bundle = buildReconcilePlans(world, conflictKey, '')
  if (!bundle) throw new Error('这条冲突已不存在，无法生成落实方案。')
  const parsed = parseJsonLoose(raw)
  if (!parsed || typeof parsed !== 'object') throw new Error('AI 定稿没有按 JSON 格式返回，请再试一次，或直接选择现有方案手动圆场。')
  const allowed = new Set(bundle.plans.map((p) => p.strategy))
  const planId = allowed.has(parsed.planId) ? parsed.planId : null
  if (!planId) throw new Error(`AI 定稿选择了不存在的方案「${str(parsed.planId)}」，请重试或手动选择方案。`)
  const plan = bundle.plans.find((p) => p.strategy === planId)
  const extraLore = arr(parsed.extraLore).filter((l) => l && typeof l === 'object' && str(l.content).trim()).slice(0, 3).map((l) => ({
    title: str(l.title).trim() || 'AI 补充条款', category: LORE_CATEGORIES.includes(l.category) ? l.category : '规则', content: str(l.content).trim(),
  }))
  return {
    mode: 'reconcile', ok: true, conflictKey, planId, planLabel: plan.label, planTitle: plan.title,
    note: str(parsed.note).trim(), extraLore, summary: str(parsed.summary).trim(), parsed: true, raw: str(raw),
  }
}

/* ------------------------------------------------------------------ */
/* Evidence-based chapter review & revision (review/revision separated) */
/* ------------------------------------------------------------------ */

const REVIEW_CHECKLIST = `审稿清单：InkOS 37 维连续性审稿（改编版，全量维度；只审完成度与结构，文笔/措辞问题只能作为 info/note，绝不能标为 issue）。
必须逐项检查；与本章无关或本项目无此考据条件的维度，不要编造问题。
1. OOC检查：角色行为/台词是否符合已立人设与性格底色；偏离是否有情境动机。
2. 时间线检查：章内顺序、间隔、回忆/倒叙标记、故事时间与世界事件是否自洽；不要把短时间改成多年。
3. 设定冲突：是否违背已确认的高概念、世界设定、规则、灵感中已入典的事实。
4. 战力崩坏：力量体系/能力上限是否突然膨胀、违约或被随意削弱（仅涉及战斗/能力时）。
5. 数值检查：资源、人数、金额、距离、等级、年龄等数字前后是否一致。
6. 伏笔检查：已承诺的伏笔/连续性注记是否被遗忘、越权回收或需埋设；没有账本时只根据已给信息判断，不编造。
7. 节奏检查：蓄压→升级→爆发→后效循环；过渡章是否至少承担埋伏笔/推关系/建反差/备蓄压之一；高潮后效是否缺失。
8. 文风检查：是否偏离系列绑定的文风参考/文风指南（只作 info，不计入 passed/问题）。
9. 信息越界：角色是否知道了不该知道的信息；叙述是否越过 POV 的信息边界。
10. 词汇疲劳：高疲劳词、AI 标记词（仿佛/不禁/宛如/竟然/忽然/猛地）密度；每 3000 字超过 1 次记 warning。
11. 利益链断裂：角色的选择是否符合其利益、风险与处境；是否突然做无收益/无动机的事。
12. 年代考据：时代器物、制度、称谓是否错位（仅当世界给出年代/考据约束；否则标不适用，不编造）。
13. 配角降智：配角是否为了剧情故意变蠢、忽略明显事实。
14. 配角工具人化：配角是否只为主角服务、没有自身目标或行为逻辑。
15. 爽点虚化：已承诺的逆转/回报/情绪缺口是否被稀释或只满足了一部分（仅当本章有回报承诺）。
16. 台词失真：对话是否符合身份、场景、情绪与信息状态。
17. 流水账：是否只按时间罗列事件，没有因果、选择、场景推进或后效。
18. 知识库污染：是否引入未经确认的设定/矛盾事实污染正典；没有依据的新设定不应当作已确认事实。
19. 视角一致性：POV 切换是否有过渡；叙述是否滑出 POV 的感知范围。
20. 段落等长：≥3 段时段落长度变异系数 <0.15 → warning（本地规则也会测）。
21. 套话密度：似乎/可能/或许/大概等模糊词密度 >3 次/千字 → warning（本地规则也会测）。
22. 公式化转折：然而/不过/与此同时/另一方面/尽管如此/话虽如此等同一转折模式 ≥3 次 → warning（本地规则也会测）。
23. 列表式结构：连续 ≥3 句以相同两字开头 → info（本地规则也会测）。
24. 支线停滞：支线是否长期只被提及而未真实推进（对照系列章节摘要；没有支线板就不猜）。
25. 弧线平坦：主要角色情绪/压力形态是否长期不变；人设三问（为什么/符合之前吗/前文读者会突兀吗）。
26. 节奏单调：连续章节停留在同一类型，缺少回报/释放/高潮章节（按已有章节摘要判断）。
27. 敏感内容检查：按作者/平台清单检查，本项目默认不启用；发现明显敏感内容仅作 info 提醒作者人工判断，不扩写、不规避审查。
28. 正传事件冲突：番外/支线是否与既有正传正典事件表矛盾（无正传正典时标不适用）。
29. 未来信息泄露：角色/叙述是否引用了分歧点之后才揭示的信息（仅有正典/信息边界表时检查，否则标不适用）。
30. 世界规则跨书一致性：番外/续作/跨界是否违背既有力量体系、地理、阵营（无跨界设定时标不适用）。
31. 番外伏笔隔离：番外是否越权回收正传伏笔（无正传伏笔时标不适用）。
32. 读者期待管理：章尾是否重新点燃好奇；承诺回收的节奏、压力释放、读者期待缺口是否在累积。
33. 章节备忘偏离：对照本章简报/写作指导，成稿是否兑现 goal，是否留下可见落地痕迹；稀疏简报合法，只检查简报实际写出的字段；写反/缺失才报 issue。
34. 角色还原度：同人/既有角色台词习惯、行为是否符合角色档案；偏离须有情境动机（无既有角色档案时标不适用）。
35. 世界规则遵守：同人/既有世界是否遵守地理、力量体系、阵营（无既有正典时标不适用）。
36. 关系动态：关键关系的变化是否可信、有推进、有事件/选择推动（无关系档案时按正文关系判断）。
37. 正典事件一致性：是否与既有正典事件时间线冲突（无正典时间线时标不适用）。
规则审查维度 20–23 由本地规则先测；你仍需在语义上复核，尤其当本地规则漏报时。`

export function buildChapterReviewPrompt(world, chapter, options = {}) {
  const series = arr(world.series).find((s) => s.id === chapter?.seriesId)
  if (!chapter || !series) throw new Error('找不到要审稿的章节。')
  const targetContent = options.content !== undefined ? str(options.content) : str(chapter.content)
  const tl = getSeriesTimeline(world, series.id)
  const ct = tl?.chapterTimes.find((x) => x.chapterId === chapter.id)
  const styleRef = resolveStyleRef(world, { chapterId: chapter.id, styleRefId: options.styleRefId })
  const state = chapter.worldAt !== null && chapter.worldAt !== undefined ? computeState(world, Number(chapter.worldAt)) : null
  const charsText = arr(chapter.characterIds).map((id) => {
    const c = arr(world.characters).find((x) => x.id === id); if (!c) return ''
    const st = state?.characters?.[id]
    return `- ${c.name}${c.alias ? `（${c.alias}）` : ''}：${c.title || ''}${c.faction ? ` / ${c.faction}` : ''}${st ? `；在锚点状态：${LIFE_STATUS[st.lifeStatus] || st.lifeStatus}，${st.born ? `${st.age} 岁` : '尚未出生'}，位于 ${regionName(world, st.regionId) || '未知'}` : `；初始所在 ${regionName(world, c.regionId) || '未归属'}`}`
  }).filter(Boolean).join('\n')
  const linkedConflicts = arr(world.inspirations).filter((i) => arr(chapter.linkedInspirationIds).includes(i.id)).map((i) => {
    const a = analyzeWorld(world).conflicts.filter((c) => !c.resolved && !c.ignored && (c.aId === i.id || c.bId === i.id))
    return a.length ? `- 「${i.title}」涉及未处理冲突：${a.map((c) => c.reason).join('；')}` : ''
  }).filter(Boolean).join('\n')
  const recentEvents = arr(world.events).filter((e) => e.chapterId === chapter.id).map((e) => `- ${e.at} ${e.title}${e.summary ? `：${e.summary}` : ''}`).join('\n')
  const seriesChapters = arr(world.chapters).filter((c) => c.seriesId === series.id).slice().sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0) || String(a.id).localeCompare(String(b.id)))
  const ci = seriesChapters.findIndex((c) => c.id === chapter.id)
  const prevCh = ci > 0 ? seriesChapters[ci - 1] : null
  const nextCh = ci >= 0 && ci < seriesChapters.length - 1 ? seriesChapters[ci + 1] : null
  const memoryLines = [prevCh ? `- 上一章《${prevCh.title}》（叙述顺序在前）：${prevCh.summary || '无摘要'}；结尾：${snippet(str(prevCh.content).slice(-360), 220) || '（无正文）'}` : '- 这是该系列的第一章（按章节叙述顺序）。', nextCh ? `- 下一章《${nextCh.title}》概要：${nextCh.summary || '（无摘要）'}（本章不应越过它已确立的信息）` : '- 这是该系列目前最后一章。'].join('\n')
  const user = `${describeWorld(world, { includeStories: false })}

【正在审稿的章节】
系列：《${series.title}》（${SERIES_KINDS[series.kind]?.label || series.kind}${series.affectsWorld ? '，影响世界' : ''}）；时间轴单位：${tl?.unit || '年'}；系列说明：${series.description || '（无）'}
第 ${(Number(chapter.order) || 0) + 1} 章《${chapter.title}》
本章 POV：${world.characters.find((c) => c.id === chapter.povCharacterId)?.name || '未设置'}
地点：${regionName(world, chapter.regionId) || '未指定'}；空间层级：${arr(world.layers).find((l) => l.id === chapter.layerId)?.name || '跟随地点'}
故事时间标签：${chapter.time?.label || '（未设）'}；时间坐标：${ct && ct.source !== 'fuzzy' ? `${ct.from}–${ct.to} ${tl?.unit || '年'}（${TIME_RELIABILITY[ct.reliability] || ct.reliability}）` : '模糊顺延'}；时间备注：${chapter.time?.note || '（无）'}
世界纪年锚点：${chapter.worldAt ?? '未设置'}
本章摘要：${chapter.summary || '（未填）'}
本章简报（作者意图，优先于审稿意见）：${chapter.brief || '（未填）'}
连续性注记（过去圆设定的结果）：${arr(chapter.continuityNotes).map((n) => n.text).join('；') || '（无）'}
关联灵感标题：${arr(chapter.linkedInspirationIds).map((id) => arr(world.inspirations).find((i) => i.id === id)?.title || id).join('、') || '（无）'}
${linkedConflicts ? `未处理冲突提醒：\n${linkedConflicts}` : ''}
本章人物：
${charsText || '（未列出登场人物）'}
本章事件：
${recentEvents || '（本章没有世界事件）'}
${memoryLines ? `\n【章与章之间的连续性记忆（叙述顺序）】\n${memoryLines}` : ''}
${styleRef ? `\n${styleRef.guide}` : ''}

【本章正文（逐字审稿，引用必须来自这里）】
<<<CHAPTER
${targetContent || '（正文为空）'}
CHAPTER>>>

${REVIEW_CHECKLIST}

【输出格式】只输出一个 JSON 对象，不要代码围栏：
{
  "summary": "一句总体判断；只描述主要问题或确认通过",
  "score": 0到100的结构审稿评分（只在确有结构问题时扣分；不要因为文笔偏好扣分）,
  "passed": true或false（只有存在 critical 级别 issue 时为 false）,
  "observations": [
    {
      "dimensionId": 1到37的整数（对应上面 37 维清单）,
      "dimension": "维度名称（如：时间线与因果、视角一致性、章节备忘偏离）",
      "level": "critical | warning | info",
      "severity": "issue（critical/warning）或 note（info）",
      "summary": "问题是什么、影响了什么（具体，不空泛）",
      "quote": "从本章正文逐字摘录的原文短语；如果问题不是某一句能定位的，引用相关段落的第一句",
      "suggestion": "修复方向（只给方向，不要重写整章）",
      "repairScope": "local | structural | unknown"
    }
  ]
}
硬性约束：
- observations 可以为空数组；不要为了凑数编造问题。
- 每条 issue 必须提供 quote；quote 必须是正文中逐字存在的片段（由宿主校验）。quote 对不上的意见会失去证据。
- 不修改正文；修订是流水线之后的另一个显式动作（用户确认前不会写回正文）。
- 维度 8（文风）、24–26（支线/弧线/节奏单调，在信息不足时）、28–31/34–37（需要正典或同人参考时）等没有足够依据的维度不要硬报；在 summary 里可以说明「部分维度因缺少档案标不适用」。
- 口味偏好/文笔建议只能是 note（level=info）；没有客观矛盾迹象的不要标 issue。
- 如果本章正文为空，只输出一条 note 说明需要先写正文，不要编造审稿意见。`
  const system = `${WORLD_SYSTEM}\n\n你是一名证据驱动的长篇结构审稿编辑（Continuity Auditor），执行 37 维连续性审稿。你只审完成度与结构，不审文笔；文笔只能作为 info/note。你不改稿，只提交带原文引用的观察。审稿意见必须克制、可核对、可执行；每条 issue 的 quote 必须逐字来自正文。`
  return { system, user, prompt: `${system}\n\n${user}` }
}

export function normalizeChapterReview(raw, content) {
  const parsed = parseJsonLoose(raw)
  if (!parsed || typeof parsed !== 'object') {
    return {
      parsed: false, score: null, passed: null, summary: '审稿不可用：本次没有解析出结构化的审稿意见（不代表章节有问题，也不会修改正文）。',
      observations: [{
        id: uid('obs'), code: 'review-unavailable', dimensionId: 0, dimension: '审稿不可用', level: 'info', severity: 'note', summary: '模型返回的内容没有按审稿 JSON 格式解析。这不是对章节的否定，也不会修改正文；你可以稍后重试。',
        quote: '', quoteVerified: false, suggestion: '检查模型输出后重试；或先使用上面的本地规则检查。', repairScope: 'local', status: 'open', source: 'ai', unavailable: true,
      }],
    }
  }
  const contentStr = str(content)
  const observations = arr(parsed.observations).slice(0, 16).map((o) => {
    if (!o || typeof o !== 'object') return null
    const quote = str(o.quote).trim()
    const quoteVerified = !!quote && contentStr.includes(quote)
    const level = ['critical', 'warning', 'info'].includes(o.level) ? o.level : (o.severity === 'issue' ? 'warning' : 'info')
    const severity = o.severity === 'note' ? 'note' : (o.severity === 'issue' ? 'issue' : (level === 'info' ? 'note' : 'issue'))
    const rawDim = Number(o.dimensionId); const dimensionId = Number.isFinite(rawDim) && rawDim >= 1 && rawDim <= 37 ? Math.round(rawDim) : null
    return {
      id: uid('obs'), code: str(o.code).slice(0, 40) || 'general', dimensionId, dimension: str(o.dimension).slice(0, 40) || '审稿',
      level, severity, summary: str(o.summary).trim() || '（未写问题说明）', quote, quoteVerified,
      suggestion: str(o.suggestion).trim(), repairScope: ['local', 'structural', 'unknown'].includes(o.repairScope) ? o.repairScope : 'local', status: 'open', source: 'ai',
    }
  }).filter(Boolean)
  const scoreNum = Number(parsed.score !== undefined ? parsed.score : parsed.overall_score)
  const score = Number.isFinite(scoreNum) ? Math.max(0, Math.min(100, Math.round(scoreNum))) : null
  const passed = typeof parsed.passed === 'boolean' ? parsed.passed : (observations.some((o) => o.severity === 'issue' && o.level === 'critical') ? false : null)
  return { parsed: true, score, passed, summary: str(parsed.summary).trim() || (observations.length ? `共 ${observations.length} 条观察。` : '审稿员没有发现需要标注的问题。'), observations }
}

export function buildChapterRevisionPrompt(world, chapter, observations, options = {}) {
  const series = arr(world.series).find((s) => s.id === chapter?.seriesId)
  const styleRef = resolveStyleRef(world, { chapterId: chapter.id, styleRefId: options.styleRefId })
  const issues = arr(observations).map((o, i) => `${i + 1}. [${o.severity === 'issue' ? '问题' : '备注'}/${o.repairScope || 'local'}] ${o.dimension || ''}：${o.summary}${o.quote ? `\n   原文引用：「${o.quote}」${o.quoteVerified === false ? '（未通过原文校验，请谨慎）' : ''}` : ''}${o.suggestion ? `\n   修复方向：${o.suggestion}` : ''}`).join('\n')
  const hasStructural = arr(observations).some((o) => o.repairScope === 'structural')
  const routing = hasStructural
    ? `【修订路由】所选观察里存在结构性 / 全章级问题（repairScope=structural）。你必须输出完整的 revisedContent；可以留空 patches。优先一次性解决结构问题，但保留未涉及的段落与原文事实，不重写无关部分。`
    : `【修订路由】所选观察都属于局部问题（repairScope=local/unknown）。优先只输出 patches：每条 target 必须逐字引用原文（可多句/多段），replacement 只替换该片段；revisedContent 可以留空。未涉及的段落必须保持原样。`
  const user = `你是一名章节修订员，只能根据用户勾选的审稿观察做最小必要修订，不重写整章，不添加未经确认的新设定。\n
【最高优先级约束】
- 作者意图/简报 > 世界正典 > 审稿意见；不要为了“修好”审稿意见而违背章节简报或改变 POV、时间标签、人物姓名、地点名称。
- 只能改动审稿观察直接涉及的文字；未涉及的段落尽可能原样保留。
- 不要引入正典里没有的设定、角色、物品；如果无法在不新增设定的情况下修复，就只做措辞级调整并在 changeSummary 里说明保留了什么问题。
- 如果审稿备注只是口味偏好，可以不改；不要为了取悦审稿员而改坏作者的声音。
- 只输出 JSON，不要代码围栏。
${routing}

【系列】《${series?.title || ''}》；时间轴单位：${series?.timeline?.unit || '年'}
【章节】第 ${(Number(chapter.order) || 0) + 1} 章《${chapter.title}》
【本章简报】${chapter.brief || '（未填）'}
【本章摘要】${chapter.summary || '（未填）'}
${styleRef ? `\n${styleRef.guide}\n` : ''}
【用户勾选的审稿观察】
${issues || '（未勾选任何观察；请原样返回正文）'}
${options.instruction ? `\n【用户对本次修订的额外要求】${options.instruction}\n` : ''}
【原文正文（baseline，逐字保留未涉及部分）】
<<<BASELINE
${str(chapter.content)}
BASELINE>>>

【输出格式】只输出一个 JSON 对象：
{
  "fixedIssues": ["逐条说明修了什么（针对审稿观察编号/摘要）"],
  "patches": [{ "target": "从原文逐字引用的待改片段（TARGET_TEXT）", "replacement": "替换文本；未涉及内容不要出现" }],
  "revisedContent": "仅当有结构性/全章级问题，或 patches 无法解决时输出完整正文；局部问题可留空字符串",
  "changeSummary": "一句话说明改了什么、保留了什么（若没有改动也写明原因）",
  "changedRegions": [{ "before": "原文中被改动的短句", "after": "改后的短句" }]
}
`
  const system = `${WORLD_SYSTEM}\n\n你是修订员（Reviser），不是审稿员；审稿与修订分离。按观察的 repairScope 路由：局部问题用精确 PATCHES，结构问题才输出完整 REVISED_CONTENT。修根因，不做表面润色，不改变剧情走向与核心冲突。`
  return { system, user, prompt: `${system}\n\n${user}` }
}

export function normalizeChapterRevision(raw, baseline = '') {
  const parsed = parseJsonLoose(raw)
  if (parsed && typeof parsed === 'object') {
    const full = str(parsed.revisedContent).trim()
    const patches = arr(parsed.patches).filter((p) => p && typeof p === 'object' && (p.target || p.TARGET_TEXT)).map((p) => ({ target: str(p.target !== undefined ? p.target : p.TARGET_TEXT).trim(), replacement: str(p.replacement !== undefined ? p.replacement : p.REPLACEMENT_TEXT) })).filter((p) => p.target)
    const fixedIssues = arr(parsed.fixedIssues).map(str).filter(Boolean)
    let appliedPatches = []
    let unmatched = []
    if (!full && patches.length && baseline) {
      let next = str(baseline)
      for (const p of patches) {
        if (!p.target || !next.includes(p.target)) { unmatched.push(p); continue }
        next = next.replace(p.target, p.replacement)
        appliedPatches.push(p)
      }
      if (appliedPatches.length) {
        const changed = arr(parsed.changedRegions).filter((r) => r && (r.before || r.after)).map((r) => ({ before: str(r.before), after: str(r.after) }))
        return {
          revisedContent: next, changeSummary: str(parsed.changeSummary).trim() || `按 ${appliedPatches.length} 处局部补丁修订。`, changedRegions: changed.length ? changed : appliedPatches.map((p) => ({ before: p.target, after: p.replacement })),
          fixedIssues, patches: appliedPatches, unmatchedPatches: unmatched, parsed: true, usedPatches: true,
        }
      }
    }
    if (full) {
      const changed = arr(parsed.changedRegions).filter((r) => r && (r.before || r.after)).map((r) => ({ before: str(r.before), after: str(r.after) }))
      return { revisedContent: full, changeSummary: str(parsed.changeSummary).trim() || '修订完成。', changedRegions: changed, fixedIssues, patches: appliedPatches, unmatchedPatches: unmatched, parsed: true, usedPatches: false }
    }
    if (patches.length && baseline) throw new Error(`修订员返回了 ${patches.length} 处补丁，但没有一处能匹配原文${unmatched.length ? `（未匹配 ${unmatched.length} 处）` : ''}；正文未改动。`)
  }
  const text = str(raw).replace(/^```(?:markdown|text)?\s*/i, '').replace(/\s*```$/i, '').trim()
  if (!text) throw new Error('模型没有返回修订稿，请重试。')
  return { revisedContent: text, changeSummary: '模型以纯文本返回了修订稿；请对照原文确认改动范围。', changedRegions: [], parsed: false }
}

/* ------------------------------------------------------------------ */
/* Writing brief (planner-lite) & 8-section style guide                */
/* ------------------------------------------------------------------ */

export function buildChapterBriefPrompt(world, chapter) {
  const series = arr(world.series).find((s) => s.id === chapter?.seriesId)
  if (!chapter || !series) throw new Error('找不到要生成写作指导的章节。')
  const styleRef = resolveStyleRef(world, { chapterId: chapter.id })
  const seriesChapters = arr(world.chapters).filter((c) => c.seriesId === series.id).slice().sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0) || String(a.id).localeCompare(String(b.id)))
  const ci = seriesChapters.findIndex((c) => c.id === chapter.id)
  const prevCh = ci > 0 ? seriesChapters[ci - 1] : null
  const nextCh = ci >= 0 && ci < seriesChapters.length - 1 ? seriesChapters[ci + 1] : null
  const linked = arr(chapter.linkedInspirationIds).map((id) => arr(world.inspirations).find((i) => i.id === id)).filter(Boolean)
  const linkedText = linked.map((i) => `- 「${i.title}」：${getInspirationText(i)}${arr(i.tags).length ? `（${arr(i.tags).join('、')}）` : ''}`).join('\n')
  const user = `${describeWorld(world, { includeStories: false })}

【为这一章生成写作指导 / 章节简报】
系列：《${series.title}》（${SERIES_KINDS[series.kind]?.label || series.kind}）；系列说明：${series.description || '（无）'}；时间轴：${series.timeline?.unit || '年'}；${series.affectsWorld ? '属于世界史' : '仅故事世界'}。
第 ${(Number(chapter.order) || 0) + 1} 章《${chapter.title}》
POV：${arr(world.characters).find((c) => c.id === chapter.povCharacterId)?.name || '未设置（群像或待定）'}
地点：${regionName(world, chapter.regionId) || '未指定'}
故事时间：${chapter.time?.label || '未设'}（${chapter.time?.reliability || 'approx'}）；世界纪年锚点：${chapter.worldAt ?? '未设'}
现有概要：${chapter.summary || '（未填）'}
作者已写的简报（若有，视为硬约束，不要违背）：${chapter.brief || '（未填）'}
叙事顺序的上一章：${prevCh ? `《${prevCh.title}》｜概要：${prevCh.summary || '无'}｜结尾：${snippet(str(prevCh.content).slice(-450), 260) || '（无正文）'}` : '（本章是系列的第一章）'}
叙事顺序的下一章：${nextCh ? `《${nextCh.title}》｜概要：${nextCh.summary || '无'}` : '（本章是当前最后一章）'}
本章关联灵感：
${linkedText || '（无）'}
${styleRef ? `\n${styleRef.guide}\n` : ''}
【任务】像长篇小说的章节策划（Planner）一样，只给这一章一份可执行的写作指导，不需要写正文。不要重复审查清单；要具体到这一章。引用已有设定时优先于你的想象；如果信息不足，可以写 1 条「需要作者确认」，不要编造硬设定。
【输出 JSON（无代码围栏）】
{
  "goal": "本章目标：这一章结束时局面/读者认知必须改变什么（1-2 句）",
  "conflict": "本章主要冲突或两难（谁想要什么、什么阻止他/她）",
  "mustHappen": ["必须发生的事件（2-5 条，按因果排序）"],
  "mustChange": ["章尾必须发生的改变（至少 1 条；可以是关系变化、信息揭示、决定或代价）"],
  "payoffs": ["应兑现的伏笔/承诺；暂时不掀的也要注明"],
  "avoid": ["本章不要做（例如不要提前揭露、不要新造未确认设定）"],
  "povKnowledge": "POV 此刻知道 / 不知道什么（防止信息越界）",
  "endingHook": "章尾留下的问题、选择或未完成的动作",
  "brief": "把以上内容整理成一份可直接粘贴到「本章简报」的中文（5-8 行，保留字段名）",
  "openQuestions": ["需要作者确认的问题，可为空"]
}`
  return { system: `${WORLD_SYSTEM}\n\n你是章节写作指导/策划（Planner），只做本章简报，不写正文、不替作者决定未确认的正典。`, user, prompt: `${WORLD_SYSTEM}\n\n${user}` }
}

export function normalizeChapterBrief(raw) {
  const parsed = parseJsonLoose(raw)
  const text = str(raw).trim()
  if (!parsed || typeof parsed !== 'object') {
    if (!text) throw new Error('模型没有返回写作指导，请重试。')
    return { parsed: false, brief: text, fields: null }
  }
  const fields = {
    goal: str(parsed.goal).trim(), conflict: str(parsed.conflict).trim(),
    mustHappen: arr(parsed.mustHappen).map(str).filter(Boolean).slice(0, 8),
    mustChange: arr(parsed.mustChange).map(str).filter(Boolean).slice(0, 6),
    payoffs: arr(parsed.payoffs).map(str).filter(Boolean).slice(0, 6),
    avoid: arr(parsed.avoid).map(str).filter(Boolean).slice(0, 6),
    povKnowledge: str(parsed.povKnowledge).trim(), endingHook: str(parsed.endingHook).trim(),
    openQuestions: arr(parsed.openQuestions).map(str).filter(Boolean).slice(0, 5),
  }
  const lines = []
  if (fields.goal) lines.push(`目标：${fields.goal}`)
  if (fields.conflict) lines.push(`冲突：${fields.conflict}`)
  if (fields.mustHappen.length) lines.push(`必须发生：${fields.mustHappen.join('；')}`)
  if (fields.mustChange.length) lines.push(`章尾必须改变：${fields.mustChange.join('；')}`)
  if (fields.payoffs.length) lines.push(`兑现/暂不掀：${fields.payoffs.join('；')}`)
  if (fields.avoid.length) lines.push(`不要做：${fields.avoid.join('；')}`)
  if (fields.povKnowledge) lines.push(`POV 信息边界：${fields.povKnowledge}`)
  if (fields.endingHook) lines.push(`章尾钩子：${fields.endingHook}`)
  if (fields.openQuestions.length) lines.push(`需要作者确认：${fields.openQuestions.join('；')}`)
  return { parsed: true, fields, brief: str(parsed.brief).trim() || lines.join('\n') }
}

export function buildStyleGuidePrompt(world, styleRef) {
  if (!styleRef) throw new Error('找不到文风参考。')
  const fp = styleRef.fingerprint || {}
  const user = `你是一名文风分析师。下面是你为创作者摘录的一段参考写法样本（只用于学习写法；它不是世界正典，不能把其中的情节、人物、地名、专名或设定写进创作者的故事）。请像 InkOS 一样产出 8 段可执行的文风指南，每段 1-2 句说明 + 1-2 个短原文例证（每条例证 ≤50 字）。

【参考样本（只作写法证据）】
<<<SAMPLE
${str(styleRef.sourceText).slice(0, 9000)}
SAMPLE>>>

【本机统计指纹（只作诊断，不是硬性目标）】
${JSON.stringify({ ...fp, topOpeners: arr(fp.topOpeners || fp.topOpeners).slice ? fp.topOpeners : fp.topOpeners }, null, 2)}
${styleRef.summary ? `\n本机诊断摘要：${styleRef.summary}` : ''}

【8 个段落（必须按此顺序、使用这些名称）】
1. 叙事声音与语气
2. 对话风格
3. 场景描写
4. 转折与衔接
5. 节奏
6. 词汇偏好
7. 情绪表达
8. 独特习惯

【硬性约束】
- 只描述「怎么写」，不描述「写了什么」；不要推荐照搬参考的设定、情节、专名、标志性短语或场景顺序。
- 每条写法建议都要有原文例句支撑；找不到例句就明确写「样本中证据不足」，不要编造例句。
- 统计指纹（平均句长、对白比例等）只是诊断，不要为了拟合数字牺牲可读性。
- 句子可执行：说清「在什么情况下、怎么写、写/不写什么」。

【输出 JSON，无代码围栏】
{
  "sections": [
    { "name": "叙事声音与语气", "guidance": "……", "examples": ["原文例句 1", "原文例句 2"] }
  ],
  "summary": "0-2 句总体风格指纹（给作者看的）",
  "cautions": ["使用时要注意的边界/样本局限，可为空"]
}`
  return { system: `${WORLD_SYSTEM}\n\n你是文风分析师。文风参考只指导写法，不是正典；不得要求照抄原句、专名、场景顺序或情节组合。`, user, prompt: `${WORLD_SYSTEM}\n\n${user}` }
}

export function normalizeStyleGuide(raw) {
  const parsed = parseJsonLoose(raw)
  const text = str(raw).trim()
  if (!parsed || typeof parsed !== 'object' || !arr(parsed.sections).length) {
    if (!text) throw new Error('模型没有返回文风指南，请重试。')
    return { parsed: false, guide: `【文风参考（写法指导，不是正典）】\n${text}`, sections: [], summary: '', cautions: [] }
  }
  const sections = arr(parsed.sections).slice(0, 8).map((s, i) => ({
    name: str(s.name).trim() || `第 ${i + 1} 段`, guidance: str(s.guidance).trim(),
    examples: arr(s.examples).map(str).filter(Boolean).slice(0, 2),
  }))
  const guide = ['【文风参考（写法指导，不是正典；不得照抄原句、专名、场景顺序与情节组合）】', ...sections.map((s, i) => `${i + 1}. ${s.name}：${s.guidance}${s.examples.length ? `\n   例证：${s.examples.map((e) => `「${e}」`).join(' ')}` : ''}`)].join('\n')
  return { parsed: true, guide, sections, summary: str(parsed.summary).trim(), cautions: arr(parsed.cautions).map(str).filter(Boolean).slice(0, 5) }
}
