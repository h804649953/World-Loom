/* Local state machine, vector map canvas, and timeline bar. */

function clientStateAt(world, t, options = {}) {
  const time = Number(t) || 0
  const chars = {}
  for (const c of world.characters) {
    chars[c.id] = {
      ...c, tags: [...(c.tags || [])], born: c.birth === null || c.birth === undefined || time >= Number(c.birth),
      lifeStatus: T.life[c.lifeStatus] ? c.lifeStatus : 'alive', deathAt: null,
    }
  }
  const relations = (world.relations || []).filter((r) => r.from && r.to && chars[r.from] && chars[r.to]).map((r) => ({
    id: r.id, from: r.from, to: r.to, kind: T.relationKinds[r.kind] ? r.kind : 'other',
    label: r.label || (T.relationKinds[r.kind] || {}).label || '关系', base: true, active: true,
  }))
  const regionStates = {}
  const indexed = (world.events || []).map((e, i) => ({ e, i, bucket: eventBucketOf(e), seq: eventSeqOf(e, i) }))
    .sort((a, b) => a.bucket - b.bucket || a.seq - b.seq || (Number(a.e.at) || 0) - (Number(b.e.at) || 0) || a.i - b.i)
  const cut = options && options.eventCut && Number.isFinite(Number(options.eventCut.bucket))
    ? {
      bucket: Number(options.eventCut.bucket),
      count: Math.max(0, Math.floor(Number(options.eventCut.count) || 0)),
      hasSeqLimit: Number.isFinite(Number(options.eventCut.seqLimit)),
      seqLimit: Number.isFinite(Number(options.eventCut.seqLimit)) ? Number(options.eventCut.seqLimit) : null,
    } : null
  const perBucketIndex = new Map(); const perBucketCount = new Map()
  for (const item of indexed) { const k = item.bucket; const n = perBucketCount.get(k) || 0; perBucketIndex.set(item.i, n); perBucketCount.set(k, n + 1) }
  const eventStates = []
  for (const { e, i, bucket } of indexed) {
    const at = Number(e.at) || 0
    const end = e.end === null || e.end === undefined ? null : Number(e.end)
    let status; let include
    if (cut) {
      const inBucket = perBucketIndex.get(i) || 0
      if (bucket < cut.bucket) { status = 'past'; include = true }
      else if (bucket > cut.bucket) { status = 'future'; include = false }
      else if (cut.hasSeqLimit) {
        const seq = eventSeqOf(e, i)
        if (seq < cut.seqLimit) { status = 'past'; include = true }
        else if (seq === cut.seqLimit) { status = 'active'; include = true }
        else { status = 'future'; include = false }
      }
      else if (inBucket < cut.count) { status = inBucket === cut.count - 1 ? 'active' : 'past'; include = true }
      else { status = 'future'; include = false }
    } else {
      if (time < at) status = 'future'
      else if (end !== null && end > at) status = time <= end ? 'active' : 'past'
      else status = time === at ? 'active' : 'past'
      include = at <= time
    }
    eventStates.push({ ...e, bucket, seq: eventSeqOf(e, i), status })
    if (!include) continue
    for (const ef of e.effects || []) {
      if (ef.type === 'move') { if (chars[ef.characterId]) chars[ef.characterId].regionId = ef.regionId || null }
      else if (ef.type === 'life') {
        const c = chars[ef.characterId]
        if (c && T.life[ef.status]) { c.lifeStatus = ef.status; if (ef.status === 'dead') c.deathAt = at; if (ef.status === 'alive') c.deathAt = null }
      } else if (ef.type === 'tag') {
        const c = chars[ef.characterId]
        if (c) {
          const remove = new Set(ef.remove || [])
          c.tags = c.tags.filter((x) => !remove.has(x))
          for (const x of ef.add || []) if (x && !c.tags.includes(x)) c.tags.push(x)
        }
      } else if (ef.type === 'relation') {
        if (!ef.from || !ef.to || ef.from === ef.to || !chars[ef.from] || !chars[ef.to]) continue
        const kind = T.relationKinds[ef.kind] ? ef.kind : 'other'
        const label = ef.label || T.relationKinds[kind].label
        if (!relations.some((r) => r.active && r.from === ef.from && r.to === ef.to && r.kind === kind && r.label === label)) {
          relations.push({ id: `ev:${e.id}:${relations.length + 1}`, from: ef.from, to: ef.to, kind, label, active: true, base: false, sourceEventId: e.id })
        }
      } else if (ef.type === 'relationRemove') {
        for (const r of relations) {
          if (!r.active) continue
          const pair = (r.from === ef.from && r.to === ef.to) || (r.from === ef.to && r.to === ef.from)
          if (!pair) continue
          if (ef.kind && r.kind !== ef.kind) continue
          r.active = false
        }
      } else if (ef.type === 'region') {
        if (!ef.regionId) continue
        const prev = regionStates[ef.regionId] || {}
        regionStates[ef.regionId] = { control: ef.control !== undefined ? ef.control : (prev.control || ''), note: ef.note !== undefined ? ef.note : (prev.note || ''), eventId: e.id, at }
      }
    }
  }
  for (const c of Object.values(chars)) {
    c.age = c.birth !== null && c.birth !== undefined && c.born ? Math.max(0, Math.floor(time - Number(c.birth))) : null
    c.ageAtDeath = c.deathAt !== null && c.birth !== null && c.birth !== undefined ? Math.max(0, Math.floor(c.deathAt - Number(c.birth))) : null
    if (!c.born) c.lifeStatus = 'unknown'
  }
  return {
    t: time, characters: chars, regionStates, events: eventStates,
    relations: relations.filter((r) => r.active && chars[r.from] && chars[r.to] && chars[r.from].born && chars[r.to].born),
  }
}

function hashStr(s) {
  let h = 2166136261
  for (let i = 0; i < String(s).length; i += 1) { h ^= String(s).charCodeAt(i); h = Math.imul(h, 16777619) }
  return Math.abs(h)
}
const charColor = (c) => T.regionPalette[hashStr(c.name || c.id) % T.regionPalette.length]
const regionColor = (r) => r.color || T.regionPalette[hashStr(r.name || r.id) % T.regionPalette.length]

function blobPath(r) {
  let s = hashStr(`${r.id || r.name}-${r.kind}`)
  const rand = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296 }
  const n = 10
  const wob = r.kind === 'nature' ? 0.2 : 0.08
  const pts = []
  for (let i = 0; i < n; i += 1) {
    const a = (i / n) * Math.PI * 2 + (rand() - 0.5) * 0.18
    const rr = 1 + (rand() - 0.5) * 2 * wob
    pts.push([r.x + Math.cos(a) * r.rx * rr, r.y + Math.sin(a) * r.ry * rr])
  }
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
  const start = mid(pts[n - 1], pts[0])
  let d = `M ${start[0].toFixed(1)} ${start[1].toFixed(1)}`
  for (let i = 0; i < n; i += 1) {
    const p = pts[i]; const m = mid(pts[i], pts[(i + 1) % n])
    d += ` Q ${p[0].toFixed(1)} ${p[1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}`
  }
  return `${d} Z`
}

function subtreeIds(regions, rootId) {
  const out = new Set([rootId]); let changed = true
  while (changed) {
    changed = false
    for (const r of regions) if (r.parentId && out.has(r.parentId) && !out.has(r.id)) { out.add(r.id); changed = true }
  }
  return out
}

function regionDepth(regions, r) {
  let d = 0; let cur = r; const seen = new Set()
  while (cur && cur.parentId && !seen.has(cur.id)) { seen.add(cur.id); cur = regions.find((x) => x.id === cur.parentId); d += 1 }
  return d
}

/* Spatial layer helpers shared with the stage page. */
function regionLayerId(r) { return (r && r.layerId) || T.defaultLayerId }
function entityLayerId(world, entity) {
  if (entity && entity.layerId) return entity.layerId
  const r = entity && entity.regionId ? regionOf(world, entity.regionId) : null
  return r ? regionLayerId(r) : T.defaultLayerId
}
function onActiveLayer(world, entity, activeLayerId) {
  if (activeLayerId === 'all') return true
  const explicit = entity && entity.layerId
  if (explicit) return explicit === activeLayerId
  const r = entity && entity.regionId ? regionOf(world, entity.regionId) : null
  if (r) return regionLayerId(r) === activeLayerId
  return activeLayerId === T.defaultLayerId
}

