import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import {WorldLoomCore} from '../src/core.js'
test('北岸夜邮 · 独立建档、批量整理、保存及恢复',async t=>{
 const dataDir=fs.mkdtempSync(path.join(os.tmpdir(),'loom-sample-'))
 t.after(()=>fs.rmSync(dataDir,{recursive:true,force:true}))
 const core=new WorldLoomCore({dataDir})
 const old=JSON.stringify(core.state().worlds[0])
 const {worldId}=core.createWorld({title:'北岸夜邮',template:'northbank'})
 const current=()=>core.state().worlds.find(w=>w.id===worldId)
 const w=current()
 assert.equal(w.inspirations.length,28)
 assert.equal(w.chapters.length,4)
 assert.equal(w.layers.length,2)
 assert.ok(w.inspirations.every(i=>w.regions.some(r=>r.id===i.regionId)))
 const ids=w.inspirations.slice(0,4).map(i=>i.id)
 for(const [action,value] of [['add','归档'],['add','故事'],['remove','归档'],['tag','测试']]){
  await core.handle('inspiration.organize',{worldId,ids,action,value})
 }
 assert.ok(current().inspirations.slice(0,4).every(i=>i.tags.includes('测试')&&i.groups.includes('故事')&&!i.groups.includes('归档')))
 core.organize({worldId,ids,action:'move',value:'副线'})
 assert.deepEqual(current().inspirations[0].groups,['副线'])
 core.createWorld({title:'再建一份',template:'northbank'})
 const state=new WorldLoomCore({dataDir}).state()
 assert.equal(JSON.stringify(state.worlds[0]),old)
 assert.deepEqual(state.worlds.find(v=>v.id===worldId).inspirations[0].groups,['副线'])
 assert.ok(state.worlds.at(-1).inspirations.every(i=>!ids.includes(i.id)))
 assert.ok(core.sanitizeImportedWorld(current()).inspirations.some(i=>i.groups.includes('副线')))
})
