import {northbank} from './northbank.js'
import {post,useIdeas,add} from './studio.js'
import fs from 'node:fs'
import path from 'node:path'
import { randomUUID } from 'node:crypto'
import {
  ALIGNMENTS, CAMOUFLAGE_FLAGS, DEFAULT_LAYER_ID, LIFE_STATUS, LINK_KIND_META, LORE_CATEGORIES,
  NATURE_TYPES, REGION_COLORS, REGION_KINDS, RELATION_KINDS, ROUTE_KINDS, SCOPE_META, SERIES_KINDS,
  SOURCE_KINDS, SPATIAL_LAYERS, STATUS_META, TIME_RELIABILITY, TYPES, SCHEMA_VERSION,
} from './constants.js'
import {
  analyzeWorld, applyReconcile, buildReconcilePlans, camouflagePreview, exportMarkdown,
  getHighConcept, getSeriesTimeline, regionName, snippet, eventBucketOf, eventSeqOf, conflictEvidenceSignature,
} from './engine.js'
import {
  createDefaultChapter, createDefaultCharacter, createDefaultEvent, createDefaultInspiration,
  createDefaultLayer, createDefaultLore, createDefaultRegion, createDefaultRelation,
  createDefaultRoute, createDefaultSeries, createEmptyWorld, defaultHighConcept, defaultMethod,
  nowIso, surfaceLayer, uid,
} from './factories.js'
import { ensureWorldShape, migrateWorld } from './migrate.js'
import {
  buildAiChatSystem, buildAiFinalizePrompt, buildGenerationPrompt, buildReconcileFinalizePrompt,
  buildChapterReviewPrompt, normalizeChapterReview, buildChapterRevisionPrompt, normalizeChapterRevision,
  buildChapterBriefPrompt, normalizeChapterBrief, buildStyleGuidePrompt, normalizeStyleGuide,
  makeNameResolver, normalizeGeneration, normalizeReconcileFinalize,
} from './prompts.js'
import { analyzeStyleText } from './style.js'
import { createSampleWorld } from './sample.js'
import { WorldStore } from './store.js'

const str = (v) => (typeof v === 'string' ? v : v == null ? '' : String(v))
const arr = (v) => (Array.isArray(v) ? v : [])
const numOrNull = (v) => { if (v === null || v === undefined || v === '') return null; const n = Number(v); return Number.isFinite(n) ? n : null }
const num = (v, fallback = 0) => { const n = numOrNull(v); return n === null ? fallback : n }
const uniq = (list) => [...new Set(list.filter((x) => x !== null && x !== undefined && x !== ''))]
const cleanStrings = (v) => uniq(arr(v).map((x) => str(x).trim()).filter(Boolean))

function requireWorld(state, ref) {
  if (!ref) {
    const active = state.worlds.find((w) => w.id === state.activeWorldId) || state.worlds[0]
    if (active) return active
    throw new Error('当前还没有任何世界，请先新建一个世界。')
  }
  const found = state.worlds.find((w) => w.id === ref) || state.worlds.find((w) => w.title === ref)
  if (!found) throw new Error(`找不到世界：${ref}`)
  return found
}
const idExists = (list, id) => !!id && arr(list).some((x) => x.id === id)
function cleanLinked(world, ids) {
  const set = new Set(arr(world.inspirations).map((i) => i.id))
  return uniq(arr(ids).filter((id) => set.has(id)))
}
function cleanTime(time, fallback = { from: null, to: null }) {
  const from = numOrNull(time?.from); const to = numOrNull(time?.to)
  if (from !== null && to !== null && from > to) return { from: to, to: from }
  return { from, to }
}
const DEFAULT_REGION_SIZE = {
  continent: [520, 330], country: [260, 180], province: [180, 120], city: [140, 95],
  district: [80, 55], street: [45, 28], landmark: [36, 26], floor: [70, 46], nature: [110, 75],
}
function defaultRegionColor(name) {
  let h = 0
  for (let i = 0; i < String(name).length; i += 1) h = (h * 31 + String(name).charCodeAt(i)) >>> 0
  return REGION_COLORS[h % REGION_COLORS.length]
}
const SERIES_COLORS = ['#3b6ea5', '#7b6bd6', '#3d9a8b', '#c2903f', '#c56d8e', '#6f8299']

function normalizeEffectInput(world, ef) {
  if (!ef || typeof ef !== 'object') return null
  const hasChar = (id) => idExists(world.characters, id)
  const hasRegion = (id) => idExists(world.regions, id)
  if (ef.type === 'move') {
    if (!hasChar(ef.characterId) || !hasRegion(ef.regionId)) return null
    return { type: 'move', characterId: ef.characterId, regionId: ef.regionId }
  }
  if (ef.type === 'life') {
    if (!hasChar(ef.characterId) || !LIFE_STATUS[ef.status]) return null
    return { type: 'life', characterId: ef.characterId, status: ef.status }
  }
  if (ef.type === 'relation') {
    if (!hasChar(ef.from) || !hasChar(ef.to) || ef.from === ef.to) return null
    const kind = RELATION_KINDS[ef.kind] ? ef.kind : 'other'
    return { type: 'relation', from: ef.from, to: ef.to, kind, label: str(ef.label).trim() || RELATION_KINDS[kind].label }
  }
  if (ef.type === 'relationRemove') {
    if (!hasChar(ef.from) || !hasChar(ef.to)) return null
    return { type: 'relationRemove', from: ef.from, to: ef.to, ...(RELATION_KINDS[ef.kind] ? { kind: ef.kind } : {}) }
  }
  if (ef.type === 'region') {
    if (!hasRegion(ef.regionId)) return null
    return { type: 'region', regionId: ef.regionId, control: str(ef.control).trim(), note: str(ef.note).trim() }
  }
  if (ef.type === 'tag') {
    if (!hasChar(ef.characterId)) return null
    return { type: 'tag', characterId: ef.characterId, add: cleanStrings(ef.add), remove: cleanStrings(ef.remove) }
  }
  return null
}

// Keep the first ordering until the author acknowledges the current one.
function markTimeline(w,key,events,before,after) {
  if(before===after)return
  const people=new Set(events.flatMap(e=>[...(e.participantIds||[]),...(e.effects||[]).flatMap(x=>[x.characterId,x.from,x.to])]).filter(Boolean))
  const chapters=w.chapters.filter(ch=>ch.content?.trim())
  const related=chapters.filter(ch=>events.some(e=>e.chapterId===ch.id ||
    (e.regionId&&ch.regionId===e.regionId) || (e.seriesId&&!e.chapterId&&e.seriesId===ch.seriesId) ||
    (ch.worldAt!=null&&eventBucketOf(e)===Number(ch.worldAt))) || ch.characterIds?.some(id=>people.has(id)))
  for(const ch of chapters){
    const pending=Array.isArray(ch.timelineReview)?ch.timelineReview:[]
    const prior=pending.find(x=>x.key===key)
    if(!prior&&related.length&&!related.includes(ch))continue
    const next=pending.filter(x=>x.key!==key)
    const start=prior?.before??before
    if(start!==after)next.push({key,before:start,after,scope:related.includes(ch)?'关联事件':'未找到明确关联 · 请判断是否涉及本章'})
    ch.timelineReview=next
    ch.timelineRevision=uid('tl')
  }
}

export class WorldLoomCore {
  constructor({ dataDir, getLlm = () => null, getDefaultModel = () => null } = {}) {
    const base = dataDir || path.join(process.env.DSH_HOME || path.join(process.cwd(), '.dsh-world-loom'), 'world-loom')
    this.dataDir = base
    this.store = new WorldStore(base)
    this.getLlm = getLlm
    this.getDefaultModel = getDefaultModel
    this.threadsFile = path.join(base, 'ai-threads.json')
    this.threads = this.loadThreads()
  }

  loadThreads() {
    try {
      if (!fs.existsSync(this.threadsFile)) return []
      const data = JSON.parse(fs.readFileSync(this.threadsFile, 'utf8'))
      return Array.isArray(data?.threads) ? data.threads.filter((t) => t && t.id && Array.isArray(t.messages)) : []
    } catch { return [] }
  }
  persistThreads() {
    fs.mkdirSync(this.dataDir, { recursive: true })
    const tmp = `${this.threadsFile}.tmp-${process.pid}-${Date.now()}`
    fs.writeFileSync(tmp, JSON.stringify({ version: 1, updatedAt: nowIso(), threads: this.threads }, null, 2), 'utf8')
    fs.renameSync(tmp, this.threadsFile)
  }

  state() { return this.store.snapshot() }

  mutate(fn, label) {
    const result = this.store.mutate(fn, { label })
    return { state: this.store.snapshot(), history: this.store.historyMeta(), ...(result || {}) }
  }

  resolveWorldId(ref) { return requireWorld(this.store.state, ref).id }

  /* ----------------------------- worlds & history ---------------------------- */

  statePayload() {
    return { state: this.store.snapshot(), history: this.store.historyMeta(), saves: this.store.listSaves() }
  }

  createWorld({ title, template } = {}) {
    return this.mutate((state) => {
      let world
      if (template === 'sample') {
        world = this.sanitizeImportedWorld(createSampleWorld())
        world.title = str(title).trim() || `${world.title}（副本）`
        world.isSample = false
      } else {
        world = createEmptyWorld({ title: str(title).trim() || '未命名世界' })
      }
      if(template==='post'||template==='northbank')post(world,this)
      if(template==='northbank')northbank(world,add)
      state.worlds.push(world)
      state.activeWorldId = world.id
      return { worldId: world.id }
    }, '新建世界')
  }

  updateWorld({ worldId, patch = {} } = {}) {
    return this.mutate((state) => {
      const w = requireWorld(state, worldId)
      if (patch.title !== undefined) w.title = str(patch.title).trim() || w.title
      if (patch.subtitle !== undefined) w.subtitle = str(patch.subtitle)
      if (patch.highConcept && typeof patch.highConcept === 'object') {
        const cur = getHighConcept(w); const next = { ...cur }
        for (const k of ['statement', 'normal', 'twist', 'theme', 'stance', 'advice']) if (patch.highConcept[k] !== undefined) next[k] = str(patch.highConcept[k])
        if (patch.highConcept.exceptions !== undefined) next.exceptions = cleanStrings(patch.highConcept.exceptions)
        w.highConcept = next
      }
      if (patch.method && typeof patch.method === 'object') {
        const base = { ...defaultMethod(), ...(w.method || {}) }
        for (const k of Object.keys(defaultMethod())) {
          if (patch.method[k] === undefined) continue
          if (k === 'beats') base.beats = Array.from({ length: 7 }, (_, i) => str(arr(patch.method.beats)[i] || ''))
          else if (k === 'strangenessMethod') base[k] = str(patch.method[k]) || base[k]
          else base[k] = str(patch.method[k])
        }
        w.method = base
      }
      if (patch.time && typeof patch.time === 'object') {
        const unit = str(patch.time.unit).trim() || w.time?.unit || '年'
        const min = num(patch.time.min, w.time?.min ?? 0)
        let max = num(patch.time.max, w.time?.max ?? 100)
        if (max <= min) max = min + 1
        const now = Math.max(min, Math.min(max, num(patch.time.now, w.time?.now ?? min)))
        w.time = { unit, min, max, now }
      }
      if (patch.map && typeof patch.map === 'object') w.map = { ...(w.map || {}), ...patch.map }
      w.updatedAt = nowIso()
      return { worldId: w.id }
    }, '更新世界设置')
  }

  setWorldCover({ worldId, assetId, expectedAssetId } = {}) {
    if (typeof assetId !== 'string' || (assetId && !/^asset-[a-z0-9-]{3,100}$/.test(assetId))) throw new Error('封面标识无效。')
    if (assetId) {
      const asset = this.resolveAsset(assetId)
      if (!asset || !/^image\/(png|jpeg|webp|gif)$/.test(asset.mime) || !fs.lstatSync(asset.file, { throwIfNoEntry: false })?.isFile()) throw new Error('本工程不存在这张封面图片。')
    }
    return this.mutate((state) => {
      const w = requireWorld(state, worldId)
      if (typeof expectedAssetId !== 'string' || (w.coverAssetId || '') !== expectedAssetId) throw new Error('封面版本冲突；请刷新后再选择。')
      w.coverAssetId = assetId
      w.updatedAt = new Date(Math.max(Date.now(), (Date.parse(w.updatedAt) || 0) + 1)).toISOString()
      return { worldId: w.id, coverAssetId: w.coverAssetId }
    }, assetId ? '设定作品封面' : '移除作品封面关联')
  }

  deleteWorld({ worldId } = {}) {
    return this.mutate((state) => {
      const w = requireWorld(state, worldId)
      state.worlds = state.worlds.filter((x) => x.id !== w.id)
      if (!state.worlds.length) state.worlds.push(createEmptyWorld({ title: '未命名世界' }))
      if (!state.worlds.some((x) => x.id === state.activeWorldId)) state.activeWorldId = state.worlds[0].id
      return { activeWorldId: state.activeWorldId }
    }, '删除世界')
  }

  setActiveWorld({ worldId } = {}) {
    return this.mutate((state) => {
      const w = requireWorld(state, worldId); state.activeWorldId = w.id; return { activeWorldId: w.id }
    }, '切换世界')
  }

