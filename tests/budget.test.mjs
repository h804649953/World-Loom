import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import {WorldLoomCore} from '../src/core.js'
import {configure} from '../src/connections.js'
import {routeModel,directory} from '../src/loom-model.js'
function host(t,events){
 const dataDir=fs.mkdtempSync(path.join(os.tmpdir(),'loom-budget-'))
 t.after(()=>fs.rmSync(dataDir,{recursive:true,force:true}))
 const requests=[]
 const core=new WorldLoomCore({dataDir,getLlm:()=>({async *stream(args){requests.push(args);yield*events}})})
 return {core,requests}
}
const opt={system:'test',messages:[{role:'user',content:'test'}]}
test('host output budget: rewrite sizing, depth, manual cap, probe and reset',async t=>{
 const {core,requests}=host(t,[{type:'text-delta',text:'答复'},{type:'finish',reason:{kind:'stop'},usage:{inputTokens:8,outputTokens:2}}])
 const call=extra=>routeModel(core,{task:'盲评',model:'default',depth:'快速',prompt:'文'.repeat(4000),...extra}).callLlm(opt)
 assert.equal((await call()).usage.outputTokens,2)
 assert.equal(requests[0].reasoningEffort,'off')
 assert.ok(requests[0].maxTokens>4000)
 for(const limit of [1,-1,255.5,65537])await assert.rejects(configure(core,'model.limit',{limit}))
 await configure(core,'model.limit',{limit:512})
 assert.equal(directory(core).limit,512)
 await call({depth:'深度'})
 assert.equal(requests[1].maxTokens,512)
 assert.equal(requests[1].reasoningEffort,'high')
 await call({check:true})
 assert.equal(requests[2].maxTokens,64)
 await configure(core,'model.limit',{limit:0})
 await call({task:'讨论'})
 assert.equal(requests[3].maxTokens,3200)
})
test('host truncation retains streamed text and distinguishes reasoning only',async t=>{
 for(const type of ['text-delta','reasoning-delta']){
  const {core}=host(t,[{type,text:'片段'},{type:'finish',reason:{kind:'max-tokens'}}])
  let text=''
  await assert.rejects(core.callLlm({...opt,onText:v=>text+=v}),type==='text-delta'?/部分正文/:/推理用尽/)
  assert.equal(text,type==='text-delta'?'片段':'')
 }
})
