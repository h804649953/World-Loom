import { DEFAULT_LAYER_ID, SCHEMA_VERSION } from './constants.js'
import { createDefaultChapter, createDefaultSeries, createEmptyWorld, defaultMethod, nowIso, surfaceLayer } from './factories.js'
import { createSampleWorld } from './sample.js'

const arr = (v) => (Array.isArray(v) ? v : [])
const numOrNull = (v) => { if (v === null || v === undefined || v === '') return null; const n = Number(v); return Number.isFinite(n) ? n : null }
const bucketOf = (e) => Math.floor(Number(e?.at) || 0)

/** Assign chronological seq inside each year/time bucket. v2→v3: order comes from old fractional at; v3: preserve provided seq. */
function normalizeEventChronology(events, { fromAt = false } = {}) {
  const indexed = arr(events).map((e, i) => ({ e, i, bucket: bucketOf(e), oldSeq: Number.isFinite(Number(e?.seq)) ? Number(e.seq) : null, at: Number(e?.at) || 0 }))
  const groups = new Map()
  for (const item of indexed) { if (!groups.has(item.bucket)) groups.set(item.bucket, []); groups.get(item.bucket).push(item) }
  for (const [bucket, group] of groups) {
    group.sort((a, b) => {
      if (!fromAt && a.oldSeq !== null && b.oldSeq !== null && a.oldSeq !== b.oldSeq) return a.oldSeq - b.oldSeq
      if (fromAt) return a.at - b.at || a.i - b.i
      return (a.oldSeq ?? a.i) - (b.oldSeq ?? b.i) || a.i - b.i
    })
    group.forEach((item, idx) => { item.e.at = bucket; item.e.seq = idx })
  }
  return events
}

/** v2→v3: short-time axes are represented by integer year buckets + event seq instead of decimal years. */
function normalizeChapterTimes(world) {
  for (const ch of arr(world.chapters)) {
    if (ch.worldAt !== null && ch.worldAt !== undefined) ch.worldAt = Math.floor(Number(ch.worldAt) || 0)
    const t = ch.time || {}
    const from = numOrNull(t.from); const to = numOrNull(t.to)
    if (from !== null) t.from = Math.floor(from)
    if (to !== null) { const ft = t.from !== null && t.from !== undefined ? t.from : Math.floor(from ?? to); t.to = Math.floor(to) === ft ? ft : Math.max(ft, Math.ceil(to)) }
    if (t.from !== null && t.from !== undefined && t.to !== null && t.from !== undefined && t.to < t.from) t.to = t.from
    if (t.from === undefined) t.from = null
    if (t.to === undefined) t.to = null
    ch.time = t
  }
}