  sanitizeImportedWorld(raw) {
    let src = raw && typeof raw === 'object' ? (raw.worlds ? raw.worlds[0] : raw) : null
    if (!src) throw new Error('导入内容不是有效的世界数据。')
    const srcVersion = Number(src.schemaVersion) || 1
    if (srcVersion < SCHEMA_VERSION || Array.isArray(src.stories)) src = migrateWorld(src, srcVersion)
    const world = ensureWorldShape(JSON.parse(JSON.stringify(src)))
    world.id = uid('world'); world.schemaVersion = SCHEMA_VERSION; world.isSample = false
    if (world.stageScene?.data?.format === 'loom-plan-1') {
      world.stageScene.data.id = 'plugin-' + world.id
      world.stageScene.revision = randomUUID()
    }
    world.createdAt = nowIso(); world.updatedAt = nowIso()
    world.title = str(world.title).trim() || '导入的世界'
    if (!Array.isArray(world.layers) || !world.layers.some((l) => l.id === DEFAULT_LAYER_ID)) world.layers.unshift(surfaceLayer())
    for (const l of world.layers) {
      if (!l.id) l.id = uid('layer')
      if (!SPATIAL_LAYERS[l.kind]) l.kind = 'custom'
      if (l.kind === 'ground' && l.id !== DEFAULT_LAYER_ID && !l.color) l.color = '#5b83c9'
    }
    const layerIds = new Set(world.layers.map((l) => l.id))
    world.regions = arr(world.regions).filter((r) => r && r.id).map((r) => {
      const kind = REGION_KINDS[r.kind] ? r.kind : 'city'; const [dx, dy] = DEFAULT_REGION_SIZE[kind]
      return { ...createDefaultRegion(), ...r, kind, name: str(r.name) || '未命名区域', layerId: layerIds.has(r.layerId) ? r.layerId : DEFAULT_LAYER_ID, natureType: NATURE_TYPES[r.natureType] ? r.natureType : 'forest', x: num(r.x, 800), y: num(r.y, 500), rx: Math.max(12, num(r.rx, dx)), ry: Math.max(10, num(r.ry, dy)), color: str(r.color) || defaultRegionColor(str(r.name)), notes: str(r.notes), overlay: kind === 'nature' ? r.overlay !== false : false }
    })
    const regionIds = new Set(world.regions.map((r) => r.id))
    const chIds = new Set(arr(world.characters).map((c) => c?.id).filter(Boolean))
    world.characters = arr(world.characters).filter((c) => c && c.id).map((c) => ({ ...createDefaultCharacter(), ...c, name: str(c.name) || '未命名', alignment: ALIGNMENTS.includes(c.alignment) ? c.alignment : '绝对中立', lifeStatus: LIFE_STATUS[c.lifeStatus] ? c.lifeStatus : 'alive', birth: numOrNull(c.birth), tags: cleanStrings(c.tags), regionId: regionIds.has(c.regionId) ? c.regionId : null, linkedInspirationIds: cleanStrings(c.linkedInspirationIds) }))
    const inspIds = new Set(arr(world.inspirations).map((i) => i?.id).filter(Boolean))
    world.inspirations = arr(world.inspirations).filter((i) => i && i.id).map((i) => ({
      ...createDefaultInspiration(), ...i, type: str(i.type).trim().slice(0, 24) || '概念', scope: SCOPE_META[i.scope] ? i.scope : 'auto', status: STATUS_META[i.status] ? i.status : 'inbox',
      source: { kind: SOURCE_KINDS[i.source?.kind] ? i.source.kind : 'original', ref: str(i.source?.ref) },
      regionId: regionIds.has(i.regionId) ? i.regionId : null, layerId: layerIds.has(i.layerId) ? i.layerId : '', time: cleanTime(i.time), anchor: !!i.anchor, weight: Math.max(0, Math.min(100, num(i.weight, 50))), tags: cleanStrings(i.tags), groups:cleanStrings(i.groups),favorite:i.favorite===true,
      alignment: ['support', 'neutral', 'violate'].includes(i.alignment) ? i.alignment : null, camouflage: { ...createDefaultInspiration().camouflage, ...(i.camouflage || {}) },
      links: arr(i.links).filter((l) => l && inspIds.has(l.targetId) && l.targetId !== i.id && LINK_KIND_META[l.kind]).map((l) => ({ targetId: l.targetId, kind: l.kind })), reconcileNotes: arr(i.reconcileNotes),
    }))
    world.styleRefs = arr(world.styleRefs).filter((s) => s && s.id).map((s) => ({ id: s.id, name: str(s.name) || '文风参考', sourceText: str(s.sourceText), fingerprint: s.fingerprint || {}, summary: str(s.summary), excerpt: str(s.excerpt), guide: str(s.guide), createdAt: s.createdAt || nowIso(), updatedAt: s.updatedAt || nowIso() }))
    world.customIcons = arr(world.customIcons).filter((c) => c && (c.svg || c.dataUrl)).slice(0, 80).map((c) => ({
      id: c.id || uid('icon'), name: str(c.name).trim() || '自定义图标', keywords: cleanStrings(c.keywords).slice(0, 20),
      groups: cleanStrings(c.groups).length ? cleanStrings(c.groups).slice(0, 6) : ['content'],
      svg: c.svg ? this._cleanIconSvg(c.svg).slice(0, 60000) : '', dataUrl: /^data:image\/(png|jpeg|webp|gif);base64,/i.test(str(c.dataUrl)) && str(c.dataUrl).length <= 300000 ? str(c.dataUrl) : '',
      accent: str(c.accent) || '#8a95a8',
    })).filter((c) => c.svg || c.dataUrl)
    const styleIds = new Set(world.styleRefs.map((s) => s.id))
    world.series = arr(world.series).filter((s) => s && s.id).map((s, idx) => ({
      ...createDefaultSeries(), ...s, title: str(s.title) || '未命名系列', kind: SERIES_KINDS[s.kind] ? s.kind : 'main', povCharacterId: chIds.has(s.povCharacterId) ? s.povCharacterId : null,
      order: num(s.order, idx), color: str(s.color) || SERIES_COLORS[idx % SERIES_COLORS.length], affectsWorld: !!s.affectsWorld,
      timeline: { unit: str(s.timeline?.unit) || str(world.time?.unit) || '年', gap: Math.max(0.01, num(s.timeline?.gap, 1)), start: num(s.timeline?.start, 0), note: str(s.timeline?.note) },
      continuityNotes: arr(s.continuityNotes), styleRefId: styleIds.has(s.styleRefId) ? s.styleRefId : null,
    }))
    const serIds = new Set(world.series.map((s) => s.id))
    world.chapters = arr(world.chapters).filter((c) => c && c.seriesId && serIds.has(c.seriesId)).map((c, idx) => ({
      ...createDefaultChapter(), ...c, title: str(c.title) || '未命名章节', summary: str(c.summary), content: str(c.content), order: num(c.order, idx),
      povCharacterId: chIds.has(c.povCharacterId) ? c.povCharacterId : null, regionId: regionIds.has(c.regionId) ? c.regionId : null, layerId: layerIds.has(c.layerId) ? c.layerId : '',
      linkedInspirationIds: uniq(arr(c.linkedInspirationIds).filter((id) => inspIds.has(id))), characterIds: uniq(arr(c.characterIds).filter((id) => chIds.has(id))),
      time: { label: str(c.time?.label), from: numOrNull(c.time?.from), to: numOrNull(c.time?.to), reliability: TIME_RELIABILITY[c.time?.reliability] ? c.time.reliability : 'approx', note: str(c.time?.note) },
      worldAt: numOrNull(c.worldAt), continuityNotes: arr(c.continuityNotes), brief: str(c.brief), observations: arr(c.observations), lastReview: c.lastReview || null,
    }))
    world.lore = arr(world.lore).filter((l) => l && l.id).map((l) => ({ ...createDefaultLore(), ...l, title: str(l.title) || '未命名设定', category: str(l.category).trim().slice(0, 24) || '其他', content: str(l.content), regionId: regionIds.has(l.regionId) ? l.regionId : null, layerId: layerIds.has(l.layerId) ? l.layerId : '', mapVisible: l.mapVisible === true, linkedInspirationIds: uniq(arr(l.linkedInspirationIds).filter((id) => inspIds.has(id))), time: cleanTime(l.time), reconcileNotes: arr(l.reconcileNotes) }))
    world.relations = arr(world.relations).filter((r) => r && chIds.has(r.from) && chIds.has(r.to) && r.from !== r.to).map((r) => ({ id: r.id || uid('rel'), from: r.from, to: r.to, kind: RELATION_KINDS[r.kind] ? r.kind : 'other', label: str(r.label) || RELATION_KINDS[r.kind]?.label || '关系', notes: str(r.notes) }))
    world.events = arr(world.events).filter((e) => e && e.id).map((e) => {
      const chapter = arr(world.chapters).find((c) => c.id === e.chapterId) || null
      return {
        ...createDefaultEvent(), ...e, title: str(e.title) || '未命名事件', at: Math.floor(num(e.at, 0)), end: numOrNull(e.end),
        seq: Math.max(0, Math.round(num(e.seq, 0))), icon: str(e.icon),
        chapterId: chapter ? chapter.id : null, seriesId: chapter ? chapter.seriesId : (serIds.has(e.seriesId) ? e.seriesId : null),
        regionId: regionIds.has(e.regionId) ? e.regionId : null, participantIds: uniq(arr(e.participantIds).filter((id) => chIds.has(id))),
        effects: arr(e.effects).map((ef) => normalizeEffectInput(world, ef)).filter(Boolean), summary: str(e.summary),
      }
    })
    world.routes = arr(world.routes).filter((r) => r && regionIds.has(r.fromRegionId) && regionIds.has(r.toRegionId) && r.fromRegionId !== r.toRegionId).map((r) => ({ ...createDefaultRoute(), ...r, name: str(r.name) || '未命名道路', kind: ROUTE_KINDS[r.kind] ? r.kind : 'road', condition: str(r.condition), notes: str(r.notes), color: str(r.color) || ROUTE_KINDS[r.kind]?.color || '#8b7a63' }))
    world.layers = world.layers.map((l) => ({ ...l, scopeRegionId: regionIds.has(l.scopeRegionId) ? l.scopeRegionId : null }))
    world.resolutions = arr(world.resolutions).filter((r) => r && r.key)
    world.ignored = cleanStrings(world.ignored)
    return world
  }

  importWorld({ world } = {}) {
    const payload = world?.worlds ? world.worlds[0] : world
    if (!payload || typeof payload !== 'object') throw new Error('导入内容不是有效的世界数据。')
    return this.mutate((state) => {
      const imported = this.sanitizeImportedWorld(payload)
      state.worlds.push(imported); state.activeWorldId = imported.id
      return { worldId: imported.id }
    }, '导入世界')
  }

  /* --------------------------- history & save slots -------------------------- */

  historyState() { return { history: this.store.historyMeta(), saves: this.store.listSaves() } }
  historyUndo() { return this.store.undo() }
  historyRedo() { return this.store.redo() }
  saveList({ worldId } = {}) { return { saves: this.store.listSaves(worldId || null) } }
  saveCreate({ worldId, name, note = '' } = {}) {
    const r = this.store.createSave({ worldId, name, note })
    return { state: this.store.snapshot(), history: r.history, save: r.save, saves: this.store.listSaves() }
  }
  saveRestore({ saveId } = {}) {
    const r = this.store.restoreSave({ saveId })
    return { ...r, saves: this.store.listSaves() }
  }
  saveDelete({ saveId } = {}) { const r = this.store.deleteSave({ saveId }); return { ...r, saves: this.store.listSaves() } }

  /* --------------------------- inspirations / lore --------------------------- */

  normalizeInspiration(world, patch, existing) {
    const base = createDefaultInspiration()
    const old = existing ? { ...base, ...existing, source: { ...base.source, ...(existing.source || {}) }, time: { ...base.time, ...(existing.time || {}) }, camouflage: { ...base.camouflage, ...(existing.camouflage || {}) } } : base
    const next = { ...old }; const p = patch || {}
    for (const k of ['title', 'text', 'processedText', 'imageAssetId']) if (p[k] !== undefined) next[k] = str(p[k])
    if (p.type !== undefined) next.type = str(p.type).trim().slice(0, 24) || old.type
    if (p.scope !== undefined) next.scope = SCOPE_META[p.scope] ? p.scope : 'auto'
    if (p.status !== undefined) next.status = STATUS_META[p.status] ? p.status : old.status
    if (p.source && typeof p.source === 'object') next.source = { kind: SOURCE_KINDS[p.source.kind] ? p.source.kind : 'original', ref: str(p.source.ref) }
    if (p.regionId !== undefined) next.regionId = idExists(world.regions, p.regionId) ? p.regionId : null
    if (p.layerId !== undefined) next.layerId = p.layerId && idExists(world.layers, p.layerId) ? p.layerId : ''
    if (p.x !== undefined) next.x = numOrNull(p.x)
    if (p.y !== undefined) next.y = numOrNull(p.y)
    if (p.icon !== undefined) next.icon = str(p.icon).trim()
    if (p.time !== undefined) next.time = cleanTime(p.time)
    if (p.anchor !== undefined) next.anchor = !!p.anchor
    if (p.weight !== undefined) next.weight = Math.max(0, Math.min(100, Math.round(num(p.weight, 50))))
    if(p.favorite!==undefined)next.favorite=!!p.favorite
    if(p.groups!==undefined)next.groups=cleanStrings(p.groups)
    if (p.tags !== undefined) next.tags = cleanStrings(p.tags)
    if (p.camouflage !== undefined) {
      const cam = { ...old.camouflage, ...(p.camouflage || {}) }
      for (const f of CAMOUFLAGE_FLAGS) cam[f.key] = cam[f.key] === true
      cam.maskMap = str(cam.maskMap); next.camouflage = cam
    }
    if (p.alignment !== undefined) next.alignment = ['support', 'neutral', 'violate'].includes(p.alignment) ? p.alignment : null
    next.id = next.id || uid('insp'); next.title = str(next.title).trim() || snippet(str(next.text).replace(/\s+/g, ' '), 14) || '未命名灵感'
    next.reconcileNotes = arr(old.reconcileNotes)
    if (p.links !== undefined) {
      const seen = new Set()
      next.links = arr(p.links).filter((l) => l && l.targetId && l.targetId !== next.id && idExists(world.inspirations, l.targetId) && LINK_KIND_META[l.kind]).filter((l) => { const k = `${l.targetId}:${l.kind}`; if (seen.has(k)) return false; seen.add(k); return true }).map((l) => ({ targetId: l.targetId, kind: l.kind }))
    }
    next.createdAt = existing?.createdAt || nowIso(); next.updatedAt = nowIso()
    return next
  }

