/* Inspiration library: cards, filters, and the editor modal. */

function blankInspiration() {
  return {
    title: '', text: '', processedText: '', type: '概念', scope: 'auto', status: 'inbox',
    source: { kind: 'original', ref: '' }, imageAssetId: '', regionId: null, layerId: '', x: null, y: null, icon: '',
    time: { from: null, to: null }, anchor: false, weight: 50, tags: [], links: [], alignment: null,
    camouflage: { names: false, places: false, concepts: false, description: false, transposition: false, recombination: false, maskMap: '' },
  }
}

function mergedInspiration(item, preset) {
  const base = blankInspiration()
  const src = { ...base, ...(item || {}) }
  src.source = { ...base.source, ...((item && item.source) || {}), ...((preset && preset.source) || {}) }
  src.time = { ...base.time, ...((item && item.time) || {}) }
  src.camouflage = { ...base.camouflage, ...((item && item.camouflage) || {}) }
  src.tags = [...((item && item.tags) || [])]
  src.links = [...((item && item.links) || [])]
  if (preset) for (const k of ['type', 'status', 'source', 'imageAssetId', 'title', 'regionId', 'layerId']) if (preset[k] !== undefined && k !== 'source') src[k] = preset[k]
  return src
}


const LOOM_LIBRARY_STYLE = `.wl-lib{
  --lib-paper:#f5f1e8;--lib-card:#fffcf5;--lib-ink:#292f2a;--lib-muted:#5d685e;--lib-rule:#d9d7ca;--lib-green:#264b3c;--lib-tint:#e5ebe2;--lib-gold:#9a6b37;
  min-height:100%;color:var(--lib-ink);background:var(--lib-paper);
}
.wl-lib *{box-sizing:border-box}
.wl-lib .wl-lib-header{display:flex;align-items:end;justify-content:space-between;gap:16px;flex-wrap:wrap;padding:16px 4px 22px;border-bottom:1px solid var(--lib-rule)}
.wl-lib .wl-lib-header h2{font-family:"Noto Serif SC","Songti SC",SimSun,serif;font-size:clamp(24px,3vw,36px);font-weight:700;line-height:1.15;margin:5px 0 7px;color:var(--lib-ink)}
.wl-lib .wl-lib-overline{font-size:11px;letter-spacing:.18em;color:var(--lib-green);font-weight:650}
.wl-lib .wl-lib-header p{margin:0;color:var(--lib-muted);font-size:13px}
.wl-lib .wl-lib-actions{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.wl-lib .wl-lib-primary{background:var(--lib-green);color:#fffcf5;border:1px solid var(--lib-green);border-radius:7px;padding:8px 14px;font:inherit;font-size:13px;font-weight:650;cursor:pointer}
.wl-lib .wl-lib-command{border:1px solid var(--lib-rule);border-radius:7px;background:var(--lib-card);color:var(--lib-green);cursor:pointer;padding:8px 11px;font-size:13px;white-space:nowrap}
.wl-lib .wl-lib-menu{position:relative}
.wl-lib .wl-lib-menu .wl-lib-dropdown{position:absolute;right:0;top:calc(100% + 5px);z-index:4;background:var(--lib-card);color:var(--lib-ink);border:1px solid var(--lib-rule);border-radius:8px;box-shadow:0 8px 24px #272c201c;padding:7px;min-width:145px;display:grid;gap:4px}
.wl-lib .wl-lib-menu:not([open]) .wl-lib-dropdown{display:none}
.wl-lib .wl-lib-shell{display:grid;grid-template-columns:clamp(132px,15vw,184px) minmax(0,1fr);gap:23px;padding-top:17px}
.wl-lib .wl-lib-rail{min-width:0;border-right:1px solid var(--lib-rule);padding:3px 13px 0 0}
.wl-lib .wl-lib-rail h3{font-size:11px;color:var(--lib-muted);font-weight:650;margin:6px 5px 10px}
.wl-lib .wl-lib-shelves{display:flex;flex-direction:column;gap:3px}
.wl-lib .wl-lib-shelves button{display:block;text-align:left;border:0;white-space:normal;background:none;font:inherit;font-size:13px;border-radius:6px;padding:8px 9px;color:var(--lib-muted);cursor:pointer}
.wl-lib .wl-lib-shelves button:hover,.wl-lib .wl-lib-shelves button[aria-pressed=true]{background:var(--lib-tint);color:var(--lib-green)}
.wl-lib .wl-lib-shelves button[aria-pressed=true]{font-weight:700}
.wl-lib .wl-lib-content{min-width:0}
.wl-lib .wl-lib-tools{align-items:center;display:flex;flex-wrap:wrap;gap:8px}
.wl-lib .wl-lib-search{display:flex;flex:1 1 255px;min-width:0;align-items:center;gap:9px;padding:0 11px;background:var(--lib-card);border:1px solid var(--lib-rule);border-radius:8px;color:var(--lib-green)}
.wl-lib .wl-lib-search input{width:100%;min-width:0;font:inherit;min-height:37px;border:0;background:transparent;color:var(--lib-ink);padding:0}
.wl-lib .wl-lib-search:focus-within{border-color:var(--lib-green);outline:1px solid var(--lib-green)}
.wl-lib .wl-lib-search input:focus{outline:none}
.wl-lib .wl-lib-search button{border:0;background:none;color:var(--lib-green);cursor:pointer;font:inherit;font-size:12px}
.wl-lib .wl-lib-tools .wl-segmented{border-color:var(--lib-rule);background:transparent;color:var(--lib-green)}
.wl-lib .wl-lib-tools .wl-seg.is-active{color:var(--lib-green);background:var(--lib-tint)}
.wl-lib .wl-lib-results{display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;align-items:center;margin:11px 1px 15px;color:var(--lib-muted);font-size:12px}
.wl-lib .wl-lib-filter .wl-lib-dropdown{min-width:240px;max-width:min(320px,85vw)}
.wl-lib .wl-lib-filter .wl-select{width:100%;color:var(--lib-ink);background:var(--lib-card);border-color:var(--lib-rule);min-height:32px}
.wl-lib .wl-lib-layout{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,252px),1fr));gap:13px}
.wl-lib .wl-lib-layout.is-list{display:grid;grid-template-columns:1fr;gap:0;border-top:1px solid var(--lib-rule)}
.wl-lib .wl-lib-layout.is-images{display:block;columns:3 205px;column-gap:13px}
.wl-lib .wl-lib-item{min-width:0;border:1px solid var(--lib-rule);border-radius:10px;overflow:hidden;background:var(--lib-card);color:var(--lib-ink)}
.wl-lib .is-list .wl-lib-item{border:0;border-bottom:1px solid var(--lib-rule);border-radius:0;background:none}
.wl-lib .is-images .wl-lib-item{display:inline-block;width:100%;break-inside:avoid;margin:0 0 13px}
.wl-lib .wl-lib-cover{display:block;width:100%;padding:0;border:0;background:var(--lib-tint);cursor:zoom-in}
.wl-lib .wl-lib-cover img{display:block;width:100%;height:auto;max-height:350px;object-fit:cover}
.wl-lib .is-cards .wl-lib-cover img{aspect-ratio:1.75}
.wl-lib .wl-lib-item-body{padding:13px 15px 14px}
.wl-lib .is-list .wl-lib-item-body{padding:7px 8px}
.wl-lib .wl-lib-item-title,.wl-lib .wl-lib-item-foot{display:flex;align-items:center;justify-content:space-between;gap:9px}
.wl-lib .wl-lib-item-foot{align-items:baseline}
.wl-lib .wl-lib-open{font:inherit;color:var(--lib-ink);font-size:16px;font-weight:680;background:none;border:0;padding:0;cursor:pointer;text-align:left;overflow-wrap:anywhere}
.wl-lib .is-list .wl-lib-open{font-size:14px}
.wl-lib .wl-lib-open:hover{text-decoration:underline;text-decoration-color:var(--lib-gold);text-underline-offset:.2em}
.wl-lib .wl-lib-meta,.wl-lib .wl-lib-source{font-size:12px;color:var(--lib-muted);min-width:0;overflow-wrap:anywhere}
.wl-lib .wl-lib-source{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px}
.wl-lib .wl-lib-snippet{margin:5px 0 8px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;color:var(--lib-ink);font-size:13px;line-height:1.55;white-space:pre-line;overflow-wrap:anywhere}
.wl-lib .is-list .wl-lib-snippet{-webkit-line-clamp:1;margin:2px 0 3px}
.wl-lib .wl-lib-related{font:inherit;font-size:11px;background:none;border:0;padding:2px 0;color:var(--lib-green);cursor:pointer;flex:none}
.wl-lib .wl-lib-related:hover{text-decoration:underline}
.wl-lib .wl-lib-preview{max-width:min(92vw,1050px);max-height:92vh;border:1px solid var(--lib-rule);border-radius:12px;background:var(--lib-card);color:var(--lib-ink);padding:16px}
.wl-lib .wl-lib-preview::backdrop{background:#141916a8}
.wl-lib .wl-lib-preview img{display:block;max-height:72vh;max-width:min(84vw,980px);object-fit:contain}
@media(max-width:760px){.wl-lib .wl-lib-shell{grid-template-columns:minmax(0,1fr);gap:9px}.wl-lib .wl-lib-rail{border-right:0;border-bottom:1px solid var(--lib-rule);padding:0 0 7px}.wl-lib .wl-lib-rail h3{display:none}.wl-lib .wl-lib-shelves{flex-direction:row;flex-wrap:wrap}.wl-lib .wl-lib-shelves button{padding:5px 7px;font-size:12px}}
@media(prefers-color-scheme:dark){.wl-lib{--lib-paper:#242b25;--lib-card:#2b342d;--lib-ink:#f3ead8;--lib-muted:#c4c8b9;--lib-rule:#536055;--lib-green:#cfe5d2;--lib-tint:#344a3e;--lib-gold:#d4b382}.wl-lib .wl-lib-primary{color:#21352b}}
`

