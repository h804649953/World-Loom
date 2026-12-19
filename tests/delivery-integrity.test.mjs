
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { WorldLoomCore } from '../src/core.js'

function fixture(t) {
  const parent = fs.realpathSync(os.tmpdir())
  const dir = fs.mkdtempSync(path.join(parent, 'wl-delivery-'))
  t.after(() => {
    const checked = fs.realpathSync(dir)
    if (path.dirname(checked) !== parent || !path.basename(checked).startsWith('wl-delivery-')) {
      throw Error('Unexpected temporary fixture path')
    }
    fs.rmSync(checked, { recursive: true, force: true })
  })
  const core = new WorldLoomCore({ dataDir: dir })
  const w = core.statePayload().state.worlds[0]
  return { dir, core, w }
}
const read = (dir, file) => fs.readFileSync(path.join(dir, file))
const chapter = (core, worldId, id) => core.statePayload().state.worlds.find(w => w.id === worldId).chapters.find(c => c.id === id)

test('invalid history is preserved byte-for-byte and edits fail closed', (t) => {
  const {dir, core, w} = fixture(t)
  core.saveCreate({worldId:w.id,name:'Before damage'})
  const origWorld = read(dir, 'worlds.json')
  const damaged = Buffer.from('{"undoStack":[{"unterminated"', 'utf8')
  fs.writeFileSync(path.join(dir, 'history.json'), damaged)
  const reopened = new WorldLoomCore({dataDir:dir})
  assert.ok(reopened.historyState().history.writeBlocked)
  assert.throws(() => reopened.saveCreate({worldId:w.id,name:'Should fail'}), /原件未改动/)
  assert.deepEqual(read(dir, 'worlds.json'), origWorld)
  assert.deepEqual(read(dir, 'history.json'), damaged)
})

test('invalid world bytes are preserved; no sample replaces the broken world', (t) => {
  const {dir} = fixture(t)
  const origHistory = read(dir,'history.json')
  const damaged = Buffer.from('{"worlds":{null')
  fs.writeFileSync(path.join(dir,'worlds.json'), damaged)
  const reopened = new WorldLoomCore({dataDir:dir})
  assert.deepEqual(reopened.statePayload().state.worlds, [])
  assert.throws(() => reopened.createWorld({title:'Should fail'}), /原件未改动/)
  assert.deepEqual(read(dir,'history.json'), origHistory)
  assert.deepEqual(read(dir,'worlds.json'), damaged)
})

test('two clients with one core reject stale writes and do not lose winner text', (t) => {
  const {dir, core, w} = fixture(t)
  const ch = w.chapters[0]
  const first = core.saveChapter({worldId:w.id,item:{id:ch.id,expected:ch.updatedAt,content:'First writer'}}).item
  assert.notEqual(first.updatedAt, ch.updatedAt)
  assert.throws(() => core.saveChapter({worldId:w.id,item:{id:ch.id,expected:ch.updatedAt,content:'Stale writer'}}), /版本冲突/)
  assert.equal(chapter(new WorldLoomCore({dataDir:dir}),w.id,ch.id).content,'First writer')
})

test('two independent stores cannot overwrite each other even without a chapter token', (t) => {
  const {dir, core, w} = fixture(t)
  const b = new WorldLoomCore({dataDir:dir})
  const ch = w.chapters[0]
  core.saveChapter({worldId:w.id,item:{id:ch.id,content:'First independent store'}})
  assert.throws(() => b.saveChapter({worldId:w.id,item:{id:ch.id,content:'Second independent store'}}), /版本冲突/)
  assert.throws(() => b.saveCreate({worldId:w.id,name:'Also stale'}), /版本冲突/)
  assert.equal(chapter(new WorldLoomCore({dataDir:dir}),w.id,ch.id).content,'First independent store')
})

test('first draft, promotion, old text, and shared inspiration all survive reopening', (t) => {
 const {dir, core, w} = fixture(t)
 const [a,b] = w.chapters
 const inspiration = w.inspirations[0]
 const first = core.saveChapter({worldId:w.id,item:{id:a.id,expected:a.updatedAt,
    manuscript:{name:'Alternate ending',content:'A different ending'},
    linkedInspirationIds:[inspiration.id]}}).item
 assert.equal(first.content,a.content)
 assert.equal(first.manuscripts[0].content,'A different ending')
 core.saveChapter({worldId:w.id,item:{id:b.id,expected:b.updatedAt,linkedInspirationIds:[inspiration.id]}})
 const promoted = core.saveChapter({worldId:w.id,item:{id:a.id,expected:first.updatedAt,content:first.manuscripts[0].content}}).item
 assert.equal(promoted.content,'A different ending')
 assert.ok(promoted.manuscripts.some(x=>x.id===first.manuscripts[0].id))
 assert.ok(promoted.manuscripts.some(x=>x.source==='正文'&&x.content===a.content))
 const reopened = new WorldLoomCore({dataDir:dir})
 assert.deepEqual(chapter(reopened,w.id,a.id).manuscripts,promoted.manuscripts)
 const distinct = [a.id,b.id].map(id=>chapter(reopened,w.id,id).linkedInspirationIds)
 assert.deepEqual(distinct, [[inspiration.id],[inspiration.id]])
 reopened.saveChapter({worldId:w.id,item:{id:a.id,expected:promoted.updatedAt,linkedInspirationIds:[]}})
 assert.deepEqual(chapter(reopened,w.id,b.id).linkedInspirationIds,[inspiration.id])
 assert.ok(reopened.statePayload().state.worlds.find(x=>x.id===w.id).inspirations.some(x=>x.id===inspiration.id))
})

