function IdeaGuide({onClose}){
 const {world:w,openModal,applyResult,toast}=useApp()
 const [step,go]=useState(0),[ids,set]=useState([]),[kind,choose]=useState(''),[target,aim]=useState(''),[title,name]=useState(''),[goal,describe]=useState(''),[category,cat]=useState('规则'),[q,search]=useState(''),[busy,wait]=useState(false)
 const options=kind==='章节'?w.chapters:kind==='舞台'?w.regions:null
 const item=options?.find(x=>x.id===target),selected=w.inspirations.filter(i=>ids.includes(i.id))
 const valid=step===0?ids.length:step===1?kind:options?item:kind==='主线'?goal.trim():true
 const labels=['选择灵感','选择用途','补充信息','确认']
 const usages={章节:'关联已有章节',主线:'构思新主线',短篇:'创建独立短篇',人物:'创建人物',设定:'补充世界设定',舞台:'放置到舞台',讨论:'与 AI 讨论'}
 async function next(){
  if(step<3)return go(step===1&&kind==='讨论'?3:step+1)
  if(kind==='讨论')return openModal('ai',{inspirationIds:ids,mode:'story'})
  wait(true)
  try{applyResult(await api('ideas.use',{worldId:w.id,ids,kind,target,title,goal,category,expected:item?.updatedAt}));toast('已使用 '+ids.length+' 条灵感，可从世界菜单撤销','success');onClose()}catch(e){toast(e.message,'error')}finally{wait(false)}
 }
 return h(Modal,{title:'使用灵感 · '+labels[step],subtitle:labels.map((x,i)=>(step===i?'● ':'')+x).join('　›　'),onClose,dirty:!!ids.length&&!busy,footer:[
 h(Btn,{key:'back',disabled:busy,onClick:()=>step?go(step===3&&kind==='讨论'?1:step-1):onClose()},step?'上一步':'取消'),
 h(Btn,{key:'go',variant:'primary',disabled:!valid||busy,onClick:next},step===3?(kind==='讨论'?'打开共创室':'确认使用'):'下一步')]},
 step===0?h('div',{className:'v-guide'},h('input',{className:'wl-input',value:q,onChange:e=>search(e.target.value),placeholder:'查找标题、来源或内容'}),h('strong',null,'已选 '+ids.length+' 条'),
 !w.inspirations.length?h(Btn,{onClick:()=>openModal('inspiration')},'先记录第一条灵感'):null,
 w.inspirations.filter(i=>[i.title,i.text,i.source?.ref].join(' ').includes(q)).map(i=>h('label',{key:i.id},h('input',{type:'checkbox',checked:ids.includes(i.id),onChange:e=>set(e.target.checked?[...ids,i.id]:ids.filter(a=>a!==i.id))}),i.title||i.text,h('small',null,'　'+(i.source?.ref||i.text||'').slice(0,64))))):
 step===1?h('div',{className:'v-guide'},Object.entries(usages).map(([k,v])=>h('label',{key:k},h('input',{type:'radio',checked:kind===k,onChange:()=>{choose(k);aim('')}}),v))):
 step===2?h('div',{className:'v-guide'},options?h('label',null,kind+' * ',h('select',{className:'wl-select',value:target,onChange:e=>aim(e.target.value)},h('option',{value:''},options.length?'请选择':'请先创建'+kind),options.map(i=>h('option',{key:i.id,value:i.id},(w.series.find(s=>s.id===i.seriesId)?.title||'')+' '+(i.title||i.name))))):h('input',{className:'wl-input',placeholder:'名称，留空沿用首条灵感',value:title,onChange:e=>name(e.target.value)}),
 kind==='主线'?h('input',{className:'wl-input',placeholder:'主线目标 *',value:goal,onChange:e=>describe(e.target.value)}):null,
 kind==='设定'?h('select',{className:'wl-select',value:category,onChange:e=>cat(e.target.value)},'植物 动物 势力 文化 规则 历史 地理 道路 总纲 细节 其他'.split(' ').map(x=>h('option',{key:x},x))):null):
 h('div',{className:'v-guide'},h('h3',null,usages[kind]+' · '+(item?.title||item?.name||title||selected[0]?.title)),selected.map(i=>h('p',{key:i.id},i.title+'　'+i.text)),h('strong',null,kind==='讨论'?'进入共创室后由你确认发送。':kind==='舞台'?'会替换所选灵感的原有位置。':kind==='章节'?'只增加关联，保留章节原文。':kind==='主线'||kind==='短篇'?'新建系列和首章，灵感写入摘要，正文留空。':'新建记录并保留来源关联。'),h('small',null,goal|| (kind==='设定'?category:'') )))
}
function LoomGallery({onClose}){
 const {world:w,applyResult,toast}=useApp()
 const [images,list]=useState([]),[id,pick]=useState(''),[prompt,type]=useState(''),[busy,wait]=useState(false),[msg,status]=useState('')
 useEffect(()=>{api('gallery.list').then(x=>{list(x.ids);pick(x.ids[0]||'')}).catch(e=>status(e.message))},[])
 async function run(fn){wait(true);status('处理中…');try{const x=await fn();if(x.assetId){list(a=>[x.assetId,...a]);pick(x.assetId);status('已加入本地图片库')}else{applyResult(x);toast('已应用图片','success');onClose()}}catch(e){status(e.message+'　生成图片需开启本地 WebUI API。')}finally{wait(false)}}
 return h(Modal,{title:'图片库',subtitle:'本机工程共享素材 · 点击选择，双击预览',onClose,footer:[
 h('span',{key:'s',role:'status'},msg),h(Btn,{key:'gen',disabled:busy||!prompt.trim(),onClick:()=>run(()=>api('gallery.generate',{prompt}))},'本地生成'),
 h(Btn,{key:'c',disabled:busy||!id,onClick:()=>run(()=>api('world.cover.set',{worldId:w.id,assetId:id,expectedAssetId:w.coverAssetId||''}))},'设为封面'),
 h(Btn,{key:'i',disabled:busy||!id,variant:'primary',onClick:()=>run(()=>api('inspiration.save',{worldId:w.id,item:{imageAssetId:id,title:prompt.trim().slice(0,25)||'图片素材',source:{kind:'image'}}}))},'收为灵感')]},
 h('div',{className:'v-guide'},h('input',{type:'file',accept:'image/png,image/jpeg,image/gif,image/webp',disabled:busy,onChange:e=>{const f=e.target.files[0];if(!f)return;const reader=new FileReader();reader.onload=()=>run(()=>api('asset.upload',{dataUrl:reader.result,name:f.name}));reader.readAsDataURL(f)}}),
 h('input',{className:'wl-input',value:prompt,onChange:e=>type(e.target.value),placeholder:'画面描述 · 使用本地 Stable Diffusion WebUI'}),
 id?h('img',{src:assetUrl(id),style:{maxHeight:230,maxWidth:'100%',margin:'auto'},alt:'选中图片'}):null,
 h('div',{className:'ink-tools'},images.map(x=>h('button',{key:x,className:'ink-button','aria-pressed':x===id,onClick:()=>pick(x),onDoubleClick:()=>window.open(assetUrl(x),'_blank','noopener')},h('img',{src:assetUrl(x),width:72,height:60,style:{objectFit:'cover'},loading:'lazy',alt:x}))))))
}