/* ------------------------------------------------------------------ */
/* Map canvas                                                          */
/* ------------------------------------------------------------------ */

function MapCanvas({pin,tool,chooseAt,
  view, setView, world, regionsEff, allRegions, activeLayerId, stateAt, layers, layoutEdit, selected,
  highlightInsp, focusCharIds, focusChapterIds, focusRegionIds, chapterStatusMap, time, seriesMode,
  onPick, onClearSelection, onMoveRegion, multiSelect, pickedIds = [], onTogglePick,
}) {
  const svgRef = useRef(null)
  const dragRef = useRef(null)
  const dragPosRef = useRef(null)
  const [panning, setPanning] = useState(false)
  const [dragPos, setDragPos] = useState(null)
  const allR = allRegions || regionsEff
  const toSvg = useCallback((clientX, clientY) => {
    const svg = svgRef.current
    if (!svg) return { x: 0, y: 0 }
    const m = svg.getScreenCTM(); if (!m) return { x: 0, y: 0 }
    const pt = svg.createSVGPoint(); pt.x = clientX; pt.y = clientY
    const p = pt.matrixTransform(m.inverse())
    return { x: p.x, y: p.y }
  }, [])
  useEffect(() => {
    const el = svgRef.current; if (!el) return undefined
    const onWheel = (e) => {
      e.preventDefault()
      if(dragRef.current)return
      const svg = svgRef.current; const m = svg.getScreenCTM(); if (!m) return
      const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY
      const p = pt.matrixTransform(m.inverse())
      const factor = Math.exp(-e.deltaY * 0.0014)
      setView((v) => {
        const k = clamp(v.k * factor, 0.55, 7); const ratio = k / v.k
        return { k, x: p.x - (p.x - v.x) * ratio, y: p.y - (p.y - v.y) * ratio }
      })
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [setView])
  const effRegions = useMemo(() => regionsEff.map((r) => (dragPos && dragPos.id === r.id ? { ...r, x: dragPos.x, y: dragPos.y } : r)), [regionsEff, dragPos])
  const regionMap = useMemo(() => new Map(effRegions.map((r) => [r.id, r])), [effRegions])

  const suppress=useRef(false)
  const handle=layoutEdit&&tool==='select'&&selected?.kind==='region'?regionMap.get(selected.id):null
  const cancelDrag=()=>{
    dragRef.current=null;dragPosRef.current=null;setDragPos(null);setPanning(false)
  }
  useEffect(()=>{cancelDrag();chooseAt(null)},[activeLayerId,tool,layoutEdit])
  const onPointerDown=e=>{
    if(e.button!==0||dragRef.current)return
    suppress.current=false
    chooseAt(null)
    const start=toSvg(e.clientX,e.clientY)
    const d={start,pointer:e.pointerId,cx:e.clientX,cy:e.clientY,moved:false}
    if(handle&&!handle.__scope&&e.target.closest('[data-move-grip]')){
      Object.assign(d,{mode:'region',id:handle.id,orig:{x:handle.x,y:handle.y},scale:view.k})
    }else if(tool==='pan'){
      Object.assign(d,{mode:'pan',orig:{...view}})
    }else{
      if(e.target.closest('[data-wl-marker]')&&!layoutEdit)return
      const hits=document.elementsFromPoint(e.clientX,e.clientY)
        .filter(el=>svgRef.current.contains(el))
        .map(el=>el.closest('[data-wl-region-id]')?.dataset.wlRegionId)
      const items=[...new Set(hits)].map(id=>regionMap.get(id)).filter(r=>r&&!r.__scope)
      if(!items.length&&e.target.closest('[data-wl-marker]'))return
      Object.assign(d,{mode:'choose',items})
    }
    dragRef.current=d
    if(d.mode==='region'){
      try{svgRef.current.setPointerCapture(e.pointerId)}catch{}
      e.preventDefault()
    }
  }
  const onPointerMove=e=>{
    const d=dragRef.current
    if(!d||e.pointerId!==d.pointer)return
    if(!d.moved&&Math.hypot(e.clientX-d.cx,e.clientY-d.cy)<5)return
    if(!d.moved){
      d.moved=true;suppress.current=true
      try{svgRef.current.setPointerCapture(e.pointerId)}catch{}
    }
    if(d.mode==='choose')return
    const p=toSvg(e.clientX,e.clientY)
    const dx=p.x-d.start.x,dy=p.y-d.start.y
    if(d.mode==='pan'){
      setPanning(true)
      setView({k:d.orig.k,x:d.orig.x+dx,y:d.orig.y+dy})
    }else{
      const next={id:d.id,x:clamp(d.orig.x+dx/d.scale,0,1600),y:clamp(d.orig.y+dy/d.scale,0,1000)}
      dragPosRef.current=next;setDragPos(next)
    }
  }
  const onPointerUp=e=>{
    const d=dragRef.current
    if(!d||e.pointerId!==d.pointer)return
    const pos=dragPosRef.current
    cancelDrag()
    if(d.mode==='pan')return
    suppress.current=true
    if(d.mode==='region'){
      if(d.moved&&pos&&handle?.id===d.id)onMoveRegion(d.id,pos.x,pos.y)
      return
    }
    if(d.moved)return
    const rect=svgRef.current.getBoundingClientRect()
    if(d.items.length>1)chooseAt({items:d.items,x:e.clientX-rect.left,y:e.clientY-rect.top})
    else if(d.items.length)onPick('region',d.items[0].id)
    else onClearSelection()
  }
  const onRegionClick=(e,r)=>{e.stopPropagation();if(!dragRef.current&&!r.__scope)onPick('region',r.id)}


  /* markers */
  const activeTypes = new Set(typeListFor(world).filter((tp) => layers.types[tp] !== false))
  const pinned=selected?.kind==='inspiration'&&selected.id===pin?.id?pin.id:null
  const visInsp=world.inspirations.filter(i=>(activeTypes.has(i.type)||i.id===pinned)&&onActiveLayer(world,i,activeLayerId))

  const buckets = new Map(); const unassignedInsp = []
  for (const i of visInsp) {
    const r = i.regionId ? regionMap.get(i.regionId) : null
    if (r && !r.__scope) { if (!buckets.has(r.id)) buckets.set(r.id, []); buckets.get(r.id).push(i) } else unassignedInsp.push(i)
  }
  const inspPos = new Map()
  for (const [rid, list] of buckets) {
    const r = regionMap.get(rid)
    const cols = Math.max(1, Math.min(6, Math.floor((r.rx * 1.55) / 25) || 1))
    const rows = Math.ceil(list.length / cols)
    list.forEach((it, idx) => {
      const row = Math.floor(idx / cols); const col = idx % cols
      const inRow = Math.min(cols, list.length - row * cols)
      const x = r.x + (col - (inRow - 1) / 2) * 24
      const y = r.y + 4 + (row - (rows - 1) / 2) * 23
      inspPos.set(it.id, { x: clamp(x, r.x - r.rx * 0.8, r.x + r.rx * 0.8), y: clamp(y, r.y - r.ry * 0.5, r.y + r.ry * 0.58) })
    })
  }
  const chapterBuckets = new Map()
  if (layers.chapters !== false) {
    for (const ch of world.chapters) {
      if (!onActiveLayer(world, ch, activeLayerId)) continue
      const r = ch.regionId ? regionMap.get(ch.regionId) : null
      if (r && !r.__scope) { if (!chapterBuckets.has(r.id)) chapterBuckets.set(r.id, []); chapterBuckets.get(r.id).push(ch) }
    }
  }
  const chapterPos = new Map()
  for (const [rid, list] of chapterBuckets) {
    const r = regionMap.get(rid)
    list.forEach((ch, idx) => {
      if (r.kind === 'nature') chapterPos.set(ch.id, { x: r.x + clamp(r.rx * 0.5, 26, 80) + (idx - (list.length - 1) / 2) * 27, y: r.y - clamp(r.ry * 0.22, 10, 22) })
      else chapterPos.set(ch.id, { x: r.x + (idx - (list.length - 1) / 2) * 27, y: r.y - clamp(r.ry * 0.3, 12, 28) })
    })
  }
  const charBuckets = new Map()
  if (layers.characters !== false) {
    for (const c of Object.values(stateAt.characters)) {
      if (!c.born) continue
      const r = c.regionId ? regionMap.get(c.regionId) : null
      if (r && !r.__scope) { if (!charBuckets.has(r.id)) charBuckets.set(r.id, []); charBuckets.get(r.id).push(c) }
    }
  }
  const charPos = new Map()
  for (const [rid, list] of charBuckets) {
    const r = regionMap.get(rid)
    list.forEach((c, idx) => charPos.set(c.id, { x: r.x + (idx - (list.length - 1) / 2) * 27, y: r.y + clamp(r.ry * 0.74, 17, 88) }))
  }
  const visLore = layers.lore !== false ? world.lore.filter((l) => l.mapVisible && onActiveLayer(world, l, activeLayerId)) : []
  const loreBuckets = new Map(); const unassignedLore = []
  for (const l of visLore) {
    const r = l.regionId ? regionMap.get(l.regionId) : null
    if (r && !r.__scope) { if (!loreBuckets.has(r.id)) loreBuckets.set(r.id, []); loreBuckets.get(r.id).push(l) } else unassignedLore.push(l)
  }
  const lorePos = new Map()
  for (const [rid, list] of loreBuckets) {
    const r = regionMap.get(rid)
    list.forEach((l, idx) => {
      const x = r.x + clamp(r.rx * 0.58, 26, 86)
      const y = r.y - 8 + idx * 25 - (list.length - 1) * 6
      lorePos.set(l.id, { x: clamp(x, r.x - r.rx * 0.72, r.x + r.rx * 0.72), y: clamp(y, r.y - r.ry * 0.55, r.y + r.ry * 0.62) })
    })
  }
  const unassignedChapters = layers.chapters !== false ? world.chapters.filter((ch) => onActiveLayer(world, ch, activeLayerId) && (!ch.regionId || !regionMap.get(ch.regionId) || regionMap.get(ch.regionId).__scope)) : []
  const unassignedChars = layers.characters !== false ? Object.values(stateAt.characters).filter((c) => c.born && (!c.regionId || !regionMap.get(c.regionId) || regionMap.get(c.regionId).__scope)) : []
  const unassignedAll = [
    ...unassignedInsp.map((i) => ({ kind: 'inspiration', item: i })),
    ...unassignedChapters.map((ch) => ({ kind: 'chapter', item: ch })),
    ...unassignedChars.map((c) => ({ kind: 'character', item: c })),
    ...unassignedLore.map((l) => ({ kind: 'lore', item: l })),
  ]
  const zonePos = (idx) => (idx < 0 ? { x: 180, y: 770 } : { x: 78 + (idx % 8) * 30, y: 754 + Math.floor(idx / 8) * 26 })
  const zoneIndex = (kind, id) => unassignedAll.findIndex((u) => u.kind === kind && u.item.id === id)

  const centered=useRef(null)
  React.useLayoutEffect(()=>{
    if(!pinned||centered.current===pin.nonce||!visInsp.some(i=>i.id===pinned))return
    const pos=inspPos.get(pinned)||zonePos(zoneIndex('inspiration',pinned))
    centered.current=pin.nonce
    const k=2.25
    setView({k,x:800-pos.x*k,y:500-pos.y*k})
  },[pin,pinned,activeLayerId])
  /* opacity logic */
  const inspOpacity = (i) => {
    if (highlightInsp) {
      if (!highlightInsp.has(i.id)) return 0.12
      if (seriesMode) return 1
      return isActiveAt(i, time) ? 1 : 0.5
    }
    let op = seriesMode ? 1 : (isActiveAt(i, time) ? 1 : 0.25)
    if (i.status === 'draft') op *= 0.55
    return op
  }
  const charOpacity = (c) => {
    let op = 1
    if (focusCharIds) op = focusCharIds.has(c.id) ? 1 : 0.15
    if (c.lifeStatus === 'dead') op *= 0.55
    return op
  }
  const chapterOpacity = (ch) => {
    if (focusChapterIds) return focusChapterIds.has(ch.id) ? 1 : 0.18
    const st = chapterStatusMap && chapterStatusMap[ch.id] ? chapterStatusMap[ch.id] : 'active'
    if (st === 'other') return 0.24
    if (st === 'normal') return 0.88
    if (st === 'future') return 0.32
    if (st === 'past') return 0.72
    return 1
  }
  const regionOpacity = (r) => {
    if (r.__scope) return 0.42
    if (focusRegionIds && !focusRegionIds.has(r.id)) return 0.38
    return 1
  }
  const loreOpacity = (l) => {
    if (highlightInsp && (l.linkedInspirationIds || []).length && !(l.linkedInspirationIds || []).some((id) => highlightInsp.has(id))) return 0.28
    if (focusRegionIds && l.regionId && !focusRegionIds.has(l.regionId)) return 0.35
    return 1
  }
  const selectedId = selected ? `${selected.kind}:${selected.id}` : ''
  const anySelect = !!selected

  const adminRegions = effRegions.filter((r) => r.kind !== 'nature' || !r.overlay).sort((a, b) => regionDepth(allR, a) - regionDepth(allR, b))
  const overlayRegions = effRegions.filter((r) => r.kind === 'nature' && r.overlay)
  const fontSizeFor = (r) => {
    if (r.kind === 'nature') return 15
    const d = regionDepth(allR, r)
    return [26, 21, 18, 16, 14, 13, 13][Math.min(d, 6)]
  }

  /* routes */
  const routeNodes = []
  if (layers.routes !== false) {
    for (const rt of world.routes || []) {
      const a = allR.find((x) => x.id === rt.fromRegionId) || regionMap.get(rt.fromRegionId)
      const b = allR.find((x) => x.id === rt.toRegionId) || regionMap.get(rt.toRegionId)
      if (!a || !b) continue
      const layerA = regionLayerId(a); const layerB = regionLayerId(b)
      const inA = activeLayerId === 'all' || layerA === activeLayerId
      const inB = activeLayerId === 'all' || layerB === activeLayerId
      if (!inA && !inB) continue
      const crossLayer = layerA !== layerB
      const dx = b.x - a.x; const dy = b.y - a.y; const len = Math.hypot(dx, dy) || 1
      const nx = -dy / len; const ny = dx / len
      const bend = (hashStr(rt.id) % 2 ? 1 : -1) * clamp(len * 0.14, 22, 58)
      const cx = (a.x + b.x) / 2 + nx * bend; const cy = (a.y + b.y) / 2 + ny * bend
      const mx = a.x * 0.25 + cx * 0.5 + b.x * 0.25; const my = a.y * 0.25 + cy * 0.5 + b.y * 0.25
      const selectedRoute = selected && selected.kind === 'route' && selected.id === rt.id
      const op = focusRegionIds && !focusRegionIds.has(a.id) && !focusRegionIds.has(b.id) ? 0.2 : 1
      routeNodes.push({ rt, a, b, cx, cy, mx, my, selectedRoute, op, color: rt.color || (T.routeKinds[rt.kind] || {}).color || '#8b7a63', crossLayer, layerA, layerB, inA, inB, layerMode: activeLayerId !== 'all' })
    }
  }

  return h('svg', {
    ref: svgRef, className: cls('wl-map-svg', panning && 'is-panning',tool==='select'&&'is-editing'),
    viewBox: '0 0 1600 1000', preserveAspectRatio: 'xMidYMid meet', role: 'img', 'aria-label': '世界地图',
    onPointerDown, onPointerMove, onPointerUp, onPointerCancel:cancelDrag,onLostPointerCapture:cancelDrag,
    onPointerLeave:e=>{if(dragRef.current&&!e.currentTarget.hasPointerCapture(e.pointerId))cancelDrag()},
    onClickCapture:e=>{if(suppress.current){suppress.current=false;e.stopPropagation();e.preventDefault()}},
    onClick: (e) => { if (e.target === e.currentTarget || e.target.getAttribute('data-wl-bg') === '1') onClearSelection() },
  },
    h('defs', null,
      h('pattern', { id: 'wl-map-dots', width: 44, height: 44, patternUnits: 'userSpaceOnUse' },
        h('circle', { cx: 2, cy: 2, r: 1.2, fill: 'var(--wl-border2)', opacity: 0.55 }))),
    h('rect', { x: 0, y: 0, width: 1600, height: 1000, fill: 'var(--wl-surface2)', 'data-wl-bg': '1' }),
    h('rect', { x: 0, y: 0, width: 1600, height: 1000, fill: 'url(#wl-map-dots)', 'data-wl-bg': '1' }),
    h('g', { transform: `translate(${view.x} ${view.y}) scale(${view.k})` },
      adminRegions.map((r) => {
        const color = regionColor(r); const isSel = selectedId === `region:${r.id}`; const op = regionOpacity(r)
        return h('g', { key: r.id, 'data-wl-region-id': r.id, style: { cursor: tool==='pan'?'grab':'pointer', opacity: op } },
          h('path', {
            d: blobPath(r), fill: color, fillOpacity: r.__scope ? 0.04 : (isSel ? 0.18 : 0.075),
            stroke: isSel ? 'var(--wl-accent)' : color, strokeOpacity: isSel ? 1 : (r.__scope ? 0.32 : 0.62),
            strokeWidth: isSel ? 3.2 : 1.6, strokeDasharray: r.__scope ? '7 6' : undefined, strokeLinejoin: 'round', onClick: (e) => onRegionClick(e, r),
          }))
      }),
      overlayRegions.map((r) => {
        const color = regionColor(r); const isSel = selectedId === `region:${r.id}`; const op = regionOpacity(r)
        return h('g', { key: r.id, 'data-wl-region-id': r.id, style: { cursor: tool==='pan'?'grab':'pointer', opacity: op } },
          h('path', {
            d: blobPath(r), fill: color, fillOpacity: isSel ? 0.2 : 0.11, stroke: isSel ? 'var(--wl-accent)' : color,
            strokeOpacity: isSel ? 1 : 0.7, strokeWidth: isSel ? 3.2 : 1.5, strokeDasharray: '9 6', strokeLinejoin: 'round',
            onClick: (e) => onRegionClick(e, r),
          }))
      }),
      effRegions.map((r) => {
        const top = r.kind === 'nature' ? r.y - clamp(r.ry * 0.35, 12, 30) : r.y - clamp(r.ry * 0.58, 20, 165)
        const fs = fontSizeFor(r); const isSel = selectedId === `region:${r.id}`; const rs = stateAt.regionStates[r.id]; const op = regionOpacity(r); const color = regionColor(r)
        const depth = regionDepth(allR, r)
        // Declutter dense maps: at low zoom show labels only for top-level regions + the selected one;
        // keep pixel-icon tiles for regional/sub-region recognition, and reveal all names by zooming in or selecting.
        // A single-layer view is already scoped, so show every visible label/icon there (地标的标题不能消失).
        const layerMode = activeLayerId !== 'all'
        const showLabel = isSel || layerMode || view.k >= 1.25 || depth === 0
        const showRegionIcon = isSel || layerMode || view.k >= 1.2 || depth <= 2
        const iconY = showLabel ? top - 33 : top - 21
        return h('g', { key: `label-${r.id}`, 'data-wl-region-id': r.id, style: { cursor: tool==='pan'?'grab':'pointer', opacity: op }, onClick: (e) => onRegionClick(e, r) },
          h('title', null, `${r.name}${showLabel ? '' : ' · 放大或点击查看名称 / 详情'}`),
          showRegionIcon ? h(SvgIconTile, { world, iconId: resolveIcon(world, 'region', r), x: r.x - 11, y: iconY, size: 22, accent: color }) : null,
          showLabel ? h('text', {
            x: r.x, y: top, textAnchor: 'middle', fontSize: fs, fontWeight: r.kind === 'nature' ? 600 : 700,
            fontStyle: r.kind === 'nature' ? 'italic' : 'normal',
            fill: isSel ? 'var(--wl-accent)' : 'var(--wl-text)', paintOrder: 'stroke', stroke: 'var(--wl-surface2)',
            strokeWidth: Math.max(3, fs * 0.32), strokeLinejoin: 'round', opacity: r.kind === 'nature' ? 0.86 : 1,
            letterSpacing: fs > 17 ? '0.08em' : '0.02em', pointerEvents: 'none',
          }, r.name) : null,
          (rs && rs.control && !r.__scope) ? (() => {
            const pw = Math.max(46, rs.control.length * 11 + 18)
            return h('g', { transform: `translate(${r.x} ${r.y + clamp(r.ry * 0.86, 22, 108)})`, pointerEvents: 'none' },
              h('rect', { x: -pw / 2, y: -10, width: pw, height: 20, rx: 10, fill: 'var(--wl-accent)', opacity: 0.92 }),
              h('text', { y: 4, textAnchor: 'middle', fontSize: 10.5, fontWeight: 650, fill: '#fff' }, rs.control))
          })() : null)
      }),
      routeNodes.map(({ rt, a, b, cx, cy, mx, my, selectedRoute, op, color, crossLayer, layerA, layerB, inA, inB, layerMode }) => {
        const dash = rt.kind === 'air' ? '7 7' : rt.kind === 'tunnel' ? '2 6' : rt.kind === 'secret' ? '9 4 2 4' : undefined
        const w = selectedRoute ? 3.4 : 2
        const label = rt.name || '道路'
        const pw = Math.max(54, label.length * 12 + 22)
        const iconId = resolveIcon(world, 'route', rt)
        const openRoute = (e) => { e.stopPropagation(); onPick('route', rt.id) }
        const layerKindOf = (lid) => ((world.layers || []).find((l) => l.id === lid) || {}).kind || 'ground'
        const layerNameOf = (lid) => ((world.layers || []).find((l) => l.id === lid) || {}).name || ''

        // Cross-layer route in a single-layer view: no line to the hidden layer. Show a clear gate/portal
        // at the endpoint on THIS layer, with a short dashed stub pointing toward the other side and a
        // label that names both the route and its destination layer. Works in 地表 as well as 地下/天空.
        if (crossLayer && layerMode) {
          const here = inA ? a : b; const there = inA ? b : a
          const hereLayer = inA ? layerA : layerB; const otherLayer = inA ? layerB : layerA
          const dx = there.x - here.x; const dy = there.y - here.y; const len = Math.hypot(dx, dy) || 1
          const ux = dx / len; const uy = dy / len
          const dist = clamp((here.rx || 40) * 0.95 + 26, 54, 140)
          const gx = clamp(here.x + ux * dist, 30, 1570); const gy = clamp(here.y + uy * dist, 30, 970)
          const sx = here.x + ux * Math.min((here.rx || 30) * 0.42, 34); const sy = here.y + uy * Math.min((here.ry || 30) * 0.42, 28)
          const targetKind = layerKindOf(otherLayer); const hereKind = layerKindOf(hereLayer)
          const arrow = targetKind === 'underground' ? '↓' : targetKind === 'sky' ? '↑' : targetKind === 'ground' && (hereKind === 'underground' || hereKind === 'sky') ? '↑' : '↔'
          const gateText = `门 · ${excerpt(rt.name || '通道', 9)} ${arrow} ${excerpt(there.name, 8)}`
          const gw = Math.max(88, gateText.length * 10.8 + 18)
          // Flip the gate label using the *currently visible* viewport, not the whole 1600×1000 canvas,
          // so it is not clipped when the map is zoomed into a small region (e.g. 潮眼之下).
          const visL = -view.x / view.k; const visR = (1600 - view.x) / view.k
          const rightRoom = visR - gx; const leftRoom = gx - visL
          const dir = rightRoom >= 16 + gw + 8 ? 1 : (leftRoom >= 16 + gw + 8 ? -1 : (rightRoom >= leftRoom ? 1 : -1))
          const lx = dir === 1 ? 16 : -16 - gw
          const tx = dir === 1 ? 16 + gw / 2 : -16 - gw / 2
          return h('g', { key: rt.id, style: { opacity: op } },
            selectedRoute ? h('path', { d: `M ${sx} ${sy} L ${gx} ${gy}`, fill: 'none', stroke: 'var(--wl-accent)', strokeWidth: 9, opacity: 0.28, strokeLinecap: 'round', pointerEvents: 'none' }) : null,
            h('path', { d: `M ${sx} ${sy} L ${gx} ${gy}`, fill: 'none', stroke: color, strokeWidth: w, strokeDasharray: dash, strokeLinecap: 'round', opacity: 0.95, 'data-wl-marker': '1', style: { cursor: 'pointer' }, onClick: openRoute }),
            h('path', { d: `M ${sx} ${sy} L ${gx} ${gy}`, fill: 'none', stroke: 'transparent', strokeWidth: 15, 'data-wl-marker': '1', style: { cursor: 'pointer' }, onClick: openRoute }),
            h('g', { className: 'wl-route-gate', transform: `translate(${gx} ${gy})`, 'data-wl-marker': '1', style: { cursor: 'pointer' }, onClick: openRoute },
              h('title', null, `${rt.name || '通道'} · 跨层门：${arrow} 通往 ${there.name}（${layerNameOf(otherLayer)}）${rt.condition ? ` · 条件：${rt.condition}` : ''}`),
              h('rect', { x: -14, y: -14, width: 28, height: 28, fill: 'transparent' }),
              h(SvgIconTile, { world, iconId, x: -11, y: -11, size: 22, accent: color }),
              h('rect', { x: lx, y: -11, width: gw, height: 22, rx: 11, fill: 'var(--wl-surface)', stroke: selectedRoute ? 'var(--wl-accent)' : color, strokeWidth: selectedRoute ? 1.8 : 1.1, opacity: 0.97 }),
              h('text', { x: tx, y: 3.8, textAnchor: 'middle', fontSize: 10.5, fontWeight: 650, fill: 'var(--wl-text)', pointerEvents: 'none' }, gateText)))
        }

        // Full route (same layer in any view, or all-layers view). Cross-layer routes also get a gate icon
        // at BOTH endpoint regions, so each layer visibly owns an entrance/exit marker in 全部层级 view.
        let gateNodes = null
        if (crossLayer) {
          const dx = b.x - a.x; const dy = b.y - a.y; const len = Math.hypot(dx, dy) || 1
          const ux = dx / len; const uy = dy / len
          const ga = { x: clamp(a.x - ux * 24, 20, 1580), y: clamp(a.y - uy * 24, 20, 980) }
          const gb = { x: clamp(b.x + ux * 24, 20, 1580), y: clamp(b.y + uy * 24, 20, 980) }
          const gate = (key, p) => h('g', { key, className: 'wl-route-gate', transform: `translate(${p.x} ${p.y})`, 'data-wl-marker': '1', style: { cursor: 'pointer' }, onClick: openRoute },
            h('title', null, `${rt.name || '通道'} · 跨层门（${label}）${rt.condition ? ` · 条件：${rt.condition}` : ''}`),
            h('rect', { x: -13, y: -13, width: 26, height: 26, fill: 'transparent' }),
            h(SvgIconTile, { world, iconId, x: -10, y: -10, size: 20, accent: color }))
          gateNodes = h(React.Fragment, null, gate('gate-a', ga), gate('gate-b', gb))
        }
        return h('g', { key: rt.id, style: { opacity: op } },
          selectedRoute ? h('path', { d: `M ${a.x} ${a.y} Q ${cx} ${cy} ${b.x} ${b.y}`, fill: 'none', stroke: 'var(--wl-accent)', strokeWidth: 9, opacity: 0.3, strokeLinecap: 'round', pointerEvents: 'none' }) : null,
          h('path', { d: `M ${a.x} ${a.y} Q ${cx} ${cy} ${b.x} ${b.y}`, fill: 'none', stroke: color, strokeWidth: w, strokeDasharray: dash, strokeLinecap: 'round', opacity: 0.9, 'data-wl-marker': '1', style: { cursor: 'pointer' }, onClick: openRoute }),
          h('path', { d: `M ${a.x} ${a.y} Q ${cx} ${cy} ${b.x} ${b.y}`, fill: 'none', stroke: 'transparent', strokeWidth: 15, 'data-wl-marker': '1', style: { cursor: 'pointer' }, onClick: openRoute }),
          gateNodes,
          h('g', { transform: `translate(${mx} ${my})`, 'data-wl-marker': '1', style: { cursor: 'pointer' }, onClick: openRoute },
            h('title', null, `${label}${crossLayer ? ' · 跨层（两端都有门标记）' : ''}${rt.condition ? ` · 条件：${rt.condition}` : ''}`),
            h('rect', { x: -pw / 2, y: -11, width: pw, height: 22, rx: 11, fill: 'var(--wl-surface)', stroke: selectedRoute ? 'var(--wl-accent)' : color, strokeWidth: selectedRoute ? 1.8 : 1.1, opacity: 0.96 }),
            h('text', { y: 3.8, textAnchor: 'middle', fontSize: 11, fontWeight: 650, fill: 'var(--wl-text)', pointerEvents: 'none' }, excerpt(label, 10))))
      }),
      unassignedAll.length>0&&h('g', {'data-unassigned':true},
        h('rect', { x: 42, y: 704, width: 286, height: 48+Math.ceil(unassignedAll.length/8)*26+8, rx: 16, fill: 'none', stroke: 'var(--wl-border2)', strokeDasharray: '5 5', strokeWidth: 1.4, opacity: 0.75, 'data-wl-bg': '1' }),
        h('text', { x: 58, y: 728, fontSize: 12, fontWeight: 650, fill: 'var(--wl-muted)', letterSpacing: '0.08em', pointerEvents: 'none' }, `未归属 / 其他层级 · ${unassignedAll.length}`)),
      (layers.chapters !== false) ? world.chapters.map((ch) => {
        if (!onActiveLayer(world, ch, activeLayerId)) return null
        const pos = chapterPos.get(ch.id) || zonePos(zoneIndex('chapter', ch.id))
        if (!pos) return null
        const series = seriesOf(world, ch.seriesId) || {}
        const op = chapterOpacity(ch); const sel = selectedId === `chapter:${ch.id}`
        const status = (chapterStatusMap && chapterStatusMap[ch.id]) || 'active'
        return h('g', {
          key: ch.id, 'data-wl-marker': '1', transform: `translate(${pos.x} ${pos.y})`, style: { cursor: 'pointer', opacity: op },
          onClick: (e) => { e.stopPropagation(); onPick('chapter', ch.id) },
        },
          h('title', null, `第 ${(Number(ch.order) || 0) + 1} 章《${ch.title}》 · 《${series.title || ''}》${series.affectsWorld ? ' · 影响世界' : ''}`),
          (status === 'active' && op > 0.5) ? h('rect', { className: 'wl-story-halo', x: -14.5, y: -14.5, width: 29, height: 29, rx: 7, transform: 'rotate(45)', fill: 'none', stroke: 'var(--wl-accent)', strokeWidth: 1.6, opacity: 0.45 }) : null,
          sel ? h('circle', { r: 21, fill: 'none', stroke: 'var(--wl-accent)', strokeWidth: 2.6 }) : null,
          h('rect', { x: -10.5, y: -10.5, width: 21, height: 21, rx: 5, transform: 'rotate(45)', fill: sel ? 'var(--wl-accent)' : (series.color || '#333a4a'), stroke: '#fff', strokeWidth: 1.4 }),
          series.affectsWorld ? h('circle', { r: 16.5, fill: 'none', stroke: '#e0a13a', strokeWidth: 1.8 }) : null,
          h('text', { y: 3.8, textAnchor: 'middle', fontSize: 10, fontWeight: 700, fill: '#fff' }, '章'),
          (sel || view.k >= 1.3) ? h('text', { y: -24, textAnchor: 'middle', fontSize: 12.5, fontWeight: 650, fill: 'var(--wl-text)', paintOrder: 'stroke', stroke: 'var(--wl-surface2)', strokeWidth: 4, strokeLinejoin: 'round' }, excerpt(ch.title, 9)) : null)
      }) : null,
      (layers.lore !== false) ? visLore.map((l) => {
        const pos = lorePos.get(l.id) || zonePos(zoneIndex('lore', l.id))
        if (!pos) return null
        const meta = loreMetaFor(l.category)
        const sel = selectedId === `lore:${l.id}`; const op = loreOpacity(l)
        return h('g', {
          key: l.id, 'data-wl-marker': '1', transform: `translate(${pos.x} ${pos.y})`, style: { cursor: 'pointer', opacity: op },
          onClick: (e) => { e.stopPropagation(); onPick('lore', l.id) },
        },
          h('title', null, `设定「${l.title}」· ${l.category}${l.regionId ? ` · ${regionLabel(world, l.regionId)}` : ''}`),
          sel ? h('rect', { x: -14, y: -14, width: 28, height: 28, rx: 8, fill: 'none', stroke: 'var(--wl-accent)', strokeWidth: 2.6 }) : null,
          h('rect', { x: -12, y: -12, width: 24, height: 24, fill: 'transparent' }),
          h(SvgIconTile, { world, iconId: resolveIcon(world, 'lore', l), x: -11, y: -11, size: 23, accent: meta.color }))
      }) : null,
      (layers.characters !== false) ? Object.values(stateAt.characters).filter((c) => c.born).map((c) => {
        if (!onActiveLayer(world, c, activeLayerId)) return null
        const pos = charPos.get(c.id) || zonePos(zoneIndex('character', c.id))
        if (!pos) return null
        const op = charOpacity(c); const sel = selectedId === `character:${c.id}`; const color = charColor(c)
        return h('g', {
          key: c.id, 'data-wl-marker': '1', transform: `translate(${pos.x} ${pos.y})`, style: { cursor: 'pointer', opacity: op },
          onClick: (e) => { e.stopPropagation(); onPick('character', c.id) },
        },
          h('title', null, `${c.name} · ${T.life[c.lifeStatus]}`),
          sel ? h('circle', { r: 17, fill: 'none', stroke: 'var(--wl-accent)', strokeWidth: 2.6 }) : null,
          h('circle', { r: 12.5, fill: color, stroke: c.lifeStatus === 'dead' ? 'var(--wl-idle)' : '#fff', strokeWidth: 1.7, strokeDasharray: c.lifeStatus === 'dead' ? '3.5 2.5' : undefined }),
          h('text', { y: 4.3, textAnchor: 'middle', fontSize: 11.5, fontWeight: 700, fill: '#fff' }, (c.name || '?').slice(0, 1)),
          (() => { const acc = resolveAccessory(world, c); return acc ? h(SvgIconTile, { key: 'acc', world, iconId: acc, x: 4, y: -24, size: 17 }) : null })(),
          c.lifeStatus === 'dead' ? h('path', { d: 'M-3.5 -3.5 L3.5 3.5 M3.5 -3.5 L-3.5 3.5', stroke: '#fff', strokeWidth: 1.6, strokeLinecap: 'round' }) : null,
          (sel || (focusCharIds && focusCharIds.has(c.id)) || view.k >= 1.4) ? h('text', { y: 27, textAnchor: 'middle', fontSize: 11.5, fontWeight: 600, fill: 'var(--wl-text)', paintOrder: 'stroke', stroke: 'var(--wl-surface2)', strokeWidth: 4, strokeLinejoin: 'round' }, excerpt(c.name, 6)) : null)
      }) : null,
      (pinned?[...visInsp].sort((a,b)=>Number(a.id===pinned)-Number(b.id===pinned)):visInsp).map((i) => {
        const pos = inspPos.get(i.id) || zonePos(zoneIndex('inspiration', i.id))
        if (!pos) return null
        const meta = typeMetaFor(i.type, world); const op = inspOpacity(i); const sel = selectedId === `inspiration:${i.id}`
        const picked = pickedIds.includes(i.id); const pickedIndex = picked ? pickedIds.indexOf(i.id) : -1
        return h('g', {
          key: i.id, 'data-inspiration':i.id,'data-wl-marker': '1', transform: `translate(${pos.x} ${pos.y})`, style: { cursor: 'pointer', opacity: sel?1:op },
          onClick: (e) => { e.stopPropagation(); if (multiSelect || e.ctrlKey || e.metaKey || e.shiftKey) onTogglePick(i.id); else onPick('inspiration', i.id) },
        },
          h('title', null, `${i.title} · ${i.type}${i.anchor ? ' · 主灵感' : ''}${multiSelect ? ' · 点击加入/移出多选' : ''}`),
          (sel || picked) ? h('circle', { r: 17, fill: picked ? 'var(--wl-accent)' : 'none', fillOpacity: picked ? 0.18 : undefined, stroke: 'var(--wl-accent)', strokeWidth: 2.6 }) : null,
          i.anchor ? h('circle', { r: 13.5, fill: 'none', stroke: '#e0a13a', strokeWidth: 1.8 }) : null,
          h('circle', { r: 13, fill: 'transparent' }),
          h(SvgIconTile, { world, iconId: resolveIcon(world, 'inspiration', i), x: -11, y: -11, size: 22, accent: meta.color }),
          picked ? h('g', null,
            h('circle', { cx: 9, cy: -9, r: 7, fill: 'var(--wl-accent)', stroke: '#fff', strokeWidth: 1.4 }),
            h('text', { x: 9, y: -6.2, textAnchor: 'middle', fontSize: 8.2, fontWeight: 700, fill: '#fff' }, String(pickedIndex + 1))) : null)
      }),
      handle&&!handle.__scope&&h('g',{'data-move-grip':handle.id,transform:'translate('+handle.x+' '+handle.y+') scale('+(1/view.k)+')',style:{cursor:'move'}},
        h('title',null,'拖动 '+handle.name+' · 只移动此地点'),
        h('circle',{r:25,fill:'#20584e',stroke:'#fffdf5',strokeWidth:3}),
        h('path',{d:'M-15 0H15 M0 -15V15 M-9 -6L-15 0L-9 6 M9 -6L15 0L9 6 M-6 -9L0 -15L6 -9 M-6 9L0 15L6 9',stroke:'white',fill:'none',strokeWidth:2.6}))
    )
  )
}

/* ------------------------------------------------------------------ */
/* Timeline bar                                                        */
/* ------------------------------------------------------------------ */

function TimelineBar({ world, selectedSeriesId, t, setT, onTargetChange, onPickChapter, stateHint, events }) {
  const tl = selectedSeriesId ? seriesTimeline(world, selectedSeriesId) : null
  const wr = timeRange(world, null)
  const range = tl ? { min: tl.min, max: tl.max, unit: tl.unit } : wr
  const [playing, setPlaying] = useState(false)
  const span = Math.max(range.max - range.min, 1e-9)
  const inputStep = span <= 200 ? 0.01 : 1
  const playStep = Math.max(inputStep, span / 120)
  useEffect(() => { setPlaying(false) }, [selectedSeriesId, world.id])
  useEffect(() => {
    if (!playing) return undefined
    if (range.max <= range.min) { setPlaying(false); return undefined }
    const timer = setInterval(() => {
      setT((prev) => {
        const next = Math.min(range.max, prev + playStep)
        if (next >= range.max) setPlaying(false)
        return next
      })
    }, 150)
    return () => clearInterval(timer)
  }, [playing, range.max, range.min, playStep, setT])
  const pct = (v) => clamp(((v - range.min) / span) * 100, 0, 100)
  const fmt = (v) => formatTimeNumber(v, range.unit)
  const tickStatus = (from, to) => rangeStatusAt(from, to, t)
  const activeChapter = tl ? tl.chapterTimes.find((c) => t >= c.from && t <= c.to) : null
  const worldEvents = events || (world.events || [])
  const targetValue = selectedSeriesId ? `series:${selectedSeriesId}` : 'world'
  const title = tl ? `系列《${seriesOf(world, selectedSeriesId)?.title || ''}》 · 时间轴独立于世界纪年` : `世界时间轴 · ${(world.time && world.time.unit) || '年'}`
  return h('div', { className: 'wl-tl' },
    h('div', { className: 'wl-tl-top' },
      h('span', { className: 'wl-tl-label' }, h(Icon, { name: 'clock', size: 13 }), '时间轴'),
      h('select', { className: 'wl-input wl-input-sm wl-tl-select', value: targetValue, 'aria-label': '选择时间轴', onChange: (e) => onTargetChange(e.target.value === 'world' ? null : e.target.value.slice(7)) },
        h('option', { value: 'world' }, `世界时间轴 · ${wr.unit}`),
        (world.series || []).map((s) => h('option', { key: s.id, value: `series:${s.id}` }, `系列《${s.title}》· ${(s.timeline && s.timeline.unit) || wr.unit}`))),
      h('div', { className: 'wl-tl-now' },
        tl
          ? (activeChapter
            ? [h('span', { key: 'k', className: 'wl-badge' }, '当前章节'), h('b', { key: 't' }, `第 ${(Number(activeChapter.order) || 0) + 1} 章《${activeChapter.title}》`), activeChapter.label ? h('span', { key: 'l', className: 'wl-tl-sub' }, activeChapter.label) : null, activeChapter.source === 'fuzzy' ? h('span', { key: 'f', className: 'wl-badge' }, '模糊顺延') : null]
            : [h('span', { key: 't', className: 'wl-muted' }, '两章之间 · 可拖动或点章节刻度跳到某一章')])
          : [h('span', { key: 't' }, title)]),
      h('div', { className: 'wl-tl-play' },
        h('b', { className: 'wl-tl-value' }, fmt(t)),
        h('button', { type: 'button', className: 'wl-btn wl-btn-ghost wl-btn-sm', onClick: () => setPlaying(!playing), title: playing ? '暂停' : '播放', 'aria-label': playing ? '暂停时间轴' : '播放时间轴' }, h(Icon, { name: playing ? 'pause' : 'play', size: 13 }), h('span', { className: 'wl-btn-label' }, playing ? '暂停' : '播放')))),
    h('div', { className: 'wl-tl-track-wrap' },
      h('div', { className: 'wl-tl-track' },
        h('div', { className: 'wl-tl-rail' }),
        h('div', { className: 'wl-tl-progress', style: { width: `${pct(t)}%` } }),
        h('span', { className: 'wl-tl-thumb', style: { left: `${pct(t)}%` } }),
        tl ? tl.chapterTimes.map((ct) => {
          const st = tickStatus(ct.from, ct.to); const left = pct(ct.from)
          return h('button', {
            key: ct.chapterId, type: 'button', className: cls('wl-tl-tick', 'is-chapter', st === 'active' && 'is-active', st === 'future' && 'is-future', ct.source === 'fuzzy' && 'is-fuzzy'),
            style: { left: `${left}%` }, title: `第 ${(Number(ct.order) || 0) + 1} 章《${ct.title}》 · ${ct.label || (ct.source === 'fuzzy' ? '模糊顺延' : `${fmt(ct.from)}–${fmt(ct.to)}`)}`, 'aria-label': `跳到 ${ct.title}`,
            onClick: () => onPickChapter(ct.chapterId),
          }, h('span', { className: 'wl-tl-tick-dot' }))
        }) : worldEvents.map((e) => {
          const st = t < e.at ? 'future' : (e.end !== null && e.end !== undefined && e.end > e.at ? (t <= e.end ? 'active' : 'past') : (Math.abs(t - e.at) < inputStep * 1.1 ? 'active' : 'past'))
          return h('button', {
            key: e.id, type: 'button', className: cls('wl-tl-tick', 'is-event', st === 'active' && 'is-active', st === 'future' && 'is-future'),
            style: { left: `${pct(e.at)}%` }, title: `${e.at} ${wr.unit} · ${e.title}（${st === 'future' ? '尚未发生' : st === 'active' ? '正在发生' : '已发生'}）`, 'aria-label': `跳到事件 ${e.title}`,
            onClick: () => setT(clamp(e.at, range.min, range.max)),
          }, h('span', { className: 'wl-tl-tick-dot' }))
        }),
        h('input', {
          type: 'range', className: 'wl-tl-range', min: range.min, max: range.max, step: inputStep,
          value: clamp(t, range.min, range.max), 'aria-label': tl ? `系列时间轴（${range.unit}）` : '世界时间轴',
          onChange: (e) => setT(Number(e.target.value)),
        }),
      )),
    h('div', { className: 'wl-tl-bottom' },
      h('span', { className: 'wl-tl-bound' }, fmt(range.min)),
      stateHint ? h('span', { className: 'wl-tl-hint' }, h(Icon, { name: 'info', size: 12 }), stateHint) : null,
      h('span', { className: 'wl-tl-bound' }, fmt(range.max))))
}

/* v3 timeline: year scale for long spans, event sequence for short spans. */
function TimelineBarV3({
  world, selectedSeriesId, t, setT, onTargetChange, onPickChapter, stateHint,
  granularity = 'years', onGranularityChange, scopeEventBuckets = [], eventBucket = null,
  onEventBucketChange, eventCursor = 0, onEventCursorChange, onEditEvent, onReorderEvents, editMode = false,
}) {
  const tl = selectedSeriesId ? seriesTimeline(world, selectedSeriesId) : null
  const wr = timeRange(world, null)
  const range = tl ? { min: tl.min, max: tl.max, unit: tl.unit } : wr
  const unit = (granularity==='events'&&wr.unit) || range.unit || (world.time && world.time.unit) || '年'
  const rMin = Math.floor(Number(range.min) || 0)
  const rMax = Math.max(rMin + 1, Math.ceil(Number(range.max) || rMin + 1))
  const span = Math.max(rMax - rMin, 1)
  const [playing, setPlaying] = useState(false)
  const [dragId, setDragId] = useState(null)
  useEffect(() => { setPlaying(false) }, [selectedSeriesId, world.id, granularity])
  useEffect(() => {
    if (!playing || granularity !== 'years') return undefined
    const timer = setInterval(() => {
      setT((prev) => {
        const cur = clamp(Math.round(prev), rMin, rMax)
        const step = Math.max(1, Math.round(span / 120))
        const next = Math.min(rMax, cur + step)
        if (next >= rMax) setPlaying(false)
        return next
      })
    }, 150)
    return () => clearInterval(timer)
  }, [playing, granularity, rMax, rMin, span, setT])
  const pct = (v) => clamp(((Number(v) - rMin) / span) * 100, 0, 100)
  const fmt = (v) => formatTimeNumber(Math.round(Number(v) || 0), unit)
  const activeChapter = tl ? tl.chapterTimes.find((c) => t >= c.from && t <= c.to) : null
  const targetValue = selectedSeriesId ? `series:${selectedSeriesId}` : 'world'
  const title = tl ? `系列《${(seriesOf(world, selectedSeriesId) || {}).title || ''}》 · 时间轴独立于世界纪年` : `世界时间轴 · ${unit}`
  const buckets = scopeEventBuckets || []
  const strip=useRef(null)
  useEffect(()=>{
    const row=strip.current,card=row?.querySelector('.is-active')
    if(card)card.scrollIntoView({block:'nearest',inline:'nearest'})
    else if(row)row.scrollLeft=0
  },[eventCursor,eventBucket,granularity,selectedSeriesId,world.id])
  const activeBucket = eventBucket==='all'&&buckets.length ? {bucket:'all',count:buckets.reduce((n,b)=>n+b.count,0),events:buckets.flatMap(b=>b.events)} : buckets.find((b) => b.bucket === eventBucket) || null
  const activeEvent = activeBucket && eventCursor > 0 ? activeBucket.events[eventCursor - 1] : null
  const dropEvent = (targetId) => {
    if (!editMode || !activeBucket || !dragId || dragId === targetId) return
    const group=buckets.find(b=>b.events.some(e=>e.id===dragId))
    if(!group)return
    const ids = group.events.map((e) => e.id)
    const from = ids.indexOf(dragId); const to = ids.indexOf(targetId)
    if (from < 0 || to < 0) return
    ids.splice(from, 1); ids.splice(to, 0, dragId)
    if (onReorderEvents) onReorderEvents(ids)
    setDragId(null)
  }
  const timelineSelect = h('select', {
    className: 'wl-input wl-input-sm wl-tl-select', value: targetValue, 'aria-label': '选择时间轴',
    onChange: (e) => onTargetChange(e.target.value === 'world' ? null : e.target.value.slice(7)),
  },
    h('option', { value: 'world' }, `世界时间轴 · ${wr.unit}`),
    (world.series || []).map((s) => h('option', { key: s.id, value: `series:${s.id}` }, `系列《${s.title}》· ${(s.timeline && s.timeline.unit) || wr.unit}`)))
  return h('div', { className: cls('wl-tl', 'wl-tl-v3', granularity === 'events' && 'is-events-mode') },
    h('div', { className: 'wl-tl-top' },
      h('span', { className: 'wl-tl-label' }, h(Icon, { name: 'clock', size: 13 }), '时间轴'),
      timelineSelect,
      h(Segmented, { value: granularity, onChange: (v) => onGranularityChange && onGranularityChange(v), options: [{ value: 'years', label: '按年' }, { value: 'events', label: '按事件' }] }),
      h('div', { className: 'wl-tl-now' },
        granularity === 'events'
          ? (activeEvent
            ? [h('span', { key: 'k', className: 'wl-badge is-gold' }, '当前事件'), h('b', { key: 't' }, `事件 ${eventCursor} · ${activeEvent.title || '未命名事件'}`), h('span', { key: 'l', className: 'wl-tl-sub' }, `${activeEvent.at} ${unit}`)]
            : [h('span', { key: 't', className: 'wl-muted' }, activeBucket ? '起点 · 首个事件尚未发生' : '这条时间轴还没有事件')])
          : (tl
            ? (activeChapter
              ? [h('span', { key: 'k', className: 'wl-badge' }, '当前章节'), h('b', { key: 't' }, `第 ${(Number(activeChapter.order) || 0) + 1} 章《${activeChapter.title}》`), activeChapter.label ? h('span', { key: 'l', className: 'wl-tl-sub' }, activeChapter.label) : null, activeChapter.source === 'fuzzy' ? h('span', { key: 'f', className: 'wl-badge' }, '模糊顺延') : null]
              : [h('span', { key: 't', className: 'wl-muted' }, '两章之间 · 可拖动或点章节刻度跳到某一章')])
            : [h('span', { key: 't' }, title)])),
      h('div', { className: 'wl-tl-play' },
        granularity === 'events'
          ? h('b', { className: 'wl-tl-value' }, activeBucket ? `${eventCursor} / ${activeBucket.count}` : '—')
          : [h('b', { key: 'v', className: 'wl-tl-value' }, fmt(t)),
            h('button', { key: 'b', type: 'button', className: 'wl-btn wl-btn-ghost wl-btn-sm', onClick: () => setPlaying(!playing), title: playing ? '暂停' : '播放', 'aria-label': playing ? '暂停时间轴' : '播放时间轴' }, h(Icon, { name: playing ? 'pause' : 'play', size: 13 }), h('span', { className: 'wl-btn-label' }, playing ? '暂停' : '播放'))])),
    granularity === 'years'
      ? h('div', { className: 'wl-tl-track-wrap' },
        h('div', { className: 'wl-tl-track' },
          h('div', { className: 'wl-tl-rail' }),
          h('div', { className: 'wl-tl-progress', style: { width: `${pct(t)}%` } }),
          h('span', { className: 'wl-tl-thumb', style: { left: `${pct(t)}%` } }),
          tl
            ? tl.chapterTimes.map((ct) => {
              const st = rangeStatusAt(ct.from, ct.to, Math.round(t)); const left = pct(ct.from)
              return h('button', {
                key: ct.chapterId, type: 'button', className: cls('wl-tl-tick', 'is-chapter', st === 'active' && 'is-active', st === 'future' && 'is-future', ct.source === 'fuzzy' && 'is-fuzzy'),
                style: { left: `${left}%` }, title: `第 ${(Number(ct.order) || 0) + 1} 章《${ct.title}》 · ${ct.label || (ct.source === 'fuzzy' ? '模糊顺延' : `${fmt(ct.from)}–${fmt(ct.to)}`)}`, 'aria-label': `跳到 ${ct.title}`,
                onClick: () => onPickChapter(ct.chapterId),
              }, h('span', { className: 'wl-tl-tick-dot' }))
            })
            : buckets.map((b) => {
              const active = Math.round(t) === b.bucket
              return h('button', {
                key: b.bucket, type: 'button', className: cls('wl-tl-tick', 'is-event', active && 'is-active'),
                style: { left: `${pct(b.bucket)}%` }, title: `${fmt(b.bucket)} · ${b.count} 个事件${editMode ? '' : '（切到「按事件」可拖动排序）'}`, 'aria-label': `跳到 ${b.bucket} ${unit}`,
                onClick: () => setT(clamp(b.bucket, rMin, rMax)),
              }, h('span', { className: 'wl-tl-tick-dot' }))
            }),
          h('input', {
            type: 'range', className: 'wl-tl-range', min: rMin, max: rMax, step: 1,
            value: clamp(Math.round(Number(t) || 0), rMin, rMax), 'aria-label': tl ? `系列时间轴（${unit}）` : '世界时间轴',
            onChange: (e) => setT(Number(e.target.value)),
          })),
        h('div', { className: 'wl-tl-bottom' },
          h('span', { className: 'wl-tl-bound' }, fmt(rMin)),
          stateHint ? h('span', { className: 'wl-tl-hint' }, h(Icon, { name: 'info', size: 12 }), stateHint) : null,
          h('span', { className: 'wl-tl-bound' }, fmt(rMax))))
      : h('div', { className: 'wl-tl-events' },
        !buckets.length
          ? h('div', { className: 'wl-tl-empty' }, h(Icon, { name: 'clock', size: 14 }), '这条时间轴还没有事件。先到故事工坊或舞台新增事件。')
          : [
            h('div', { key: 'top', className: 'wl-tl-event-top' },
              h('select', { className: 'wl-input wl-input-sm wl-tl-select', value: activeBucket ? String(activeBucket.bucket) : '', 'aria-label': '筛选事件年份', onChange: (e) => onEventBucketChange && onEventBucketChange(e.target.value) },
                h('option',{value:'all'},'全部事件'),
              buckets.map((b) => h('option', { key: b.bucket, value: String(b.bucket) }, `${b.bucket} ${unit} · ${b.count} 个事件`))),
              h('span',{className:'wl-tl-small'},editMode?'同年拖动排序，跨年请点铅笔修改年份。':'点卡片查看当时的舞台，点铅笔编辑。布局编辑可调整同年顺序。')),
            activeBucket ? h('div', { key: 'strip', ref:strip, className: 'wl-events-strip', role: 'list' }, activeBucket.events.map((e, idx) => {
              const isPast = idx + 1 < eventCursor; const isActive = idx + 1 === eventCursor
              return h('div', {
                key: e.id, role: 'listitem', draggable: editMode,
                className: cls('wl-event-card', isActive && 'is-active', isPast && 'is-past', editMode && 'is-draggable'),
                onDragStart: (ev) => { if (!editMode) return; setDragId(e.id); try { ev.dataTransfer.effectAllowed = 'move'; ev.dataTransfer.setData('text/plain', e.id) } catch (_) {} },
                onDragEnd: () => setDragId(null),
                onDragOver: (ev) => { if (editMode && buckets.some(b=>b.bucket===eventBucketOf(e)&&b.events.some(x=>x.id===dragId))) { ev.preventDefault(); try { ev.dataTransfer.dropEffect = 'move' } catch (_) {} } },
                onDrop: (ev) => { ev.preventDefault(); dropEvent(e.id) },
                onClick: () => onEventCursorChange && onEventCursorChange(idx + 1),
                title: `${e.title}${e.summary ? `：${e.summary}` : ''}`,
              },
                h('div', { className: 'wl-event-card-head' },
                  h('span', { className: 'wl-event-grip' }, h(Icon, { name: editMode ? 'drag' : 'clock', size: 11 })),
                  h('span', { className: 'wl-event-num' }, `${e.at} ${unit} · #${idx+1}`),
                  h('button', { type: 'button', className: 'wl-event-edit', title: '编辑事件', 'aria-label': `编辑事件 ${e.title || ''}`, onClick: (ev) => { ev.stopPropagation(); if (onEditEvent) onEditEvent(e.id) } }, h(Icon, { name: 'edit', size: 11 }))),
                h('div', { className: 'wl-event-title' }, e.title || '未命名事件'),
                h('div', { className: 'wl-event-sub' }, excerpt(e.summary || '', 48) || `${e.at} ${unit}`),
                h('div', { className: 'wl-event-foot' },
                  isActive ? h('span', { className: 'wl-badge is-gold' }, '当前事件') : isPast ? h('span', { className: 'wl-badge' }, '已发生') : h('span', { className: 'wl-badge' }, '尚未发生'),
                  (e.participantIds || []).length ? h('span', { className: 'wl-tiny wl-dim' }, `${e.participantIds.length} 人`) : null)
              )
            })) : null,
            activeBucket ? h('div', { key: 'slider', className: 'wl-tl-event-slider' },
              h('span', { className: 'wl-tl-bound' }, '年表起点'),
              h('input', { type: 'range', className: 'wl-tl-range wl-event-range', min: 0, max: activeBucket.count, step: 1, value: clamp(eventCursor, 0, activeBucket.count), 'aria-label': '事件步骤', onChange: (e) => onEventCursorChange && onEventCursorChange(Number(e.target.value)) }),
              h('span', { className: 'wl-tl-bound' }, `事件 ${activeBucket.count}`)) : null,
            stateHint ? h('div', { key: 'hint', className: 'wl-tl-bottom' }, h('span', { className: 'wl-tl-hint' }, h(Icon, { name: 'info', size: 12 }), stateHint)) : null,
          ])
  )
}
