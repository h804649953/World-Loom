import assert from 'node:assert/strict'
import {test} from 'node:test'
import fs from 'node:fs/promises'
import path from 'node:path'
import os from 'node:os'
import {createSpatialSemantics,spatialCacheKey} from '../src/spatial-semantics.js'

const excerpt='教堂在旧城的东南角，入口朝向市场。小巷向北通往旅店。未寄出的第三封信仍藏在口袋深处。'
const relatedPlaces=[{id:'city-1',name:'旧城'},{id:'market-1',name:'市场'}]
const args={worldId:'world-1',chapterId:'chapter-1',excerpt,relatedPlaces}
const body={locations:[
 {name:'教堂',kind:'building',x:999},
 {name:'旧城',kind:'district'},
 {name:'市场',kind:'landmark'},
 {name:'小巷',kind:'street'},
 {name:'旅店',kind:'building'},
 {name:'不存在的假城',kind:'city'},
],relations:[
 {from:'教堂',to:'旧城',kind:'southeast-of'},
 {from:'教堂',to:'市场',kind:'faces'},
 {from:'小巷',to:'旅店',kind:'leads-to'},
 {from:'教堂',to:'不存在的假城',kind:'connected'},
],conflicts:[]}

async function tmp(t){
 const p=await fs.mkdtemp(path.join(os.tmpdir(),'spatial-semantics-test-'))
 t.after(()=>fs.rm(p,{force:true,recursive:true}))
 return p
}

test('key is deterministic by chapter excerpt and selected places, independent of selection order',()=>{
 assert.equal(spatialCacheKey(args),spatialCacheKey({...args,relatedPlaces:[...relatedPlaces].reverse()}))
 for(const patch of [{worldId:'world-2'},{chapterId:'chapter-2'},{excerpt:excerpt+'灯亮了。'},{relatedPlaces:relatedPlaces.slice(0,1)},{relatedPlaces:[relatedPlaces[0],{...relatedPlaces[1],name:'南市场'}]}]){
  assert.notEqual(spatialCacheKey(args),spatialCacheKey({...args,...patch}))
 }
})

test('unconfirmed miss sends nothing; confirmed extraction caches suggestions but not the source excerpt',async t=>{
 const dataDir=await tmp(t)
 const calls=[]
 const svc=createSpatialSemantics({dataDir,callModel:async ({prompt})=>{calls.push(JSON.parse(prompt));return JSON.stringify(body)}})
 assert.deepEqual(await svc.extract(args),{locations:[],relations:[],conflicts:[],cached:false,needsConfirmation:true})
 assert.equal(calls.length,0)
 assert.deepEqual(await fs.readdir(dataDir),[])
 const first=await svc.extract({...args,confirmSend:true})
 assert.equal(first.cached,false)
 assert.equal(first.cacheSaved,true)
 assert.equal(first.provenance.kind,'ai-suggestion')
 assert.equal(first.provenance.chapterId,args.chapterId)
 assert.equal(first.provenance.excerptHash.length,64)
 assert.deepEqual(calls,[{excerpt,relatedPlaces:['旧城','市场']}])
 assert.deepEqual(first.locations.find(x=>x.name==='教堂'),{name:'教堂',kind:'building',existingId:null})
 assert.equal(first.locations.find(x=>x.name==='旧城').existingId,'city-1')
 assert(!first.locations.some(x=>x.name==='不存在的假城'))
 assert.deepEqual(first.relations.map(x=>x.kind),['southeast-of','faces','leads-to'])
 const cacheDir=path.join(dataDir,'spatial-semantics-cache')
 const names=await fs.readdir(cacheDir)
 assert.equal(names.length,1)
 assert.match(names[0],/^[a-f0-9]{64}\.json$/)
 const file=await fs.readFile(path.join(cacheDir,names[0]),'utf8')
 assert(!file.includes(excerpt))
 assert(!file.includes('未寄出的第三封信'))
 const reopened=createSpatialSemantics({dataDir,callModel:async()=>{assert.fail('should never call a model on a valid cache hit')}})
 const hit=await reopened.extract({...args,relatedPlaces:[...relatedPlaces].reverse()})
 assert.equal(hit.cached,true)
 assert.deepEqual(hit.locations,first.locations)
 assert.deepEqual(hit.provenance,first.provenance)
 assert((await reopened.extract({...args,chapterId:'chapter-2'})).needsConfirmation)
 assert((await reopened.extract({...args,excerpt:excerpt+'今早起雾。'})).needsConfirmation)
 assert((await reopened.extract({...args,refresh:true})).needsConfirmation)
 assert.equal(calls.length,1)
})

