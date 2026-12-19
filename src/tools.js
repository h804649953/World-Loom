import fs from 'node:fs'
import {
  LIFE_STATUS, LINK_KIND_META, LORE_CATEGORIES, REGION_KINDS, RELATION_KINDS, ROUTE_KINDS, SCOPE_META,
  SOURCE_KINDS, SPATIAL_LAYERS, STATUS_META, TIER_META, TIME_RELIABILITY, TYPE_META, TYPES,
} from './constants.js'
import {
  analyzeWorld, computeState, getHighConcept, getInspirationText, regionName, snippet,
} from './engine.js'
import { requireWorld } from './core.js'

const output = {
  schema: { type: 'object', properties: { text: { type: 'string' } }, required: ['text'], additionalProperties: false },
  render: (_args, value) => [{ type: 'text', text: String(value?.text ?? '') }],
}

const asText = (value) => ({ text: typeof value === 'string' ? value : JSON.stringify(value, null, 2) })

function names(world, ids, key = 'name') {
  return (ids || []).map((id) => world.characters.find((c) => c.id === id)?.[key] || id)
}

function worldSummary(world, full = false) {
  if (full) return world
  const analysis = analyzeWorld(world)
  return {
    id: world.id, title: world.title, subtitle: world.subtitle, isSample: !!world.isSample,
    time: world.time, highConcept: getHighConcept(world),
    counts: {
      regions: world.regions.length, inspirations: world.inspirations.length, characters: world.characters.length,
      series: world.series.length, chapters: world.chapters.length, lore: world.lore.length, events: world.events.length, relations: world.relations.length, routes: world.routes.length, layers: world.layers.length,
    },
    regions: world.regions.map((r) => ({ id: r.id, name: r.name, kind: r.kind, parentId: r.parentId, overlay: !!r.overlay })),
    characters: world.characters.map((c) => ({ id: c.id, name: c.name, alias: c.alias, title: c.title, faction: c.faction, alignment: c.alignment, regionId: c.regionId, birth: c.birth, lifeStatus: c.lifeStatus, tags: c.tags })),
    relations: world.relations.map((r) => ({ id: r.id, from: names(world, [r.from])[0], to: names(world, [r.to])[0], kind: r.kind, label: r.label })),
    layers: world.layers.map((l) => ({ id: l.id, name: l.name, kind: l.kind, scopeRegionId: l.scopeRegionId, builtin: !!l.builtin })),
    routes: world.routes.map((r) => ({ id: r.id, name: r.name, fromRegionId: r.fromRegionId, toRegionId: r.toRegionId, kind: r.kind, condition: r.condition })),
    series: world.series.map((s) => ({
      id: s.id, title: s.title, kind: s.kind, description: s.description, affectsWorld: !!s.affectsWorld, povCharacterId: s.povCharacterId,
      timeline: s.timeline,
      chapterCount: world.chapters.filter((c) => c.seriesId === s.id).length,
      eventCount: world.events.filter((e) => e.seriesId === s.id).length,
    })),
    chapters: world.chapters.map((c) => ({
      id: c.id, seriesId: c.seriesId, order: c.order, title: c.title, summary: c.summary, povCharacterId: c.povCharacterId, regionId: c.regionId,
      time: c.time, worldAt: c.worldAt, linkedInspirationIds: c.linkedInspirationIds, characterIds: c.characterIds,
      eventCount: world.events.filter((e) => e.chapterId === c.id).length, contentExcerpt: snippet(c.content, 260),
    })),
    lore: world.lore.map((l) => ({ id: l.id, title: l.title, category: l.category, regionId: l.regionId, layerId: l.layerId, mapVisible: !!l.mapVisible, linkedInspirationIds: l.linkedInspirationIds, excerpt: snippet(l.content, 220) })),
    inspirations: world.inspirations.map((i) => ({
      id: i.id, title: i.title, type: i.type, scope: i.scope, effectiveScope: analysis.ranking[i.id]?.effectiveScope,
      status: i.status, anchor: !!i.anchor, regionId: i.regionId, time: i.time, alignment: i.alignment,
      tier: analysis.ranking[i.id]?.tier, score: analysis.ranking[i.id]?.score, tags: i.tags,
      hasProcessedText: !!i.processedText, excerpt: snippet(getInspirationText(i), 120),
    })),
    events: world.events.map((e) => ({ id: e.id, seriesId: e.seriesId, chapterId: e.chapterId, title: e.title, at: e.at, end: e.end, regionId: e.regionId, participants: names(world, e.participantIds), summary: e.summary, effects: e.effects })),
    openConflicts: analysis.conflicts.filter((c) => !c.resolved && !c.ignored).map((c) => ({
      key: c.key, kind: c.kind, severity: c.severity, source: c.source, reason: c.reason,
      a: world.inspirations.find((i) => i.id === c.aId)?.title, b: c.bId ? world.inspirations.find((i) => i.id === c.bId)?.title : '高概念',
    })),
    health: { passed: analysis.health.passed, total: analysis.health.total, failing: analysis.health.items.filter((i) => !i.pass).map((i) => i.label) },
  }
}