  saveInspiration({ worldId, item = {} } = {}) {
    return this.mutate((state) => {
      const w = requireWorld(state, worldId)
      const idx = item.id ? w.inspirations.findIndex((i) => i.id === item.id) : -1
      if (idx >= 0) { w.inspirations[idx] = this.normalizeInspiration(w, item, w.inspirations[idx]); return { item: w.inspirations[idx] } }
      const created = this.normalizeInspiration(w, item, null); w.inspirations.push(created); return { item: created }
    }, item.id ? '编辑灵感' : '记录灵感')
  }
  organize({worldId,ids,action,value}){
    const chosen=new Set(arr(ids))
    const name=str(value).trim()
    if(!chosen.size||!name||name.length>48||!['add','remove','move','tag'].includes(action))throw Error('请检查所选素材和分组名称（1–48 字）')
    return this.mutate(state=>{
      const world=requireWorld(state,worldId)
      const items=world.inspirations.filter(i=>chosen.has(i.id))
      if(items.length!==chosen.size)throw Error('素材已变化，请重新选择')
      for(const i of items){
        if(action==='tag')i.tags=cleanStrings([...arr(i.tags),name])
        else i.groups=action==='move'?[name]:action==='remove'?arr(i.groups).filter(g=>g!==name):cleanStrings([...arr(i.groups),name])
      }
      return {count:items.length}
    },'整理灵感')
  }
  deleteInspiration({ worldId, id } = {}) {
    return this.mutate((state) => {
      const w = requireWorld(state, worldId)
      w.inspirations = w.inspirations.filter((i) => i.id !== id)
      for (const i of w.inspirations) i.links = arr(i.links).filter((l) => l.targetId !== id)
      for (const c of w.chapters) c.linkedInspirationIds = arr(c.linkedInspirationIds).filter((x) => x !== id)
      for (const l of w.lore) l.linkedInspirationIds = arr(l.linkedInspirationIds).filter((x) => x !== id)
      for (const c of w.characters) c.linkedInspirationIds = arr(c.linkedInspirationIds).filter((x) => x !== id)
      return { deleted: id }
    }, '删除灵感')
  }
  previewCamouflage({ worldId, id, options, draft } = {}) {
    const w = requireWorld(this.store.state, worldId)
    const stored = id ? w.inspirations.find((i) => i.id === id) : null
    if (id && !stored) throw new Error('找不到这条灵感。')
    let insp = stored
    if (draft && typeof draft === 'object') {
      const base = stored || createDefaultInspiration()
      insp = { ...base, ...draft, id: stored?.id || 'preview', tags: arr(draft.tags), camouflage: { ...base.camouflage, ...(draft.camouflage || {}) } }
    }
    if (!insp) throw new Error('找不到这条灵感。')
    return { preview: camouflagePreview(w, insp, options || {}) }
  }

  normalizeLore(world, patch, existing) {
    const base = createDefaultLore()
    const old = existing ? { ...base, ...existing, time: { ...base.time, ...(existing.time || {}) } } : base
    const next = { ...old }; const p = patch || {}
    if (p.title !== undefined) next.title = str(p.title).trim() || '未命名设定'
    if (p.category !== undefined) next.category = str(p.category).trim().slice(0, 24) || '其他'
    if (p.content !== undefined) next.content = str(p.content)
    if (p.regionId !== undefined) next.regionId = idExists(world.regions, p.regionId) ? p.regionId : null
    if (p.layerId !== undefined) next.layerId = p.layerId && idExists(world.layers, p.layerId) ? p.layerId : ''
    if (p.mapVisible !== undefined) next.mapVisible = !!p.mapVisible
    if (p.icon !== undefined) next.icon = str(p.icon).trim()
    if (p.linkedInspirationIds !== undefined) next.linkedInspirationIds = cleanLinked(world, p.linkedInspirationIds)
    if (p.time !== undefined) next.time = cleanTime(p.time)
    next.reconcileNotes = arr(old.reconcileNotes); next.id = next.id || uid('lore')
    next.createdAt = existing?.createdAt || nowIso(); next.updatedAt = nowIso(); next.title = str(next.title).trim() || '未命名设定'
    return next
  }
  saveLore({ worldId, item = {} } = {}) {
    return this.mutate((state) => {
      const w = requireWorld(state, worldId); const idx = item.id ? w.lore.findIndex((l) => l.id === item.id) : -1
      if (idx >= 0) { w.lore[idx] = this.normalizeLore(w, item, w.lore[idx]); return { item: w.lore[idx] } }
      const created = this.normalizeLore(w, item, null); w.lore.push(created); return { item: created }
    }, item.id ? '编辑世界设定' : '新增世界设定')
  }
  deleteLore({ worldId, id } = {}) {
    return this.mutate((state) => { const w = requireWorld(state, worldId); w.lore = w.lore.filter((l) => l.id !== id); return { deleted: id } }, '删除世界设定')
  }

  /* ------------------------------ characters etc ----------------------------- */

  normalizeCharacter(world, patch, existing) {
    const base = createDefaultCharacter(); const old = existing ? { ...base, ...existing } : base; const next = { ...old }; const p = patch || {}
    for (const k of ['name', 'alias', 'title', 'faction', 'notes']) if (p[k] !== undefined) next[k] = str(p[k])
    if (p.alignment !== undefined) next.alignment = ALIGNMENTS.includes(p.alignment) ? p.alignment : '绝对中立'
    if (p.regionId !== undefined) next.regionId = idExists(world.regions, p.regionId) ? p.regionId : null
    if (p.birth !== undefined) next.birth = numOrNull(p.birth)
    if (p.lifeStatus !== undefined) next.lifeStatus = LIFE_STATUS[p.lifeStatus] ? p.lifeStatus : 'alive'
    if (p.tags !== undefined) next.tags = cleanStrings(p.tags)
    if (p.linkedInspirationIds !== undefined) next.linkedInspirationIds = cleanLinked(world, p.linkedInspirationIds)
    if (p.accessory !== undefined) next.accessory = str(p.accessory).trim()
    next.name = str(next.name).trim(); if (!next.name) throw new Error('角色需要一个名字。')
    next.id = next.id || uid('char'); next.createdAt = existing?.createdAt || nowIso(); next.updatedAt = nowIso()
    return next
  }
  saveCharacter({ worldId, item = {} } = {}) {
    return this.mutate((state) => {
      const w = requireWorld(state, worldId); const idx = item.id ? w.characters.findIndex((c) => c.id === item.id) : -1
      if (idx >= 0) { w.characters[idx] = this.normalizeCharacter(w, item, w.characters[idx]); return { item: w.characters[idx] } }
      const created = this.normalizeCharacter(w, item, null); w.characters.push(created); return { item: created }
    }, item.id ? '编辑角色' : '新建角色')
  }
  deleteCharacter({ worldId, id } = {}) {
    return this.mutate((state) => {
      const w = requireWorld(state, worldId)
      w.characters = w.characters.filter((c) => c.id !== id)
      w.relations = w.relations.filter((r) => r.from !== id && r.to !== id)
      for (const c of w.chapters) { c.characterIds = arr(c.characterIds).filter((x) => x !== id); if (c.povCharacterId === id) c.povCharacterId = null }
      for (const s of w.series) if (s.povCharacterId === id) s.povCharacterId = null
      for (const e of w.events) { e.participantIds = arr(e.participantIds).filter((x) => x !== id); e.effects = arr(e.effects).filter((ef) => ef.characterId !== id && ef.from !== id && ef.to !== id) }
      return { deleted: id }
    }, '删除角色')
  }
  normalizeRelation(world, patch, existing) {
    const base = createDefaultRelation(); const old = existing ? { ...base, ...existing } : base; const next = { ...old }; const p = patch || {}
    for (const k of ['from', 'to']) if (p[k] !== undefined) next[k] = str(p[k])
    if (p.kind !== undefined) next.kind = RELATION_KINDS[p.kind] ? p.kind : 'other'
    if (p.label !== undefined) next.label = str(p.label).trim()
    if (p.notes !== undefined) next.notes = str(p.notes)
    if (!idExists(world.characters, next.from) || !idExists(world.characters, next.to)) throw new Error('关系两端必须都是已有角色。')
    if (next.from === next.to) throw new Error('角色不能和自己建立关系。')
    next.label = next.label || RELATION_KINDS[next.kind].label; next.id = next.id || uid('rel'); return next
  }
  saveRelation({ worldId, item = {} } = {}) {
    return this.mutate((state) => {
      const w = requireWorld(state, worldId); const idx = item.id ? w.relations.findIndex((r) => r.id === item.id) : -1
      if (idx >= 0) { w.relations[idx] = this.normalizeRelation(w, item, w.relations[idx]); return { item: w.relations[idx] } }
      const created = this.normalizeRelation(w, item, null); w.relations.push(created); return { item: created }
    }, item.id ? '编辑人物关系' : '添加人物关系')
  }
  deleteRelation({ worldId, id } = {}) {
    return this.mutate((state) => { const w = requireWorld(state, worldId); w.relations = w.relations.filter((r) => r.id !== id); return { deleted: id } }, '删除人物关系')
  }

  /* ------------------------------ spatial world ------------------------------ */

  normalizeRegion(world, patch, existing) {
    const base = createDefaultRegion(); const old = existing ? { ...base, ...existing } : base; const next = { ...old }; const p = patch || {}
    if (p.name !== undefined) next.name = str(p.name).trim() || '未命名区域'
    if (p.kind !== undefined) next.kind = REGION_KINDS[p.kind] ? p.kind : 'city'
    if (p.natureType !== undefined) next.natureType = NATURE_TYPES[p.natureType] ? p.natureType : 'forest'
    if (p.parentId !== undefined) next.parentId = p.parentId && idExists(world.regions, p.parentId) && p.parentId !== next.id ? p.parentId : null
    if (p.layerId !== undefined) next.layerId = p.layerId && idExists(world.layers, p.layerId) ? p.layerId : DEFAULT_LAYER_ID
    if (p.x !== undefined) next.x = Math.max(0, Math.min(1600, num(p.x, old.x ?? 800)))
    if (p.y !== undefined) next.y = Math.max(0, Math.min(1000, num(p.y, old.y ?? 500)))
    if (p.overlay !== undefined) next.overlay = !!p.overlay
    if (p.color !== undefined) next.color = str(p.color).trim()
    if (p.notes !== undefined) next.notes = str(p.notes)
    if (p.icon !== undefined) next.icon = str(p.icon).trim()
    next.overlay = next.kind === 'nature' ? (p.overlay !== undefined ? !!p.overlay : (existing ? !!existing.overlay : true)) : false
    next.name = str(next.name).trim() || '未命名区域'
    if (!next.color) next.color = defaultRegionColor(next.name)
    // allow resizing via rx / ry
    const [dx, dy] = DEFAULT_REGION_SIZE[next.kind] || DEFAULT_REGION_SIZE.city
    if (p.rx !== undefined) next.rx = Math.max(12, Math.min(700, num(p.rx, dx)))
    if (p.ry !== undefined) next.ry = Math.max(10, Math.min(600, num(p.ry, dy)))
    if (existing && existing.kind !== next.kind && p.rx === undefined && p.ry === undefined) { next.rx = dx; next.ry = dy }
    next.id = next.id || uid('reg')
    // cycle check with layer awareness not required; keep global cycle check
    if (next.parentId) {
      let cur = world.regions.find((r) => r.id === next.parentId); const seen = new Set([next.id])
      while (cur) { if (seen.has(cur.id)) { next.parentId = null; break } seen.add(cur.id); cur = cur.parentId ? world.regions.find((r) => r.id === cur.parentId) : null }
    }
    next.createdAt = existing?.createdAt || nowIso(); next.updatedAt = nowIso(); return next
  }


