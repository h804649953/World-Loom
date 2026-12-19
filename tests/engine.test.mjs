import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { EventEmitter } from 'node:events'

import {
  analyzeWorld, applyReconcile, buildReconcilePlans, camouflagePreview, computeState,
  effectiveChapterTimes, exportMarkdown, getSeriesTimeline, getTimeRange, isInspirationActive, evaluateHealth,
} from '../src/engine.js'
import { WorldLoomCore } from '../src/core.js'
import { createSampleWorld } from '../src/sample.js'
import { createEmptyWorld, createDefaultInspiration, createDefaultCharacter, createDefaultRegion } from '../src/factories.js'
import { buildGenerationPrompt, normalizeGeneration, describeWorld, parseJsonLoose, normalizeReconcileFinalize, buildReconcileFinalizePrompt, normalizeChapterRevision } from '../src/prompts.js'
import { createApiHandler, createAssetHandler } from '../src/routes.js'

const clone = (x) => structuredClone(x)
const tempDir = () => mkdtempSync(path.join(os.tmpdir(), 'wl-core-'))
const sampleFresh = () => createSampleWorld()

test('sample world analysis: structure, tiers, conflicts, health, triage', () => {
  const w = sampleFresh()
  const a = analyzeWorld(w)
  assert.equal(w.inspirations.length, 17)
  assert.equal(w.series.length, 1)
  assert.equal(w.chapters.length, 2)
  assert.equal(w.lore.length, 5)
  assert.equal(w.layers.length, 2)
  assert.equal(w.routes.length, 1)
  assert.equal(w.regions.length, 13)
  assert.equal(a.ranking['insp-01'].tier, 'core')
  assert.equal(a.ranking['insp-02'].tier, 'core')
  assert.equal(a.ranking['insp-03'].tier, 'core')
  assert.ok(a.ranking['insp-01'].reasons.some((r) => r.includes('主灵感锚点')))
  assert.ok(a.ranking['insp-03'].reasons.some((r) => r.includes('章节')))
  assert.ok(a.conflicts.some((c) => c.key === 'pair:insp-04:insp-05' && c.source === 'explicit'))
  assert.ok(a.conflicts.some((c) => c.key === 'pair:insp-15:insp-16' && c.source === 'explicit'))
  assert.ok(a.conflicts.some((c) => c.key === 'hc:insp-17' && c.source === 'flag'))
  assert.equal(a.health.passed, 11)
  assert.equal(a.health.total, 12)
  assert.equal(a.health.items.find((i) => i.id === 'details').pass, false)
  assert.equal(a.ranking['insp-09'].effectiveScope, 'story')
  assert.equal(a.ranking['insp-01'].effectiveScope, 'world')
  assert.equal(a.health.tips.unplaced, 0)
})

test('anchoring an inspiration raises its tier; unanchoring lowers it', () => {
  const w = sampleFresh()
  const before = analyzeWorld(w).ranking['insp-06'].tier
  w.inspirations.find((i) => i.id === 'insp-06').anchor = true
  const after = analyzeWorld(w).ranking['insp-06'].tier
  assert.notEqual(after, 'accent')
  w.inspirations.find((i) => i.id === 'insp-06').anchor = false
  assert.equal(analyzeWorld(w).ranking['insp-06'].tier, before)
})

test('high-concept negation keyword detects possible violation; explicit alignment overrides', () => {
  const w = createEmptyWorld({ title: '测试世界' })
  w.highConcept.statement = '一座没有魔法的海港，却靠记忆维持灯火。'
  w.inspirations.push(
    { ...createDefaultInspiration(), id: 'i1', title: '魔法学院', text: '城里有一座教授魔法的学院。', type: '概念' },
    { ...createDefaultInspiration(), id: 'i2', title: '蒸汽港口', text: '这里用蒸汽机驱动灯塔，没有魔法。', type: '概念' },
  )
  let a = analyzeWorld(w)
  assert.ok(a.conflicts.some((c) => c.key === 'hc:i1' && c.source === 'keyword'))
  assert.ok(!a.conflicts.some((c) => c.key === 'hc:i2'))
  w.inspirations[0].alignment = 'support'
  assert.ok(!analyzeWorld(w).conflicts.some((c) => c.key === 'hc:i1'))
  w.inspirations[0].alignment = 'neutral'
  assert.ok(!analyzeWorld(w).conflicts.some((c) => c.key === 'hc:i1'))
  w.inspirations[0].alignment = null
  assert.ok(analyzeWorld(w).conflicts.some((c) => c.key === 'hc:i1' && c.source === 'keyword'))
})

test('keyword lexicon finds opposite claims between two inspirations', () => {
  const w = createEmptyWorld({ title: '测试世界' })
  w.inspirations.push(
    { ...createDefaultInspiration(), id: 'a', title: '死者可以复活', text: '在这个世界，死者可以复活，只要有人记得他的脸。', type: '规则' },
    { ...createDefaultInspiration(), id: 'b', title: '死亡不可逆', text: '死亡不可逆，没有人能复活。', type: '规则' },
    { ...createDefaultInspiration(), id: 'c', title: '无关', text: '海边的灯塔在夜里发光。', type: '地点' },
  )
  const a = analyzeWorld(w)
  assert.ok(a.conflicts.some((c) => c.key === 'pair:a:b' && c.source === 'keyword' && c.evidence.term === '死者能否复生'))
  assert.ok(!a.conflicts.some((c) => c.key.includes(':c')))
})

test('draft items do not participate in conflicts; ignoring/reopening works', () => {
  const w = sampleFresh()
  w.inspirations.find((i) => i.id === 'insp-05').status = 'draft'
  assert.ok(!analyzeWorld(w).conflicts.some((c) => c.key === 'pair:insp-04:insp-05'))
  w.inspirations.find((i) => i.id === 'insp-05').status = 'inbox'
  w.ignored = ['pair:insp-15:insp-16']
  assert.equal(analyzeWorld(w).conflicts.find((c) => c.key === 'pair:insp-15:insp-16').ignored, true)
})

test('state machine folds events over time: birth, death, revival, movement, relations, region control', () => {
  const w = sampleFresh()
  const s0 = computeState(w, 0)
  assert.equal(s0.characters['char-heng'].born, false)
  assert.equal(s0.characters['char-shen'].born, true)
  assert.equal(computeState(w, 3).characters['char-shen'].born, true)
  assert.equal(s0.relations.some((r) => r.from === 'char-heng' || r.to === 'char-heng'), false)
  assert.equal(Object.keys(s0.regionStates).length, 0)

  // Same-year events are ordered by seq; event-mode cursor applies a prefix of the year bucket.
  assert.deepEqual(w.events.filter((e) => e.at === 20).map((e) => e.seq), [0, 1, 2, 3])
  const sAfter2 = computeState(w, 20, { eventCut: { bucket: 20, seqLimit: 1 } })
  assert.equal(sAfter2.characters['char-heng'].regionId, 'reg-lighthouse')
  assert.ok(sAfter2.characters['char-heng'].tags.includes('代守人'))
  assert.equal(sAfter2.characters['char-heng'].lifeStatus, 'alive')
  assert.equal(sAfter2.regionStates['reg-yanxi'].control, '灯火管制')
  assert.equal(sAfter2.events.find((e) => e.id === 'evt-2').status, 'active')
  assert.equal(sAfter2.events.find((e) => e.id === 'evt-3').status, 'future')

  const sAfter3 = computeState(w, 20, { eventCut: { bucket: 20, seqLimit: 2 } })
  assert.equal(sAfter3.characters['char-heng'].lifeStatus, 'dead')
  assert.equal(sAfter3.characters['char-heng'].ageAtDeath, 12)
  assert.equal(sAfter3.characters['char-heng'].regionId, 'reg-lighthouse')
  assert.ok(sAfter3.relations.some((r) => r.from === 'char-shen' && r.to === 'char-bai' && r.kind === 'rival' && r.label === '互相责怪'))
  assert.equal(sAfter3.regionStates['reg-yanxi'].control, '灯火管制')
  assert.equal(computeState(w, 20, { eventCut: { bucket: 20, count: 0 } }).characters['char-heng'].lifeStatus, 'alive')

  // Year-scale time: at 20 the whole year bucket is included (all four events).
  const s20 = computeState(w, 20)
  assert.equal(s20.characters['char-heng'].lifeStatus, 'dead')
  assert.equal(s20.regionStates['reg-yanxi'].control, '恢复供灯')
  const s22 = computeState(w, 22)
  assert.equal(s22.characters['char-heng'].lifeStatus, 'dead')
  assert.equal(s22.characters['char-heng'].age, 14)
  assert.equal(s22.regionStates['reg-yanxi'].control, '恢复供灯')
  assert.equal(s22.relations.some((r) => r.from === 'char-lu' && r.to === 'char-qi'), false)

  const s28 = computeState(w, 28)
  assert.equal(s28.characters['char-heng'].lifeStatus, 'alive')
  assert.equal(s28.characters['char-heng'].age, 20)
  assert.equal(s28.characters['char-heng'].regionId, 'reg-huilan')
  assert.ok(s28.characters['char-heng'].tags.includes('归潮者'))
  assert.ok(!s28.characters['char-heng'].tags.includes('坠潮者'))
  assert.ok(s28.relations.some((r) => r.from === 'char-lu' && r.to === 'char-qi' && r.label === '记忆交易'))
  assert.equal(s28.relations.some((r) => r.from === 'char-bai' && r.to === 'char-heng' && r.label === '看潮师父'), true)
  assert.equal(s28.regionStates['reg-lighthouse'].control, '停灯决议')
  assert.equal(s28.events.find((e) => e.id === 'evt-8').status, 'active')
  const s28After7 = computeState(w, 28, { eventCut: { bucket: 28, seqLimit: 2 } })
  assert.equal(s28After7.characters['char-heng'].lifeStatus, 'alive')
  assert.equal(s28After7.characters['char-heng'].regionId, 'reg-huilan')
  assert.equal(s28After7.regionStates['reg-lighthouse']?.control, undefined)
  assert.equal(computeState(w, 29).events.find((e) => e.id === 'evt-8').status, 'past')
})