const HELP = `织境 World Loom 工具速查

【世界与实体】
- 每次操作先用 world 参数指定世界（id 或标题）；省略时使用当前激活世界。
- 实体通过 id 更新；新建时省略 id。所有修改立即持久化，并刷新插件的本地状态机与分析。

【灵感 inspiration】字段：title, text, type（${TYPES.join('/')}）, scope（auto/story/world/both）, status（inbox/canon/draft/archived）, anchor(bool), weight(0-100), tags[], regionId, time:{from,to}, source:{kind,ref}, imageAssetId, alignment(null/support/neutral/violate), camouflage:{names,places,concepts,description,transposition,recombination,maskMap}, links:[{targetId,kind: support|conflict|echo}]
【系列 series】字段：title, kind（pov/main/side/prequel/other）, povCharacterId, description, affectsWorld(bool), timeline:{unit,gap,start,note}——每个系列有自己的故事时间轴与单位
【章节 chapter】字段：seriesId, order, title, content（本章完整正文）, summary, povCharacterId, regionId, layerId, linkedInspirationIds[], characterIds[], time:{label,from,to,reliability(exact/approx/fuzzy/unreliable),note}, worldAt（对应世界纪年，可空）, continuityNotes[]
  章节时间坐标默认可以不填：排序在上一章之后按 timeline.gap 模糊顺延；设定 from/to 则以该章坐标为准，可早于上一章（回忆/倒叙）。章节的 lore/meta 关系不用写，直接写完整正文。
【设定 lore】字段：title, category（${LORE_CATEGORIES.join('/')}）, content, regionId, layerId, mapVisible(bool，是否作为地图钉点), linkedInspirationIds[], time:{from,to}
【空间层级 layer】字段：name, kind（${Object.keys(SPATIAL_LAYERS).join('/')}）, scopeRegionId（可选，室内/楼层等属于哪个区域）, color, notes
【道路 route】字段：name, fromRegionId, toRegionId, kind（${Object.keys(ROUTE_KINDS).join('/')}）, condition（通行条件/何时才能走）, notes, color
【角色 character】字段：name, alias, title, faction, alignment（九阵营）, regionId, birth, lifeStatus（alive/dead/missing/unknown）, tags[], notes, linkedInspirationIds[]
【关系 relation】字段：from, to, kind（${Object.keys(RELATION_KINDS).join('/')}）, label, notes
【区域 region】字段：name, kind（${Object.keys(REGION_KINDS).join('/')}）, natureType（forest/desert/sea/mountain/wetland/other）, parentId, layerId, overlay, x, y, rx, ry（地图 1600×1000 坐标与椭圆半径）, color, notes
【事件 event】字段：seriesId, chapterId, title, at, end, regionId, participantIds[], summary, effects[]
  effect 类型：
  {type:'move', characterId, regionId}
  {type:'life', characterId, status:'alive'|'dead'|'missing'|'unknown'}
  {type:'relation', from, to, kind, label}
  {type:'relationRemove', from, to, kind?}
  {type:'region', regionId, control, note}
  {type:'tag', characterId, add:[], remove:[]}
- 事件由本地状态机按时间顺序折叠：at <= 当前时间的事件被应用；end 只影响事件的「正在发生」区间。

【常用流程】
- 记录灵感：save_inspiration {item:{title,text,type,tags,regionId,...}}
- 对标主灵感：save_inspiration {item:{id, anchor:true}}
- 看分级/冲突/体检：world_loom_read {action:'analyze'}
- 圆设定：world_loom_read {action:'reconcile_plan', conflictKey} → world_loom_write {action:'apply_reconcile', conflictKey, planId, changeIds, note}
- 写系列与章节：save_series → save_chapter {seriesId,title,content,...}（每章一篇完整正文；章节没有时间坐标时自动模糊顺延）→ 需要推动世界状态时再 save_event 绑定 chapterId，或用 effects 移动/生死/关系/区域状态
- 空间设计：save_layer 建地下/天空/室内层级 → save_region {layerId,...} 放置区域 → save_route 连接两地并写通行条件 → save_lore {mapVisible:true,regionId,layerId} 放置植物/动物/规则等设定钉点
- 撤回、重做与本地存档：world_loom_write {action:'undo'|'redo'}；{action:'create_save',name,note} 创建命名存档；{action:'restore_save',saveId} 回档；world_loom_read {action:'list_saves'} 查看存档
- 导出设定集：world_loom_read {action:'export_markdown'}

【原创化】camouflage 各开关默认 false；当用户要求防抄袭/换皮时，先 save_inspiration 打开对应开关，AI 生成时会自动执行替换与重写要求。
【时间】世界事件与 state_at 使用世界时间轴上的数字；章节时间使用各自系列的 timeline.unit，独立于世界时间轴。世界范围见 get_world 的 time 字段。`

