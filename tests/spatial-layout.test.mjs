import assert from 'node:assert/strict'
import test from 'node:test'
import { deriveSpatialApplication } from '../src/spatial-layout.js'

const bounds={minX:0,minY:0,maxX:900,maxY:660}
const fixture=[
 {id:'oldtown',name:'旧城',x:400,y:230,parentId:'city',layerId:'surface',locked:true},
 {id:'church',name:'教堂',x:370,y:180,parentId:'city',layerId:'surface',heading:0},
 {id:'market',name:'市场',x:500,y:250,parentId:'city',layerId:'surface',provenance:'author-confirmed'},
 {id:'alley',name:'小巷',x:400,y:300,parentId:'city',layerId:'surface'},
 {id:'inn',name:'旅店',x:400,y:210,parentId:'city',layerId:'surface',protected:true},
]
const story=[
 {from:'教堂',to:'旧城',kind:'southeast-of'},
 {from:'教堂',to:'市场',kind:'faces'},
 {from:'小巷',to:'旅店',kind:'leads-to'},
]

test('the story case previews one local move, a heading, and a road, never mutates the snapshot',()=>{
 const places=structuredClone(fixture)
 const config={places,relations:story,bounds,minGap:20,allowRoads:true}
 const first=deriveSpatialApplication(config)
 assert.deepEqual(first,{
  moves:[{id:'church',x:420,y:250,before:{x:370,y:180}}],
  headings:[{id:'church',heading:90,before:{heading:0}}],
  roads:[{from:'alley',to:'inn'}],
  skipped:[],
 })
 assert.deepEqual(deriveSpatialApplication(config),first)
 assert.deepEqual(places,fixture)
})

test('confirmed and locked features are not changed; different planes and unsupported geometry are skipped',()=>{
 const places=[...fixture,{id:'port',name:'港口',x:14,y:50,parentId:'elsewhere',layerId:'surface'}]
 const result=deriveSpatialApplication({places,bounds,relations:[
  {from:'市场',to:'旧城',kind:'northwest-of'},
  {from:'oldtown',to:'market',kind:'faces'},
  {from:'教堂',to:'港口',kind:'southeast-of'},
  {from:'小巷',to:'旅店',kind:'leads-to'},
  {from:'教堂',to:'旧城',kind:'inside'},
  {from:'隐藏城市',to:'旧城',kind:'west-of'},
 ]})
 assert.deepEqual(result.moves,[])
 assert.deepEqual(result.headings,[])
 assert.deepEqual(result.roads,[])
 assert.deepEqual(result.skipped.map(x=>x.reason),[
  'protected-place','heading-not-representable','different-map-plane',
  'road-not-representable','unsupported-relation','missing-place',
 ])
})

test('existing roads are not duplicated, even in reverse, and already satisfied directions do not drift',()=>{
 const result=deriveSpatialApplication({places:fixture,bounds,allowRoads:true,existingRoads:[{from:'inn',to:'alley'}],
  relations:[{from:'小巷',to:'旅店',kind:'leads-to'},{from:'市场',to:'旧城',kind:'southeast-of'}],
 })
 assert.deepEqual(result,{moves:[],headings:[],roads:[],skipped:[]})
})

test('contradictory directions, impossible bounds and ambiguous names are never guessed',()=>{
 const duplicate={id:'church-2',name:'教堂',x:115,y:220,parentId:'city',layerId:'surface'}
 assert.equal(deriveSpatialApplication({places:[...fixture,duplicate],relations:story.slice(0,1)}).skipped[0].reason,'ambiguous-place')
 const result=deriveSpatialApplication({places:fixture,bounds,relations:[
  {from:'church',to:'market',kind:'north-of'},
  {from:'church',to:'market',kind:'south-of'},
 ]})
 assert.equal(result.moves.length,0)
 assert.equal(result.skipped[0].reason,'conflicting-directions')
 const {maxX,...rest}=bounds
 const outside=deriveSpatialApplication({places:fixture,bounds:{...rest,maxX:500},minGap:20,
  relations:[{from:'church',to:'market',kind:'east-of'}]})
 assert.equal(outside.moves.length,0)
 assert.equal(outside.skipped[0].reason,'outside-bounds')
})

test('simultaneous moves do not invalidate a protected satisfied spatial fact',()=>{
 const places=[
  {id:'a',name:'a',x:10,y:5,protected:true},
  {id:'b',name:'b',x:21,y:10},
  {id:'c',name:'c',x:8,y:15},
 ]
 const result=deriveSpatialApplication({places,bounds,minGap:4,
  relations:[{from:'a',to:'b',kind:'west-of'},{from:'b',to:'c',kind:'west-of'}]})
 assert.equal(result.moves.length,0)
 assert.equal(result.skipped[0].reason,'dependent-layout-conflict')
})


test('a confirmed relationship also protects its endpoints from unrelated suggested geometry',()=>{
 const result=deriveSpatialApplication({places:fixture,bounds,minGap:20,relations:[
   {from:'教堂',to:'市场',kind:'faces',provenance:{kind:'author-confirmed'}},
   {from:'教堂',to:'旧城',kind:'southeast-of'},
 ]})
 assert.deepEqual(result.moves,[])
 assert.deepEqual(result.headings,[])
 assert.deepEqual(result.skipped.map(row=>row.reason),['protected-place','protected-place'])
})