  async mapSpatialExtract({ worldId, chapterId, excerpt, relatedPlaceIds, relatedPlaces, confirmSend,
    confirmedProvider, confirmedModel, refresh } = {}, signal) {
    const world = requireWorld(this.store.state, worldId)
    if (!world.chapters.some((chapter) => chapter.id === chapterId)) throw new Error('当前作品找不到该章节。')
    if (typeof excerpt !== 'string' || !excerpt.trim() || excerpt.length > 6000) {
      throw new Error('请手动选择 1 至 6000 字的片段；不会自动发送整章。')
    }
    const requested = Array.isArray(relatedPlaceIds) ? relatedPlaceIds : arr(relatedPlaces).map((place) => place?.id)
    if (requested.length > 20) throw new Error('一次最多带入 20 个关联地点。')
    const places = [...new Set(requested)].map((id) => {
      const place = world.regions.find((region) => region.id === id)
      if (!place) throw new Error('有一个关联地点不属于当前作品。')
      return { id: place.id, name: place.name }
    })
    const defaults = this.getDefaultModel?.() || {}
    const provider = defaults.provider || 'deepseek-official'
    const model = defaults.model || 'deepseek-flash'
    const modelAvailable = typeof this.getLlm?.()?.stream === 'function'
    const confirmed = confirmSend === true && confirmedProvider === provider && confirmedModel === model
    const { createSpatialSemantics } = await import('./spatial-semantics.js')
    this.spatialServices ||= new Map()
    const key = JSON.stringify([provider, model])
    if (!this.spatialServices.has(key)) {
      this.spatialServices.set(key, createSpatialSemantics({
        dataDir: this.dataDir,
        callModel: async ({ system, prompt, signal }) => (await this.callLlm({
          chosen: { provider, model }, system, messages: [{ role: 'user', content: [{ type: 'text', text: prompt }] }],
          signal, maxTokens: 1600, temperature: 0.15,
        })).raw,
      }))
    }
    const result = await this.spatialServices.get(key).extract({
      worldId: world.id, chapterId, excerpt, relatedPlaces: places,
      confirmSend: confirmed, refresh: refresh === true,
    }, { signal })
    return { ...result, provider, model, modelAvailable, excerptLength: excerpt.length, relatedPlaces: places }
  }

  saveStageScene({ worldId, expectedRevision, scene } = {}) {
    const limit = 8 * 1024 * 1024
    if (!scene || typeof scene !== 'object' || Array.isArray(scene) ||
        scene.format !== 'loom-plan-1' ||
        typeof scene.title !== 'string' ||
        !['nodes', 'events', 'links', 'roads'].every((key) => Array.isArray(scene[key])) ||
        !Array.isArray(scene.library?.chapters) || !Array.isArray(scene.library?.book?.ideas)) {
      throw new Error('场景格式无效。')
    }
    const json = JSON.stringify(scene)
    if (Buffer.byteLength(json, 'utf8') > limit) throw new Error('场景超过 8 MiB，请减少或压缩底图。')
    return this.mutate((state) => {
      const world = requireWorld(state, worldId)
      if (scene.id !== 'plugin-' + world.id) throw new Error('场景与当前作品不匹配。')
      if (expectedRevision !== (world.stageScene?.revision ?? null)) throw new Error('版本冲突：场景已在其他窗口修改。')
      const item = { revision: randomUUID(), data: JSON.parse(json) }
      world.stageScene = item
      return { item }
    }, '保存舞台场景')
  }

  mapCommit({worldId,kind,id,paths,item={},expected={}}) {
    return this.mutate(state=>{
      const w=requireWorld(state,worldId)
      const ids={}
      const existing=(list,key)=>{
        if(!key)return null
        const old=list.find(r=>r.id===key)
        if(!old||old.updatedAt!==expected[key])throw Error('资料已变更，请重新打开地图再同步')
        return old
      }
      const upsert=(list,rec)=>{
        const idx=list.findIndex(r=>r.id===rec.id)
        if(idx<0)list.push(rec)
        else list[idx]=rec
        return rec.id
      }
      if(!Array.isArray(paths)||paths.length!==(kind==='route'?2:1))throw Error('地点路径不完整')
      const ends=paths.map(path=>{
        let parentId=null
        for(const n of path){
          if(!Number.isInteger(n.idx)||n.idx<1||!n.name?.trim())throw Error('地点无效')
          if(ids[n.idx]){parentId=ids[n.idx];continue}
          const old=existing(w.regions,n.id)
          const update=kind==='region'&&path.at(-1)===n
          if(old&&!update){parentId=ids[n.idx]=old.id;continue}
          if(w.regions.some(r=>r.id!==old?.id&&r.name===n.name&&(r.parentId||null)===parentId))throw Error('同层已有同名地点，请先核对名称')
          const type=({region:'province',town:'city',village:'city',building:'landmark',room:'floor',object:'landmark'})[n.kind]||n.kind
          const patch={parentId,name:n.name,notes:n.notes,kind:old?.kind||type}
          if(!old){patch.x=140+(w.regions.length%8)*180;patch.y=100+(Math.floor(w.regions.length/8)%7)*130}
          const reg=this.normalizeRegion(w,patch,old)
          if((reg.parentId||null)!==parentId)throw Error('地点层级冲突')
          parentId=ids[n.idx]=upsert(w.regions,reg)
        }
        return parentId
      })
      const regionId=ends[0]
      let result
      if(kind==='region')result=regionId
      else if(kind==='route'){
        if(!ends[0]||!ends[1]||ends[0]===ends[1])throw Error('道路需要两个不同地点')
        result=upsert(w.routes,this.normalizeRoute(w,{name:item.name,fromRegionId:ends[0],toRegionId:ends[1]},existing(w.routes,id)))
      }else if(kind==='character'){
        result=upsert(w.characters,this.normalizeCharacter(w,{name:item.name,notes:item.notes,regionId},existing(w.characters,id)))
      }else if(kind==='event'){
        const old=existing(w.events,id)
        const patch={regionId,title:item.title,summary:item.summary,chapterId:item.chapterId,at:item.at}
        const names=(item.who||'').split(/[、,，]/).map(s=>s.trim()).filter(Boolean)
        if(!old||names.join('、')!==old.participantIds.map(i=>w.characters.find(c=>c.id===i)?.name).filter(Boolean).join('、')){
          patch.participantIds=names.map(name=>{
            const hits=w.characters.filter(c=>c.name===name)
            if(hits.length!==1)throw Error('请在舞台确认人物姓名 · '+name)
            return hits[0].id
          })
        }
        result=upsert(w.events,this.normalizeEvent(w,patch,old))
      }else if(kind==='inspiration'){
        result=upsert(w.inspirations,this.normalizeInspiration(w,{regionId,...(id?{}:{title:item.title,text:item.text})},existing(w.inspirations,id)))
      }else throw Error('未知资料类型')
      return {ids,id:result}
    },'地图写入织境')
  }


  saveRegion({ worldId, item = {} } = {}) {
    return this.mutate((state) => {
      const w = requireWorld(state, worldId); const idx = item.id ? w.regions.findIndex((r) => r.id === item.id) : -1
      if (idx >= 0) { w.regions[idx] = this.normalizeRegion(w, item, w.regions[idx]); return { item: w.regions[idx] } }
      const created = this.normalizeRegion(w, item, null); w.regions.push(created); return { item: created }
    }, item.id ? '编辑区域' : '新增区域')
  }
  deleteRegion({ worldId, id } = {}) {
    return this.mutate((state) => {
      const w = requireWorld(state, worldId); const region = w.regions.find((r) => r.id === id)
      if (!region) return { deleted: id }
      const nextParent = region.parentId && w.regions.some((r) => r.id === region.parentId) ? region.parentId : null
      for (const r of w.regions) if (r.parentId === id) r.parentId = nextParent
      for (const i of w.inspirations) if (i.regionId === id) i.regionId = nextParent
      for (const c of w.chapters) if (c.regionId === id) c.regionId = nextParent
      for (const l of w.lore) if (l.regionId === id) l.regionId = nextParent
      for (const c of w.characters) if (c.regionId === id) c.regionId = nextParent
      for (const e of w.events) {
        if (e.regionId === id) e.regionId = nextParent
        e.effects = arr(e.effects).filter((ef) => ef.regionId !== id)
      }
      w.routes = arr(w.routes).filter((r) => r.fromRegionId !== id && r.toRegionId !== id)
      for (const l of w.layers) if (l.scopeRegionId === id) l.scopeRegionId = null
      w.regions = w.regions.filter((r) => r.id !== id)
      return { deleted: id }
    }, '删除区域')
  }

  normalizeRoute(world, patch, existing) {
    const base = createDefaultRoute(); const old = existing ? { ...base, ...existing } : base; const next = { ...old }; const p = patch || {}
    if (p.name !== undefined) next.name = str(p.name).trim() || '未命名道路'
    for (const k of ['fromRegionId', 'toRegionId']) if (p[k] !== undefined) next[k] = str(p[k])
    if (p.kind !== undefined) next.kind = ROUTE_KINDS[p.kind] ? p.kind : 'road'
    if (p.condition !== undefined) next.condition = str(p.condition)
    if (p.notes !== undefined) next.notes = str(p.notes)
    if (p.color !== undefined) next.color = str(p.color).trim()
    if (!idExists(world.regions, next.fromRegionId) || !idExists(world.regions, next.toRegionId)) throw new Error('道路两端必须都是已有区域。')
    if (next.fromRegionId === next.toRegionId) throw new Error('道路不能连接同一个区域。')
    next.name = str(next.name).trim() || '未命名道路'
    if (!next.color) next.color = ROUTE_KINDS[next.kind].color
    next.id = next.id || uid('route'); next.createdAt = existing?.createdAt || nowIso(); next.updatedAt = nowIso(); return next
  }
  saveRoute({ worldId, item = {} } = {}) {
    return this.mutate((state) => {
      const w = requireWorld(state, worldId); const idx = item.id ? w.routes.findIndex((r) => r.id === item.id) : -1
      if (idx >= 0) { w.routes[idx] = this.normalizeRoute(w, item, w.routes[idx]); return { item: w.routes[idx] } }
      const created = this.normalizeRoute(w, item, null); w.routes.push(created); return { item: created }
    }, item.id ? '编辑道路/连接' : '新增道路/连接')
  }
  deleteRoute({ worldId, id } = {}) {
    return this.mutate((state) => { const w = requireWorld(state, worldId); w.routes = w.routes.filter((r) => r.id !== id); return { deleted: id } }, '删除道路/连接')
  }

  normalizeLayer(world, patch, existing) {
    const base = createDefaultLayer(); const old = existing ? { ...base, ...existing } : base; const next = { ...old }; const p = patch || {}
    if (p.name !== undefined) next.name = str(p.name).trim() || '未命名层级'
    if (p.kind !== undefined) next.kind = SPATIAL_LAYERS[p.kind] ? p.kind : 'custom'
    if (p.color !== undefined) next.color = str(p.color).trim()
    if (p.scopeRegionId !== undefined) next.scopeRegionId = p.scopeRegionId && idExists(world.regions, p.scopeRegionId) ? p.scopeRegionId : null
    if (p.notes !== undefined) next.notes = str(p.notes)
    if (p.icon !== undefined) next.icon = str(p.icon).trim()
    next.name = str(next.name).trim() || '未命名层级'
    if (!str(next.color).trim() || (!existing && p.color === undefined)) next.color = SPATIAL_LAYERS[next.kind].color
    if (!next.id) next.id = uid('layer')
    next.builtin = existing?.builtin === true
    return next
  }
  saveLayer({ worldId, item = {} } = {}) {
    return this.mutate((state) => {
      const w = requireWorld(state, worldId); const idx = item.id ? w.layers.findIndex((l) => l.id === item.id) : -1
      if (idx >= 0) { if (w.layers[idx].builtin) { const p = item; w.layers[idx] = { ...w.layers[idx], name: p.name !== undefined ? (str(p.name).trim() || w.layers[idx].name) : w.layers[idx].name, color: p.color !== undefined ? str(p.color).trim() || w.layers[idx].color : w.layers[idx].color, notes: p.notes !== undefined ? str(p.notes) : w.layers[idx].notes, scopeRegionId: p.scopeRegionId !== undefined ? (p.scopeRegionId && idExists(w.regions, p.scopeRegionId) ? p.scopeRegionId : null) : w.layers[idx].scopeRegionId }; return { item: w.layers[idx] } } w.layers[idx] = this.normalizeLayer(w, item, w.layers[idx]); return { item: w.layers[idx] } }
      if (w.layers.length >= 20) throw new Error('空间层级最多 20 个。')
      const created = this.normalizeLayer(w, item, null); w.layers.push(created); return { item: created }
    }, item.id ? '编辑空间层级' : '新增空间层级')
  }
  deleteLayer({ worldId, id } = {}) {
    return this.mutate((state) => {
      const w = requireWorld(state, worldId); const layer = w.layers.find((l) => l.id === id)
      if (!layer) return { deleted: id }
      if (layer.builtin) throw new Error('默认的「地表」层级不能删除。')
      let fallback = DEFAULT_LAYER_ID
      if (layer.scopeRegionId) { const scope = w.regions.find((r) => r.id === layer.scopeRegionId); if (scope && scope.layerId && scope.layerId !== id) fallback = scope.layerId }
      const rids = new Set(w.regions.filter((r) => r.layerId === id).map((r) => r.id))
      for (const r of w.regions) {
        if (r.layerId === id) r.layerId = fallback
        if (rids.has(r.id) && r.parentId && rids.has(r.parentId)) r.parentId = layer.scopeRegionId || null
      }
      for (const l of w.lore) if (l.layerId === id) l.layerId = fallback
      for (const i of w.inspirations) if (i.layerId === id) i.layerId = ''
      for (const c of w.chapters) if (c.layerId === id) c.layerId = ''
      w.layers = w.layers.filter((l) => l.id !== id)
      return { deleted: id, movedTo: fallback }
    }, '删除空间层级')
  }

  /* -------------------------- series & chapters ----------------------------- */