test('invalid, oversized or canceled extraction cannot create a cache entry',async t=>{
 const dataDir=await tmp(t)
 let count=0
 const svc=createSpatialSemantics({dataDir,callModel:async()=>{count++;return '{"locations":[{"name":"凭空造出的地名"}],"relations":[],"conflicts":[]}'}})
 assert.throws(()=>svc.extract({...args,excerpt:'甲'.repeat(6001),confirmSend:true}),/6000/)
 await assert.rejects(svc.extract({...args,confirmSend:true}),/没有可核对/)
 const ac=new AbortController()
 ac.abort()
 await assert.rejects(svc.extract({...args,confirmSend:true},{signal:ac.signal}),{name:'AbortError'})
 assert.equal(count,1)
 assert.deepEqual(await fs.readdir(dataDir),[])
})

test('simultaneous confirmed requests for the same excerpt run the provider only once per service',async t=>{
 const dataDir=await tmp(t)
 let count=0
 const svc=createSpatialSemantics({dataDir,callModel:async()=>{count++;return JSON.stringify(body)}})
 const [a,b]=await Promise.all([svc.extract({...args,confirmSend:true}),svc.extract({...args,confirmSend:true})])
 assert.equal(count,1)
 assert.equal(a.cached,false)
 assert.equal(b.cached,true)
})



test('map.extract resolves place names from the active work and binds consent to the displayed model',async t=>{
 const {WorldLoomCore}=await import('../src/core.js')
 const dataDir=await tmp(t)
 const calls=[]
 const model={async *stream(input) {
  calls.push(input)
  yield {type:'text-delta',text:JSON.stringify({locations:[{name:'教堂',kind:'building'}],relations:[],conflicts:[]})}
 }}
 let modelName='fixture-first'
 const core=new WorldLoomCore({
  dataDir,getLlm:()=>model,
  getDefaultModel:()=>({provider:'fixture-provider',model:modelName}),
 })
 const world=core.store.state.worlds[0]
 const chapterId=world.chapters[0].id
 const place=world.regions[0]
 const before=JSON.stringify(core.store.state)
 const input={worldId:world.id,chapterId,excerpt,relatedPlaces:[{id:place.id,name:'NOT_TRUSTED'}]}
 const checked=await core.handle('map.extract',input)
 assert.equal(checked.needsConfirmation,true)
 assert.equal(checked.model,'fixture-first')
 assert.equal(checked.provider,'fixture-provider')
 assert.deepEqual(checked.relatedPlaces,[{id:place.id,name:place.name}])
 assert.equal(calls.length,0)

 modelName='fixture-second'
 const stale=await core.handle('map.extract',{...input,confirmSend:true,confirmedProvider:checked.provider,confirmedModel:checked.model})
 assert.equal(stale.needsConfirmation,true)
 assert.equal(stale.model,'fixture-second')
 assert.equal(calls.length,0)

 const good=await core.handle('map.extract',{...input,confirmSend:true,confirmedProvider:stale.provider,confirmedModel:stale.model})
 assert.equal(good.cached,false)
 assert.equal(good.provenance.chapterId,chapterId)
 assert.equal(calls.length,1)
 const request=JSON.stringify(calls[0])
 assert(request.includes(place.name))
 assert(request.includes('教堂在旧城的东南角'))
 assert(!request.includes('NOT_TRUSTED'))
 const cache=await core.handle('map.extract',input)
 assert.equal(cache.cached,true)
 assert.equal(calls.length,1)

 await assert.rejects(core.handle('map.extract',{...input,chapterId:'wrong-chapter',confirmSend:true}),/章节/)
 await assert.rejects(core.handle('map.extract',{...input,relatedPlaceIds:['other-world-place'],confirmSend:true}),/地点/)
 assert.equal(calls.length,1)
 assert.equal(JSON.stringify(core.store.state),before)
})

