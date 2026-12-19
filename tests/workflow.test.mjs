import test from 'node:test'
import assert from 'node:assert/strict'
import {WorldLoomCore} from '../src/core.js'
import {external,picture} from '../src/studio.js'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import {createServer} from 'node:http'
function make(){
 const dataDir=fs.mkdtempSync(path.join(os.tmpdir(),'loom-flow-'))
 const core=new WorldLoomCore({dataDir})
 const worldId=core.createWorld({title:'西风邮局',template:'post'}).worldId
 const find=()=>core.statePayload().state.worlds.find(w=>w.id===worldId)
 return {core,worldId,find,dataDir}
}
for(const [kind,table] of Object.entries({章节:'chapters',短篇:'series',主线:'series',人物:'characters',设定:'lore',舞台:'regions'})){
 test('多条灵感 · '+kind+' · 持久化',async()=>{
 const {core,worldId,find,dataDir}=make()
 const w=find(),ids=w.inspirations.map(x=>x.id)
 const target=kind==='舞台'?w.regions[0]:w.chapters[0]
 await core.handle('ideas.use',{worldId,ids,kind,target:target.id,expected:target.updatedAt,category:'规则',title:'夜邮',goal:'去海边'})
 const next=new WorldLoomCore({dataDir}).statePayload().state.worlds.find(x=>x.id===worldId)
 if(kind==='舞台')assert.ok(next.inspirations.every(i=>i.regionId===target.id))
 else if(kind==='章节'){assert.equal(next.chapters[0].content,w.chapters[0].content);assert.deepEqual(next.chapters[0].linkedInspirationIds,ids)}
 else assert.equal(next[table].length,w[table].length+1)
 })
}
test('旧版本不得覆盖新章节',async()=>{
 const {core,find,worldId}=make(),w=find()
 await assert.rejects(async()=>core.handle('ideas.use',{worldId,ids:[w.inspirations[0].id],kind:'章节',target:w.chapters[0].id,expected:'expired'}))
})
test('本地绘图服务协议及入库',async()=>{
 const {core}=make()
 const server=createServer((req,res)=>{res.end(JSON.stringify({images:[fs.readFileSync('src/west.png').toString('base64')]}))})
 await new Promise(r=>server.listen(0,'127.0.0.1',r))
 process.env.LOOM_IMAGE_URL='http://127.0.0.1:'+server.address().port
 try{const v=await picture(core,{prompt:'西风邮局'});assert.ok(core.resolveAsset(v.assetId))}finally{server.close();delete process.env.LOOM_IMAGE_URL}
})
test('本机模型返回分段文字',async()=>{
 const server=createServer((req,res)=>{res.write('data: {"choices":[{"delta":{"content":"纸');res.end('船"}}]}\n\ndata: [DONE]\n\n')})
 await new Promise(r=>server.listen(0,'127.0.0.1',r))
 process.env.LOOM_QWEN_URL='http://127.0.0.1:'+server.address().port
 let s=''
 try{await external({model:'qwen',prompt:'标题'},x=>s+=x.text);assert.equal(s,'纸船')}finally{server.close();delete process.env.LOOM_QWEN_URL}
})
