// Pure local map preview. No file, project, model, or network side effects.
const DIR = {
  'north-of': [0,-1], 'south-of': [0,1], 'east-of': [1,0], 'west-of': [-1,0],
  'northeast-of': [1,-1], 'northwest-of': [-1,-1], 'southeast-of': [1,1], 'southwest-of': [-1,1],
}
const MAX_PLACES = 600
const MAX_RELATIONS = 180
const MAX_ROADS = 1400
const safeText = value => typeof value === 'string' ? value.trim().slice(0,160) : ''
const normalize = value => safeText(value).normalize('NFKC').toLowerCase()
const bounded = (x,lo,hi) => x>=lo && x<=hi
const clamp = (x,lo,hi) => Math.max(lo,Math.min(hi,x))
const normAngle = a => ((a%360)+360)%360
const close = (a,b)=>Math.abs(a-b)<1e-7
const samePlane = (a,b) => (a.parentId??null)===(b.parentId??null) && (a.layerId??null)===(b.layerId??null)
const isProtected = p => p.locked===true || p.protected===true ||
  ['author-confirmed','confirmed-author-fact','source-confirmed'].includes(p.provenance?.kind ?? p.provenance)

const DEFAULT_BOUNDS = {minX:0,minY:0,maxX:900,maxY:660}
function checkBounds(input) {
  const bounds = {...DEFAULT_BOUNDS,...input}
  const {minX,minY,maxX,maxY}=bounds
  if(![minX,minY,maxX,maxY].every(x=>Number.isFinite(x)&&Math.abs(x)<=1e7) || !(maxX>minX && maxY>minY)){
    throw new Error('地图边界无效。')
  }
  return bounds
}
function inBounds(x,y,b) {
  return Number.isFinite(x)&&Number.isFinite(y)&&bounded(x,b.minX,b.maxX)&&bounded(y,b.minY,b.maxY)
}
function satisfied(a,b,d) {return (!d[0] || (a.x-b.x)*d[0]>1e-7) && (!d[1] || (a.y-b.y)*d[1]>1e-7)}
function boxFrom(b){return {loX:b.minX,hiX:b.maxX,loY:b.minY,hiY:b.maxY}}
function constrain(box,axis,sign,target,gap){
  if(!sign)return
  if(sign>0)box['lo'+axis]=Math.max(box['lo'+axis],target+gap)
  else box['hi'+axis]=Math.min(box['hi'+axis],target-gap)
}

/**
 * Deterministically propose edits to already-existing place features in the same plane.
 * x increases to the east, y increases south. Optional headings use degrees clockwise
 * from north. Omit heading for schemas that don't represent orientation.
 * No operation is applied by this function; callers must display/revalidate before commit.
 */