const libraryMemories=new Map()
function loomLibraryState(id){
 if(!libraryMemories.has(id))libraryMemories.set(id,{})
 return libraryMemories.get(id)
}
function InspirationCard({ map,manage,multi,selected, choose, insp, onOpen, mode = 'cards', onPreview }) {
  const app = useApp()
  const { world, applyResult, toast } = app
  const title = insp.title || '未命名灵感'
  const status = T.statuses[insp.status]?.label || insp.status
  const metadata = [T.types[insp.type]?.label || insp.type, status, insp.regionId && regionLabel(world, insp.regionId)].filter(Boolean).join(' · ')
  const favorite = async () => {
    try {
      const result = await api('inspiration.save', { worldId: world.id, item: { id: insp.id, favorite: !insp.favorite } })
      applyResult(result)
      toast(insp.favorite ? '已取消收藏' : '已收藏', 'success')
    } catch (err) { toast(err.message, 'error') }
  }
  const thumb = insp.imageAssetId && mode !== 'list' ? h('button', { type: 'button', className: 'wl-lib-cover', onClick:multi?choose:onPreview, 'aria-label': '预览原图：' + title },
    h('img', { alt: title, src: assetUrl(insp.imageAssetId), loading: 'lazy', draggable: false })) : null
  return h('article', { className: cls('wl-lib-item',selected&&'paper-selected'),'data-idea':insp.id,onContextMenu:e=>{e.preventDefault();manage()},onDoubleClick:e=>{if(!multi&&!e.target.closest('button'))onOpen()},onClick:e=>{if(!e.target.closest('button'))choose(e)} },
    thumb,
    h('div', { className: 'wl-lib-item-body' },
      h('div', { className: 'wl-lib-item-title' },
        h('button', { className: 'wl-lib-open', type: 'button', onClick:choose,onDoubleClick:multi?undefined:onOpen,title:'单击查看，双击编辑 · '+title }, title),
        h('button', { type: 'button', className: cls('wl-star-btn', insp.favorite && 'is-on'), onClick: favorite, 'aria-pressed': !!insp.favorite, 'aria-label': '收藏：' + title, title: insp.favorite ? '取消收藏' : '收藏' }, h(Icon,{ name: 'star', size: 16, fill: insp.favorite }))),
      rawText(insp) ? h('p', { className: 'wl-lib-snippet' }, rawText(insp)) : null,
      h('div',{className:'wl-lib-item-foot'},
        h('div',{className:'wl-lib-meta'},metadata),
        multi?h('small',null,selected?'已选':'选择'):h(React.Fragment,null,
         h('button',{type:'button',className:'wl-lib-related',onClick:()=>map(insp)},insp.regionId?'在舞台定位':'关联地点'),
         h('button',{type:'button',className:'wl-lib-related','aria-label':'更多操作 · '+title,title:'更多操作',onClick:manage},'•••'))),
      insp.source?.ref ? h('div',{className:'wl-lib-source',title:insp.source.ref},'来源：'+insp.source.ref) : null))
}