  normalizeSeries(world, patch, existing) {
    const base = createDefaultSeries(); const old = existing ? { ...base, ...existing, timeline: { ...base.timeline, ...(existing.timeline || {}) } } : base
    const next = { ...old, timeline: { ...old.timeline } }; const p = patch || {}
    if (p.title !== undefined) next.title = str(p.title).trim() || '未命名系列'
    if (p.kind !== undefined) next.kind = SERIES_KINDS[p.kind] ? p.kind : existing?.kind || 'main'
    if (p.povCharacterId !== undefined) next.povCharacterId = p.povCharacterId && idExists(world.characters, p.povCharacterId) ? p.povCharacterId : null
    if (p.description !== undefined) next.description = str(p.description)
    if (p.color !== undefined) next.color = str(p.color).trim()
    if (p.order !== undefined) next.order = num(p.order, old.order ?? 0)
    if (p.affectsWorld !== undefined) next.affectsWorld = !!p.affectsWorld
    if (p.styleRefId !== undefined) next.styleRefId = p.styleRefId && idExists(world.styleRefs, p.styleRefId) ? p.styleRefId : null
    if (p.icon !== undefined) next.icon = str(p.icon).trim()
    if (p.timeline && typeof p.timeline === 'object') {
      if (p.timeline.unit !== undefined) next.timeline.unit = str(p.timeline.unit).trim() || (world.time?.unit || '年')
      if (p.timeline.gap !== undefined) next.timeline.gap = Math.max(0.01, num(p.timeline.gap, 1))
      if (p.timeline.start !== undefined) next.timeline.start = num(p.timeline.start, 0)
      if (p.timeline.note !== undefined) next.timeline.note = str(p.timeline.note)
    }
    next.title = str(next.title).trim() || '未命名系列'
    if (!next.color) next.color = SERIES_COLORS[((existing ? next.order : world.series.length) || 0) % SERIES_COLORS.length]
    next.continuityNotes = existing ? arr(existing.continuityNotes) : []
    next.styleRefId = next.styleRefId && idExists(world.styleRefs, next.styleRefId) ? next.styleRefId : null
    next.id = next.id || uid('ser'); next.createdAt = existing?.createdAt || nowIso(); next.updatedAt = nowIso()
    return next
  }
  saveSeries({ worldId, item = {} } = {}) {
    return this.mutate((state) => {
      const w = requireWorld(state, worldId); const idx = item.id ? w.series.findIndex((s) => s.id === item.id) : -1
      if (idx >= 0) { w.series[idx] = this.normalizeSeries(w, item, w.series[idx]); return { item: w.series[idx] } }
      const created = this.normalizeSeries(w, { order: w.series.length, ...item }, null); w.series.push(created); return { item: created }
    }, item.id ? '编辑系列' : '新建系列')
  }
  deleteSeries({ worldId, id } = {}) {
    return this.mutate((state) => {
      const w = requireWorld(state, worldId); const chIds = new Set(w.chapters.filter((c) => c.seriesId === id).map((c) => c.id))
      w.series = w.series.filter((s) => s.id !== id)
      w.chapters = w.chapters.filter((c) => c.seriesId !== id)
      w.events = w.events.filter((e) => e.seriesId !== id && !chIds.has(e.chapterId))
      return { deleted: id, removedChapters: chIds.size }
    }, '删除系列')
  }

  normalizeChapter(world, patch, existing) {
    const base = createDefaultChapter()
    const old = existing ? { ...base, ...existing, time: { ...base.time, ...(existing.time || {}) } } : base
    const next = { ...old, time: { ...old.time } }; const p = patch || {}
    if (p.seriesId !== undefined) next.seriesId = idExists(world.series, p.seriesId) ? p.seriesId : old.seriesId
    if (p.order !== undefined) next.order = num(p.order, old.order ?? 0)
    if (p.title !== undefined) next.title = str(p.title).trim() || `第 ${(Number(next.order) || 0) + 1} 章`
    if (p.content !== undefined) next.content = str(p.content)
    if (p.summary !== undefined) next.summary = str(p.summary)
    if (p.povCharacterId !== undefined) next.povCharacterId = p.povCharacterId && idExists(world.characters, p.povCharacterId) ? p.povCharacterId : null
    if (p.regionId !== undefined) next.regionId = idExists(world.regions, p.regionId) ? p.regionId : null
    if (p.layerId !== undefined) next.layerId = p.layerId && idExists(world.layers, p.layerId) ? p.layerId : ''
    if (p.linkedInspirationIds !== undefined) next.linkedInspirationIds = cleanLinked(world, p.linkedInspirationIds)
    if (p.characterIds !== undefined) next.characterIds = uniq(arr(p.characterIds).filter((id) => idExists(world.characters, id)))
    if (p.time && typeof p.time === 'object') {
      if (p.time.label !== undefined) next.time.label = str(p.time.label)
      if (p.time.from !== undefined) next.time.from = numOrNull(p.time.from)
      if (p.time.to !== undefined) next.time.to = numOrNull(p.time.to)
      if (p.time.reliability !== undefined) next.time.reliability = TIME_RELIABILITY[p.time.reliability] ? p.time.reliability : 'approx'
      if (p.time.note !== undefined) next.time.note = str(p.time.note)
      if (next.time.from !== null && next.time.to !== null && next.time.to < next.time.from) { const tmp = next.time.from; next.time.from = next.time.to; next.time.to = tmp }
    }
    if (next.time.from !== null && next.time.from !== undefined) next.time.from = Math.floor(Number(next.time.from))
    if (next.time.to !== null && next.time.to !== undefined) next.time.to = Math.floor(Number(next.time.to))
    if (next.time.from !== null && next.time.to !== null && next.time.to < next.time.from) next.time.to = next.time.from
    if (p.worldAt !== undefined) next.worldAt = numOrNull(p.worldAt)
    if (next.worldAt !== null && next.worldAt !== undefined) next.worldAt = Math.floor(Number(next.worldAt))
    if (p.brief !== undefined) next.brief = str(p.brief)
    if (p.icon !== undefined) next.icon = str(p.icon).trim()
    next.continuityNotes = existing ? arr(existing.continuityNotes) : arr(p.continuityNotes)
    next.observations = existing ? arr(existing.observations) : []
    next.lastReview = existing ? (existing.lastReview || null) : null
    next.title = str(next.title).trim() || `第 ${(Number(next.order) || 0) + 1} 章`
    next.id = next.id || uid('chp'); next.createdAt = existing?.createdAt || nowIso(); next.updatedAt = nowIso()
    return next
  }
  saveChapter({ worldId, item = {} } = {}) {
    return this.mutate((state) => {
      const w = requireWorld(state, worldId)
      let seriesId = item.seriesId
      if (!seriesId && item.id) { const cur = w.chapters.find((c) => c.id === item.id); seriesId = cur?.seriesId }
      if (!seriesId) seriesId = w.series[0]?.id
      if (!idExists(w.series, seriesId)) throw new Error('章节必须属于一个已有系列；请先新建系列。')
      const idx = item.id ? w.chapters.findIndex((c) => c.id === item.id) : -1
      
        const current=w.chapters[idx]
        if(item.expected!==undefined&&(!current||current.updatedAt!==item.expected))throw Error('版本冲突，保留了当前输入。请比较最新正文。')
        const patch = { ...item, seriesId }
        if(current&&item.content!==undefined&&current.content!==item.content){
          ;(current.manuscripts??=[]).unshift({id:uid('version'),name:'历史正文',source:'正文',at:nowIso(),content:current.content})
        }
        if(current&&item.joinId!==undefined)current.joinId=w.chapters.some(c=>c.id===item.joinId&&c.id!==current.id)?item.joinId:null
        if(current&&item.threads!==undefined)current.threads=str(item.threads)
        if(current&&item.knowledge!==undefined)current.knowledge=str(item.knowledge)
        if(current&&item.manuscript){
          const m=item.manuscript
          const list=current.manuscripts??=[]
          if(m.remove){
            const i=list.findIndex(x=>x.id===m.remove&&x.source!=='正文')
            if(i<0)throw Error('草稿不存在')
            list.splice(i,1)
          }else list.unshift({id:uid('draft'),name:str(m.name)||'手写稿',source:m.model?'AI':'手写',model:str(m.model),at:nowIso(),content:str(m.content)})
        }
      if (idx >= 0) { w.chapters[idx] = this.normalizeChapter(w, patch, current); if(w.chapters[idx].updatedAt<=current.updatedAt)w.chapters[idx].updatedAt=new Date(Date.parse(current.updatedAt)+1).toISOString(); return { item: w.chapters[idx] } }
      const siblings = w.chapters.filter((c) => c.seriesId === seriesId)
      if (patch.order === undefined) patch.order = siblings.reduce((m, c) => Math.max(m, Number(c.order) || 0), -1) + 1
      const created = this.normalizeChapter(w, patch, null); w.chapters.push(created); return { item: created }
    }, item.id ? '编辑章节' : '新建章节')
  }
  deleteChapter({ worldId, id } = {}) {
    return this.mutate((state) => {
      const w = requireWorld(state, worldId)
      w.chapters = w.chapters.filter((c) => c.id !== id)
      w.events = w.events.filter((e) => e.chapterId !== id)
      return { deleted: id }
    }, '删除章节')
  }

  /* ------------------------------ events ----------------------------------- */

  normalizeEvent(world, patch, existing) {
    const base = createDefaultEvent(); const old = existing ? { ...base, ...existing } : base; const next = { ...old }; const p = patch || {}
    if (p.seriesId !== undefined) next.seriesId = p.seriesId && idExists(world.series, p.seriesId) ? p.seriesId : null
    if (p.chapterId !== undefined) {
      next.chapterId = p.chapterId && idExists(world.chapters, p.chapterId) ? p.chapterId : null
      if (next.chapterId) next.seriesId = world.chapters.find((c) => c.id === next.chapterId)?.seriesId || next.seriesId
    }
    if (p.title !== undefined) next.title = str(p.title).trim() || '未命名事件'
    if (p.at !== undefined) next.at = Math.floor(num(p.at, 0))
    else next.at = Math.floor(num(next.at, 0))
    if (p.end !== undefined) next.end = numOrNull(p.end)
    if (p.at !== undefined && next.end !== null && next.end < next.at) next.end = next.at
    if (p.icon !== undefined) next.icon = str(p.icon).trim()
    if (p.regionId !== undefined) next.regionId = idExists(world.regions, p.regionId) ? p.regionId : null
    if (p.participantIds !== undefined) next.participantIds = uniq(arr(p.participantIds).filter((id) => idExists(world.characters, id)))
    if (p.summary !== undefined) next.summary = str(p.summary)
    if (p.effects !== undefined) next.effects = arr(p.effects).map((ef) => normalizeEffectInput(world, ef)).filter(Boolean)
    else next.effects = arr(old.effects).map((ef) => normalizeEffectInput(world, ef)).filter(Boolean)
    const bucketEvents = arr(world.events).filter((e) => e.id !== next.id && eventBucketOf(e) === next.at)
    if (p.seq !== undefined) next.seq = Math.max(0, Math.round(num(p.seq, bucketEvents.length)))
    else if (!existing || eventBucketOf(existing) !== next.at) next.seq = bucketEvents.reduce((m, e) => Math.max(m, num(e.seq, -1)), -1) + 1
    else next.seq = Math.max(0, Math.round(num(old.seq, 0)))
    next.id = next.id || uid('evt'); next.createdAt = existing?.createdAt || nowIso(); next.updatedAt = nowIso()
    return next
  }
  saveEvent({ worldId, item = {} } = {}) {
    return this.mutate((state) => {
      const w = requireWorld(state, worldId); const idx = item.id ? w.events.findIndex((e) => e.id === item.id) : -1
      if (idx >= 0) {
        const old=w.events[idx], updated=this.normalizeEvent(w,item,old)
        if(old.at!==updated.at)markTimeline(w,'date:'+old.id,[old,updated],old.title+' · '+old.at+w.time.unit,updated.title+' · '+updated.at+w.time.unit)
        w.events[idx]=updated; return { item: w.events[idx] } }
      const created = this.normalizeEvent(w, item, null); w.events.push(created); return { item: created }
    }, item.id ? '编辑事件' : '添加事件')
  }
  deleteEvent({ worldId, id } = {}) {
    return this.mutate((state) => { const w = requireWorld(state, worldId); w.events = w.events.filter((e) => e.id !== id); return { deleted: id } }, '删除事件')
  }
  reorderEvents({ worldId, ids = [] } = {}) {
    return this.mutate((state) => {
      const w = requireWorld(state, worldId)
      const wanted = uniq(arr(ids).map(str))
      if (wanted.length < 2) throw new Error('至少拖动两个事件才能调整顺序。')
      const chosen = wanted.map((id) => w.events.find((e) => e.id === id))
      if (chosen.some((e) => !e)) throw new Error('要排序的事件里包含不存在的 id。')
      const bucket = eventBucketOf(chosen[0])
      if (chosen.some((e) => eventBucketOf(e) !== bucket)) throw new Error('只能在同一时间桶（同一年/同一时间段）内拖动事件；跨年份的顺序由年份本身决定。')
      const bucketEvents = w.events.filter((e) => eventBucketOf(e) === bucket)
        .map((e, i) => ({ e, i, seq: eventSeqOf(e, i) })).sort((a, b) => a.seq - b.seq || a.i - b.i).map((x) => x.e)
      const chosenSet = new Set(wanted)
      const slotIndexes = []
      bucketEvents.forEach((e, i) => { if (chosenSet.has(e.id)) slotIndexes.push(i) })
      const nextOrder = [...bucketEvents]
      slotIndexes.forEach((slot, k) => { nextOrder[slot] = chosen[k] })
      const changed=nextOrder.filter((e,i)=>e!==bucketEvents[i])
      const sequence=list=>bucket+w.time.unit+' · '+list.map(e=>e.title).join(' → ')
      if(changed.length)markTimeline(w,'order:'+bucket,changed,sequence(bucketEvents),sequence(nextOrder))
      nextOrder.forEach((e, i) => { e.seq = i; e.updatedAt = nowIso() })
      return { bucket, orderedIds: nextOrder.map((e) => e.id) }
    }, '调整事件顺序')
  }