export function registerWorldLoomTools(ctx, core) {
  const disposers = []
  const readTool = {
    name: 'world_loom_read',
    description: '读取和分析「织境 World Loom」世界观工作台的数据（本地、零模型调用）。用于：列出世界、读取世界结构、查看灵感/故事/设定/角色/事件、查看分级与冲突/高概念违背、查看某时间点的角色与区域状态、生成圆设定方案、导出 Markdown 设定集。修改数据请用 world_loom_write。',
    parameters: {
      type: 'object',
      properties: {
        action: { type: 'string', enum: ['help', 'list_worlds', 'get_world', 'analyze', 'state_at', 'reconcile_plan', 'export_markdown', 'list_saves'], description: '要执行的读取操作。help 返回字段速查。' },
        world: { type: 'string', description: '世界 id 或标题；省略时使用当前激活世界。' },
        time: { type: 'number', description: 'state_at 的时间点；省略时使用世界的 time.now。' },
        conflictKey: { type: 'string', description: 'reconcile_plan 的冲突标识（从 analyze 或 get_world 的 openConflicts 获得）。' },
        note: { type: 'string', description: 'reconcile_plan 的可选补充说明。' },
        full: { type: 'boolean', description: 'get_world 时返回完整数据（含全部正文）。默认 false 返回摘要。' },
      },
      required: ['action'], additionalProperties: false,
    },
    output,
    isConcurrencySafe: () => true,
    async execute(args) {
      try {
        const state = core.state()
        const action = args.action
        if (action === 'help') return asText(HELP)
        if (action === 'list_worlds') {
          return asText(state.worlds.map((w) => ({
            id: w.id, title: w.title, active: w.id === state.activeWorldId, isSample: !!w.isSample,
            counts: { inspirations: w.inspirations.length, series: w.series.length, chapters: w.chapters.length, lore: w.lore.length, characters: w.characters.length, regions: w.regions.length, layers: w.layers.length, routes: w.routes.length },
          })))
        }
        if (action === 'list_saves') return asText({ saves: core.saveList({}).saves })
        const world = requireWorld(state, args.world)
        if (action === 'get_world') return asText(worldSummary(world, args.full === true))
        if (action === 'analyze') {
          const a = analyzeWorld(world)
          return asText({
            worldId: world.id, title: world.title,
            ranking: world.inspirations.map((i) => ({ id: i.id, title: i.title, anchor: !!i.anchor, tier: a.ranking[i.id]?.tier, score: a.ranking[i.id]?.score, reasons: a.ranking[i.id]?.reasons, alignment: a.ranking[i.id]?.alignment, effectiveScope: a.ranking[i.id]?.effectiveScope })),
            conflicts: a.conflicts.map((c) => ({
              key: c.key, kind: c.kind, severity: c.severity, source: c.source, resolved: c.resolved, ignored: c.ignored,
              a: world.inspirations.find((i) => i.id === c.aId)?.title, b: c.bId ? world.inspirations.find((i) => i.id === c.bId)?.title : '高概念',
              reason: c.reason, resolution: c.resolution ? { strategy: c.resolution.strategy, planTitle: c.resolution.planTitle, changes: c.resolution.changes } : undefined,
            })),
            health: a.health,
          })
        }
        if (action === 'state_at') {
          const t = args.time === undefined ? world.time?.now ?? 0 : Number(args.time)
          const s = computeState(world, t)
          return asText({
            worldId: world.id, time: t, unit: world.time?.unit || '年',
            characters: Object.values(s.characters).filter((c) => c.born).map((c) => ({ id: c.id, name: c.name, title: c.title, lifeStatus: c.lifeStatus, age: c.age, regionId: c.regionId, region: regionName(world, c.regionId), tags: c.tags })),
            relations: s.relations.map((r) => ({ from: world.characters.find((c) => c.id === r.from)?.name || r.from, to: world.characters.find((c) => c.id === r.to)?.name || r.to, kind: r.kind, label: r.label })),
            regionStates: Object.entries(s.regionStates).map(([id, v]) => ({ regionId: id, region: regionName(world, id), ...v })),
            events: s.events.filter((e) => e.status !== 'future').map((e) => ({ id: e.id, title: e.title, at: e.at, end: e.end, status: e.status })),
          })
        }
        if (action === 'reconcile_plan') {
          if (!args.conflictKey) throw new Error('reconcile_plan 需要 conflictKey。')
          return asText(core.reconcilePlan({ worldId: world.id, conflictKey: args.conflictKey, note: args.note || '' }))
        }
        if (action === 'export_markdown') {
          return asText(core.exportMarkdown({ worldId: world.id }).markdown)
        }
        throw new Error(`未知 action：${action}`)
      } catch (err) {
        return { text: `world_loom_read 失败：${err?.message || err}` }
      }
    },
  }

  const writeTool = {
    name: 'world_loom_write',
    description: '写入「织境 World Loom」世界观工作台（本地、零模型调用）：创建/更新/删除世界、灵感、系列、章节、世界设定、空间层级、道路、角色、关系、区域、事件；标记忽略/重新打开冲突；应用圆设定了结方案；采纳生成草案；撤回/重做与本地存档/回档。先用 world_loom_read 的 help 或 get_world 了解字段与 id。每次修改都会刷新分析的本地状态机。',
    parameters: {
      type: 'object',
      properties: {
        action: {
          type: 'string',
          enum: [
            'create_world', 'import_world', 'update_world', 'delete_world',
            'save_inspiration', 'delete_inspiration', 'save_series', 'delete_series', 'save_chapter', 'delete_chapter',
            'save_lore', 'delete_lore', 'save_character', 'delete_character',
            'save_relation', 'delete_relation', 'save_region', 'delete_region', 'save_layer', 'delete_layer', 'save_route', 'delete_route',
            'save_event', 'delete_event', 'ignore_conflict', 'apply_reconcile', 'adopt_generation',
            'reorder_events',
            'undo', 'redo', 'create_save', 'restore_save', 'delete_save',
          ],
          description: '要执行的写入操作。',
        },
        world: { type: 'string', description: '世界 id 或标题；省略时使用当前激活世界。' },
        item: { type: 'object', description: 'save_* 操作的实体；带 id 为更新，不带 id 为新建。字段见 world_loom_read help。', additionalProperties: true },
        patch: { type: 'object', description: 'update_world 的补丁，可含 title, subtitle, highConcept, method, time, map。', additionalProperties: true },
        id: { type: 'string', description: 'delete_* 的实体 id。' },
        title: { type: 'string', description: 'create_world 的世界标题。' },
        filePath: { type: 'string', description: 'import_world 的工程 JSON 文件路径（世界或 {worlds:[...]} 工程格式；旧版工程会自动迁移）。' },
        template: { type: 'string', enum: ['blank', 'sample'], description: 'create_world 的模板，默认 blank。' },
        conflictKey: { type: 'string', description: 'ignore_conflict / apply_reconcile 的冲突标识。' },
        ignored: { type: 'boolean', description: 'ignore_conflict：true 忽略，false 恢复。' },
        planId: { type: 'string', description: 'apply_reconcile 的方案 strategy：merge/legend/revise/shelve/exception/rewrite。' },
        changeIds: { type: 'array', items: { type: 'string' }, description: 'apply_reconcile 要应用的改动 id（来自 reconcile_plan），如 ["c1","c2"]。' },
        note: { type: 'string', description: 'apply_reconcile 的补充说明，或 create_save 的存档备注。' },
        extraLore: { type: 'array', items: { type: 'object' }, description: 'apply_reconcile：AI 圆场额外写入的设定条款 [{title,category,content}]，可选。' },
        name: { type: 'string', description: 'create_save 的存档名称。' },
        saveId: { type: 'string', description: 'restore_save / delete_save 的存档 id。' },
        mode: { type: 'string', enum: ['world', 'story'], description: 'adopt_generation 的草案类型。' },
        draft: { type: 'object', description: 'adopt_generation 的草案对象（title, content, chapters, events, loreEntries 等）。', additionalProperties: true },
        affectsWorld: { type: 'boolean', description: 'adopt_generation：故事是否影响世界。' },
        inspirationIds: { type: 'array', items: { type: 'string' }, description: 'adopt_generation：关联的灵感 id。' },
        direction: { type: 'string', description: 'adopt_generation 的可选方向说明。' },
        ids: { type: 'array', items: { type: 'string' }, description: 'reorder_events：同一时间桶（同一年/时间段）内的事件 id 顺序；只改同桶内 seq，跨桶会被拒绝。' },
      },
      required: ['action'], additionalProperties: false,
    },
    output,
    async execute(args) {
      try {
        const action = args.action
        let worldId
        if (action === 'undo' || action === 'redo') {
          const res = await core.handle(action === 'undo' ? 'history.undo' : 'history.redo', {})
          return asText({ ok: true, action, label: res.label, history: res.history })
        }
        if (action === 'create_save') {
          const state = core.state(); const w = requireWorld(state, args.world)
          const res = await core.handle('save.create', { worldId: w.id, name: args.name, note: args.note || '' })
          return asText({ ok: true, action, worldId: w.id, save: res.save })
        }
        if (action === 'restore_save') {
          if (!args.saveId) throw new Error('restore_save 需要 saveId。')
          const res = await core.handle('save.restore', { saveId: args.saveId })
          return asText({ ok: true, action, worldId: res.worldId, name: res.name, label: res.label })
        }
        if (action === 'delete_save') {
          if (!args.saveId) throw new Error('delete_save 需要 saveId。')
          await core.handle('save.delete', { saveId: args.saveId })
          return asText({ ok: true, action, deleted: args.saveId })
        }
        if (action === 'create_world') {
          const res = await core.handle('world.create', { title: args.title, template: args.template })
          return asText({ ok: true, ...res, state: undefined })
        }
        if (action === 'import_world') {
          if (!args.filePath) throw new Error('import_world 需要 filePath（工程 JSON 的绝对或相对路径）。')
          const raw = JSON.parse(fs.readFileSync(args.filePath, 'utf8'))
          const res = await core.handle('world.import', { world: raw })
          return asText({ ok: true, action, worldId: res.worldId, title: raw.title || raw.world?.title || raw.worlds?.[0]?.title || '', activeWorldId: res.worldId })
        }
        const state = core.state()
        if (action === 'delete_world') {
          if (!args.world) throw new Error('delete_world 需要 world（id 或标题）。')
          const w = requireWorld(state, args.world)
          const res = await core.handle('world.delete', { worldId: w.id })
          return asText({ ok: true, deleted: w.title, activeWorldId: res.activeWorldId })
        }
        const world = requireWorld(state, args.world)
        worldId = world.id
        if (action === 'reorder_events') {
          if (!Array.isArray(args.ids) || args.ids.length < 2) throw new Error('reorder_events 需要 ids（至少 2 个事件 id）。')
          const res = await core.handle('event.reorder', { worldId, ids: args.ids })
          return asText({ ok: true, action, worldId, bucket: res.bucket, orderedIds: res.orderedIds, label: res.history && res.history.undoLabel })
        }
        const map = {
          save_inspiration: ['inspiration.save', 'item'], delete_inspiration: ['inspiration.delete', 'id'],
          save_series: ['series.save', 'item'], delete_series: ['series.delete', 'id'],
          save_chapter: ['chapter.save', 'item'], delete_chapter: ['chapter.delete', 'id'],
          save_lore: ['lore.save', 'item'], delete_lore: ['lore.delete', 'id'],
          save_character: ['character.save', 'item'], delete_character: ['character.delete', 'id'],
          save_relation: ['relation.save', 'item'], delete_relation: ['relation.delete', 'id'],
          save_region: ['region.save', 'item'], delete_region: ['region.delete', 'id'],
          save_layer: ['layer.save', 'item'], delete_layer: ['layer.delete', 'id'],
          save_route: ['route.save', 'item'], delete_route: ['route.delete', 'id'],
          save_event: ['event.save', 'item'], delete_event: ['event.delete', 'id'],
        }
        if (map[action]) {
          const [apiAction, key] = map[action]
          const value = args[key]
          if (value === undefined || value === null) throw new Error(`${action} 需要 ${key}。`)
          const res = await core.handle(apiAction, { worldId, [key]: value })
          const out = {}
          if (res.item) {
            out.item = res.item
            if (res.item.id) out.id = res.item.id
          }
          if (res.deleted) out.deleted = res.deleted
          return asText({ ok: true, action, worldId, ...out })
        }
        if (action === 'update_world') {
          const res = await core.handle('world.update', { worldId, patch: args.patch || {} })
          return asText({ ok: true, action, worldId, updated: true, state: undefined })
        }
        if (action === 'ignore_conflict') {
          if (!args.conflictKey) throw new Error('ignore_conflict 需要 conflictKey。')
          const res = await core.handle('conflict.ignore', { worldId, conflictKey: args.conflictKey, ignored: args.ignored !== false })
          return asText({ ok: true, action, conflictKey: res.conflictKey, ignored: res.ignored })
        }
        if (action === 'apply_reconcile') {
          if (!args.conflictKey || !args.planId) throw new Error('apply_reconcile 需要 conflictKey 与 planId。')
          const res = await core.handle('reconcile.apply', { worldId, conflictKey: args.conflictKey, planId: args.planId, changeIds: args.changeIds, note: args.note || '', extraLore: args.extraLore || [] })
          return asText({ ok: true, action, worldId, applied: res.applied, planTitle: res.planTitle, changeCount: res.changeCount, extraLoreTitles: res.extraLoreTitles || [], resolution: res.resolution })
        }
        if (action === 'adopt_generation') {
          if (!args.draft) throw new Error('adopt_generation 需要 draft。')
          const res = await core.handle('generation.adopt', { worldId, mode: args.mode || 'world', draft: args.draft, affectsWorld: !!args.affectsWorld, inspirationIds: args.inspirationIds || [], direction: args.direction || '' })
          return asText({ ok: true, action, worldId, seriesId: res.seriesId, chapterIds: res.chapterIds, loreIds: res.loreIds, characterIds: res.characterIds })
        }
        throw new Error(`未知 action：${action}`)
      } catch (err) {
        return { text: `world_loom_write 失败：${err?.message || err}` }
      }
    },
  }
  disposers.push(ctx.tools.register(readTool))
  disposers.push(ctx.tools.register(writeTool))
  return () => { for (const d of disposers.splice(0).reverse()) { try { d() } catch {} } }
}