test('history write failure rolls back chapter state and in-memory undo bookkeeping', (t) => {
  const {dir, core, w} = fixture(t)
  const ch = w.chapters[0]
  const before = core.historyState().history.undoCount
  const persist = core.store.persistHistory
  core.store.persistHistory = () => { throw new Error('fixture disk full') }
  assert.throws(() => core.saveChapter({worldId:w.id,item:{id:ch.id,expected:ch.updatedAt,content:'Unwritten'}}), /fixture disk full/)
  core.store.persistHistory = persist
  assert.equal(core.historyState().history.undoCount,before)
  assert.equal(chapter(core,w.id,ch.id).content,ch.content)
  assert.equal(chapter(new WorldLoomCore({dataDir:dir}),w.id,ch.id).content,ch.content)
  core.saveChapter({worldId:w.id,item:{id:ch.id,expected:ch.updatedAt,content:'Retry successful'}})
  assert.equal(chapter(core,w.id,ch.id).content,'Retry successful')
})

test('scene changes belong to the current world, survive restart and reject stale saves', async (t) => {
  const { dir, core, w } = fixture(t)
  const scene = { format:'loom-plan-1', id:'plugin-'+w.id, title:'Map', nodes:[{id:'place',name:'Gate',geo:{plots:[{id:'plot'}]}}], events:[], links:[], roads:[], library:{chapters:[],book:{ideas:[]}} }
  await assert.rejects(core.handle('map.scene.save',{worldId:w.id,expectedRevision:null,scene:{...scene,id:'plugin-other'}}), /不匹配/)
  const {item} = await core.handle('map.scene.save',{worldId:w.id,expectedRevision:null,scene})
  await assert.rejects(core.handle('map.scene.save',{worldId:w.id,expectedRevision:null,scene}), /版本冲突/)
  const reopened = new WorldLoomCore({dataDir:dir})
  const persisted = reopened.statePayload().state.worlds.find(x=>x.id===w.id).stageScene
  assert.deepEqual(persisted,item)
  // Exercise the exact JSON envelope used by the application's Export/Import controls.
  const exportJson = JSON.stringify({format:'world-loom-world',version:2,exportedAt:new Date().toISOString(),
    world:reopened.statePayload().state.worlds.find(x=>x.id===w.id)})
  const imported = await reopened.handle('world.import',{world:JSON.parse(exportJson).world})
  const copy = reopened.statePayload().state.worlds.find(x=>x.id===imported.worldId).stageScene
  assert.equal(copy.data.id,'plugin-'+imported.worldId)
  assert.deepEqual(copy.data.nodes,scene.nodes)
  assert.notEqual(copy.revision,item.revision)
  const edited = await reopened.handle('map.scene.save',{worldId:imported.worldId,expectedRevision:copy.revision,
    scene:{...copy.data,title:'After import'}})
  assert.equal(edited.item.data.title,'After import')
})

test('conflict dispositions are reversible and stale evidence reopens the issue', async (t) => {
 const {dir, core, w} = fixture(t)
 const chosen = core.analyze({worldId:w.id}).analysis.conflicts.find(x=>x.source==='explicit')
 assert.ok(chosen)
 const fact = w.inspirations.find(x=>x.id===chosen.aId)
 await core.handle('conflict.disposition',{worldId:w.id,conflictKey:chosen.key,disposition:'foreshadow'})
 const reopened = new WorldLoomCore({dataDir:dir})
 const get = () => reopened.analyze({worldId:w.id}).analysis.conflicts.find(x=>x.key===chosen.key)
 assert.equal(get().disposition,'foreshadow')
 assert.equal(reopened.statePayload().state.worlds.find(x=>x.id===w.id).inspirations.find(x=>x.id===fact.id).text,fact.text)
 reopened.saveInspiration({worldId:w.id,item:{id:fact.id, title:fact.title+' (changed)' }})
 assert.equal(get().disposition,null)
 reopened.historyUndo()
 assert.equal(get().disposition,'foreshadow')
 await reopened.handle('conflict.disposition',{worldId:w.id,conflictKey:chosen.key,disposition:null})
 assert.equal(get().disposition,null)
})

test('undo restores chapter content but never reuses the stale editor token', (t) => {
  const {dir, core, w} = fixture(t)
  const initial = w.chapters[0]
  core.saveChapter({worldId:w.id,item:{id:initial.id,expected:initial.updatedAt,content:'Changed text'}})
  core.historyUndo()
  const back=chapter(core,w.id,initial.id)
  assert.equal(back.content,initial.content)
  assert.notEqual(back.updatedAt,initial.updatedAt)
  assert.throws(()=>core.saveChapter({worldId:w.id,item:{id:initial.id,expected:initial.updatedAt,content:'Stale edit'}}),/版本冲突/)
  assert.equal(chapter(new WorldLoomCore({dataDir:dir}),w.id,initial.id).content,initial.content)
})