export function ensureWorldShape(w) {
  const out = { ...w }
  out.coverAssetId = typeof out.coverAssetId === 'string' && /^asset-[a-z0-9-]{3,100}$/.test(out.coverAssetId) ? out.coverAssetId : ''
  out.schemaVersion = SCHEMA_VERSION
  if (!Array.isArray(out.layers) || !out.layers.length) out.layers = [surfaceLayer()]
  if (!out.layers.some((l) => l.id === DEFAULT_LAYER_ID)) out.layers.unshift(surfaceLayer())
  out.layers = out.layers.map((l) => ({ builtin: false, scopeRegionId: null, notes: '', color: '#8796a8', kind: 'custom', icon: '', ...l, id: l.id || DEFAULT_LAYER_ID }))
  for (const list of ['regions', 'routes', 'inspirations', 'series', 'chapters', 'lore', 'characters', 'relations', 'events', 'resolutions', 'ignored', 'styleRefs', 'customIcons']) {
    if (!Array.isArray(out[list])) out[list] = []
  }
  for (const r of out.regions) { if (!r.layerId) r.layerId = DEFAULT_LAYER_ID; if (r.icon === undefined) r.icon = '' }
  for (const i of out.inspirations) { if (i.layerId === undefined) i.layerId = ''; if (i.icon === undefined) i.icon = '' }
  for (const l of out.lore) { if (l.mapVisible === undefined) l.mapVisible = false; if (l.layerId === undefined) l.layerId = ''; if (l.icon === undefined) l.icon = '' }
  for (const s of out.series) { if (s.icon === undefined) s.icon = ''; if (s.styleRefId === undefined) s.styleRefId = null }
  for (const c of out.characters) { if (c.accessory === undefined) c.accessory = '' }
  for (const rr of out.relations) { if (rr.icon === undefined) rr.icon = '' }
  for (const rt of out.routes) { if (rt.icon === undefined) rt.icon = '' }
  for (const ch of out.chapters) {
    if (!ch.time || typeof ch.time !== 'object') ch.time = { label: '', from: null, to: null, reliability: 'approx', note: '' }
    if (!ch.time.reliability) ch.time.reliability = 'approx'
    if (!Array.isArray(ch.continuityNotes)) ch.continuityNotes = []
    if (ch.worldAt === undefined) ch.worldAt = null
    if (ch.icon === undefined) ch.icon = ''
    if (ch.brief === undefined) ch.brief = ''
    if (!Array.isArray(ch.observations)) ch.observations = []
    if (ch.lastReview === undefined) ch.lastReview = null
  }
  for (const ev of out.events) { if (ev.icon === undefined) ev.icon = '' }
  if (!out.method) out.method = defaultMethod()
  if (!out.styleRefs) out.styleRefs = []
  // current v3 shape: keep provided seq order inside each bucket, normalise at to integer, renumber sequentially.
  normalizeEventChronology(out.events)
  return out
}

function looksLikePristineSampleV1(w, originalVersion) {
  return originalVersion < 2 && w.id === 'world-sample-salt-tide' && w.isSample === true
    && Array.isArray(w.stories) && w.stories.length === 2
    && w.stories[0]?.id === 'story-1' && w.stories[1]?.id === 'story-2'
    && arr(w.stories[0]?.chapters).length === 5 && arr(w.stories[1]?.chapters).length === 4
    && arr(w.inspirations).length === 17 && arr(w.regions).length === 12 && arr(w.lore).length === 3
    && arr(w.events).length === 8 && arr(w.resolutions).length === 0
    && (w.method?.culture === '' || w.method?.culture === undefined)
}

function looksLikePristineSampleV2(w, originalVersion) {
  return originalVersion < 3 && w.id === 'world-sample-salt-tide' && w.isSample === true
    && w.schemaVersion === 2 && arr(w.series).length === 1 && arr(w.chapters).length === 2
    && w.chapters[0]?.id === 'chp-night' && w.chapters[1]?.id === 'chp-echo'
    && arr(w.inspirations).length === 17 && arr(w.regions).length === 13 && arr(w.lore).length === 5
    && arr(w.layers).length === 2 && arr(w.routes).length === 1 && arr(w.events).length === 8
    && arr(w.resolutions).length === 0 && arr(w.styleRefs).length === 0
    && arr(w.chapters).every((c) => arr(c.observations).length === 0)
}