test('relationRemove effect and relation event without base edge', () => {
  const w = createEmptyWorld({ title: 'x' })
  w.characters.push({ ...createDefaultCharacter(), id: 'a', name: '甲' }, { ...createDefaultCharacter(), id: 'b', name: '乙' })
  w.relations.push({ id: 'r1', from: 'a', to: 'b', kind: 'ally', label: '盟友' })
  w.events.push(
    { id: 'e1', title: '决裂', at: 10, effects: [{ type: 'relationRemove', from: 'a', to: 'b' }, { type: 'life', characterId: 'a', status: 'missing' }] },
    { id: 'e2', title: '重逢', at: 12, effects: [{ type: 'relation', from: 'b', to: 'a', kind: 'rival', label: '旧敌' }] },
  )
  assert.equal(computeState(w, 9).relations.length, 1)
  const s10 = computeState(w, 10)
  assert.equal(s10.relations.length, 0)
  assert.equal(s10.characters.a.lifeStatus, 'missing')
  assert.equal(computeState(w, 12).relations[0].label, '旧敌')
})

test('story timelines are independent: set coordinates, fuzzy progression, flashback, world range', () => {
  const w = sampleFresh()
  const tl = getSeriesTimeline(w, 'ser-salt')
  assert.equal(tl.unit, '年')
  assert.equal(tl.min, 20)
  assert.equal(tl.max, 28)
  assert.deepEqual(tl.chapterTimes.map((c) => [c.chapterId, c.from, c.to, c.source]), [['chp-night', 20, 20, 'set'], ['chp-echo', 28, 28, 'set']])
  assert.deepEqual(getTimeRange(w, 'ser-salt'), { min: 20, max: 28, unit: '年', kind: 'series', seriesId: 'ser-salt' })
  assert.deepEqual(getTimeRange(w, null), { min: 0, max: 60, unit: '年', kind: 'world', seriesId: null })
  // fuzzy chapters after the last anchor follow with the series gap
  const s = w.series[0]
  const extra = { seriesId: s.id, title: '模糊的一章', time: { from: null, to: null, reliability: 'fuzzy' }, order: 2 }
  w.chapters.push(extra)
  let et = effectiveChapterTimes(s, w.chapters)
  assert.equal(et[2].from, 29); assert.equal(et[2].source, 'fuzzy')
  // a later explicit anchor (a flashback!) takes precedence, then fuzzy continues from it
  const flashback = { seriesId: s.id, title: '回忆', time: { from: 12, to: 13, reliability: 'unreliable' }, order: 3 }
  w.chapters.push(flashback)
  et = effectiveChapterTimes(s, w.chapters)
  assert.equal(et[3].from, 12); assert.equal(et[3].reliability, 'unreliable')
  const after = { seriesId: s.id, title: '之后', time: { from: null, to: null, reliability: 'fuzzy' }, order: 4 }
  w.chapters.push(after)
  et = effectiveChapterTimes(s, w.chapters)
  assert.equal(et[4].from, 14)
  // a brand-new series with no coordinates: fuzzy from series start
  const ns = { ...s, id: 'ser-x', title: 'POV 线', timeline: { unit: '天', gap: 2, start: 0, note: '' } }
  w.series.push(ns)
  w.chapters.push({ seriesId: 'ser-x', title: 'A', time: { from: null, to: null }, order: 0 }, { seriesId: 'ser-x', title: 'B', time: { from: null, to: null }, order: 1 })
  const et2 = effectiveChapterTimes(ns, w.chapters)
  assert.deepEqual(et2.map((c) => [c.from, c.source]), [[0, 'fuzzy'], [2, 'fuzzy']])
  const insp = w.inspirations.find((i) => i.id === 'insp-03')
  assert.equal(isInspirationActive(insp, 20.0), true)
  assert.equal(isInspirationActive(insp, 20.03), true)
  assert.equal(isInspirationActive(insp, 22), false)
})

test('reconcile plans: count scales with tiers; merge applies notes, lore and chapter notes', () => {
  const w = sampleFresh()
  const pairKey = 'pair:insp-04:insp-05'
  const bundle = buildReconcilePlans(w, pairKey, '只在退潮的第七夜成立')
  assert.equal(bundle.conflict.key, pairKey)
  assert.deepEqual(bundle.plans.map((p) => p.strategy), ['merge', 'legend', 'revise', 'shelve'])
  const merge = bundle.plans.find((p) => p.strategy === 'merge')
  assert.equal(merge.recommended, true)
  assert.ok(merge.impactCount >= 4)
  assert.ok(merge.changes.some((c) => c.kind === 'addLore'))
  assert.ok(merge.changes.some((c) => c.kind === 'chapterNote' && c.targetLabel.includes('回声集')))
  const res = applyReconcile(w, { conflictKey: pairKey, planId: 'merge', changeIds: merge.changes.map((c) => c.id), note: '只在退潮的第七夜成立' })
  assert.ok(res.changeCount >= 4)
  assert.ok(w.resolutions.some((r) => r.key === pairKey))
  assert.ok(w.lore.some((l) => l.title.includes('调和条款') && l.content.includes('只在退潮的第七夜成立')))
  assert.ok(w.chapters.find((c) => c.id === 'chp-echo').continuityNotes.some((n) => n.text.includes('潮眼')))
  const c = analyzeWorld(w).conflicts.find((x) => x.key === pairKey)
  assert.equal(c.resolved, true)
  assert.equal(c.resolution.strategy, 'merge')
})

test('reconcile plans for high concept: exception, rewrite, and partial change selection', () => {
  const w = sampleFresh()
  const key = 'hc:insp-17'
  const bundle = buildReconcilePlans(w, key, '')
  assert.deepEqual(bundle.plans.map((p) => p.strategy), ['exception', 'rewrite', 'legend', 'revise', 'shelve'])
  assert.equal(bundle.plans.find((p) => p.strategy === 'rewrite').recommended, false)
  const ex = bundle.plans.find((p) => p.strategy === 'exception')
  assert.equal(ex.recommended, true)
  applyReconcile(w, { conflictKey: key, planId: 'exception', changeIds: ['c1'] })
  assert.equal(w.highConcept.exceptions.length, 1)
  assert.equal(w.inspirations.find((i) => i.id === 'insp-17').reconcileNotes.length, 0)
  assert.equal(analyzeWorld(w).conflicts.find((c) => c.key === key).resolved, true)
  const w2 = sampleFresh()
  w2.inspirations.find((i) => i.id === 'insp-17').anchor = true
  w2.inspirations.find((i) => i.id === 'insp-17').weight = 100
  assert.ok(buildReconcilePlans(w2, key, '').plans.length >= 4)
})

test('shelve plan moves the lower-tier item to draft and resolves conflict', () => {
  const w = sampleFresh()
  const res = applyReconcile(w, { conflictKey: 'pair:insp-04:insp-05', planId: 'shelve', changeIds: ['c1', 'c2'] })
  assert.equal(res.changeCount, 2)
  assert.ok(['insp-04', 'insp-05'].some((id) => w.inspirations.find((i) => i.id === id).status === 'draft'))
  assert.ok(w.resolutions.some((r) => r.key === 'pair:insp-04:insp-05' && r.strategy === 'shelve'))
  assert.equal(analyzeWorld(w).conflicts.some((c) => c.key === 'pair:insp-04:insp-05'), false)
})