function InspirationsPage() {
  const { world, analysis, openModal, applyResult, toast, openInWorkshop } = useApp()
  const app=useApp(),memory=loomLibraryState(world.id)
  const [multi,Multi]=useState(false),[marked,Mark]=useState([]),[fold,Fold]=useState(memory.fold??(window.innerWidth<800)),[size,Size]=useState(memory.size||'248')
  const [manage,Manage]=useState(null),[group,Group]=useState(''),[op,Op]=useState('add')
  const [count,Count]=useState(memory.count||80)
  const library=useRef()
  React.useLayoutEffect(()=>{
    const root=library.current
    let thin
    const ro=new ResizeObserver(([e])=>{
      const next=e.contentRect.width<764
      if(thin!==next){if(next)Fold(true);else if(thin)Fold(false);thin=next}
    })
    ro.observe(root);return()=>ro.disconnect()
  },[])
  const scroll=useRef(),rail=useRef(),range=useRef(),first=useRef(true)
  const groups=useMemo(()=>[...new Set(world.inspirations.flatMap(i=>i.groups||[]))].sort(),[world.inspirations])
  function organize(ids,action='add',name=''){
    Manage(ids);Op(action);Group(name)
  }
  async function saveGroup(){
    if(busy||!manage?.length||!group.trim())return
    setBusy(true)
    try{
      const r=await api('inspiration.organize',{worldId:world.id,ids:manage,value:group,action:op})
      applyResult(r);Manage(null);Multi(false);Mark([]);toast('已整理 '+r.count+' 条灵感 · 可撤回','success')
    }catch(e){toast(e.message,'error')}finally{setBusy(false)}
  }
  async function imageFile(file){
    if(!file?.type.startsWith('image/')||busy)return
    setBusy(true)
    try{
      const dataUrl=await compressImage(file)
      const r=await api('asset.upload',{dataUrl,name:file.name})
      openModal('inspiration',{preset:{source:{kind:'image'},imageAssetId:r.assetId||r.id,title:file.name.replace(/\.[^.]+$/,'')}})
    }catch(e){toast(e.message,'error')}finally{setBusy(false)}
  }
  function map(i){
    if(!regionOf(world,i.regionId)){
      toast(i.regionId?'原地点已删除，请重新关联':'请在编辑窗口关联地点','info')
      openInsp(i);return
    }
    Object.assign(memory,{returnId:i.id,scroll:scroll.current?.scrollTop||0,rail:rail.current?.scrollTop||0})
    app.openMapRecord('inspiration',i.id)
  }
  function choose(i,e={}){
    if(multi||e.ctrlKey||e.metaKey||e.shiftKey){
      Multi(true)
      const a=list.findIndex(x=>x.id===range.current),b=list.indexOf(i)
      if(e.shiftKey&&a>=0)Mark([...new Set([...marked,...list.slice(Math.min(a,b),Math.max(a,b)+1).map(x=>x.id)])])
      else Mark(marked.includes(i.id)?marked.filter(id=>id!==i.id):[...marked,i.id])
    }else {pick(i.id);if(rail.current.closest('.wl-main').clientWidth<800)Fold(true)}
    range.current=i.id
  }


  const quickKey='loom-quick-'+world.id
  const [picked,pick]=useState(memory.picked||null),[quick,setQuick]=useState(()=>{try{return sessionStorage.getItem(quickKey)||''}catch{return ''}}),[busy,setBusy]=useState(false)
  useEffect(()=>{try{if(quick)sessionStorage.setItem(quickKey,quick);else sessionStorage.removeItem(quickKey)}catch{}},[quick,quickKey])
  async function collect(){
    const text=quick.trim()
    if(!text||busy)return
    setBusy(true)
    try{
      const r=await api('inspiration.save',{worldId:world.id,item:{title:[...text].slice(0,22).join(''),text,status:'inbox',source:{kind:'original'}}})
      applyResult(r);setQuick('');reset();scroll.current.scrollTop=0;setMode('cards');setSort('updated');pick(r.item.id);toast('已收进灵感库','success')
    }catch(e){toast(e.message,'error')}finally{setBusy(false)}
  }
  async function linkChapter(c,x){
    if(busy)return
    const ids=new Set(c.linkedInspirationIds||[])
    if(ids.has(x.id))ids.delete(x.id);else ids.add(x.id)
    setBusy(true)
    try{
      const r=await api('chapter.save',{worldId:world.id,item:{id:c.id,expected:c.updatedAt,linkedInspirationIds:[...ids]}})
      applyResult(r);toast(ids.has(x.id)?'已关联章节':'已解除关联，原文保留','success')
    }catch(e){toast(e.message,'error')}finally{setBusy(false)}
  }
  const [query, setQuery] = useState(memory.query??'')
  const [shelf, setShelf] = useState(memory.shelf??'all')
  const [status, setStatus] = useState(memory.status??'all')
  const [type, setType] = useState(memory.type??'all')
  const [onlyAnchors, setOnlyAnchors] = useState(memory.onlyAnchors??false)
  const [sort, setSort] = useState(memory.sort??'updated')
  const [mode, setMode] = useState(() => memory.mode||( ['cards','list','images'].includes(loadPrefs().inspirationView) ? loadPrefs().inspirationView : 'cards'))
  const [preview, setPreview] = useState(null)
  const previewDialog = useRef(null)
  useEffect(() => {
    if (preview && previewDialog.current && !previewDialog.current.open) previewDialog.current.showModal()
  }, [preview])
  const shelves = [['all','全部'],['fav','收藏'],['unused','尚未引用'],['inbox','待整理'],['main','已引用 · 主线'],['short','已引用 · 短篇 / 支线'],['lore','已引用 · 世界设定'],['saved','暂存'],['people','已引用 · 人物'],...groups.map(g=>['group:'+g,g])]
  const shelfIndex = useMemo(() => {
    const seriesKinds = new Map((world.series || []).map(series => [series.id, series.kind]))
    const out = { main: new Set(), short: new Set(), lore: new Set(), people:new Set(world.characters.flatMap(c=>c.linkedInspirationIds||[])) }
    for (const ch of world.chapters || []) {
      const kind = seriesKinds.get(ch.seriesId)
      if (!kind) continue
      for (const id of ch.linkedInspirationIds || []) out[kind === 'main' ? 'main' : 'short'].add(id)
    }
    for (const record of world.lore || []) for (const id of record.linkedInspirationIds || []) out.lore.add(id)
    return out
  }, [world.series, world.chapters, world.lore,world.characters])
  const shelfCounts=useMemo(()=>{
    const counts=new Map()
    for(const i of world.inspirations)for(const group of i.groups||[])counts.set(group,1+(counts.get(group)||0))
    return counts
  },[world.inspirations])
  const inShelf = (i, key) => key === 'all' || (key==='fav'?i.favorite:key==='unused'?!shelfIndex.people.has(i.id)&&!shelfIndex.main.has(i.id)&&!shelfIndex.short.has(i.id)&&!shelfIndex.lore.has(i.id):key.startsWith('group:')?i.groups?.includes(key.slice(6)):key === 'inbox' ? i.status === 'inbox' : key === 'saved' ? i.status === 'draft' : shelfIndex[key]?.has(i.id))
  const tierOrder = { core: 0, pillar: 1, support: 2, accent: 3 }
  const list = useMemo(() => {
    const terms = query.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean)
    const out = world.inspirations.filter((i) => {
      if (!inShelf(i, shelf)) return false
      if (status !== 'all' && i.status !== status) return false
      if (type !== 'all' && i.type !== type) return false
      if (onlyAnchors && !i.anchor) return false
      if (mode === 'images' && !i.imageAssetId) return false
      const searchable = [i.title, i.text, i.processedText, ...(i.tags || []), i.source?.ref].filter(Boolean).join(' ').toLocaleLowerCase()
      return terms.every(term => searchable.includes(term))
    })
    const byDate = key => (a,b) => String(b[key] || '').localeCompare(String(a[key] || ''))
    if (sort === 'tier') out.sort((a,b) => tierOrder[analysis?.ranking?.[a.id]?.tier || 'accent'] - tierOrder[analysis?.ranking?.[b.id]?.tier || 'accent'] || byDate('updatedAt')(a,b))
    else out.sort(byDate(sort === 'created' ? 'createdAt' : 'updatedAt'))
    return out
  }, [world.inspirations, query, shelf, shelfIndex, status, type, onlyAnchors, sort, analysis, mode])
  const chosen=list.find(x=>x.id===picked)
  React.useLayoutEffect(()=>{
    Object.assign(memory,{query,shelf,status,type,sort,onlyAnchors,mode,picked,fold,size,count})
  })
  React.useLayoutEffect(()=>{
    if(first.current){
      first.current=false
      scroll.current.scrollTop=memory.scroll||0;rail.current.scrollTop=memory.rail||0
      if(memory.returnId){
        const id=memory.returnId;delete memory.returnId
        const card=Array.from(scroll.current.querySelectorAll('[data-idea]')).find(n=>n.dataset.idea===id)
        if(card){card.classList.add('loom-back');const r=card.getBoundingClientRect(),box=scroll.current.getBoundingClientRect();if(r.bottom<box.top||r.top>box.bottom)card.scrollIntoView({block:'nearest'})}
      }
      if(memory.reveal){
        memory.reveal=false
        Count(Math.max(count,list.findIndex(i=>i.id===picked)+1))
        requestAnimationFrame(()=>scroll.current?.querySelector('.paper-selected')?.scrollIntoView({block:'nearest'}))
      }
    }else{scroll.current.scrollTop=0;Count(80);Mark([])}
  },[query,shelf,status,type,sort,onlyAnchors,mode])
  useEffect(()=>{if(!shelves.some(x=>x[0]===shelf))setShelf('all')},[groups])
  const [menu,Menu]=useState(null)

  const openInsp = (insp) => openModal('inspiration', { item: insp })
  const previewPeople = preview ? (world.characters || []).filter(person => (person.linkedInspirationIds || []).includes(preview.id)) : []
  const addImage = () => openModal('inspiration', { preset: { source: { kind: 'image' } } })
  const reset = () => { setQuery(''); setShelf('all'); setStatus('all'); setType('all'); setOnlyAnchors(false) }
  const select = (label, value, update, rows) => h('select', { className: 'wl-select', value, onChange: e => update(e.target.value), 'aria-label': label },
    rows.map(([v,l]) => h('option', { key: v, value: v }, l)))
  return h('div', { ref:library,className:cls('wl-page wl-lib loom-library',fold&&'lib-fold',chosen&&!multi&&'lib-picked'),style:{'--card-width':size+'px'},onDragOver:e=>e.preventDefault(),onDrop:e=>{e.preventDefault();imageFile(e.dataTransfer.files[0])},onPaste:e=>{if(e.clipboardData.files.length){e.preventDefault();imageFile(e.clipboardData.files[0])}} },
    h('style',null,LOOM_LIBRARY_STYLE),
    h('header',{className:'wl-lib-header'},
      h('div',{className:'wl-row'},h(Btn,{onClick:()=>Fold(!fold)},fold?'展开分组':'收起分组'),h('h2',null,'灵感库')),
      h('div',{className:'wl-lib-actions'},
        h('button',{type:'button',className:'wl-lib-primary',onClick:()=>openModal('guide')},'使用灵感'),
        h('button',{className:'wl-lib-command','aria-label':'记录灵感',onClick:() => openModal('inspiration',{})},'＋ 记录灵感'),
        h(Btn,{onClick:()=>openModal('inspiration',{preset:{source:{kind:'excerpt'}}})},'摘录片段'))),
    h('div',{className:'wl-lib-shell'},
      h('aside',{className:'wl-lib-rail',ref:rail,onScroll:e=>memory.rail=e.currentTarget.scrollTop,'aria-label':'素材分组'},
        h('h3',null,'素材分组'),
        h('div',{className:'wl-lib-shelves',role:'group','aria-label':'素材分组'},
          shelves.flatMap(([key,label],idx)=>[idx===9?h('h3',{key:'groups'},'我的分组'):null,h('button',{key,type:'button','aria-pressed':shelf===key,onClick:()=>{setShelf(key);if(rail.current.closest('.wl-main').clientWidth<800)Fold(true)}},h('span',null,label),h('small',null,key.startsWith('group:')?shelfCounts.get(key.slice(6)):world.inspirations.filter(i=>inShelf(i,key)).length))])),
        h('small',null,'右键素材或多选后整理，可同时加入多个分组。')),
      h('section',{className:'wl-lib-content','aria-label':'素材浏览'},
        h('div',{className:'wl-row paper-quick'},
          h('input',{className:'wl-input',placeholder:'记下一句话、一个画面……',value:quick,disabled:busy,onChange:e=>setQuick(e.target.value),onKeyDown:e=>{if(e.key==='Enter'&&!e.nativeEvent.isComposing&&e.keyCode!==229)collect()}}),
          h(Btn,{variant:'primary',disabled:busy||!quick.trim(),onClick:collect},'收集'),
          h(Btn,{icon:'image',onClick:addImage,title:'也可拖入或粘贴图片'},'添加图片')),
        h('div',{className:'wl-lib-tools'},
          h('div',{className:'wl-lib-search'}, h(Icon,{name:'search',size:15}),
            h('input',{value:query,placeholder:'搜索标题、正文、标签或来源','aria-label':'搜索灵感',onChange:e=>setQuery(e.target.value)}),
            query ? h('button',{type:'button',onClick:()=>setQuery(''),'aria-label':'清除搜索'},'清除') : null),
          h(Segmented,{value:mode,onChange:v=>{setMode(v);savePrefs({inspirationView:v})},options:[{value:'cards',label:'卡片'},{value:'list',label:'列表'},{value:'images',label:'图片瀑布流'}]})),
        h('div',{className:'wl-lib-results'},
          h('div',{role:'status','aria-live':'polite'},list.length+' / '+world.inspirations.length+' 条 · '+shelves.find(e=>e[0]===shelf)?.[1]),
          h('div',{className:'wl-row'},multi&&h(Btn,{disabled:!marked.length,onClick:()=>organize(marked)},'整理 '+marked.length),h(Btn,{onClick:()=>{Multi(!multi);Mark([])}},multi?'取消多选':'多选'),
          mode!=='list'&&select('卡片大小',size,Size,[['198','小卡'],['248','中卡'],['316','大卡']])),
          h('details',{className:'wl-lib-menu wl-lib-filter'},
            h('summary',{className:'wl-lib-command'},'筛选与排序'+(status!=='all'||type!=='all'||onlyAnchors?'（已筛选）':'')),
            h('div',{className:'wl-lib-dropdown'},
              select('按状态筛选',status,setStatus,[['all','全部状态'],['inbox','收集箱'],['canon','正典'],['draft','草稿箱'],['archived','归档']]),
              select('按类型筛选',type,setType,[['all','全部类型'],...typeListFor(world).map(t=>[t,t])]),
              select('排序',sort,setSort,[['updated','最近修改'],['created','最近创建'],['tier','按分级']]),
              h('label',{className:'wl-row'},h('input',{type:'checkbox',checked:onlyAnchors,onChange:e=>setOnlyAnchors(e.target.checked)}),'只看主灵感'),
              h(Btn,{variant:'ghost',size:'sm',onClick:reset},'清除筛选')))),
        h('div',{className:'loom-scroll',ref:scroll,onScroll:e=>{const v=e.currentTarget;memory.scroll=v.scrollTop;if(v.scrollTop+v.clientHeight>=v.scrollHeight-260&&count<list.length)Count(count+80)}},
        !list.length
          ? h(EmptyState,{icon:mode==='images'?'image':'search',title:world.inspirations.length?(mode==='images'?'没有符合条件的图片':'没有符合条件的灵感'):'灵感库还是空的',desc:mode==='images'?'添加图片素材，或调整筛选。':'可记录新素材或清除当前筛选。',action:mode==='images'?h(Btn,{onClick:addImage},'添加图片'):world.inspirations.length?h(Btn,{onClick:reset},'清除筛选'):null})
          : h('div',{className:'wl-lib-layout is-'+mode},list.slice(0,count).map(insp=>h(InspirationCard,{key:insp.id,insp,mode,multi,map,manage:()=>Menu(insp),selected:multi?marked.includes(insp.id):chosen===insp,choose:e=>choose(insp,e),onOpen:()=>openInsp(insp),onPreview:()=>setPreview(insp)}))),
        count<list.length&&h(Btn,{onClick:()=>Count(count+80)},'显示更多'))),
      chosen&&!multi&&h('aside',{className:'paper-detail','aria-label':'灵感详情'},
        h('div',{className:'wl-row'},h('strong',null,'灵感详情'),h(Btn,{size:'sm',onClick:()=>pick(null)},'收起'),chosen?h(Btn,{size:'sm',icon:'edit',onClick:()=>openInsp(chosen)},'编辑'):null),
        chosen?h(React.Fragment,null,
          chosen.imageAssetId?h('button',{className:'paper-thumb',onClick:()=>setPreview(chosen)},h('img',{src:assetUrl(chosen.imageAssetId),alt:'查看原图'})):null,
          h('h3',null,chosen.title||'未命名灵感'),h('p',null,rawText(chosen)),
          h('div',{className:'wl-row'},h(Btn,{size:'sm',onClick:()=>organize([chosen.id])},'整理分组'),h(Btn,{size:'sm',onClick:()=>map(chosen)},chosen.regionId?'定位':'关联地点')),
          h(Btn,{size:'sm',onClick:async()=>{try{applyResult(await api('inspiration.save',{worldId:world.id,item:{id:chosen.id,anchor:!chosen.anchor}}))}catch(e){toast(e.message,'error')}}},chosen.anchor?'取消主灵感':'设为主灵感'),
          h('small',null,[...(chosen.groups||[]),...(chosen.tags||[])].join(' · ')),
          h('small',null,'来源 · '+(chosen.source?.ref||'未填写')),
          h('details',null,h('summary',null,'快捷关联章节'),h('small',null,world.chapters.length?'可多选，取消勾选保留原文。':'在故事工坊创建章节后即可关联。'),
          world.chapters.map(c=>h('div',{className:'paper-ref',key:c.id},
            h('label',null,h('input',{type:'checkbox',disabled:busy,checked:(c.linkedInspirationIds||[]).includes(chosen.id),onChange:()=>linkChapter(c,chosen)}),
              (world.series.find(s=>s.id===c.seriesId)?.title||'未分组')+' · '+c.title),
            h('button',{type:'button',className:'wl-lib-related',onClick:()=>openInWorkshop('chapter',c.id)},'打开 ↗')))))
          :h('p',null,'当前没有素材。'))),


    menu&&h(Modal,{title:menu.title||'灵感',size:'sm',onClose:()=>Menu(null)},
      h('div',{className:'wl-col'},
        h(Btn,{onClick:()=>{Menu(null);openInsp(menu)}},'编辑灵感'),
        h(Btn,{onClick:()=>{Menu(null);organize([menu.id])}},'分组与标签'),
        h(Btn,{onClick:()=>{Menu(null);const {id,...copy}=menu;openModal('inspiration',{item:{...copy,title:menu.title+'（副本）'}})}},'复制为新灵感'),
        h(Btn,{onClick:()=>{Menu(null);app.confirm({title:'删除这条灵感？',message:'将移除地图标记和所有引用，正文保留。可撤回。',danger:true,confirmLabel:'删除',onConfirm:async()=>{try{applyResult(await api('inspiration.delete',{worldId:world.id,id:menu.id}));pick(null)}catch(e){toast(e.message,'error')}}})}},'删除灵感'))),
    manage&&h(Modal,{title:'整理 '+manage.length+' 条灵感',size:'sm',onClose:()=>Manage(null),footer:h(Btn,{variant:'primary',disabled:busy||!group.trim(),onClick:saveGroup},'确认整理')},
      h('div',{className:'wl-col'},select('整理方式',op,v=>{Op(v);Group('')},[['add','加入分组（保留原有分组）'],['move','移至分组（替换原有分组）'],['remove','移出分组'],['tag','添加标签']]),
      op==='remove'?select('目标分组',group,Group,[['','请选择分组'],...groups.map(g=>[g,g])]):h('input',{className:'wl-input',maxLength:48,value:group,placeholder:op==='tag'?'输入标签':'输入新分组名或选择已有分组',onChange:e=>Group(e.target.value)}),
      op!=='tag'&&op!=='remove'&&h('div',{className:'ink-tools'},groups.map(g=>h(Btn,{key:g,onClick:()=>Group(g)},g))),
      h('small',null,'灵感可以属于多个分组。移出最后一条后，空分组自动消失。'))),
    h('dialog', { className: 'wl-lib-preview', ref: previewDialog, onClose: () => setPreview(null), 'aria-label': '图片预览' },
      preview ? h(React.Fragment, null,
        h('header', { className: 'wl-row', style: {justifyContent:'space-between',marginBottom:8} }, h('strong', null, preview.title || '灵感原图'), h(Btn,{size:'sm',onClick:() => previewDialog.current.close()},'关闭预览')),
        h('img', { src: assetUrl(preview.imageAssetId), alt: preview.title || '灵感原图' }),
        preview.source?.ref ? h('p', { className:'wl-small' }, '来源：' + preview.source.ref) : null,
        preview.text ? h('p', { className:'wl-small', style:{whiteSpace:'pre-wrap'} }, '备注：' + preview.text) : null,
        h('div',{className:'wl-row',style:{flexWrap:'wrap',margin:'6px 0'}},
          preview.regionId ? h('span',{className:'wl-small'},'地点：' + regionLabel(world,preview.regionId)) : null,
          previewPeople.map(person => h(Btn,{key:person.id,size:'xs',variant:'soft',onClick:() => { previewDialog.current.close(); openModal('character',{item:person}) }},person.name))),
        h(Btn, { size:'sm', onClick: () => { previewDialog.current.close(); openInsp(preview) } }, '编辑素材')) : null))
}