export function migrateWorld(w, originalVersion = 1) {
  const fromVersion = Number(originalVersion) || 1
  if (looksLikePristineSampleV1(w, fromVersion)) return createSampleWorld()
  if (looksLikePristineSampleV2(w, fromVersion)) return createSampleWorld()
  const current = w.schemaVersion === SCHEMA_VERSION && Array.isArray(w.chapters) && Array.isArray(w.series) && Array.isArray(w.layers) && !Array.isArray(w.stories)
  if (current) return ensureWorldShape(w)
  let out
  if (!Array.isArray(w.series) || !Array.isArray(w.chapters) || Array.isArray(w.stories)) {
    // Generic v1 → v2: each old story becomes a one-chapter series.
    out = { ...w }
    const layerIds = new Set([DEFAULT_LAYER_ID])
    out.layers = [surfaceLayer()]
    out.routes = arr(w.routes)
    out.regions = arr(w.regions).map((r) => ({ ...r, layerId: layerIds.has(r.layerId) ? r.layerId : DEFAULT_LAYER_ID }))
    out.inspirations = arr(w.inspirations).map((i) => ({ ...i, layerId: typeof i.layerId === 'string' ? i.layerId : '' }))
    out.lore = arr(w.lore).map((l) => ({ ...l, mapVisible: l.mapVisible === true, layerId: typeof l.layerId === 'string' ? l.layerId : '' }))
    const stories = arr(w.stories)
    const storyMap = new Map()
    out.series = []
    out.chapters = []
    const unit = out.time?.unit || '年'
    stories.forEach((s, idx) => {
      const seriesId = `ser-${s.id}`; const chapterId = `chp-${s.id}`
      storyMap.set(s.id, { seriesId, chapterId })
      const series = createDefaultSeries()
      Object.assign(series, {
        id: seriesId, title: s.title || '未命名系列', kind: s.affectsWorld ? 'main' : 'side',
        povCharacterId: arr(s.characterIds)[0] || null, description: s.logline || '', color: ['#3b6ea5', '#7b6bd6', '#3d9a8b', '#c2903f', '#c56d8e'][idx % 5],
        order: idx, affectsWorld: !!s.affectsWorld,
        timeline: { unit, gap: 1, start: numOrNull(s.start) ?? 0, note: '由旧版故事迁移；可在这里把时间轴改成独立单位。' },
        continuityNotes: arr(s.continuityNotes), createdAt: s.createdAt || nowIso(), updatedAt: s.updatedAt || nowIso(),
      })
      out.series.push(series)
      const chapter = createDefaultChapter()
      Object.assign(chapter, {
        id: chapterId, seriesId, order: 0, title: s.title || '第 1 章', content: s.content || '', summary: s.logline || '',
        povCharacterId: arr(s.characterIds)[0] || null, regionId: s.regionId || null, layerId: '',
        linkedInspirationIds: arr(s.linkedInspirationIds), characterIds: arr(s.characterIds),
        time: { label: '', from: numOrNull(s.start), to: numOrNull(s.end), reliability: 'approx', note: '由旧版故事迁移' },
        worldAt: numOrNull(s.start), continuityNotes: arr(s.continuityNotes), createdAt: s.createdAt || nowIso(), updatedAt: s.updatedAt || nowIso(),
      })
      out.chapters.push(chapter)
    })
    out.events = arr(w.events).map((e) => {
      const mapped = e.storyId ? storyMap.get(e.storyId) : null
      const { storyId, ...rest } = e
      return { ...rest, seriesId: mapped ? mapped.seriesId : null, chapterId: mapped ? mapped.chapterId : null }
    })
    delete out.stories
    out.styleRefs = arr(w.styleRefs)
  } else {
    out = { ...w }
  }
  // v2→v3: decimal "years" become integer year buckets + event seq.
  out.events = arr(out.events).map((e) => ({ ...e }))
  normalizeEventChronology(out.events, { fromAt: true })
  normalizeChapterTimes(out)
  out.schemaVersion = SCHEMA_VERSION
  return ensureWorldShape(out)
}

export function migrateState(data) {
  if (!data || !Array.isArray(data.worlds)) return null
  const originalVersion = Number(data.schemaVersion) || 1
  const needs = originalVersion < SCHEMA_VERSION || data.worlds.some((w) => w.schemaVersion !== SCHEMA_VERSION || Array.isArray(w.stories))
  if (!needs) return data
  data.worlds = data.worlds.map((w) => migrateWorld(w, originalVersion))
  data.schemaVersion = SCHEMA_VERSION
  if (!data.activeWorldId || !data.worlds.some((w) => w.id === data.activeWorldId)) data.activeWorldId = data.worlds[0]?.id || null
  if (data.meta) data.meta.updatedAt = nowIso()
  return data
}