test('camouflage preview replaces names/places/concepts with mask map; defaults are off', () => {
  const w = sampleFresh()
  const insp = { ...w.inspirations[1], text: '沈潮生在盐汐港的回澜街点灯，他相信记忆会留下。', tags: ['记忆', '灯火'], camouflage: { names: false, places: false, concepts: false, description: false, transposition: false, recombination: false, maskMap: '' } }
  const none = camouflagePreview(w, insp)
  assert.equal(none.active, false)
  assert.equal(none.text, insp.text)
  assert.equal(none.changes.length, 0)
  const some = camouflagePreview(w, { ...insp, camouflage: { ...insp.camouflage, names: true, places: true, concepts: true, description: true, maskMap: '盐汐港=雾隐渡' } })
  assert.equal(some.active, true)
  assert.ok(some.text.includes('雾隐渡'))
  assert.ok(!some.text.includes('盐汐港'))
  assert.ok(!some.text.includes('沈潮生'))
  assert.ok(!some.text.includes('回澜街'))
  assert.ok(some.changes.some((c) => c.from === '盐汐港' && c.to === '雾隐渡'))
  assert.ok(some.instructions.some((x) => x.includes('重写描述')))
})

test('health check updates when method fields are filled', () => {
  const w = sampleFresh()
  w.method.culture = '盐汐港不过生日，只在每年第一场退潮后过「记名节」。'
  const a = analyzeWorld(w)
  assert.equal(a.health.passed, 12)
  assert.equal(evaluateHealth(w, a).passed, 12)
  w.highConcept.statement = ''
  assert.ok(analyzeWorld(w).health.passed <= 11)
})

test('markdown export contains the world bible and new spatial/story sections', () => {
  const w = sampleFresh()
  const md = exportMarkdown(w)
  for (const heading of ['世界观设定文档：盐潮纪', '故事世界定位', '造核 soap box', '高概念 High Concept', '宏观故事', '叙事七拍', '世界设定、空间层级与故事', '空间层级与道路', '系列与章节', '灵感与锚定', '未处理的冲突与违背']) {
    assert.ok(md.includes(heading), `missing ${heading}`)
  }
  assert.ok(md.includes('无灯之夜'))
  assert.ok(md.includes('回声集'))
  assert.ok(md.includes('三天三夜'))
  assert.ok(md.includes('灯塔地宫入口'))
  assert.ok(md.includes('灯芯苔'))
  assert.ok(md.includes('世界观体检'))
})

test('core CRUD: inspiration validation, links, and labels in history', () => {
  const dir = tempDir()
  try {
    const core = new WorldLoomCore({ dataDir: dir })
    const worldId = core.state().activeWorldId
    const res = core.saveInspiration({ worldId, item: { title: '新灵感', text: '一条测试', type: '地点', tags: ['测试'], time: { from: 10, to: 5 }, layerId: 'layer-under' } })
    const item = res.item
    assert.equal(item.id.startsWith('insp-'), true)
    assert.deepEqual(item.time, { from: 5, to: 10 })
    assert.equal(item.layerId, 'layer-under')
    assert.equal(res.history.undoLabel, '记录灵感')
    const link = core.saveInspiration({ worldId, item: { id: item.id, links: [{ targetId: 'insp-01', kind: 'conflict' }, { targetId: item.id, kind: 'support' }], anchor: true } })
    assert.equal(link.item.anchor, true)
    assert.deepEqual(link.item.links, [{ targetId: 'insp-01', kind: 'conflict' }])
    const del = core.deleteInspiration({ worldId, id: item.id })
    assert.equal(del.state.worlds[0].inspirations.length, 17)
    assert.equal(del.history.undoLabel, '删除灵感')
  } finally { rmSync(dir, { recursive: true, force: true }) }
})

test('undo/redo spans inspiration, layer, route, chapter edits and survives restart', () => {
  const dir = tempDir()
  try {
    const core = new WorldLoomCore({ dataDir: dir })
    const worldId = core.state().activeWorldId
    const initial = core.state()
    const inspUpdate = core.saveInspiration({ worldId, item: { id: 'insp-06', title: '盐汐港的九座灯塔（改）' } })
    core.updateWorld({ worldId, patch: { title: '盐潮纪·改' } })
    core.saveRegion({ worldId, item: { id: 'reg-yanxi', notes: '改过的注记' } })
    core.saveLayer({ worldId, item: { name: '云端', kind: 'sky', notes: '测试层级' } })
    core.saveRoute({ worldId, item: { name: '新航路', fromRegionId: 'reg-dock', toRegionId: 'reg-lighthouse', kind: 'air', condition: '只在无风之夜' } })
    core.saveChapter({ worldId, item: { id: 'chp-night', seriesId: 'ser-salt', title: '无灯之夜·改', content: '改稿正文' } })
    assert.equal(core.historyState().history.undoCount, 6)
    assert.equal(core.historyState().history.undoLabel, '编辑章节')
    // undo 4 steps: chapter, route, layer, region
    let u
    for (let i = 0; i < 4; i += 1) u = core.historyUndo()
    assert.equal(u.state.worlds[0].chapters.find((c) => c.id === 'chp-night').title, '无灯之夜')
    assert.equal(u.state.worlds[0].routes.length, 1)
    assert.equal(u.state.worlds[0].layers.length, 2)
    assert.equal(u.state.worlds[0].regions.find((r) => r.id === 'reg-yanxi').notes, inspUpdate.state.worlds[0].regions.find((r) => r.id === 'reg-yanxi').notes)
    assert.equal(u.state.worlds[0].chapters.length, 2)
    // redo 2 steps
    core.historyRedo(); const r = core.historyRedo()
    assert.equal(r.state.worlds[0].layers.length, 3)
    assert.equal(r.state.worlds[0].routes.length, 1)
    const r3 = core.historyRedo()
    assert.equal(r3.state.worlds[0].routes.length, 2)
    // persisted across a restart: fresh core sees same undo/redo stacks
    const core2 = new WorldLoomCore({ dataDir: dir })
    assert.equal(core2.historyState().history.undoCount, 5)
    assert.equal(core2.historyState().history.redoCount, 1)
    // a new mutation clears redo and records its own before-state
    core2.saveInspiration({ worldId, item: { id: 'insp-01', tags: ['记忆', '历史'] } })
    assert.equal(core2.historyState().history.redoCount, 0)
    assert.equal(core2.historyState().history.undoCount, 6)
    // undo everything returns to the initial state (title no longer changed)
    while (core2.historyState().history.canUndo) core2.historyUndo()
    assert.equal(core2.state().worlds[0].title, initial.worlds[0].title)
    assert.throws(() => core2.historyUndo(), /没有可以撤回/)
  } finally { rmSync(dir, { recursive: true, force: true }) }
})

test('named local saves: create, restore (undoable), delete, and persistence', () => {
  const dir = tempDir()
  try {
    const core = new WorldLoomCore({ dataDir: dir })
    const worldId = core.state().activeWorldId
    const saved = core.saveCreate({ worldId, name: '第一版', note: '改坏了可以回来' })
    assert.equal(saved.save.name, '第一版')
    assert.equal(saved.history.saveCount, 1)
    core.updateWorld({ worldId, patch: { title: '被改坏的世界' } })
    core.saveInspiration({ worldId, item: { id: 'insp-01', title: '被删改的灵感' } })
    assert.equal(core.state().worlds[0].title, '被改坏的世界')
    const restored = core.saveRestore({ saveId: saved.save.id })
    assert.equal(restored.state.worlds[0].title, '盐潮纪')
    assert.equal(restored.state.worlds[0].inspirations.find((i) => i.id === 'insp-01').title, '退潮后忘记一件事')
    assert.equal(restored.history.undoLabel, '回档到存档「第一版」')
    // restore is undoable
    const undone = core.historyUndo()
    assert.equal(undone.state.worlds[0].title, '被改坏的世界')
    // persists across restart
    const core2 = new WorldLoomCore({ dataDir: dir })
    assert.equal(core2.saveList({ worldId }).saves.length, 1)
    assert.equal(core2.saveList({}).saves[0].name, '第一版')
    const del = core2.saveDelete({ saveId: saved.save.id })
    assert.equal(del.saves.length, 0)
    assert.throws(() => core2.saveRestore({ saveId: saved.save.id }), /找不到这个本地存档/)
  } finally { rmSync(dir, { recursive: true, force: true }) }
})