  /* --------------------------- analysis & reconcile -------------------------- */

  analyze({ worldId } = {}) { const w = requireWorld(this.store.state, worldId); return { analysis: analyzeWorld(w), worldId: w.id } }

  setConflictDisposition({ worldId, conflictKey, disposition, note } = {}) {
    if (!conflictKey || ![null, 'foreshadow', 'perspective', 'deferred'].includes(disposition)) throw new Error('取舍类型无效。')
    return this.mutate((state) => {
      const world = requireWorld(state, worldId)
      const conflict = analyzeWorld(world).conflicts.find((c) => c.key === conflictKey)
      if (!conflict && disposition !== null) throw new Error('冲突证据已变动，请刷新锚定台。')
      world.conflictDispositions = arr(world.conflictDispositions).filter((c) => c.key !== conflictKey)
      if (disposition !== null) {
        world.conflictDispositions.push({ key: conflictKey, disposition, note: typeof note==='string'?note.slice(0,2000):'', signature: conflictEvidenceSignature(world, conflict) })
      }
      world.updatedAt = new Date(Math.max(Date.now(), (Date.parse(world.updatedAt) || 0) + 1)).toISOString()
      return { conflictKey, disposition }
    }, '记录冲突取舍')
  }

  conflictIgnore({ worldId, conflictKey, ignored = true } = {}) {
    if (!conflictKey) throw new Error('缺少冲突标识。')
    return this.mutate((state) => {
      const w = requireWorld(state, worldId); const set = new Set(arr(w.ignored))
      if (ignored) { set.add(conflictKey); w.resolutions = arr(w.resolutions).filter((r) => r.key !== conflictKey) } else set.delete(conflictKey)
      w.ignored = [...set]
      w.updatedAt = new Date(Math.max(Date.now(), (Date.parse(w.updatedAt) || 0) + 1)).toISOString()
      return { conflictKey, ignored: !!ignored }
    }, ignored ? '忽略冲突' : '恢复冲突')
  }
  reconcilePlan({ worldId, conflictKey, note = '' } = {}) {
    const w = requireWorld(this.store.state, worldId); const bundle = buildReconcilePlans(w, conflictKey, note)
    if (!bundle) throw new Error('找不到这条冲突，可能已经被处理或内容已更改。')
    return { ...bundle, worldId: w.id }
  }
  reconcileApply({ worldId, conflictKey, planId, changeIds, note = '', extraLore = [] } = {}) {
    return this.mutate((state) => {
      const w = requireWorld(state, worldId)
      const bundle = buildReconcilePlans(w, conflictKey, note || '')
      const result = applyReconcile(w, { conflictKey, planId, changeIds, note })
      const extraIds = []; const extraTitles = []
      const conflict = bundle?.conflict
      const baseRegion = conflict ? (world_lookup_region(w, conflict)) : null
      for (const x of arr(extraLore).slice(0, 5)) {
        if (!x || !str(x.content).trim()) continue
        const created = this.normalizeLore(w, {
          title: str(x.title).trim() || 'AI 补充条款', category: LORE_CATEGORIES.includes(x.category) ? x.category : '规则',
          content: str(x.content), regionId: baseRegion, mapVisible: x.mapVisible === true,
          linkedInspirationIds: conflict ? uniq([conflict.aId, conflict.bId].filter(Boolean)) : [],
        }, null)
        w.lore.push(created); extraIds.push(created.id); extraTitles.push(created.title)
      }
      if (extraIds.length) {
        const rec = arr(w.resolutions).find((r) => r.key === conflictKey)
        if (rec) { rec.extraLoreIds = extraIds; rec.extraLoreTitles = extraTitles; rec.planTitle = rec.planTitle || result.planTitle }
      }
      return { ...result, extraLoreIds: extraIds, extraLoreTitles: extraTitles }
    }, '应用圆场方案')
  }
  exportMarkdown({ worldId } = {}) {
    const w = requireWorld(this.store.state, worldId); const markdown = exportMarkdown(w)
    return { markdown, filename: `${str(w.title).replace(/[\\/:*?"<>|\s]+/g, '_') || 'world'}-世界观设定.md` }
  }

  /* ------------------------------- LLM helper -------------------------------- */

  async callLlm({ onText, chosen, reasoningEffort, system, messages, maxTokens = 3200, temperature = 0.85, signal }) {
    const llm = this.getLlm?.()
    if (!llm || typeof llm.stream !== 'function') throw new Error('当前环境没有可用的模型服务，无法直接生成。你可以复制提示词到对话里让助手代写。')
    const selection = chosen || this.getDefaultModel?.() || {}
    const provider = selection.provider || 'deepseek-official'; const model = selection.model || 'deepseek-flash'
    let raw = ''; let finish = null;let reasonOnly=false,usage
    try {
      const stream = llm.stream({ provider, model, system, messages, maxTokens, temperature, signal, ...(reasoningEffort?{reasoningEffort}:{}) })
      for await (const chunk of stream) {
        if (!chunk) continue
        if (chunk.type === 'text-delta') { if(signal?.aborted)throw Error('已停止');raw += chunk.text || '';onText?.(chunk.text||'',provider,model) }
        else if(chunk.type==='reasoning-delta')reasonOnly=true
        else if (chunk.type === 'finish') {finish = chunk.reason;usage=chunk.usage||finish?.usage}
        else if (chunk.type === 'error') throw new Error(chunk.error?.message || chunk.failure?.message || '模型返回错误')
      }
    } catch (err) {
      if (signal?.aborted) throw new Error('生成已取消。')
      throw new Error(`模型调用失败：${err?.message || err}`)
    }
    if (finish && finish.kind === 'error') throw new Error(`模型调用失败：${finish.failure?.message || '未知错误'}`)
    if(finish?.kind==='aborted')throw Error(finish.failure?.message||'模型请求中止')
    if(['max-tokens','length'].includes(finish?.kind))throw Error(model+' · '+(raw.trim()?'达到单次输出上限，已返回部分正文':reasonOnly?'推理用尽本次额度，未生成正文，可试快速模式':'达到单次输出上限，未收到正文')+'。可调整 Token 上限或缩短任务')
    if (!raw.trim()) throw Error(model+' · '+(reasonOnly?'仅收到推理，没有正文，请尝试快速模式':'未收到文字 · '+(finish?.kind||'流已断开')+'，请在共创助手检查连接'))
    return { raw, provider, model, usage }
  }

  async generate(args = {}, signal) {
    const w = requireWorld(this.store.state, args.worldId)
    const prompt = buildGenerationPrompt(w, args)
    if (args.dryRun) return { mode: args.mode || 'world', prompt: prompt.prompt, system: prompt.system, user: prompt.user }
    const mode = args.mode || 'world'
    const { raw, provider, model } = await this.callLlm({
      system: prompt.system, messages: [{ role: 'user', content: [{ type: 'text', text: prompt.user }] }],
      maxTokens: mode === 'reconcile' ? 1400 : 6000, temperature: 0.85, signal,
    })
    const normalized = normalizeGeneration(w, mode, raw, args)
    normalized.provider = provider; normalized.model = model
    return normalized
  }

  adoptGeneration({ worldId, mode = 'world', draft = {}, affectsWorld = false, inspirationIds = [], direction = '', targetSeriesId = null } = {}) {
    const willAppend = mode === 'story' && !!targetSeriesId && !!requireWorld(this.store.state, worldId).series.some((s) => s.id === targetSeriesId)
    return this.mutate((state) => {
      const w = requireWorld(state, worldId)
      const loreIds = []; const characterIds = []; let seriesId = null; const chapterIds = []
      const addLore = (lore, extra = {}) => {
        if (!lore || (!str(lore.content).trim() && !str(lore.title).trim())) return
        const created = this.normalizeLore(w, {
          title: lore.title || '未命名设定', category: LORE_CATEGORIES.includes(lore.category) ? lore.category : '其他', content: str(lore.content),
          regionId: idExists(w.regions, lore.regionId) ? lore.regionId : null, mapVisible: lore.mapVisible === true,
          linkedInspirationIds: cleanLinked(w, inspirationIds), ...extra,
        }, null)
        w.lore.push(created); loreIds.push(created.id)
      }
      if (mode === 'story') {
        const chaptersDraft = arr(draft.chapters)
        let series = targetSeriesId ? w.series.find((s) => s.id === targetSeriesId) : null
        if (!series) {
          const allCoords = chaptersDraft.flatMap((c) => [numOrNull(c.time?.from), numOrNull(c.time?.to)]).filter((x) => x !== null)
          const timeline = { unit: str(draft.timeline?.unit) || w.time?.unit || '年', gap: Math.max(0.01, num(draft.timeline?.gap, 1)), start: numOrNull(draft.timeline?.start) ?? (allCoords.length ? Math.min(...allCoords) : num(w.time?.now, 0)), note: str(draft.timeline?.note) }
          series = this.normalizeSeries(w, {
            title: str(draft.title).trim() || str(direction).slice(0, 24) || '生成的系列', kind: SERIES_KINDS[draft.kind] ? draft.kind : 'main',
            povCharacterId: idExists(w.characters, draft.povCharacterId) ? draft.povCharacterId : null, description: str(draft.description),
            affectsWorld: !!affectsWorld || draft.affectsWorld === true, timeline, order: w.series.length,
          }, null)
          w.series.push(series)
        }
        seriesId = series.id
        const existingChapters = w.chapters.filter((c) => c.seriesId === series.id)
        const nextOrder = existingChapters.reduce((m, c) => Math.max(m, Number(c.order) || 0), -1) + 1
        chaptersDraft.forEach((cd, i) => {
          const events = arr(cd.events)
          const chapter = this.normalizeChapter(w, {
            seriesId: series.id, order: nextOrder + i, title: str(cd.title) || `第 ${nextOrder + i + 1} 章`, content: str(cd.content), summary: str(cd.summary || ''),
            povCharacterId: idExists(w.characters, cd.povCharacterId) ? cd.povCharacterId : null,
            regionId: idExists(w.regions, cd.regionId) ? cd.regionId : null, layerId: '',
            linkedInspirationIds: cleanLinked(w, inspirationIds), characterIds: arr(cd.characterIds).filter((id) => idExists(w.characters, id)),
            time: cd.time || {}, worldAt: cd.worldAt ?? null,
          }, null)
          w.chapters.push(chapter); chapterIds.push(chapter.id)
          for (const ev of events) {
            const created = this.normalizeEvent(w, {
              seriesId: series.id, chapterId: chapter.id, title: str(ev.title) || '未命名事件', at: num(ev.at, num(w.time?.now, 0)), end: numOrNull(ev.end),
              regionId: idExists(w.regions, ev.regionId) ? ev.regionId : null, participantIds: arr(ev.participantIds), summary: str(ev.summary), effects: arr(ev.effects),
            }, null)
            w.events.push(created)
          }
        })
        for (const l of arr(draft.loreEntries)) addLore(l)
      } else {
        const mainContent = str(draft.content).trim()
        if (mainContent || str(draft.title).trim()) addLore({ title: str(draft.title).trim() || '生成的世界观草案', category: '总纲', content: mainContent || str(draft.logline), regionId: null, mapVisible: false })
        for (const l of arr(draft.loreEntries)) addLore(l)
        for (const c of arr(draft.characters)) {
          if (!c || !str(c.name).trim() || w.characters.some((x) => x.name === str(c.name).trim())) continue
          const created = this.normalizeCharacter(w, { name: c.name, title: str(c.title), faction: str(c.faction), alignment: ALIGNMENTS.includes(c.alignment) ? c.alignment : '绝对中立', regionId: idExists(w.regions, c.regionId) ? c.regionId : null, notes: str(c.notes), linkedInspirationIds: cleanLinked(w, inspirationIds) }, null)
          w.characters.push(created); characterIds.push(created.id)
        }
      }
      return { seriesId, chapterIds, loreIds, characterIds, worldId: w.id }
    }, mode === 'story' ? (willAppend ? '采纳 AI 章节草案' : '采纳 AI 故事草案') : '采纳 AI 世界观草案')
  }

  /* ------------------------------ AI studio --------------------------------- */

