import { APP_NAME, DEFAULT_LAYER_ID, SCHEMA_VERSION, VERSION } from './constants.js'

export const nowIso = () => new Date().toISOString()
export const uid = (prefix) => `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`

export function defaultHighConcept() {
  return { statement: '', normal: '', twist: '', theme: '', stance: '', advice: '', exceptions: [] }
}

export function defaultMethod() {
  return {
    purpose: '', what: '', why: '', potential: '',
    strangenessMethod: '虚构世界', weirdness: '', whatIf: '',
    coreLocation: '', boundary: '', landmarks: '', infrastructure: '',
    factions: '', mainConflict: '', removeTest: '',
    flora: '', fauna: '', language: '', culture: '',
    act1: '', act2: '', act3: '',
    beats: ['', '', '', '', '', '', ''], noExpand: '',
  }
}

export function createDefaultLayer(patch = {}) {
  return {
    id: '', name: '', kind: 'custom', color: '#8796a8', scopeRegionId: null, notes: '', builtin: false, icon: '',
    ...patch,
  }
}

export function surfaceLayer() {
  return createDefaultLayer({ id: DEFAULT_LAYER_ID, name: '地表', kind: 'ground', color: '#5b83c9', notes: '默认空间层级：所有未指定层级的区域、灵感、设定、章节都在这里。', builtin: true })
}

export function createEmptyWorld({ title = '未命名世界', subtitle = '', isSample = false } = {}) {
  const t = nowIso()
  return {
    id: uid('world'), schemaVersion: SCHEMA_VERSION, title, subtitle, coverAssetId: '', isSample, createdAt: t, updatedAt: t,
    highConcept: defaultHighConcept(),
    method: defaultMethod(),
    time: { unit: '年', min: 0, max: 100, now: 50 },
    map: { seed: Math.floor(Math.random() * 9000) + 1000, style: 'isles' },
    layers: [surfaceLayer()],
    regions: [], routes: [], inspirations: [], series: [], chapters: [], lore: [], characters: [], relations: [], events: [],
    resolutions: [], ignored: [],
    styleRefs: [], customIcons: [],
  }
}

export function createDefaultInspiration() {
  return {
    id: '', title: '', text: '', processedText: '', type: '概念', scope: 'auto', status: 'inbox',
    source: { kind: 'original', ref: '' }, imageAssetId: '', regionId: null, layerId: '', x: null, y: null,
    icon: '',
    time: { from: null, to: null }, anchor: false, weight: 50, tags: [],
    camouflage: { names: false, places: false, concepts: false, description: false, transposition: false, recombination: false, maskMap: '' },
    links: [], alignment: null, reconcileNotes: [], createdAt: '', updatedAt: '',
  }
}

export function createDefaultSeries() {
  return {
    id: '', title: '', kind: 'main', povCharacterId: null, description: '', color: '#3b6ea5', order: 0,
    affectsWorld: false, timeline: { unit: '年', gap: 1, start: 0, note: '' }, continuityNotes: [], styleRefId: null, icon: '',
    createdAt: '', updatedAt: '',
  }
}

export function createDefaultChapter() {
  return {
    id: '', seriesId: '', order: 0, title: '', content: '', summary: '', povCharacterId: null,
    regionId: null, layerId: '', linkedInspirationIds: [], characterIds: [],
    time: { label: '', from: null, to: null, reliability: 'approx', note: '' },
    worldAt: null, continuityNotes: [], brief: '', observations: [], lastReview: null, icon: '', createdAt: '', updatedAt: '',
  }
}

export function createDefaultLore() {
  return {
    id: '', title: '', category: '规则', content: '', regionId: null, linkedInspirationIds: [],
    time: { from: null, to: null }, mapVisible: false, layerId: '', icon: '', reconcileNotes: [], createdAt: '', updatedAt: '',
  }
}

export function createDefaultCharacter() {
  return { id: '', name: '', alias: '', title: '', faction: '', alignment: '绝对中立', regionId: null, birth: null, lifeStatus: 'alive', tags: [], notes: '', linkedInspirationIds: [], accessory: '', createdAt: '', updatedAt: '' }
}

export function createDefaultRelation() {
  return { id: '', from: '', to: '', kind: 'ally', label: '', notes: '' }
}

export function createDefaultRegion() {
  return {
    id: '', name: '', kind: 'city', natureType: 'forest', parentId: null, overlay: false,
    layerId: DEFAULT_LAYER_ID, icon: '', x: 800, y: 500, rx: 100, ry: 70, color: '', notes: '', createdAt: '', updatedAt: '',
  }
}

export function createDefaultRoute() {
  return { id: '', name: '', fromRegionId: '', toRegionId: '', kind: 'road', condition: '', notes: '', color: '', createdAt: '', updatedAt: '' }
}

export function createDefaultEvent() {
  return { id: '', seriesId: null, chapterId: null, title: '', at: 0, end: null, seq: 0, regionId: null, participantIds: [], summary: '', effects: [], icon: '', createdAt: '', updatedAt: '' }
}

export function createEmptyState() {
  return { schemaVersion: SCHEMA_VERSION, meta: { app: APP_NAME, version: VERSION, createdAt: nowIso(), updatedAt: nowIso() }, activeWorldId: null, worlds: [] }
}