test('layers, routes and map lore pins CRUD + cascades', () => {
  const dir = tempDir()
  try {
    const core = new WorldLoomCore({ dataDir: dir })
    const worldId = core.state().activeWorldId
    const layer = core.saveLayer({ worldId, item: { name: '云上盐庭', kind: 'sky', color: '#9ac7ff', notes: '浮在盐汐港上空' } }).item
    const reg = core.saveRegion({ worldId, item: { name: '浮空盐城', kind: 'city', layerId: layer.id, parentId: null, x: 700, y: 250 } }).item
    assert.equal(reg.layerId, layer.id)
    const route = core.saveRoute({ worldId, item: { name: '盐柱天梯', fromRegionId: 'reg-lighthouse', toRegionId: reg.id, kind: 'air', condition: '只有举灯时天梯才会显形' } }).item
    assert.equal(route.condition, '只有举灯时天梯才会显形')
    assert.throws(() => core.saveRoute({ worldId, item: { name: '坏路', fromRegionId: 'reg-lighthouse', toRegionId: 'reg-lighthouse' } }), /不能连接同一个区域/)
    const lore = core.saveLore({ worldId, item: { title: '云盐花', category: '植物', content: '只开在浮空盐城边缘', regionId: reg.id, layerId: layer.id, mapVisible: true } }).item
    assert.equal(lore.mapVisible, true); assert.equal(lore.layerId, layer.id)
    const updatedSurface = core.saveLayer({ worldId, item: { id: 'layer-surface', notes: '地表仍可编辑说明' } }).item
    assert.equal(updatedSurface.notes, '地表仍可编辑说明')
    // builtin layer cannot be deleted; deleting a custom layer moves regions/lore to fallback
    assert.throws(() => core.deleteLayer({ worldId, id: 'layer-surface' }), /不能删除/)
    core.deleteLayer({ worldId, id: layer.id })
    let w = core.state().worlds[0]
    assert.equal(w.layers.some((l) => l.id === layer.id), false)
    assert.equal(w.regions.find((r) => r.id === reg.id).layerId, 'layer-surface')
    assert.equal(w.lore.find((l) => l.id === lore.id).layerId, 'layer-surface')
    // deleting a region removes attached routes and reparents children
    core.deleteRegion({ worldId, id: 'reg-dengxin' })
    w = core.state().worlds[0]
    assert.equal(w.regions.some((r) => r.id === 'reg-dengxin'), false)
    assert.ok(w.regions.filter((r) => ['reg-huilan', 'reg-wudeng'].includes(r.id)).every((r) => r.parentId === 'reg-yanxi'))
    assert.equal(w.characters.find((c) => c.id === 'char-shen').regionId, 'reg-yanxi')
    assert.equal(w.chapters.some((c) => c.regionId === 'reg-dengxin'), false)
    // region validation + cycle prevention
    const r1 = core.saveRegion({ worldId, item: { name: '测试国', kind: 'country', parentId: 'reg-yanxi' } }).item
    const parent = core.saveRegion({ worldId, item: { id: 'reg-yanxi', parentId: r1.id } }).item
    assert.equal(parent.parentId, null)
  } finally { rmSync(dir, { recursive: true, force: true }) }
})

test('core CRUD: character deletion cascades into chapter POV, events and relations', () => {
  const dir = tempDir()
  try {
    const core = new WorldLoomCore({ dataDir: dir })
    const worldId = core.state().activeWorldId
    const delChar = core.deleteCharacter({ worldId, id: 'char-bai' })
    const w1 = delChar.state.worlds[0]
    assert.equal(w1.characters.some((c) => c.id === 'char-bai'), false)
    assert.equal(w1.relations.some((r) => r.from === 'char-bai' || r.to === 'char-bai'), false)
    assert.equal(w1.events.some((e) => (e.effects || []).some((ef) => ef.from === 'char-bai' || ef.to === 'char-bai' || ef.characterId === 'char-bai')), false)
    assert.equal(w1.chapters.some((c) => (c.characterIds || []).includes('char-bai')), false)
    assert.equal(w1.chapters.some((c) => c.povCharacterId === 'char-bai'), false)
    assert.doesNotThrow(() => computeState(w1, 22))
    const delReg = core.deleteRegion({ worldId, id: 'reg-dengxin' })
    const w2 = delReg.state.worlds[0]
    assert.equal(w2.regions.some((r) => r.id === 'reg-dengxin'), false)
    assert.ok(w2.regions.filter((r) => ['reg-huilan', 'reg-wudeng'].includes(r.id)).every((r) => r.parentId === 'reg-yanxi'))
    assert.equal(w2.characters.find((c) => c.id === 'char-shen').regionId, 'reg-yanxi')
  } finally { rmSync(dir, { recursive: true, force: true }) }
})

test('core: world update validation, import/export roundtrip, and v1 migration', () => {
  const dir = tempDir()
  try {
    const core = new WorldLoomCore({ dataDir: dir })
    const worldId = core.state().activeWorldId
    const upd = core.updateWorld({ worldId, patch: { title: '盐潮纪·改', time: { min: 0, max: 10, now: 99, unit: '潮历' }, highConcept: { statement: '新句子' }, method: { beats: ['a'] } } })
    const w = upd.state.worlds[0]
    assert.equal(w.title, '盐潮纪·改'); assert.equal(w.time.max, 10); assert.equal(w.time.now, 10); assert.equal(w.time.unit, '潮历')
    assert.equal(w.method.beats.length, 7); assert.equal(w.highConcept.statement, '新句子')
    const exported = core.state().worlds[0]
    const imported = core.importWorld({ world: JSON.parse(JSON.stringify(exported)) })
    assert.equal(imported.state.worlds.length, 2)
    assert.notEqual(imported.worldId, exported.id)
    const wNew = imported.state.worlds.find((x) => x.id === imported.worldId)
    assert.equal(wNew.title, exported.title)
    assert.equal(wNew.chapters.length, exported.chapters.length)
    assert.equal(wNew.layers.length, exported.layers.length)
    assert.equal(wNew.routes.length, exported.routes.length)
    assert.doesNotThrow(() => analyzeWorld(wNew))
  } finally { rmSync(dir, { recursive: true, force: true }) }
  const dir2 = tempDir()
  try {
    // minimal old-schema world file migrates each old story to a one-chapter series
    const oldWorld = {
      id: 'world-old', title: '旧世界', subtitle: '', isSample: false, createdAt: 'x', updatedAt: 'x',
      highConcept: { statement: '', normal: '', twist: '', theme: '', stance: '', advice: '', exceptions: [] },
      method: { culture: '旧文化' }, time: { unit: '年', min: 0, max: 100, now: 50 },
      regions: [{ id: 'reg-a', name: '旧城', kind: 'city', parentId: null, overlay: false, x: 800, y: 500, rx: 100, ry: 70, color: '#5b83c9', notes: '' }],
      characters: [], relations: [], lore: [], inspirations: [], events: [{ id: 'evt-old', storyId: 'story-old', title: '旧事件', at: 10, effects: [] }],
      stories: [{ id: 'story-old', title: '旧故事', logline: '旧钩子', content: '旧正文', affectsWorld: true, regionId: 'reg-a', linkedInspirationIds: [], characterIds: [], start: 10, end: 20, chapters: [{ at: 10, title: '旧章', summary: '' }], continuityNotes: [{ text: '旧注记', at: 'x' }] }],
      resolutions: [], ignored: [], schemaVersion: 1,
    }
    writeFileSync(path.join(dir2, 'worlds.json'), JSON.stringify({ schemaVersion: 1, activeWorldId: 'world-old', worlds: [oldWorld] }), 'utf8')
    const core = new WorldLoomCore({ dataDir: dir2 })
    const w = core.state().worlds[0]
    assert.equal(core.state().schemaVersion, 3)
    assert.equal(w.stories, undefined)
    assert.equal(w.series.length, 1); assert.equal(w.series[0].title, '旧故事'); assert.equal(w.series[0].affectsWorld, true)
    assert.equal(w.chapters.length, 1); assert.equal(w.chapters[0].content, '旧正文')
    assert.equal(w.chapters[0].povCharacterId, null)
    assert.equal(w.events[0].seriesId, w.series[0].id); assert.equal(w.events[0].chapterId, w.chapters[0].id); assert.equal(w.events[0].storyId, undefined)
    assert.equal(w.layers[0].id, 'layer-surface')
    assert.equal(w.regions[0].layerId, 'layer-surface')
    assert.equal(w.chapters[0].continuityNotes[0].text, '旧注记')
  } finally { rmSync(dir2, { recursive: true, force: true }) }
})