  threadSummary(t) {
    const last = t.messages[t.messages.length - 1]
    return { id: t.id, worldId: t.worldId, mode: t.mode, title: t.title, conflictKey: t.conflictKey || null, messageCount: t.messages.length, createdAt: t.createdAt, updatedAt: t.updatedAt, lastMessage: last ? snippet(last.content, 60) : '' }
  }
  listThreads({ worldId, mode } = {}) {
    return { threads: this.threads.filter((t) => (!worldId || t.worldId === worldId) && (!mode || t.mode === mode)).sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt))).slice(0, 40).map((t) => this.threadSummary(t)) }
  }
  getThread({ threadId } = {}) {
    const t = this.threads.find((x) => x.id === threadId); if (!t) throw new Error('找不到这个 AI 对话。')
    return { thread: structuredClone(t) }
  }
  deleteThread({ threadId } = {}) {
    if (!this.threads.some((x) => x.id === threadId)) throw new Error('找不到这个 AI 对话。')
    this.threads = this.threads.filter((x) => x.id !== threadId); this.persistThreads(); return { deleted: threadId }
  }

  async aiChat(args = {}, signal) {
    const world = requireWorld(this.store.state, args.worldId)
    const mode = ['story', 'world', 'reconcile'].includes(args.mode) ? args.mode : 'story'
    const message = str(args.message).trim()
    if (!message) throw new Error('先输入你想说的话。')
    if (mode === 'reconcile' && !buildReconcilePlans(world, args.conflictKey, '')) throw new Error('找不到要讨论的冲突。')
    let thread = args.threadId ? this.threads.find((t) => t.id === args.threadId) : null
    if (thread && thread.worldId !== world.id) throw new Error('这个对话属于另一个世界。')
    if (thread && thread.mode !== mode) throw new Error('对话模式不匹配，请新建对话。')
    const context = {
      mode, conflictKey: mode === 'reconcile' ? str(args.conflictKey) : null,
      inspirationIds: cleanLinked(world, args.inspirationIds || thread?.inspirationIds || []),
      affectsWorld: args.affectsWorld !== undefined ? !!args.affectsWorld : !!thread?.affectsWorld,
      direction: args.direction !== undefined ? str(args.direction) : str(thread?.direction),
      targetSeriesId: idExists(world.series, args.targetSeriesId || thread?.targetSeriesId) ? (args.targetSeriesId || thread?.targetSeriesId) : null,
      chapterId: idExists(world.chapters, args.chapterId || thread?.chapterId) ? (args.chapterId || thread?.chapterId) : null,
    }
    const system = buildAiChatSystem(world, context)
    const prior = (thread?.messages || []).slice(-40).map((m) => ({ role: m.role === 'assistant' ? 'assistant' : 'user', content: [{ type: 'text', text: m.content }] }))
    const messages = [...prior, { role: 'user', content: [{ type: 'text', text: message }] }]
    const { raw, provider, model } = await this.callLlm({ system, messages, maxTokens: 2600, temperature: 0.85, signal })
    const now = nowIso()
    if (!thread) {
      thread = { id: uid('thread'), worldId: world.id, mode, title: snippet(message.replace(/\s+/g, ' '), 28) || '新对话', conflictKey: context.conflictKey, inspirationIds: context.inspirationIds, affectsWorld: context.affectsWorld, direction: context.direction, targetSeriesId: context.targetSeriesId, chapterId: context.chapterId, messages: [], createdAt: now, updatedAt: now }
      this.threads.unshift(thread)
    } else {
      thread.inspirationIds = context.inspirationIds; thread.affectsWorld = context.affectsWorld; thread.direction = context.direction; thread.targetSeriesId = context.targetSeriesId; thread.chapterId = context.chapterId
      if (mode === 'reconcile') thread.conflictKey = context.conflictKey
    }
    thread.messages.push({ role: 'user', content: message, at: now })
    thread.messages.push({ role: 'assistant', content: raw.trim(), at: nowIso(), provider, model })
    thread.updatedAt = nowIso()
    this.persistThreads()
    return { threadId: thread.id, reply: raw.trim(), thread: structuredClone(thread), threads: this.listThreads({ worldId: world.id, mode }).threads }
  }

  async aiFinalize(args = {}, signal) {
    const world = requireWorld(this.store.state, args.worldId)
    const mode = ['story', 'world', 'reconcile'].includes(args.mode) ? args.mode : 'story'
    const thread = args.threadId ? this.threads.find((t) => t.id === args.threadId) : null
    const messages = thread ? thread.messages : []
    const context = {
      mode, conflictKey: mode === 'reconcile' ? str(args.conflictKey || thread?.conflictKey) : undefined,
      inspirationIds: cleanLinked(world, args.inspirationIds || thread?.inspirationIds || []),
      affectsWorld: args.affectsWorld !== undefined ? !!args.affectsWorld : !!thread?.affectsWorld,
      direction: args.direction !== undefined ? str(args.direction) : str(thread?.direction),
      targetSeriesId: idExists(world.series, args.targetSeriesId || thread?.targetSeriesId) ? (args.targetSeriesId || thread?.targetSeriesId) : null,
      chapterId: idExists(world.chapters, args.chapterId || thread?.chapterId) ? (args.chapterId || thread?.chapterId) : null,
    }
    if (mode === 'reconcile') {
      const prompt = buildReconcileFinalizePrompt(world, context, messages)
      if (!prompt) throw new Error('找不到要落实的冲突。')
      const { raw, provider, model } = await this.callLlm({ system: prompt.system, messages: [{ role: 'user', content: [{ type: 'text', text: prompt.user }] }], maxTokens: 2000, temperature: 0.45, signal })
      const result = normalizeReconcileFinalize(world, context.conflictKey, raw)
      result.provider = provider; result.model = model; result.threadId = thread?.id || null
      return result
    }
    const prompt = messages.length ? buildAiFinalizePrompt(world, context, messages) : buildGenerationPrompt(world, context)
    const { raw, provider, model } = await this.callLlm({ system: prompt.system, messages: [{ role: 'user', content: [{ type: 'text', text: prompt.user }] }], maxTokens: 6000, temperature: 0.75, signal })
    const normalized = normalizeGeneration(world, mode, raw, context)
    normalized.provider = provider; normalized.model = model; normalized.threadId = thread?.id || null
    return normalized
  }

  /* ----------------------- style refs & chapter review ---------------------- */

  saveStyleRef({ worldId, item = {} } = {}) {
    return this.mutate((state) => {
      const w = requireWorld(state, worldId)
      const existing = item.id ? arr(w.styleRefs).find((s) => s.id === item.id) : null
      const sourceText = str(item.sourceText !== undefined ? item.sourceText : existing?.sourceText).trim()
      if (!sourceText) throw new Error('先粘贴一段参考文本（建议 200–2000 字），才能提取文风指纹。')
      if (sourceText.length > 20000) throw new Error('参考文本太长了（最多 20000 字）；请只粘贴最能代表写法的片段。')
      const analysis = analyzeStyleText(sourceText)
      const next = {
        id: existing?.id || uid('style'), name: str(item.name !== undefined ? item.name : existing?.name).trim() || '文风参考',
        sourceText, fingerprint: analysis.fingerprint, summary: analysis.summary, excerpt: analysis.excerpt, guide: analysis.guide,
        createdAt: existing?.createdAt || nowIso(), updatedAt: nowIso(),
      }
      if (existing) { w.styleRefs = arr(w.styleRefs).map((s) => (s.id === existing.id ? next : s)) }
      else { if (arr(w.styleRefs).length >= 12) throw new Error('文风参考最多保留 12 份。'); w.styleRefs = [...arr(w.styleRefs), next] }
      return { item: next }
    }, item.id ? '编辑文风参考' : '保存文风参考')
  }

  deleteStyleRef({ worldId, id } = {}) {
    return this.mutate((state) => {
      const w = requireWorld(state, worldId)
      w.styleRefs = arr(w.styleRefs).filter((s) => s.id !== id)
      for (const s of w.series) if (s.styleRefId === id) s.styleRefId = null
      return { deleted: id }
    }, '删除文风参考')
  }
  _cleanIconSvg(svg) {
    return str(svg).replace(/<\s*(script|foreignObject|iframe|object|embed)[\s\S]*?<\s*\/\s*\1\s*>/gi, '')
      .replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '').replace(/javascript:/gi, '')
  }
  saveCustomIcon({ worldId, item = {} } = {}) {
    return this.mutate((state) => {
      const w = requireWorld(state, worldId)
      const existing = item.id ? arr(w.customIcons).find((c) => c.id === item.id) : null
      const name = str(item.name !== undefined ? item.name : existing?.name).trim()
      if (!name) throw new Error('给自定义图标起一个名字。')
      let svg = item.svg !== undefined ? this._cleanIconSvg(item.svg).trim() : (existing?.svg || '')
      if (svg && !/<svg[\s>]/i.test(svg)) throw new Error('SVG 内容缺少 <svg> 根元素。')
      if (svg.length > 60000) throw new Error('SVG 太大了（最多 60KB）；请压缩后再导入。')
      let dataUrl = item.dataUrl !== undefined ? str(item.dataUrl) : (existing?.dataUrl || '')
      if (dataUrl) {
        if (!/^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$/i.test(dataUrl)) throw new Error('位图图标只接受 data:image/png/jpeg/webp/gif;base64 格式。')
        if (dataUrl.length > 300000) throw new Error('图标图片太大了（约 220KB 上限）；请缩到 48–64px 再导入。')
      }
      if (!svg && !dataUrl) throw new Error('请选择 SVG 或 PNG/JPG 图标文件。')
      const keywords = item.keywords !== undefined ? cleanStrings(item.keywords) : arr(existing?.keywords)
      const groups = item.groups !== undefined ? cleanStrings(item.groups) : (existing?.groups || ['content'])
      const now = nowIso()
      const next = {
        id: existing?.id || uid('icon'), name: name.slice(0, 40), keywords: keywords.slice(0, 20), groups: groups.length ? groups.slice(0, 6) : ['content'],
        svg, dataUrl, accent: str(item.accent || existing?.accent || '#8a95a8') || '#8a95a8', createdAt: existing?.createdAt || now, updatedAt: now,
      }
      if (existing) w.customIcons = arr(w.customIcons).map((c) => (c.id === existing.id ? next : c))
      else { if (arr(w.customIcons).length >= 80) throw new Error('自定义图标最多保留 80 个。'); w.customIcons = [...arr(w.customIcons), next] }
      return { item: next }
    }, item.id ? '编辑自定义图标' : '导入自定义图标')
  }
  deleteCustomIcon({ worldId, id } = {}) {
    return this.mutate((state) => {
      const w = requireWorld(state, worldId)
      w.customIcons = arr(w.customIcons).filter((c) => c.id !== id)
      for (const r of w.regions) if (r.icon === id) r.icon = ''
      for (const l of w.lore) if (l.icon === id) l.icon = ''
      for (const l of w.layers) if (l.icon === id) l.icon = ''
      for (const i of w.inspirations) if (i.icon === id) i.icon = ''
      for (const e of w.events) if (e.icon === id) e.icon = ''
      for (const s of w.series) if (s.icon === id) s.icon = ''
      for (const c of w.chapters) if (c.icon === id) c.icon = ''
      for (const c of w.characters) if (c.accessory === id) c.accessory = ''
      return { deleted: id }
    }, '删除自定义图标')
  }

  async _reviewChapterPass(world, chapter, content, signal) {
    const prompt = buildChapterReviewPrompt(world, { ...chapter, content }, { content })
    const { raw, provider, model } = await this.callLlm({ system: prompt.system, messages: [{ role: 'user', content: [{ type: 'text', text: prompt.user }] }], maxTokens: 3600, temperature: 0.25, signal })
    const normalized = normalizeChapterReview(raw, content)
    return { ...normalized, provider, model }
  }
  async _reviseChapterPass(world, chapter, content, observations, instruction, signal) {
    const prompt = buildChapterRevisionPrompt(world, { ...chapter, content }, observations, { instruction: str(instruction) })
    const { raw, provider, model } = await this.callLlm({ system: prompt.system, messages: [{ role: 'user', content: [{ type: 'text', text: prompt.user }] }], maxTokens: 6000, temperature: 0.3, signal })
    const normalized = normalizeChapterRevision(raw, content)
    return { ...normalized, provider, model }
  }
  async aiReviewChapter({ worldId, chapterId, content } = {}, signal) {
    const w = requireWorld(this.store.state, worldId)
    const ch = arr(w.chapters).find((c) => c.id === chapterId)
    if (!ch) throw new Error('找不到要审稿的章节。')
    const target = content !== undefined ? str(content) : ch.content
    const review = await this._reviewChapterPass(w, ch, target, signal)
    const normalized = { parsed: review.parsed, summary: review.summary, score: review.score, passed: review.passed, observations: review.observations }
    const now = nowIso()
    const res = this.mutate((state) => {
      const w2 = requireWorld(state, worldId)
      const ch2 = arr(w2.chapters).find((c) => c.id === chapterId)
      if (!ch2) throw new Error('章节已不存在，审稿结果未保存。')
      ch2.observations = normalized.observations.map((o) => ({ ...o, at: now, source: o.source || 'ai' }))
      ch2.lastReview = { at: now, summary: normalized.summary, score: normalized.score, passed: normalized.passed, provider: review.provider, model: review.model, parsed: normalized.parsed, count: ch2.observations.length, dimensions: 37 }
      ch2.updatedAt = now
      return { chapterId, item: ch2 }
    }, '记录章节审稿意见')
    return { ...res, observations: normalized.observations, summary: normalized.summary, score: normalized.score, passed: normalized.passed, parsed: normalized.parsed, provider: review.provider, model: review.model }
  }

  async aiReviseChapter({ worldId, chapterId, observationIds = [], instruction = '' } = {}, signal) {
    const w = requireWorld(this.store.state, worldId)
    const ch = arr(w.chapters).find((c) => c.id === chapterId)
    if (!ch) throw new Error('找不到要修订的章节。')
    const selected = arr(ch.observations).filter((o) => arr(observationIds).includes(o.id))
    if (!selected.length) throw new Error('先勾选至少一条审稿观察，再让 AI 按所选问题修订。')
    if (!str(ch.content).trim()) throw new Error('章节正文为空，没有可以修订的内容。')
    const rev = await this._reviseChapterPass(w, ch, ch.content, selected, instruction, signal)
    return {
      chapterId, revisedContent: rev.revisedContent, changeSummary: rev.changeSummary, changedRegions: rev.changedRegions, fixedIssues: rev.fixedIssues || [], patches: rev.patches || [], unmatchedPatches: rev.unmatchedPatches || [], usedPatches: !!rev.usedPatches,
      resolvedObservationIds: selected.map((o) => o.id), provider: rev.provider, model: rev.model, parsed: rev.parsed,
    }
  }

  /** Automated evidence pipeline: review → revise all issues → re-review → up to N rounds. Never writes content itself. */
  async aiPipelineChapter({ worldId, chapterId, rounds = 2, instruction = '' } = {}, signal) {
    const w = requireWorld(this.store.state, worldId)
    const ch = arr(w.chapters).find((c) => c.id === chapterId)
    if (!ch) throw new Error('找不到要审稿修订的章节。')
    if (!str(ch.content).trim()) throw new Error('章节正文为空，先写正文再运行审稿修订流水线。')
    const maxRounds = Math.max(1, Math.min(4, Math.round(Number(rounds) || 2)))
    const first = await this._reviewChapterPass(w, ch, ch.content, signal)
    const now = nowIso()
    const saved = this.mutate((state) => {
      const w2 = requireWorld(state, worldId)
      const ch2 = arr(w2.chapters).find((c) => c.id === chapterId)
      if (!ch2) throw new Error('章节已不存在，审稿结果未保存。')
      ch2.observations = first.observations.map((o) => ({ ...o, at: now, source: o.source || 'ai' }))
      ch2.lastReview = { at: now, summary: first.summary, score: first.score, passed: first.passed, provider: first.provider, model: first.model, parsed: first.parsed, count: ch2.observations.length, dimensions: 37 }
      ch2.updatedAt = now
      return { chapterId, item: ch2 }
    }, '记录章节审稿意见')
    const baselineObservations = first.observations.map((o) => ({ ...o, at: now }))
    let issues = baselineObservations.filter((o) => o.severity === 'issue' && !o.unavailable)
    const baselineIssueIds = issues.map((o) => o.id)
    let current = ch.content
    let finalReview = first
    const roundResults = []
    let error = ''
    for (let r = 1; r <= maxRounds && issues.length; r += 1) {
      const before = current
      try {
        const rev = await this._reviseChapterPass(w, { ...ch, content: current }, current, issues, instruction, signal)
        current = rev.revisedContent
        const next = await this._reviewChapterPass(w, { ...ch, content: current }, current, signal)
        finalReview = next
        issues = next.observations.filter((o) => o.severity === 'issue' && !o.unavailable)
        roundResults.push({
          round: r, changed: current !== before,
          revision: { changeSummary: rev.changeSummary, changedRegions: rev.changedRegions, provider: rev.provider, model: rev.model, parsed: rev.parsed },
          review: { parsed: next.parsed, summary: next.summary, score: next.score, passed: next.passed, observations: next.observations },
          remainingIssues: issues.length,
        })
        if (!next.parsed || !issues.length) break
        if (current === before) break
      } catch (err) {
        error = err.message || String(err)
        roundResults.push({ round: r, error, changed: false, review: null })
        break
      }
    }
    return {
      ...saved,
      chapterId, baselineContent: ch.content, initialReview: { parsed: first.parsed, summary: first.summary, score: first.score, passed: first.passed, observations: baselineObservations },
      rounds: roundResults, finalContent: current, changed: current !== ch.content, finalSummary: finalReview.summary, finalScore: finalReview.score, finalPassed: finalReview.passed,
      finalObservations: finalReview.observations || [], unresolvedIssueCount: issues.length, baselineIssueIds, provider: first.provider, model: first.model, error, instruction: str(instruction),
    }
  }

  async aiGenerateBrief({ worldId, chapterId } = {}, signal) {
    const w = requireWorld(this.store.state, worldId)
    const ch = arr(w.chapters).find((c) => c.id === chapterId)
    if (!ch) throw new Error('找不到要生成写作指导的章节。')
    const prompt = buildChapterBriefPrompt(w, ch)
    const { raw, provider, model } = await this.callLlm({ system: prompt.system, messages: [{ role: 'user', content: [{ type: 'text', text: prompt.user }] }], maxTokens: 2200, temperature: 0.4, signal })
    const normalized = normalizeChapterBrief(raw)
    return { chapterId, ...normalized, provider, model }
  }

  async styleGenerateGuide({ worldId, styleRefId } = {}, signal) {
    const w = requireWorld(this.store.state, worldId)
    const ref = arr(w.styleRefs).find((s) => s.id === styleRefId)
    if (!ref) throw new Error('找不到文风参考。')
    const prompt = buildStyleGuidePrompt(w, ref)
    const { raw, provider, model } = await this.callLlm({ system: prompt.system, messages: [{ role: 'user', content: [{ type: 'text', text: prompt.user }] }], maxTokens: 3600, temperature: 0.35, signal })
    const normalized = normalizeStyleGuide(raw)
    const now = nowIso()
    const res = this.mutate((state) => {
      const w2 = requireWorld(state, worldId)
      const r2 = arr(w2.styleRefs).find((s) => s.id === styleRefId)
      if (!r2) throw new Error('文风参考已不存在。')
      r2.guide = normalized.guide; r2.guideSections = normalized.sections; r2.guideSummary = normalized.summary; r2.guideCautions = normalized.cautions
      r2.guideSource = 'ai'; r2.guideGeneratedAt = now; r2.guideProvider = provider; r2.guideModel = model
      if (normalized.summary) r2.aiSummary = normalized.summary
      r2.updatedAt = now
      return { item: r2 }
    }, '生成 AI 文风指南')
    return { ...res, ...normalized, provider, model, parsed: normalized.parsed }
  }

  applyChapterRevision({ worldId, chapterId, revisedContent = '', resolvedObservationIds = [], remainingObservations = [], changeSummary = '' } = {}) {
    return this.mutate((state) => {
      const w = requireWorld(state, worldId)
      const ch = arr(w.chapters).find((c) => c.id === chapterId)
      if (!ch) throw new Error('章节已不存在，修订无法应用。')
      if (!str(revisedContent).trim()) throw new Error('修订稿为空，不能替换正文。')
      ch.content = str(revisedContent)
      const now = nowIso()
      const done = new Set(arr(resolvedObservationIds))
      let nextObs = arr(ch.observations).map((o) => (done.has(o.id) ? { ...o, status: 'applied', resolvedAt: now } : o))
      if (arr(remainingObservations).length) {
        const seen = new Set(nextObs.map((o) => o.id))
        for (const o of arr(remainingObservations)) {
          if (!o || typeof o !== 'object' || seen.has(o.id)) continue
          nextObs.push({ ...o, status: o.status || 'open', at: o.at || now }); seen.add(o.id)
        }
      }
      ch.observations = nextObs
      ch.lastRevision = { at: now, changeSummary: str(changeSummary), resolvedObservationIds: [...done], remainingObservationCount: arr(remainingObservations).length }
      ch.updatedAt = now
      return { item: ch }
    }, '采纳 AI 章节修订')
  }

  /* ------------------------------- assets ---------------------------------- */

  saveAsset({ dataUrl, name = '' } = {}) {
    const m = /^data:image\/(png|jpeg|jpg|webp|gif);base64,([A-Za-z0-9+/=\s]+)$/.exec(str(dataUrl))
    if (!m) throw new Error('只支持 PNG / JPEG / WebP / GIF 图片。')
    const mime = m[1] === 'jpg' ? 'jpeg' : m[1]
    const buf = Buffer.from(m[2].replace(/\s+/g, ''), 'base64')
    if (buf.length > 8 * 1024 * 1024) throw new Error('图片超过 8MB，请压缩后再上传。')
    const assetId = `asset-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
    fs.mkdirSync(this.store.assetDir, { recursive: true })
    fs.writeFileSync(path.join(this.store.assetDir, `${assetId}.${mime === 'jpeg' ? 'jpg' : mime}`), buf)
    return { assetId, url: `/world-loom/asset/${assetId}` }
  }
  resolveAsset(assetId) {
    if (!/^asset-[a-z0-9-]+$/i.test(str(assetId))) return null
    const dir = this.store.assetDir; let files = []
    try { files = fs.readdirSync(dir) } catch { return null }
    const file = files.find((f) => f.startsWith(`${assetId}.`)); if (!file) return null
    const ext = file.split('.').pop().toLowerCase()
    const mime = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp', gif: 'image/gif' }[ext] || 'application/octet-stream'
    return { file: path.join(dir, file), mime }
  }

  /* ------------------------------ dispatch --------------------------------- */

  async handle(action, args = {}, options = {}) {
    switch (action) {
      case 'map.commit': return this.mapCommit(args)
      case 'map.scene.save': return this.saveStageScene(args)
      case 'map.extract': return this.mapSpatialExtract(args, options.signal)
      case 'state.get': return this.statePayload()
      case 'history.state': return this.historyState()
      case 'history.undo': return this.historyUndo()
      case 'history.redo': return this.historyRedo()
      case 'save.list': return this.saveList(args)
      case 'save.create': return this.saveCreate(args)
      case 'save.restore': return this.saveRestore(args)
      case 'save.delete': return this.saveDelete(args)
      case 'ideas.use': return useIdeas(this,args)
      case 'world.create': return this.createWorld(args)
      case 'world.update': return this.updateWorld(args)
      case 'world.cover.set': return this.setWorldCover(args)
      case 'world.delete': return this.deleteWorld(args)
      case 'world.setActive': return this.setActiveWorld(args)
      case 'world.import': return this.importWorld(args)
      case 'inspiration.organize': return this.organize(args)
      case 'inspiration.save': return this.saveInspiration(args)
      case 'inspiration.delete': return this.deleteInspiration(args)
      case 'inspiration.camouflagePreview': return this.previewCamouflage(args)
      case 'lore.save': return this.saveLore(args)
      case 'lore.delete': return this.deleteLore(args)
      case 'character.save': return this.saveCharacter(args)
      case 'character.delete': return this.deleteCharacter(args)
      case 'relation.save': return this.saveRelation(args)
      case 'relation.delete': return this.deleteRelation(args)
      case 'region.save': return this.saveRegion(args)
      case 'region.delete': return this.deleteRegion(args)
      case 'route.save': return this.saveRoute(args)
      case 'route.delete': return this.deleteRoute(args)
      case 'layer.save': return this.saveLayer(args)
      case 'layer.delete': return this.deleteLayer(args)
      case 'series.save': return this.saveSeries(args)
      case 'series.delete': return this.deleteSeries(args)
      case 'chapter.save': return this.saveChapter(args)
      case 'chapter.delete': return this.deleteChapter(args)
      case 'event.save': return this.saveEvent(args)
      case 'event.delete': return this.deleteEvent(args)
      case 'timeline.ack': return this.mutate(state=>{
        const ch=requireWorld(state,args.worldId).chapters.find(x=>x.id===args.chapterId)
        if(!ch?.timelineReview?.length||!ch.timelineRevision||ch.timelineRevision!==args.revision)throw Error('事件已有更新，请刷新后重新核对')
        ch.timelineReview=[];ch.timelineRevision=uid('tl')
      },'确认时间线复核')
      case 'event.reorder': return this.reorderEvents(args)
      case 'analyze': return this.analyze(args)
      case 'conflict.ignore': return this.conflictIgnore(args)
      case 'conflict.disposition': return this.setConflictDisposition(args)
      case 'reconcile.plan': return this.reconcilePlan(args)
      case 'reconcile.apply': return this.reconcileApply(args)
      case 'generate.prompt': return this.generate({ ...args, dryRun: true })
      case 'generate': return this.generate(args, options.signal)
      case 'generation.adopt': return this.adoptGeneration(args)
      case 'ai.threads.list': return this.listThreads(args)
      case 'ai.thread.get': return this.getThread(args)
      case 'ai.thread.delete': return this.deleteThread(args)
      case 'ai.chat': return this.aiChat(args, options.signal)
      case 'ai.finalize': return this.aiFinalize(args, options.signal)
      case 'ai.reviewChapter': return this.aiReviewChapter(args, options.signal)
      case 'ai.reviseChapter': return this.aiReviseChapter(args, options.signal)
      case 'ai.pipelineChapter': return this.aiPipelineChapter(args, options.signal)
      case 'ai.generateBrief': return this.aiGenerateBrief(args, options.signal)
      case 'chapter.applyRevision': return this.applyChapterRevision(args)
      case 'style.save': return this.saveStyleRef(args)
      case 'style.delete': return this.deleteStyleRef(args)
      case 'style.generateGuide': return this.styleGenerateGuide(args, options.signal)
      case 'icon.save': return this.saveCustomIcon(args)
      case 'icon.delete': return this.deleteCustomIcon(args)
      case 'export.markdown': return this.exportMarkdown(args)
      case 'asset.upload': return this.saveAsset(args)
      default: throw new Error(`未知操作：${action}`)
    }
  }
}

function world_lookup_region(world, conflict) {
  const ids = [conflict.aId, conflict.bId].filter(Boolean)
  for (const id of ids) { const insp = world.inspirations.find((i) => i.id === id); if (insp?.regionId) return insp.regionId }
  return null
}

export { requireWorld, normalizeEffectInput, cleanLinked, cleanTime, idExists, defaultRegionColor }