function InspirationModal({ item, preset, onClose }) {
  const app = useApp()
  const { world, analysis, applyResult, toast, confirm } = app
  const existing = item && item.id
  const [draft, setDraft] = useState(() => mergedInspiration(item, preset))
  const dirty = useDirtyBaseline(draft)
  const [saving, setSaving] = useState(false)
  const [preview, setPreview] = useState(null)
  const [previewing, setPreviewing] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [showMask, setShowMask] = useState(false)
  const fileRef = useRef(null)
  const [dragOver, setDragOver] = useState(false)
  const set = (k, v) => setDraft((d) => ({ ...d, [k]: v }))
  const setNested = (k, k2, v) => setDraft((d) => ({ ...d, [k]: { ...(d[k] || {}), [k2]: v } }))
  const linkOptions = useMemo(() => world.inspirations.filter((i) => i.id !== (existing || draft.id)), [world.inspirations, existing, draft.id])
  const autoScope = analysis && analysis.ranking && draft.id && analysis.ranking[draft.id] ? analysis.ranking[draft.id].autoScope : null

  const handleUpload = async (file) => {
    if (!file) return
    setUploading(true)
    try {
      const dataUrl = await compressImage(file)
      const res = await api('asset.upload', { dataUrl, name: file.name })
      setDraft((d) => ({
        ...d, imageAssetId: res.assetId,
        source: { ...d.source, kind: d.source.kind === 'original' && !d.source.ref ? 'image' : d.source.kind },
      }))
      toast('图片已保存到本地素材库', 'success')
    } catch (err) { toast(err.message, 'error') } finally { setUploading(false) }
  }
  const onDrop = (e) => { e.preventDefault(); setDragOver(false); const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]; if (f) handleUpload(f) }
  const runPreview = async () => {
    setPreviewing(true)
    try {
      const res = await api('inspiration.camouflagePreview', {
        worldId: world.id, id: existing ? draft.id : undefined,
        draft: { title: draft.title, text: draft.text, tags: draft.tags, type: draft.type, camouflage: draft.camouflage },
      })
      setPreview(res.preview)
    } catch (err) { toast(err.message, 'error') } finally { setPreviewing(false) }
  }
  const applyPreview = () => {
    if (!preview) return
    set('processedText', preview.text)
    toast('已采用为加工文本；生成故事/设定时会优先使用它', 'success')
  }
  const addLink = () => {
    const target = linkOptions.find((i) => !(draft.links || []).some((l) => l.targetId === i.id))
    if (!target) { toast('没有更多可关联的灵感了', 'info'); return }
    set('links', [...(draft.links || []), { targetId: target.id, kind: 'support' }])
  }
  const updateLink = (idx, patch) => set('links', (draft.links || []).map((l, i) => (i === idx ? { ...l, ...patch } : l)))
  const removeLink = (idx) => set('links', (draft.links || []).filter((_, i) => i !== idx))
  const save = async () => {
    if (!draft.title.trim() && !draft.text.trim() && !draft.imageAssetId) { toast('至少写一句话、起个标题，或上传一张图片。', 'error'); return }
    setSaving(true)
    try {
      const payload = { ...draft, time: { from: parseNumField(draft.time.from), to: parseNumField(draft.time.to) }, weight: Number(draft.weight) || 50 }
      if (existing) payload.id = draft.id
      const res = await api('inspiration.save', { worldId: world.id, item: payload })
      applyResult(res)
      onClose()
      toast(existing ? '灵感已更新，分级与状态已刷新' : '已收进灵感库', 'success')
    } catch (err) { toast(err.message, 'error'); setSaving(false) }
  }
  const remove = () => {
    confirm({
      title: '删除这条灵感？', message: `「${draft.title || '未命名灵感'}」会从灵感库中移除，相关引用与冲突也会一并清理。`, danger: true, confirmLabel: '删除',
      onConfirm: async () => {
        try {
          const res = await api('inspiration.delete', { worldId: world.id, id: draft.id })
          applyResult(res); onClose(); toast('灵感已删除', 'success')
        } catch (err) { toast(err.message, 'error') }
      },
    })
  }

  const camoOn = T.camouflage.filter((f) => draft.camouflage[f.key]).length
  return h(Modal, {
    title: existing ? '编辑灵感' : '记录灵感', subtitle: existing ? '修改后保存，锚定、冲突和状态机会自动重算。' : '碎片不用完整，先收进来。', icon: 'sparkles', size: 'lg', onClose, dirty,
    footer: [
      existing ? h(Btn, { key: 'del', variant: 'danger', icon: 'trash', onClick: remove, disabled: saving }, '删除') : null,
      h('span', { key: 'grow', className: 'wl-foot-note' }, existing ? '原创化选项默认关闭；开启后会同时影响加工文本与 AI 生成。' : '保存后会进入收件箱；在「锚定」页可把它设为主灵感。'),
      h(Btn, { key: 'cancel', variant: 'ghost', onClick: onClose, disabled: saving }, '取消'),
      h(Btn, { key: 'save', variant: 'primary', icon: 'check', onClick: save, disabled: saving || uploading }, saving ? '保存中…' : (existing ? '保存修改' : '收进灵感库')),
    ],
  },
    h('div', { className: 'wl-form-section' },
      h('div', { className: 'wl-form-grid' },
        h(Field, { label: '标题', className: 'wl-span-2' },
          h('input', { className: 'wl-input', value: draft.title, placeholder: '给它起个你认得出的名字；留空会自动从正文截取', onChange: (e) => set('title', e.target.value) })),
        h(Field, { label: '类型', className: 'wl-span-2' },
          h('div', { className: 'wl-type-pills' }, typeListFor(world).map((t) => h(Chip, { key: t, color: typeMetaFor(t, world).color, active: draft.type === t, onClick: () => set('type', t) }, `${typeMetaFor(t, world).short} ${t}`))),
          h('input', { className: 'wl-input wl-input-sm', list: 'wl-insp-custom-types', value: T.types[draft.type] ? '' : draft.type, placeholder: '或输入新类型，例如：梦境 / 生物 / 魔法…（保存后自动出现在筛选里，并自动关联/可选图标）', 'aria-label': '自定义灵感类型', onChange: (e) => { const v = e.target.value.trim(); if (v) set('type', v) } }),
          h('datalist', { id: 'wl-insp-custom-types' }, typeListFor(world).map((t) => h('option', { key: t, value: t })))),
        h(Field, { label: '灵感图标', hint: '不选则按类型自动关联；显示在灵感库卡片、舞台边栏和地图标记上。' }, h(IconPickerField, { world, value: draft.icon || '', onChange: (v) => set('icon', v), autoId: autoIconFor(world, 'inspiration', { type: draft.type, title: draft.title, name: draft.title }), groups: ['inspiration', 'content', 'world'] })),
        h(Field, { label: '正文 / 描述', className: 'wl-span-2', hint: '可以是一句话、一段场景、人物小传，或从作品里摘下来的片段。' },
          h('textarea', { className: 'wl-textarea', rows: 5, value: draft.text, placeholder: '比如：海水退潮时会从每个人身上带走一件小事……', onChange: (e) => set('text', e.target.value) })),
        h(Field, { label: '图片来源 / 出处', hint: '上传截图或参考图；也可以只填作品名、链接或截图说明。' },
          h('div', { className: 'wl-col' },
            draft.imageAssetId
              ? h('div', { className: 'wl-upload has-image' },
                h('img', { src: assetUrl(draft.imageAssetId), alt: '灵感图片' }),
                h('div', { className: 'wl-row', style: { marginTop: 6, justifyContent: 'center' } },
                  h(Btn, { size: 'xs', icon: 'upload', onClick: () => fileRef.current && fileRef.current.click() }, '更换'),
                  h(Btn, { size: 'xs', variant: 'ghost', icon: 'close', onClick: () => set('imageAssetId', '') }, '移除')))
              : h('div', {
                className: cls('wl-drop', dragOver && 'is-over'), role: 'button', tabIndex: 0,
                onClick: () => fileRef.current && fileRef.current.click(),
                onKeyDown: (e) => { if (e.key === 'Enter') fileRef.current && fileRef.current.click() },
                onDragOver: (e) => { e.preventDefault(); setDragOver(true) }, onDragLeave: () => setDragOver(false), onDrop,
              }, h(Icon, { name: uploading ? 'refresh' : 'image', size: 20 }), h('span', null, uploading ? '正在保存图片…' : '点击或拖入图片 / 视频截图')),
            h('input', { ref: fileRef, type: 'file', accept: 'image/*', style: { display: 'none' }, onChange: (e) => { const f = e.target.files && e.target.files[0]; e.target.value = ''; if (f) handleUpload(f) } }),
            h('input', { className: 'wl-input', value: draft.source.ref, placeholder: '作品名 / 链接 / 截图说明（可选）', onChange: (e) => setNested('source', 'ref', e.target.value) }))),
        h(Field, { label: '来源性质' },
          h('select', { className: 'wl-select', value: draft.source.kind, onChange: (e) => setNested('source', 'kind', e.target.value) },
            Object.entries(T.sources).map(([k, v]) => h('option', { key: k, value: k, label: v })))),
        h(Field, { label: '归属区域', hint: '灵感属于哪条街、哪个区、哪座城，或者一片森林、沙漠、海洋。' },
          h('select', { className: 'wl-select', value: draft.regionId || '', onChange: (e) => set('regionId', e.target.value || null) },
            h('option', { value: '', label: '未归属' }), world.regions.map((r) => h('option', { key: r.id, value: r.id, label: `${r.name}（${r.kind === 'nature' ? (T.natureTypes[r.natureType] || '自然地理') : T.regionKinds[r.kind]}）` })))),
        h(Field, { label: '标签', hint: '用标签把灵感串起来；概念换壳也会参考标签。' },
          h(TagInput, { value: draft.tags, onChange: (v) => set('tags', v) }))),
      h('div', { className: 'wl-form-grid cols-3', style: { marginTop: 12 } },
        h(Field, { label: '时间起点', hint: '留空表示不参与时间过滤' },
          h('input', { className: 'wl-input', type: 'number', value: draft.time.from === null || draft.time.from === undefined ? '' : draft.time.from, placeholder: `如 ${world.time.min}`, onChange: (e) => setNested('time', 'from', parseNumField(e.target.value)) })),
        h(Field, { label: '时间终点', hint: '留空表示一直有效' },
          h('input', { className: 'wl-input', type: 'number', value: draft.time.to === null || draft.time.to === undefined ? '' : draft.time.to, placeholder: '至今', onChange: (e) => setNested('time', 'to', parseNumField(e.target.value)) })),
        h(Field, { label: '重要性权重', hint: '0–100，参与自动分级；主灵感本身权重更高' },
          h('div', { className: 'wl-row' },
            h('input', { type: 'range', min: 0, max: 100, value: draft.weight ?? 50, style: { flex: 1, accentColor: 'var(--wl-accent)' }, onChange: (e) => set('weight', Number(e.target.value)) }),
            h('span', { className: 'wl-small wl-muted', style: { width: 28, textAlign: 'right' } }, String(draft.weight ?? 50))))))
    ,
    h('div', { className: 'wl-form-section' },
      h('div', { className: 'wl-form-section-title' }, '定位与分析'),
      h('div', { className: 'wl-form-grid cols-3' },
        h(Field, { label: '故事 / 故事世界', hint: autoScope ? `自动判断：${T.scopes[autoScope].label}` : '自动判断会随引用与类型变化' },
          h('select', { className: 'wl-select', value: draft.scope, onChange: (e) => set('scope', e.target.value) },
            T.scopeList.map((k) => h('option', { key: k, value: k, label: k === 'auto' && autoScope ? `自动判断 → ${T.scopes[autoScope].label}` : T.scopes[k].label })))),
        h(Field, { label: '状态' },
          h('select', { className: 'wl-select', value: draft.status, onChange: (e) => set('status', e.target.value) },
            T.statusList.map((k) => h('option', { key: k, value: k, label: T.statuses[k].label })))),
        h(Field, { label: '与高概念的关系', hint: '手动选支撑/中立/违背后，不再按关键词自动判定' },
          h('select', { className: 'wl-select', value: draft.alignment || '', onChange: (e) => set('alignment', e.target.value || null) },
            h('option', { value: '', label: '未判定（按关键词自动判断）' }), h('option', { value: 'support', label: '支撑 / 回指高概念' }), h('option', { value: 'neutral', label: '中立' }), h('option', { value: 'violate', label: '违背高概念' })))),
      h('div', { style: { marginTop: 10 } },
        h('div', { className: 'wl-row', style: { alignItems: 'center' } },
          h(Toggle, { checked: draft.anchor, onChange: (v) => set('anchor', v), label: '设为主灵感（锚点）', hint: '分级会把它当作世界的必留项；可同时设多个。' }))))
    ,
    h('div', { className: 'wl-form-section' },
      h('div', { className: 'wl-form-section-title' }, h(Icon, { name: 'link', size: 13 }), '与其他灵感的关系',
        h('span', { className: 'wl-dim wl-tiny', style: { fontWeight: 400 } }, ' 显式标记「冲突」会进入冲突分析')),
      (draft.links || []).length === 0 ? h(InlineEmpty, null, '还没有关联。可以把这条灵感与支撑它、呼应它或与它冲突的灵感连起来。') :
        (draft.links || []).map((l, idx) => h('div', { key: idx, className: 'wl-link-row' },
          h('select', { className: 'wl-select', value: l.targetId, onChange: (e) => updateLink(idx, { targetId: e.target.value }) },
            linkOptions.map((o) => h('option', { key: o.id, value: o.id, label: `${T.types[o.type] ? T.types[o.type].short : '·'} ${o.title}` }))),
          h('select', { className: 'wl-select', style: { width: 96, flex: 'none' }, value: l.kind, onChange: (e) => updateLink(idx, { kind: e.target.value }) },
            Object.entries(T.linkKinds).map(([k, v]) => h('option', { key: k, value: k, label: v }))),
          h(IconBtn, { icon: 'trash', label: '移除这条关联', onClick: () => removeLink(idx) }))),
      h('div', { style: { marginTop: 8 } }, h(Btn, { size: 'sm', icon: 'plus', onClick: addLink, disabled: linkOptions.length === 0 }, '添加关联')))
    ,
    h('div', { className: 'wl-form-section' },
      h('div', { className: 'wl-form-section-title' }, h(Icon, { name: 'sparkles', size: 13 }), '原创化加工', h('span', { className: 'wl-badge', style: { marginLeft: 4 } }, camoOn ? `已开启 ${camoOn} 项` : '默认全部关闭')),
      h('p', { className: 'wl-small wl-muted', style: { margin: '0 0 10px', lineHeight: 1.6 } }, '开启后，生成故事/设定时会按这些选项做实质转化；也可以先生成一段本地加工预览，作为「加工文本」优先供生成使用。'),
      h('div', { className: 'wl-camo-grid' },
        T.camouflage.map((f) => h(Toggle, {
          key: f.key, checked: !!draft.camouflage[f.key], onChange: (v) => setNested('camouflage', f.key, v),
          label: f.label, hint: f.hint, small: true,
        }))),
      h('div', { className: 'wl-row', style: { marginTop: 10 } },
        h(Btn, { size: 'sm', icon: 'sparkles', onClick: () => setShowMask(!showMask) }, showMask ? '收起替换表' : '自定义替换表'),
        h('span', { className: 'wl-tiny wl-dim' }, '格式：每行一条「原名=新名」；未填时人名/地名会自动生成新名。')),
      showMask ? h('div', { style: { marginTop: 8 } },
        h(Field, { hint: '例如：盐汐港=雾隐渡；沈潮生=沈砚' },
          h('textarea', { className: 'wl-textarea wl-textarea-sm', rows: 3, value: draft.camouflage.maskMap || '', placeholder: '原名=新名', onChange: (e) => setNested('camouflage', 'maskMap', e.target.value) }))) : null,
      h('div', { className: 'wl-row', style: { marginTop: 10 } },
        h(Btn, { size: 'sm', icon: 'refresh', onClick: runPreview, disabled: previewing }, previewing ? '生成中…' : '生成加工预览'),
        draft.processedText ? h(Btn, { size: 'sm', variant: 'ghost', icon: 'close', onClick: () => { set('processedText', ''); setPreview(null) } }, '清除加工文本') : null,
        draft.processedText ? h('span', { className: 'wl-badge' }, '已有加工文本') : null),
      draft.processedText ? h('div', { style: { marginTop: 8 } },
        h('div', { className: 'wl-camo-preview-head' }, h('span', null, '当前采用的加工文本（生成时会优先使用）')),
        h('div', { className: 'wl-camo-preview' }, draft.processedText)) : null,
      preview ? h('div', { className: 'wl-camo-preview' },
        h('div', { className: 'wl-camo-preview-head' },
          h('span', null, preview.active ? `加工预览 · 替换 ${preview.changes.length} 处` : '加工预览'),
          h('div', { className: 'wl-row', style: { gap: 5 } },
            preview.active && preview.changes.length ? h(Btn, { size: 'xs', variant: 'soft', icon: 'check', onClick: applyPreview }, '采用为加工文本') : null)),
        preview.changes.length ? h('div', { className: 'wl-camo-changes' }, preview.changes.map((c, i) => h(Chip, { key: i, color: '#7b6bd6' }, `${c.from} → ${c.to}`))) : null,
        preview.instructions.length ? h('div', { className: 'wl-row', style: { marginBottom: 8, alignItems: 'flex-start' } },
          h('span', { className: 'wl-tiny wl-muted' }, '生成时会执行：'), preview.instructions.map((x, i) => h('span', { key: i, className: 'wl-badge', style: { height: 'auto', whiteSpace: 'normal', lineHeight: 1.5, padding: '3px 7px', fontWeight: 500 } }, x))) : null,
        h('div', null, preview.text || '（没有可加工的文本，仅保留生成时的重写要求）')) : null,
      draft.reconcileNotes && draft.reconcileNotes.length ? h('div', { style: { marginTop: 10 } },
        draft.reconcileNotes.map((n, i) => h('div', { key: i, className: 'wl-note-item' }, n.text))) : null)
  )
}