test('generation prompts include world context, selected inspirations, camouflage and series schema', () => {
  const w = sampleFresh()
  const insp = w.inspirations[0]
  insp.camouflage.names = true; insp.camouflage.description = true
  const prompt = buildGenerationPrompt(w, { mode: 'story', inspirationIds: ['insp-01'], direction: '写一个雨夜的开头', affectsWorld: true })
  assert.ok(prompt.system.includes('十一歩'))
  assert.ok(prompt.user.includes('盐潮纪'))
  assert.ok(prompt.user.includes('退潮后忘记一件事'))
  assert.ok(prompt.user.includes('原创化处理要求'))
  assert.ok(prompt.user.includes('写一个雨夜的开头'))
  assert.ok(prompt.user.includes('"chapters"'))
  assert.ok(prompt.user.includes('"timeLabel"'))
  assert.ok(prompt.user.includes('"effects"'))
  assert.ok(prompt.user.includes('空间层级'))
  const worldPrompt = buildGenerationPrompt(w, { mode: 'world', inspirationIds: ['insp-02'] })
  assert.ok(worldPrompt.user.includes('"loreEntries"'))
  const rc = buildGenerationPrompt(w, { mode: 'reconcile', conflictKey: 'pair:insp-04:insp-05' })
  assert.ok(rc.user.includes('潮眼会归还吞下的东西')); assert.ok(rc.user.includes('潮眼只进不出'))
  assert.ok(describeWorld(w).includes('【地图区域】'))
  assert.ok(describeWorld(w).includes('【已有系列与章节】'))
  assert.ok(describeWorld(w).includes('【空间层级】'))
  const fin = buildReconcileFinalizePrompt(w, { conflictKey: 'hc:insp-17' }, [{ role: 'user', content: '我倾向改写高概念' }, { role: 'assistant', content: '可以保留灯作为反例。' }])
  assert.ok(fin.user.includes('我倾向改写高概念'))
  assert.ok(fin.user.includes('rewrite'))
})

test('normalizeGeneration parses v2 series/chapter JSON, resolves names and drops invalid effects', () => {
  const w = sampleFresh()
  const raw = '```json\n' + JSON.stringify({
    title: '潮眼之下', kind: 'pov', pov: '陆晚汐', description: '一部 POV 系列', affectsWorld: false,
    timeline: { unit: '天', gap: 1 },
    chapters: [
      { title: '退潮', summary: 's', content: '第一天的正文', pov: '陆晚汐', region: '回澜街', timeLabel: '第一天', timeFrom: 0, timeTo: 1, reliability: 'approx', worldAt: 28.1, characters: ['陆晚汐', '路人甲'],
        events: [{ title: '阿蘅醒来', at: 28.31, end: null, summary: '她从潮眼回来', participants: ['阿蘅', '路人甲'], region: '回澜街', effects: [
          { type: 'life', character: '阿蘅', status: 'alive' }, { type: 'move', character: '阿蘅', region: '回澜街' },
          { type: 'relation', from: '阿蘅', to: '沈潮生', kind: 'family', label: '重逢' }, { type: 'move', character: '路人甲', region: '回澜街' }, { type: 'region', region: '不存在的地方', control: 'x' },
        ] }] },
      { title: '回声', summary: 's', content: '第二天的正文', timeLabel: '多年以后', timeFrom: null, timeTo: null, reliability: 'fuzzy' },
    ],
    loreEntries: [{ title: '盐纹', category: '文化', content: '归潮者身上的盐纹会随潮汐发光。' }, { title: '灯芯苔', category: '植物', content: '只长在石壁上', region: '回声海' }],
  }) + '\n```'
  const res = normalizeGeneration(w, 'story', raw, { inspirationIds: ['insp-04'] })
  assert.equal(res.parsed, true)
  assert.equal(res.draft.title, '潮眼之下')
  assert.equal(res.draft.kind, 'pov')
  assert.equal(res.draft.povCharacterId, 'char-lu')
  assert.equal(res.draft.timeline.unit, '天')
  assert.equal(res.draft.chapters.length, 2)
  assert.equal(res.draft.chapters[0].content, '第一天的正文')
  assert.equal(res.draft.chapters[0].povCharacterId, 'char-lu')
  assert.equal(res.draft.chapters[0].regionId, 'reg-huilan')
  assert.equal(res.draft.chapters[0].worldAt, 28.1)
  assert.equal(res.draft.chapters[1].content, '第二天的正文')
  assert.equal(res.draft.chapters[1].time.from, null)
  assert.equal(res.draft.chapters[1].time.reliability, 'fuzzy')
  assert.equal(res.draft.chapters[0].events.length, 1)
  const ev = res.draft.chapters[0].events[0]
  assert.deepEqual(ev.participantIds, ['char-heng'])
  assert.equal(ev.regionId, 'reg-huilan')
  assert.equal(ev.effects.length, 3)
  assert.ok(res.unresolved.some((u) => u.includes('路人甲')))
  assert.ok(!res.unresolved.some((u) => u.includes('回澜街')))
  assert.equal(res.draft.loreEntries[0].category, '文化')
  assert.equal(res.draft.loreEntries[1].mapVisible, true)
  assert.equal(res.draft.loreEntries[1].regionId, 'reg-echo-sea')
})

test('normalizeGeneration handles plain text and malformed JSON gracefully', () => {
  const w = sampleFresh()
  const res = normalizeGeneration(w, 'world', '这不是 JSON，只是一段世界观文字。', { direction: '灰烬群岛' })
  assert.equal(res.parsed, false)
  assert.equal(res.draft.title, '灰烬群岛')
  assert.ok(res.draft.content.includes('这不是 JSON'))
  const storyPlain = normalizeGeneration(w, 'story', '一段故事正文', { direction: '短篇' })
  assert.equal(storyPlain.draft.chapters.length, 1)
  assert.equal(storyPlain.draft.chapters[0].content, '一段故事正文')
  assert.equal(parseJsonLoose('```json\n{"a":1,}\n```').a, 1)
})

function fakeStream(raw) {
  return { async *stream() { yield { type: 'text-delta', index: 0, text: raw.slice(0, 60) }; yield { type: 'text-delta', index: 0, text: raw.slice(60) }; yield { type: 'finish', reason: { kind: 'stop' } } } }
}

test('core generation with fake LLM and adoption creates series/chapters/events/lore and feeds the state machine', async () => {
  const dir = tempDir()
  try {
    const raw = JSON.stringify({
      title: '盐灯新约', kind: 'side', description: '一个关于复灯的故事', affectsWorld: true, timeline: { unit: '年', gap: 1 },
      chapters: [{ title: '开端', summary: 's', content: '开端完整正文', pov: '陆晚汐', region: '潮汐灯塔', timeLabel: '盐潮历五十三年冬', timeFrom: 52, timeTo: 52.5, reliability: 'approx', worldAt: 52.4, characters: ['陆晚汐'], events: [] },
        { title: '结尾', summary: 's', content: '结尾完整正文', region: '潮汐灯塔', timeLabel: '三天后', timeFrom: 52.6, timeTo: 53, reliability: 'approx', events: [{ title: '陆晚汐接任守灯人', at: 52.4, summary: '她在灯下写下第一个名字', participants: ['陆晚汐'], region: '潮汐灯塔', effects: [{ type: 'move', character: '陆晚汐', region: '潮汐灯塔' }, { type: 'region', region: '潮汐灯塔', control: '重新点灯' }] }] }],
      loreEntries: [{ title: '新灯约', category: '规则', content: '灯不再烧记忆，而烧名字。' }, { title: '灯下茸', category: '植物', content: '只长在灯座旁', region: '潮汐灯塔' }],
    })
    const fakeLlm = fakeStream(raw)
    const core = new WorldLoomCore({ dataDir: dir, getLlm: () => fakeLlm, getDefaultModel: () => ({ provider: 'deepseek-official', model: 'deepseek-flash' }) })
    const worldId = core.state().activeWorldId
    const gen = await core.handle('generate', { worldId, mode: 'story', inspirationIds: ['insp-04', 'insp-12'], affectsWorld: true })
    assert.equal(gen.ok, true); assert.equal(gen.parsed, true)
    assert.equal(gen.draft.chapters.length, 2); assert.equal(gen.draft.chapters[1].events.length, 1)
    const adopted = await core.handle('generation.adopt', { worldId, mode: 'story', draft: gen.draft, affectsWorld: true, inspirationIds: ['insp-04', 'insp-12'] })
    assert.ok(adopted.seriesId); assert.equal(adopted.chapterIds.length, 2); assert.equal(adopted.loreIds.length, 2)
    const w = core.state().worlds[0]
    const series = w.series.find((s) => s.id === adopted.seriesId)
    assert.equal(series.affectsWorld, true); assert.equal(series.povCharacterId, 'char-lu')
    const chapters = w.chapters.filter((c) => c.seriesId === series.id).sort((a, b) => a.order - b.order)
    assert.equal(chapters[0].content, '开端完整正文'); assert.equal(chapters[1].content, '结尾完整正文')
    assert.ok(chapters[0].linkedInspirationIds.includes('insp-12'))
    const events = w.events.filter((e) => e.seriesId === series.id)
    assert.equal(events.length, 1); assert.equal(events[0].chapterId, chapters[1].id)
    assert.ok(w.lore.some((l) => l.title === '新灯约'))
    assert.ok(w.lore.some((l) => l.title === '灯下茸' && l.mapVisible === true && l.regionId === 'reg-lighthouse'))
    const st = computeState(w, 52.45)
    assert.equal(st.characters['char-lu'].regionId, 'reg-lighthouse')
    assert.equal(st.regionStates['reg-lighthouse'].control, '重新点灯')
    const tl = getSeriesTimeline(w, series.id)
    assert.deepEqual(tl.chapterTimes.map((c) => [c.from, c.to, c.source]), [[52, 52, 'set'], [52, 53, 'set']])
    // dry run does not call LLM
    let called = false
    const core2 = new WorldLoomCore({ dataDir: dir, getLlm: () => ({ async *stream() { called = true } }) })
    const dry = await core2.handle('generate.prompt', { worldId, mode: 'world', inspirationIds: ['insp-01'] })
    assert.ok(dry.prompt.includes('盐潮纪')); assert.equal(called, false)
  } finally { rmSync(dir, { recursive: true, force: true }) }
})