export function deriveSpatialApplication({
  places = [], relations = [], bounds, allowRoads = false, existingRoads = [], minGap,
} = {}) {
  if(!Array.isArray(places)||!Array.isArray(relations)||!Array.isArray(existingRoads) ||
    places.length>MAX_PLACES || relations.length>MAX_RELATIONS || existingRoads.length>MAX_ROADS) {
    throw new Error('地图预览的地点、关系或道路过多。')
  }
  const b=checkBounds(bounds)
  const gap = Number.isFinite(minGap) && minGap>0
    ? Math.min(minGap,Math.max(b.maxX-b.minX,b.maxY-b.minY))
    : Math.max(0.001,Math.min(b.maxX-b.minX,b.maxY-b.minY)*0.025)
  const byID=new Map(),byName=new Map(), ambiguousIDs=new Set(), ambiguousNames=new Set()
  for(const p of places){
    if(!p||typeof p!=='object')continue
    const id=safeText(p.id),name=normalize(p.name)
    if(!id)continue
    const rec={...p,id}
    if(byID.has(id))ambiguousIDs.add(id)
    else byID.set(id,rec)
    if(name){
      if(byName.has(name))ambiguousNames.add(name)
      else byName.set(name,rec)
    }
  }
  function locate(value){
    const text=safeText(value), name=normalize(value)
    if(ambiguousIDs.has(text))return {reason:'ambiguous-place'}
    if(byID.has(text))return {place:byID.get(text)}
    if(ambiguousNames.has(name))return {reason:'ambiguous-place'}
    if(!name||!byName.has(name)||ambiguousIDs.has(byName.get(name).id))return {reason:'missing-place'}
    return {place:byName.get(name)}
  }
  const no = new Map(), directions=[], facing=[], linking=[], lockedByFact=new Set()
  const reject=(row,reason)=>{if(!no.has(row.index))no.set(row.index,{index:row.index,from:row.from,to:row.to,kind:row.kind,reason})}
  for(let index=0;index<relations.length;index++){
    const rel=relations[index]
    const row={index,from:safeText(rel?.from),to:safeText(rel?.to),kind:safeText(rel?.kind)}
    const dir=Object.hasOwn(DIR,row.kind)?DIR[row.kind]:null
    if(!dir && row.kind!=='faces' && row.kind!=='leads-to'){
      reject(row,'unsupported-relation');continue
    }
    const src=locate(row.from),dst=locate(row.to)
    if(src.reason||dst.reason){reject(row,src.reason||dst.reason);continue}
    const a=src.place,z=dst.place
    if(a.id===z.id){reject(row,'same-place');continue}
    if(!samePlane(a,z)){reject(row,'different-map-plane');continue}
    if(!inBounds(a.x,a.y,b)||!inBounds(z.x,z.y,b)){reject(row,'invalid-position');continue}
    if(isProtected(rel)){lockedByFact.add(a.id);lockedByFact.add(z.id)}
    const enriched={...row,a,z,dir}
    if(dir) directions.push(enriched)
    else if(row.kind==='faces') facing.push(enriched)
    else linking.push(enriched)
  }

  const writable = p => !isProtected(p) && p.editable!==false && !lockedByFact.has(p.id)
  const outgoing=new Map()
  for(const row of directions){
    if(!outgoing.has(row.a.id))outgoing.set(row.a.id,[])
    outgoing.get(row.a.id).push(row)
  }
  const plans=new Map()
  for(const [id,rows] of outgoing){
    const source=rows[0].a
    const violations=rows.filter(r=>!satisfied(source,r.z,r.dir))
    if(!violations.length)continue
    if(!writable(source)){for(const row of violations)reject(row,'protected-place');continue}
    const box=boxFrom(b)
    for(const row of rows){
      const offsetX = !row.dir[0] || (source.x-row.z.x)*row.dir[0]>1e-7 ? Math.min(gap,0.0001) : gap
      const offsetY = !row.dir[1] || (source.y-row.z.y)*row.dir[1]>1e-7 ? Math.min(gap,0.0001) : gap
      constrain(box,'X',row.dir[0],row.z.x,offsetX)
      constrain(box,'Y',row.dir[1],row.z.y,offsetY)
    }
    if(box.loX>box.hiX||box.loY>box.hiY){
      for(const row of violations)reject(row,rows.length>1?'conflicting-directions':'outside-bounds')
      continue
    }
    const x=clamp(source.x,box.loX,box.hiX),y=clamp(source.y,box.loY,box.hiY)
    if([...byID.values()].some(p=>p.id!==id && samePlane(source,p)&&close(p.x,x)&&close(p.y,y))){
      for(const row of violations)reject(row,'occupied-position')
      continue
    }
    plans.set(id,{id,x,y,before:{x:source.x,y:source.y}})
  }
  const at=p=>plans.get(p.id)||p
  // A proposal must not invalidate an already-satisfied direction, a locked source,
  // or any separately proposed direction. Roll back the entire conflicting subset.
  while(plans.size){
    const abort=new Set()
    const positions=new Map()
    for(const p of byID.values()){
      if(!plans.has(p.id))continue
      const where=plans.get(p.id)
      const key=JSON.stringify([p.parentId??null,p.layerId??null,where.x,where.y])
      if(positions.has(key)){abort.add(p.id);abort.add(positions.get(key))}
      else positions.set(key,p.id)
    }
    for(const row of directions){
      if(!plans.has(row.a.id)&&!plans.has(row.z.id))continue
      if(satisfied(at(row.a),at(row.z),row.dir))continue
      if(satisfied(row.a,row.z,row.dir)||plans.has(row.a.id)||!writable(row.a)){
        if(plans.has(row.a.id))abort.add(row.a.id)
        if(plans.has(row.z.id))abort.add(row.z.id)
      }
    }
    if(!abort.size)break
    for(const id of abort){
      plans.delete(id)
      for(const row of outgoing.get(id)||[]) if(!satisfied(row.a,row.z,row.dir))reject(row,'dependent-layout-conflict')
    }
  }
  for(const row of directions)if(!satisfied(at(row.a),at(row.z),row.dir))reject(row,'requires-manual-layout')

  const headingPlans=new Map()
  const headingConflict=new Set()
  for(const row of facing){
    if(!Number.isFinite(row.a.heading)){reject(row,'heading-not-representable');continue}
    const start=at(row.a), end=at(row.z), dx=end.x-start.x,dy=end.y-start.y
    if(close(dx,0)&&close(dy,0)){reject(row,'coincident-places');continue}
    const heading=normAngle(Math.round(Math.atan2(dx,-dy)*180/Math.PI*10)/10)
    const old=headingPlans.get(row.a.id)
    if(headingConflict.has(row.a.id)){reject(row,'conflicting-headings');continue}
    if(old && !close(old.heading,heading)){
      for(const prior of old.rows)reject(prior,'conflicting-headings')
      reject(row,'conflicting-headings')
      headingPlans.delete(row.a.id)
      headingConflict.add(row.a.id)
      continue
    }
    if(close(normAngle(row.a.heading),heading)){
      if(old) old.rows.push(row)
      else headingPlans.set(row.a.id,{id:row.a.id,heading,before:{heading:row.a.heading},rows:[row],unchanged:true})
      continue
    }
    if(!writable(row.a)){reject(row,'protected-place');continue}
    if(old)old.rows.push(row)
    else headingPlans.set(row.a.id,{id:row.a.id,heading,before:{heading:row.a.heading},rows:[row]})
  }
  const roads=[]
  const roadKey=(from,to)=>JSON.stringify([from,to].sort())
  const roadsSeen=new Set(existingRoads.filter(r=>r&&typeof r.from==='string'&&typeof r.to==='string').map(r=>roadKey(r.from,r.to)))
  for(const row of linking){
    if(allowRoads!==true){reject(row,'road-not-representable');continue}
    if(!writable(row.a)){reject(row,'protected-place');continue}
    const key=roadKey(row.a.id,row.z.id)
    if(roadsSeen.has(key))continue
    roadsSeen.add(key)
    roads.push({from:row.a.id,to:row.z.id})
  }
  return {
    moves:[...plans.values()],
    headings:[...headingPlans.values()].filter(p=>!p.unchanged).map(({id,heading,before})=>({id,heading,before})),
    roads,
    skipped:[...no.values()].sort((a,b)=>a.index-b.index),
  }
}