test('AI studio: multi-turn chat persists context, finalizes story and reconcile formats', async () => {
  const dir = tempDir()
  try {
    const responses = []
    const seen = []
    const fakeLlm = { async *stream(opts) { seen.push(opts); const raw = responses.shift(); yield { type: 'text-delta', index: 0, text: raw }; yield { type: 'finish', reason: { kind: 'stop' } } } }
    const core = new WorldLoomCore({ dataDir: dir, getLlm: () => fakeLlm, getDefaultModel: () => ({ provider: 'deepseek-official', model: 'deepseek-flash' }) })
    const worldId = core.state().activeWorldId
    // --- story chat: two turns, then finalize ---
    responses.push('第一轮回复：我们可以用三天的闭塞做主线。')
    const c1 = await core.handle('ai.chat', { worldId, mode: 'story', message: '我想写一个关于灯塔的新故事。', inspirationIds: ['insp-03'] })
    assert.ok(c1.threadId); assert.equal(c1.thread.messages.length, 2); assert.equal(c1.reply, '第一轮回复：我们可以用三天的闭塞做主线。')
    assert.equal(c1.threads[0].messageCount, 2)
    assert.ok(c1.thread.title.includes('灯塔'))
    const sys1 = seen.at(-1).system
    assert.ok(sys1.includes('多轮对话')); assert.ok(sys1.includes('【世界】盐潮纪'))
    responses.push('第二轮回复：把结尾放在白砚的告密上。')
    const c2 = await core.handle('ai.chat', { worldId, mode: 'story', threadId: c1.threadId, message: '结尾想要更冷一点。', inspirationIds: ['insp-03'] })
    assert.equal(c2.thread.messages.length, 4)
    const sent2 = seen.at(-1).messages
    assert.equal(sent2.length, 3) // two prior turns + new user message
    assert.equal(sent2[0].role, 'user'); assert.equal(sent2[1].role, 'assistant')
    const finalRaw = JSON.stringify({ title: '闭塞的三天', kind: 'pov', pov: '白砚', description: '冷峻的 POV 线', timeline: { unit: '天', gap: 1 }, chapters: [{ title: '第一天', content: '完整正文', pov: '白砚', region: '回澜街', timeLabel: '冬天', timeFrom: 0, timeTo: 2, reliability: 'approx', worldAt: 20.0, characters: ['白砚'], events: [] }], loreEntries: [] })
    responses.push(finalRaw)
    const fin = await core.handle('ai.finalize', { worldId, mode: 'story', threadId: c1.threadId, inspirationIds: ['insp-03'] })
    assert.equal(fin.draft.title, '闭塞的三天'); assert.equal(fin.draft.chapters[0].content, '完整正文')
    assert.ok(seen.at(-1).messages[0].content[0].text.includes('多轮讨论记录'))
    assert.ok(seen.at(-1).messages[0].content[0].text.includes('结尾想要更冷一点'))
    // --- reconcile chat: context, finalize, adoption with extra lore ---
    responses.push('我们可以让潮眼在特定条件下归还东西。')
    const rc = await core.handle('ai.chat', { worldId, mode: 'reconcile', conflictKey: 'pair:insp-04:insp-05', message: '我倾向保留潮眼只进不出的说法，但加一个例外。' })
    assert.ok(seen.at(-1).system.includes('圆设定共创')); assert.ok(seen.at(-1).system.includes('潮眼只进不出'))
    const rcRaw = JSON.stringify({ planId: 'merge', note: '潮眼只进不出，但在第七夜退潮且有人持灯时归还。', extraLore: [{ title: '第七夜归还条款', category: '规则', content: '只在第七夜与持灯同时出现时，潮眼归还物件。' }], summary: '加一条第七夜例外' })
    responses.push(rcRaw)
    const rfin = await core.handle('ai.finalize', { worldId, mode: 'reconcile', conflictKey: 'pair:insp-04:insp-05', threadId: rc.threadId })
    assert.equal(rfin.planId, 'merge'); assert.equal(rfin.extraLore.length, 1)
    // invalid planId / invalid JSON produce readable errors
    assert.throws(() => normalizeReconcileFinalize(sampleFresh(), 'pair:insp-04:insp-05', '{"planId":"nope","note":"x"}'), /不存在的方案/)
    responses.push('not json')
    await assert.rejects(() => core.handle('ai.finalize', { worldId, mode: 'reconcile', conflictKey: 'pair:insp-04:insp-05', threadId: rc.threadId }), /没有按 JSON 格式返回/)
    // apply with AI result + extraLore
    const ap = core.reconcileApply({ worldId, conflictKey: 'pair:insp-04:insp-05', planId: rfin.planId, changeIds: ['c1', 'c2', 'c3', 'c4'], note: rfin.note, extraLore: rfin.extraLore })
    assert.equal(ap.extraLoreTitles.length, 1)
    assert.ok(core.state().worlds[0].lore.some((l) => l.title === '第七夜归还条款'))
    assert.ok(core.state().worlds[0].resolutions.some((r) => r.key === 'pair:insp-04:insp-05' && r.extraLoreTitles?.includes('第七夜归还条款')))
    // thread list/get/delete and persistence
    const threads = core.listThreads({ worldId, mode: 'story' }).threads
    assert.equal(threads.length, 1)
    const all = core.listThreads({ worldId }).threads
    assert.equal(all.length, 2)
    assert.ok(core.getThread({ threadId: c1.threadId }).thread.messages.length === 4)
    core.deleteThread({ threadId: rc.threadId })
    const core2 = new WorldLoomCore({ dataDir: dir })
    assert.equal(core2.listThreads({ worldId }).threads.length, 1)
  } finally { rmSync(dir, { recursive: true, force: true }) }
})

test('core generation reports readable errors when LLM fails or is unavailable', async () => {
  const dir = tempDir()
  try {
    const fakeLlm = { async *stream() { yield { type: 'finish', reason: { kind: 'error', failure: { message: 'quota exceeded' } } } } }
    const core = new WorldLoomCore({ dataDir: dir, getLlm: () => fakeLlm })
    await assert.rejects(() => core.handle('generate', { mode: 'world', inspirationIds: [] }), /quota exceeded/)
    const coreNoLlm = new WorldLoomCore({ dataDir: dir + '-none' })
    await assert.rejects(() => coreNoLlm.handle('generate', { mode: 'world', inspirationIds: [] }), /没有可用的模型服务/)
  } finally { rmSync(dir, { recursive: true, force: true }); rmSync(dir + '-none', { recursive: true, force: true }) }
})

test('style references, evidence-based review/revision (review does not auto-apply), and AI draft appending to a series', async () => {
  const dir = tempDir()
  try {
    const fakeLlm = {
      async *stream(opts) {
        const sys = opts.system || ''
        const user = (opts.messages || []).map((m) => m.content[0].text || '').join('\n')
        let raw
        if (sys.includes('修订员')) {
          const m = user.match(/<<<BASELINE\n([\s\S]*?)\nBASELINE>>>/)
          const baseline = m ? m[1] : ''
          raw = JSON.stringify({ revisedContent: baseline.replace('全城都乱了', '沈潮生只听见人群嘈杂起来。'), changeSummary: '收束视角句子。', changedRegions: [{ before: '全城都乱了', after: '沈潮生只听见人群嘈杂起来。' }] })
        } else if (sys.includes('Continuity Auditor') || sys.includes('审稿员')) {
          raw = JSON.stringify({ summary: '一处视角问题。', observations: [
            { code: 'pov', dimension: '视角与叙述', severity: 'issue', summary: '混乱段落滑向全知。', quote: '全城都乱了', suggestion: '收束到 POV 的感知。', repairScope: 'structural' },
            { code: 'style', dimension: '文笔', severity: 'note', summary: '可补一个动作。', quote: '潮水在退到一半时停住了。', suggestion: '只是写法建议。', repairScope: 'local' },
            { code: 'quote', dimension: '验证', severity: 'note', summary: '引用不在原文中。', quote: '不存在的引用', suggestion: '应被标记为未验证。', repairScope: 'local' },
          ] })
        } else raw = '{}'
        yield { type: 'text-delta', index: 0, text: raw }
        yield { type: 'finish', reason: { kind: 'stop' } }
      },
    }
    const core = new WorldLoomCore({ dataDir: dir, getLlm: () => fakeLlm, getDefaultModel: () => ({ provider: 'deepseek-official', model: 'deepseek-flash' }) })
    const worldId = core.state().activeWorldId
    const style = core.saveStyleRef({ worldId, item: { name: '冷潮短句', sourceText: '潮水停了。灯塔没有亮。沈潮生站在塔下，听见风从盐仓那边绕过来。他没有说话。' } }).item
    assert.ok(style.id.startsWith('style-'))
    assert.ok(style.fingerprint.avgSentenceLength > 0)
    assert.ok(style.guide.includes('写法指导') && style.guide.includes('不是正典'))
    core.saveSeries({ worldId, item: { id: 'ser-salt', styleRefId: style.id } })
    assert.equal(core.state().worlds[0].series[0].styleRefId, style.id)
    core.saveChapter({ worldId, item: { id: 'chp-night', brief: '目标：让阿蘅的死与全城遗忘同时发生；章尾必须改变：失忆名录多一个被划掉的名字。' } })
    assert.ok(core.state().worlds[0].chapters.find((c) => c.id === 'chp-night').brief.includes('失忆名录'))
    // AI draft appended to existing series (does not create a new series or override its timeline)
    const draft = {
      title: '会被忽略的新系列标题', kind: 'pov', affectsWorld: false, timeline: { unit: '天', gap: 5 },
      chapters: [{ title: '第七夜', summary: '地宫门短暂开启。', content: '退潮比预告晚了半个时辰。', povCharacterId: 'char-lu', regionId: 'reg-huilan', time: { label: '盐潮历三十年 · 第七夜', from: 29.2, to: 29.4, reliability: 'approx', note: '' }, worldAt: 28.5, characterIds: ['char-lu'], events: [{ title: '地宫门开启', at: 28.5, end: null, regionId: 'reg-lanzhou', participantIds: ['char-lu'], summary: '陆晚汐取得半枚钥匙。', effects: [{ type: 'move', characterId: 'char-lu', regionId: 'reg-lighthouse' }] }] }],
      loreEntries: [],
    }
    const adopted = core.adoptGeneration({ worldId, mode: 'story', draft, targetSeriesId: 'ser-salt', inspirationIds: ['insp-04'] })
    const w1 = core.state().worlds[0]
    assert.equal(adopted.seriesId, 'ser-salt')
    assert.equal(w1.series.length, 1)
    assert.equal(w1.chapters.filter((c) => c.seriesId === 'ser-salt').length, 3)
    const added = w1.chapters.find((c) => c.id === adopted.chapterIds[0])
    assert.equal(added.title, '第七夜'); assert.equal(added.order, 2); assert.equal(added.time.from, 29); assert.equal(added.time.to, 29)
    assert.ok(added.linkedInspirationIds.includes('insp-04'))
    assert.equal(w1.series[0].timeline.unit, '年')
    assert.ok(w1.events.some((e) => e.chapterId === added.id && e.title === '地宫门开启'))
    assert.equal(core.historyState().history.undoLabel, '采纳 AI 章节草案')
    // evidence-based AI review: saved observations, quote verification, content untouched
    const before = w1.chapters.find((c) => c.id === 'chp-night').content
    const review = await core.handle('ai.reviewChapter', { worldId, chapterId: 'chp-night' })
    assert.equal(review.observations.length, 3)
    assert.equal(review.observations[0].severity, 'issue'); assert.equal(review.observations[0].quoteVerified, true)
    assert.equal(review.observations[2].quoteVerified, false)
    const w2 = core.state().worlds[0]
    const ch2 = w2.chapters.find((c) => c.id === 'chp-night')
    assert.equal(ch2.content, before)
    assert.equal(ch2.observations.length, 3)
    assert.equal(ch2.lastReview.parsed, true)
    // revision candidate does not change content until explicitly applied
    const issueIds = review.observations.filter((o) => o.severity === 'issue').map((o) => o.id)
    const revised = await core.handle('ai.reviseChapter', { worldId, chapterId: 'chp-night', observationIds: issueIds, instruction: '只收束视角句子。' })
    assert.ok(revised.revisedContent.includes('沈潮生只听见人群嘈杂起来'))
    assert.equal(core.state().worlds[0].chapters.find((c) => c.id === 'chp-night').content, before)
    const applied = await core.handle('chapter.applyRevision', { worldId, chapterId: 'chp-night', revisedContent: revised.revisedContent, resolvedObservationIds: issueIds, changeSummary: revised.changeSummary })
    assert.ok(applied.item.content.includes('沈潮生只听见人群嘈杂起来'))
    assert.ok(applied.item.observations.filter((o) => issueIds.includes(o.id)).every((o) => o.status === 'applied'))
    assert.equal(applied.history.undoLabel, '采纳 AI 章节修订')
    const undone = core.historyUndo()
    assert.equal(undone.state.worlds[0].chapters.find((c) => c.id === 'chp-night').content, before)
    assert.equal(core.deleteStyleRef({ worldId, id: style.id }).deleted, style.id)
    assert.equal(core.state().worlds[0].series[0].styleRefId, null)
  } finally { rmSync(dir, { recursive: true, force: true }) }
})

test('v3 chronology: event seq reorder, year buckets, review→revision→re-review pipeline, brief and AI style guide', async () => {
  const dir = tempDir()
  try {
    const fakeLlm = {
      async *stream(opts) {
        const sys = opts.system || ''
        const user = (opts.messages || []).map((m) => m.content[0].text || '').join('\n')
        let raw
        if (sys.includes('文风分析师')) {
          raw = JSON.stringify({ summary: '冷、短句、物象开篇。', sections: ['叙事声音与语气', '对话风格', '场景描写', '转折与衔接', '节奏', '词汇偏好', '情绪表达', '独特习惯'].map((name, i) => ({ name, guidance: `第 ${i + 1} 段写法建议。`, examples: ['潮水停了。'] })), cautions: ['只是写法参考。'] })
        } else if (user.includes('"mustHappen"') && user.includes('"endingHook"')) {
          raw = JSON.stringify({ goal: '让阿蘅消失', mustHappen: ['上塔', '坠海'], mustChange: ['名录多一个划掉的名字'], payoffs: ['潮水带走记忆'], avoid: ['不要提前揭示归还'], povKnowledge: '贴着沈潮生', endingHook: '唯一记得的人', brief: '目标：让阿蘅消失\n章尾必须改变：名录多一个划掉的名字', openQuestions: [] })
        } else if (sys.includes('修订员')) {
          const m = user.match(/<<<BASELINE\n([\s\S]*?)\nBASELINE>>>/)
          const baseline = m ? m[1] : ''
          if (user.includes('都属于局部问题') && baseline.includes('潮水在退到一半时停住了')) {
            raw = JSON.stringify({ patches: [{ target: '潮水在退到一半时停住了。', replacement: '潮水停在半途。' }], fixedIssues: ['压缩开头句'], changeSummary: '仅改开头一句。' })
          } else {
            raw = JSON.stringify({ revisedContent: baseline.replace('全城都乱了', '沈潮生只听见塔下的人群嘈杂起来'), changeSummary: '收束视角到沈潮生。', changedRegions: [{ before: '全城都乱了', after: '沈潮生只听见塔下的人群嘈杂起来' }], fixedIssues: ['#19 视角一致性'] })
          }
        } else if (sys.includes('Continuity Auditor')) {
          const m = user.match(/<<<CHAPTER\n([\s\S]*?)\nCHAPTER>>>/)
          const content = m ? m[1] : ''
          raw = content.includes('全城都乱了')
            ? JSON.stringify({ summary: '一处 POV 滑出。', score: 78, passed: true, observations: [{ dimensionId: 19, dimension: '视角一致性', level: 'warning', severity: 'issue', summary: '混乱段滑向全知。', quote: '全城都乱了', suggestion: '收束到 POV 感知。', repairScope: 'structural' }] })
            : JSON.stringify({ summary: '复审通过。', score: 92, passed: true, observations: [] })
        } else raw = '{}'
        yield { type: 'text-delta', index: 0, text: raw }
        yield { type: 'finish', reason: { kind: 'stop' } }
      },
    }
    const core = new WorldLoomCore({ dataDir: dir, getLlm: () => fakeLlm, getDefaultModel: () => ({ provider: 'deepseek-official', model: 'deepseek-flash' }) })
    const worldId = core.state().activeWorldId
    // year buckets: 20 and 28 each contain four sequenced events (no decimal years)
    let w = core.state().worlds[0]
    assert.deepEqual(w.chapters.map((c) => [c.time.from, c.time.to, c.worldAt]), [[20, 20, 20], [28, 28, 28]])
    assert.deepEqual(w.events.filter((e) => e.chapterId === 'chp-night').map((e) => [e.at, e.seq]), [[20, 0], [20, 1], [20, 2], [20, 3]])
    assert.throws(() => core.reorderEvents({ worldId, ids: ['evt-1', 'evt-5'] }), /同一时间桶/)
    const before = computeState(w, 20, { eventCut: { bucket: 20, seqLimit: 1 } })
    assert.equal(before.characters['char-heng'].lifeStatus, 'alive')
    const reordered = core.reorderEvents({ worldId, ids: ['evt-1', 'evt-3', 'evt-4', 'evt-2'] })
    assert.deepEqual(reordered.orderedIds, ['evt-1', 'evt-3', 'evt-4', 'evt-2'])
    assert.equal(reordered.history.undoLabel, '调整事件顺序')
    w = core.state().worlds[0]
    assert.deepEqual(w.events.filter((e) => e.at === 20).slice().sort((a, b) => a.seq - b.seq).map((e) => [e.id, e.seq]), [['evt-1', 0], ['evt-3', 1], ['evt-4', 2], ['evt-2', 3]])
    const afterSwap = computeState(w, 20, { eventCut: { bucket: 20, seqLimit: 1 } })
    assert.equal(afterSwap.characters['char-heng'].lifeStatus, 'dead')
    const undone = core.historyUndo()
    assert.equal(undone.label, '调整事件顺序')
    w = core.state().worlds[0]
    assert.deepEqual(w.events.filter((e) => e.at === 20).slice().sort((a, b) => a.seq - b.seq).map((e) => e.id), ['evt-1', 'evt-2', 'evt-3', 'evt-4'])
    // 37-dim prompt & 37-dim pipeline
    const typeGuide = core.saveStyleRef({ worldId, item: { name: '冷潮短句', sourceText: '潮水停了。灯塔没有亮。沈潮生站在塔下，听见风从盐仓那边绕过来。' } }).item
    core.saveSeries({ worldId, item: { id: 'ser-salt', styleRefId: typeGuide.id } })
    const guideRes = await core.handle('style.generateGuide', { worldId, styleRefId: typeGuide.id })
    assert.equal(guideRes.sections.length, 8); assert.equal(guideRes.parsed, true)
    assert.equal(core.state().worlds[0].styleRefs[0].guideSource, 'ai')
    assert.ok(core.state().worlds[0].styleRefs[0].guide.includes('叙事声音与语气'))
    const briefRes = await core.handle('ai.generateBrief', { worldId, chapterId: 'chp-night' })
    assert.equal(briefRes.parsed, true); assert.ok(briefRes.brief.includes('章尾必须改变'))
    const originalContent = core.state().worlds[0].chapters.find((c) => c.id === 'chp-night').content
    const pipeline = await core.handle('ai.pipelineChapter', { worldId, chapterId: 'chp-night', rounds: 2 })
    assert.equal(pipeline.initialReview.observations.length, 1)
    assert.equal(pipeline.initialReview.observations[0].dimensionId, 19)
    assert.equal(pipeline.rounds.length, 1)
    assert.equal(pipeline.rounds[0].review.observations.filter((o) => o.severity === 'issue').length, 0)
    assert.equal(pipeline.changed, true)
    assert.ok(pipeline.finalContent.includes('沈潮生只听见塔下的人群嘈杂起来'))
    assert.equal(pipeline.unresolvedIssueCount, 0)
    // pipeline never writes the candidate into the chapter
    assert.equal(core.state().worlds[0].chapters.find((c) => c.id === 'chp-night').content, originalContent)
    const applied = await core.handle('chapter.applyRevision', { worldId, chapterId: 'chp-night', revisedContent: pipeline.finalContent, resolvedObservationIds: pipeline.baselineIssueIds, remainingObservations: pipeline.finalObservations, changeSummary: '自动流水线修订' })
    assert.ok(applied.item.content.includes('沈潮生只听见塔下的人群嘈杂起来'))
    assert.equal(applied.item.observations.filter((o) => pipeline.baselineIssueIds.includes(o.id)).every((o) => o.status === 'applied'), true)
    assert.equal(applied.history.undoLabel, '采纳 AI 章节修订')
    core.historyUndo()
    // local-only revision uses exact patches against the baseline
    const patched = normalizeChapterRevision(JSON.stringify({ patches: [{ target: '潮水在退到一半时停住了。', replacement: '潮水停在半途。' }], fixedIssues: ['压缩开头'], changeSummary: '仅改开头一句。' }), originalContent)
    assert.equal(patched.usedPatches, true)
    assert.ok(patched.revisedContent.startsWith('潮水停在半途。'))
    assert.ok(patched.revisedContent.includes('盐潮历二十年冬'))
    assert.throws(() => normalizeChapterRevision(JSON.stringify({ patches: [{ target: '不存在的引用', replacement: 'x' }] }), originalContent), /没有一处能匹配原文/)
    // custom categories/types + custom icons are accepted and persist (future category extension)
    const customLore = core.saveLore({ worldId, item: { title: '蓝晶矿测试', category: '矿物', content: '一种蓝色晶矿' } }).item
    assert.equal(customLore.category, '矿物')
    const customInsp = core.saveInspiration({ worldId, item: { title: '梦境测试', type: '梦境', text: '一个只在梦里出现的类目' } }).item
    assert.equal(customInsp.type, '梦境')
    const customIcon = core.saveCustomIcon({ worldId, item: { name: '测试图标', keywords: ['测试', '晶体'], groups: ['content'], svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M2 2h20v20H2z"/></svg>' } }).item
    assert.match(customIcon.id, /^icon-/); assert.ok(core.state().worlds[0].customIcons.length === 1)
    core.deleteCustomIcon({ worldId, id: customIcon.id }); assert.equal(core.state().worlds[0].customIcons.length, 0)
  } finally { rmSync(dir, { recursive: true, force: true }) }
})

function mockReq(method, url, body) {
  const req = new EventEmitter()
  req.method = method; req.url = url
  if (body !== undefined) req.bodyBuffer = Buffer.from(typeof body === 'string' ? body : JSON.stringify(body))
  setImmediate(() => { if (req.bodyBuffer) req.emit('data', req.bodyBuffer); req.emit('end') })
  return req
}
function mockRes() {
  const res = new EventEmitter()
  res.statusCode = 200; res.headers = {}; res.writableEnded = false; res.body = Buffer.alloc(0)
  res.writeHead = (status, headers) => { res.statusCode = status; res.headers = headers || {} }
  res.end = (chunk) => { if (chunk) res.body = Buffer.concat([res.body, Buffer.from(chunk)]); res.writableEnded = true; res.emit('finish') }
  res.json = () => JSON.parse(res.body.toString('utf8'))
  return res
}

test('API route handler: GET health, state.get with history, unknown action, asset upload & GET', async () => {
  const dir = tempDir()
  try {
    const core = new WorldLoomCore({ dataDir: dir })
    const handler = createApiHandler(core)
    let res = mockRes()
    await handler(mockReq('GET', '/world-loom/api'), res)
    assert.equal(res.statusCode, 200); assert.equal(res.json().service, 'world-loom')
    res = mockRes()
    await handler(mockReq('POST', '/world-loom/api', { action: 'state.get' }), res)
    assert.equal(res.statusCode, 200); assert.equal(res.json().state.worlds.length, 1)
    assert.equal(res.json().history.canUndo, false); assert.ok(Array.isArray(res.json().saves))
    res = mockRes()
    await handler(mockReq('POST', '/world-loom/api', { action: 'inspiration.save', payload: { worldId: core.state().activeWorldId, item: { title: 'API 测试' } } }), res)
    assert.equal(res.statusCode, 200); assert.equal(res.json().history.canUndo, true); assert.equal(res.json().history.undoLabel, '记录灵感')
    res = mockRes()
    await handler(mockReq('POST', '/world-loom/api', { action: 'history.undo', payload: {} }), res)
    assert.equal(res.statusCode, 200); assert.equal(res.json().label, '记录灵感')
    res = mockRes()
    await handler(mockReq('POST', '/world-loom/api', { action: 'nope' }), res)
    assert.equal(res.statusCode, 400); assert.match(res.json().error, /未知操作/)
    const px = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAusB9Y9ZQmcAAAAASUVORK5CYII='
    const up = await core.handle('asset.upload', { dataUrl: px })
    const assetHandler = createAssetHandler(core)
    res = mockRes()
    await assetHandler({ method: 'GET', url: `/world-loom/asset/${up.assetId}` }, res)
    assert.equal(res.statusCode, 200); assert.equal(res.headers['content-type'], 'image/png'); assert.ok(res.body.length > 10)
    res = mockRes()
    await assetHandler({ method: 'GET', url: '/world-loom/asset/asset-nope' }, res)
    assert.equal(res.statusCode, 404)
  } finally { rmSync(dir, { recursive: true, force: true }) }
})
