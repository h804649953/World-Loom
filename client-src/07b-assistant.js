async function loomRequest(payload,signal,update){
 let received='',done=false,usage
   const res=await fetch(API_BASE,{method:'POST',credentials:'same-origin',headers:{'content-type':'application/json'},body:JSON.stringify({action:'desk.stream',payload:payload}),signal})
   if(!res.ok)throw Error((await res.json()).error||'请求失败 '+res.status)
   const rd=res.body.getReader(),dec=new TextDecoder();let tail=''
   function line(s){if(!s.trim())return;const x=JSON.parse(s);if(x.error)throw Error(x.error)
    if(x.text){received+=x.text;update(x)}
    if(x.done){done=true;usage=x.usage}
   }
   for(;;){const r=await rd.read();tail+=dec.decode(r.value,{stream:!r.done});const lines=tail.split('\n');tail=lines.pop();lines.forEach(line);if(r.done){line(tail);break}}
 if(!done||!received.trim())throw Error('回复中断或为空')
 return usage
}
let loomHistoryDB
function historyOp(kind,chapterKey,value){
 if(!loomHistoryDB)loomHistoryDB=new Promise((resolve,reject)=>{
  const req=indexedDB.open('loom-writing-history',1)
  req.onupgradeneeded=()=>req.result.createObjectStore('items',{keyPath:'id'}).createIndex('chapter','chapter')
  req.onsuccess=()=>resolve(req.result)
  req.onerror=()=>reject(req.error)
 })
 return loomHistoryDB.then(db=>new Promise((resolve,reject)=>{
  const tx=db.transaction('items',['list','all'].includes(kind)?'readonly':'readwrite')
  const table=tx.objectStore('items')
  if(kind==='merge'){
   let count=0
   for(const row of value){
    const insert=table.add(row)
    insert.onsuccess=()=>count++
    insert.onerror=e=>{if(insert.error.name==='ConstraintError')e.preventDefault()}
   }
   tx.oncomplete=()=>resolve(count);tx.onabort=()=>reject(tx.error);return
  }
  const req=kind==='all'?table.getAll():kind==='list'?table.index('chapter').getAll(chapterKey):table.put({...value,chapter:chapterKey})
  tx.oncomplete=()=>resolve(req.result)
  tx.onabort=()=>reject(tx.error)
 }))
}
function LoomWritingHistory({entries,mode,onClose,restore,append}){
 const [query,Q]=useState(''),[filter,F]=useState('全部'),[picked,Pick]=useState('')
 const results=entries.filter(x=>(filter==='全部'||filter===x.mode)&&[x.note,x.result,x.source,x.model,x.transfer,...(x.history||[]).flatMap(t=>[t.q,t.a])].join(' ').toLowerCase().includes(query.trim().toLowerCase()))
 const item=results.find(x=>x.id===picked)||results[0]
 return h(Modal,{title:'共创历史',subtitle:'当前章节 · 打开记录不会改动正文',size:'lg',onClose,
 footer:[h(Btn,{key:'add',disabled:!item,onClick:()=>append(item)},'追加到'+mode+'要求'),h(Btn,{key:'load',variant:'primary',disabled:!item,onClick:()=>restore(item)},'打开记录')]},
 h('div',{className:'wl-row'},h('input',{className:'wl-input',placeholder:'搜索要求、原文、回复或模型',value:query,onChange:e=>Q(e.target.value)}),
 h('select',{className:'wl-select',style:{width:110},value:filter,onChange:e=>F(e.target.value)},...['全部','讨论','改写','续写','审稿'].map(x=>h('option',{key:x},x)))),
 h('div',{style:{display:'grid',gridTemplateColumns:'minmax(125px,34%) minmax(0,1fr)',gap:14,marginTop:14}},
 h('div',{style:{maxHeight:'50vh',overflow:'auto'}},!results.length?'没有匹配的记录':results.map(x=>h('button',{type:'button',key:x.id,onClick:()=>Pick(x.id),className:'wl-menu-item',style:{display:'block',width:'100%',textAlign:'left',background:item===x?'#e1ebe4':'transparent',whiteSpace:'normal',overflowWrap:'anywhere'}},h('small',{style:{display:'block',color:'#52665a'}},x.mode+' · '+(x.at?new Date(x.at).toLocaleString():'旧记录')),(x.note||x.result||x.transfer||'对话').slice(0,52)))),
 item&&h('div',{style:{whiteSpace:'pre-wrap',overflowWrap:'anywhere',maxHeight:'50vh',overflow:'auto',lineHeight:1.9}},
 h('small',null,[item.mode,item.model,item.kind].filter(Boolean).join(' · ')),item.source&&h('blockquote',null,item.source),item.note&&h('b',null,item.note),
 h('p',null,item.result||item.transfer),item.history?.length?h('details',null,h('summary',null,'对话上下文'),item.history.map((t,i)=>h('p',{key:i},t.q+'\n'+t.a))):null)))
}
function InkAssistant({chapter,field,text,write,store,w,d,working,takeSelection,selectionNonce,open}){
 const app=useApp()
 const tags=['文学审美','人物行为','剧情逻辑','世界设定','机械表达']
 const titles={讨论:'发送',改写:'生成改写',续写:'开始续写',审稿:'开始 AI 审稿'}
 const key='loom-task-'+w.id+'-'+chapter.id
 function read(k){try{return JSON.parse(localStorage.getItem(k))||{}}catch{return {}}}
 const [engine]=useState(()=>loomEngine()||{})
 const [info,Info]=useState({choices:[]}),[panel,Panel]=useState(''),[health,Health]=useState(''),[testing,Test]=useState(false)
 const [preset,Preset]=useState(()=>{try{return localStorage.getItem('loom-preset')||'无限锚'}catch{return '无限锚'}})
 const styles={'无限锚':'第一行直接给出作品或结论，省略开场白。','标准模式':'按任务给出清晰的回答。','聊天模式':'用自然的对话和作者交流。','PTC 模式':'先归纳并去除重复资料，再分项核对。','极简模式':'仅输出必要的内容。','创造模式':'发掘新颖的叙事可能，尊重已有世界设定。'}
 const models=loomChoices(info)
 const [init]=useState(()=>{const v=read(key);return {...v,...v.slots?.[v.mode],model:v.model}}),[mode,M]=useState(init.mode||'讨论'),[model,L]=useState(engine.model||init.model||(window.loomDesktop?'qwen':'default')),[depth,D]=useState(engine.depth||init.depth||'均衡')
 const chosenByHand=useRef(false)
 function chooseModel(x){if(x==='configure')return app.openModal('connections');chosenByHand.current=true;L(x);Health('')}
 async function refreshModels(){
  try{const data=await api('model.catalog',{});Info(data)
   if(!chosenByHand.current&&!window.loomDesktop&&['deepseek-flash','deepseek-v4-pro'].includes(engine.model||init.model))L('default')
  }catch(e){Health('模型目录读取失败：'+e.message)}
 }
 useEffect(()=>{
  refreshModels()
  const update=({detail})=>{Info(detail.data);chooseModel(detail.id)}
  window.addEventListener('loom-connections',update)
  return ()=>window.removeEventListener('loom-connections',update)
 },[])
 useEffect(()=>{Health('');try{localStorage.setItem('loom-active-engine',JSON.stringify({model,depth}))}catch{}},[model,depth])
 const connected=info.choices.find(x=>x.id===model)
 const remote=connected?.kind==='api'||connected?.kind==='codex'
 if(!models[model])models[model]=info.choices.length?'请重新选择模型':'读取中…'
 const latest=useRef(model);latest.current=model
 async function check(){
  if(testing||busy)return
  if(!connected)return Health('请先在模型与连接中重新选择模型')
  if(!model.startsWith('gguf:')&&model!=='qwen'&&!window.confirm('只发送测试短句，不含作品。可能使用当前模型额度，继续？'))return
  Test(true);Health('')
  try{const x=await api('model.check',{model,depth})
   if(latest.current===model)Health('已收到「'+x.reply+'」 · '+(x.ms/1000).toFixed(1)+' 秒')
  }catch(e){if(latest.current===model)Health(e.message==='fetch failed'?'本地服务未启动，请选本机 GGUF 文件。':e.message)}
  finally{Test(false)}
 }

 const [origin,O]=useState(init.origin||null),[note,N]=useState(init.note||''),[result,R]=useState(init.result||''),[undo,U]=useState(null),[history,H]=useState(init.history||[])
 const [scope,S]=useState(init.scope||'当前章'),[rules,F]=useState(init.rules||tags),[refs,J]=useState(init.refs||[]),[parts,P]=useState(init.parts||[]),[state,B]=useState(init.result?'已恢复候选':'就绪'),[busy,W]=useState(false),[secs,Tm]=useState(0),[actual,A]=useState(init.actual||''),[team,G]=useState(()=>read('loom-team')),[transfer,V]=useState(init.transfer||''),[loss,Y]=useState(false)
 
 const [pending,Pending]=useState(null),[usage,Usage]=useState(''),[ignored,Ignore]=useState(init.ignored||[]),[fix,Fix]=useState(init.fix||null),[fixing,Fixing]=useState(false)
 useEffect(()=>{const update=e=>Info(v=>({...v,limit:e.detail}));window.addEventListener('loom-budget',update);return()=>window.removeEventListener('loom-budget',update)},[])
 const controller=useRef(),scroll=useRef(),last=useRef(selectionNonce)
 const mismatch=origin&&(origin.text!==text||origin.working!==working)
 const editing=mode==='改写',review=mode==='审稿',talk=mode==='讨论'
 const snap=()=>({a:field.current?.selectionStart||0,b:field.current?.selectionEnd||0,text,working})
 const current=origin||snap()
 const selected=current.text.slice(current.a,current.b)
 const book=useMemo(()=>review&&scope==='全书'?w.chapters.filter(c=>(c.id===chapter.id?text:c.content)?.trim()).map(c=>c.title+'\n'+(c.id===chapter.id?text:c.content)).filter(x=>x.trim()):[],[w,review,scope,chapter.id,text])
 const source=review&&scope==='全书'?book.join('\n\n'):review&&scope==='当前章'?text:mode==='续写'?current.text.slice(Math.max(0,current.b-1800),current.b):selected
 const material={
 人物:w.characters.filter(x=>(d.characters||chapter.characterIds||[]).includes(x.id)).map(x=>x.name+' '+x.notes).join('\n'),
 灵感:w.inspirations.filter(x=>(d.linked||chapter.linkedInspirationIds||[]).includes(x.id)).map(x=>x.title+' '+x.text).join('\n'),
 设定:[w.highConcept?.statement,d.summary,...w.lore.filter(x=>chapter.regionId&&x.regionId===chapter.regionId).map(x=>x.content)].filter(Boolean).join('\n'),
 时间:[d.timeLabel,chapter.worldAt].filter(x=>x!=null).join(' '),
 前后文:current.text.slice(Math.max(0,current.a-400),current.a)+'〔选区〕'+current.text.slice(current.b,current.b+400)}
 const invalid=mismatch?'文稿已变化，请重新取文':editing&&!selected?'请选中正文':review&&!source.trim()?'请先选择审稿内容':review&&!rules.length?'至少选择一项规则':talk&&!note.trim()?'请输入问题':mode==='续写'&&!source&&!note?'请填写开篇方向':''
 function capture(x=snap()){
  if(busy)return
  Pending(null);O(x);R('');P([]);A('');B('就绪');Ignore([]);Fix(null);Usage('')
 }
 useEffect(()=>{if(!open)return
  if(last.current!==selectionNonce && takeSelection()?.timelineNote){
    last.current=selectionNonce
    if(busy){app.toast('请等当前生成完成再核对时间线','info');return}
    const {timelineNote,...origin}=takeSelection()
    startNew('改写')
    loadSlot('改写',{origin,note:timelineNote})
    return
  }
  if(busy)return
  if(last.current!==selectionNonce){last.current=selectionNonce;capture(takeSelection()||snap());if(mode==='改写'&&!takeSelection()?.a&& !takeSelection()?.b)switchMode('讨论')}
  else if(!origin&&!result)O(snap())
 },[open,selectionNonce])
 useEffect(()=>{const f=field.current;if(!open||!f||busy||result)return
 const update=e=>{if(e.type==='select'&&document.activeElement!==f)return;O(snap());B('就绪')}
 for(const k of ['select','mouseup','keyup','blur'])f.addEventListener(k,update)
 return()=>{for(const k of ['select','mouseup','keyup','blur'])f.removeEventListener(k,update)}
 },[open,busy,result,text,working])
 useEffect(()=>{if(!result&&!busy&&(!origin||mismatch))O(snap())},[text,working])
 useEffect(()=>()=>controller.current?.abort(),[])
 useEffect(()=>{if(!busy)return;const id=setInterval(()=>Tm(x=>x+1),1000);return()=>clearInterval(id)},[busy])
 useEffect(()=>{if(busy&&!fixing&&scroll.current)scroll.current.scrollTop=scroll.current.scrollHeight},[result,busy])
 const [migrated,Migrated]=useState(!init.archive?.length),slots=useRef(init.slots||{}),[entries,Entries]=useState([]),[diskError,DiskError]=useState(false)
 function addRecord(x){
  if(!(x.result||x.note?.trim()||x.transfer||x.history?.length))return
  const row={...x,id:x.id||key+'-'+Date.now()+'-'+Math.random(),at:x.at??Date.now()}
  Entries(list=>[row,...list.filter(v=>v.id!==row.id)])
  historyOp('put',key,row).catch(()=>DiskError(true))
 }
 useEffect(()=>{
  let mounted=true
  const legacy=(init.archive||[]).map((x,i)=>({...x,id:key+'-legacy-'+i+'-'+x.result.slice(0,24),at:0}))
  if(legacy.length)Promise.all(legacy.map(x=>historyOp('put',key,x))).then(()=>{if(mounted)Migrated(true)}).catch(()=>DiskError(true))
  historyOp('list',key).then(rows=>{
   if(mounted)Entries(cur=>[...cur,...rows.filter(x=>!cur.some(v=>v.id===x.id))].sort((a,b)=>b.at-a.at))
  }).catch(()=>DiskError(true))
  return()=>{mounted=false}
 },[])
 function snapshot(){
  return {mode,note,result,ignored,fix,origin:origin&&(result||note||selected)?origin:null,history,transfer,scope,refs,rules,parts,actual,model:actual||models[model],source:source.slice(0,1200),state}
 }
 useEffect(()=>{if(busy)return
  const active=snapshot()
  slots.current[mode]=active
  try{localStorage.setItem(key,JSON.stringify({mode,model,depth,slots:slots.current,archive:migrated?undefined:init.archive}));Y(false)}catch{Y(true)}
 },[busy,result,mode,model,history,transfer,note,scope,refs,rules,depth,parts,actual,origin,migrated,fix,ignored])
 function saveDraft(x){
  if(!x)return
  if(entries.some(v=>v.mode===x.mode&&v.result===x.result&&v.source===x.source&&(v.note===x.note||(!x.note&&x.mode==='讨论'&&x.result))))return
  addRecord({...x,kind:'工作记录'})
 }
 function loadSlot(x,data){
  const pos=data?.origin||snap()
  if(!data?.origin&&x==='续写'&&!pos.b&&text)pos.a=pos.b=text.length
  Pending(null);Usage("");Ignore(data?.ignored||[]);Fix(data?.fix||null);M(x);O(pos);N(data?.note||'');R(data?.result||'');P(data?.parts||[]);A(data?.actual||'')
  V(data?.transfer||'');H(data?.history||[]);J(data?.refs||[]);F(data?.rules||tags)
  S(data?.scope||(pos.a!==pos.b?'选段':'当前章'))
  B(data?.result?'已恢复候选':'就绪')
  if(team[x]&&models[team[x]])chooseModel(team[x])
  Panel('')
 }
 function switchMode(x){
  if(busy||x===mode)return
  slots.current[mode]=snapshot()
  loadSlot(x,slots.current[x])
 }
 function startNew(x=mode){
  if(busy)return
  slots.current[mode]=snapshot()
  const previous=slots.current[x]
  if(previous?.result||previous?.history?.length||previous?.note||previous?.transfer)saveDraft(previous)
  loadSlot(x,null)
 }
 function reopen(x){
  slots.current[mode]=snapshot()
  const old=slots.current[x.mode]
  saveDraft(old)
  if(x.mode==='讨论'&&x.kind==='生成结果'){
   loadSlot(x.mode,{...x,note:'',history:[...(x.history||[]),{q:x.note,a:x.result}]})
  }else loadSlot(x.mode,x.origin||!x.result||x.mode==='讨论'?x:{...x,result:'',transfer:x.result,note:x.note||'参考这份历史内容'})
 }
 const excerpts=refs.map(k=>k+'：'+material[k]).join('\n')
 const [method,Method]=useState(()=>{try{return localStorage.getItem('loom-edit-method')||''}catch{return ''}})
 useEffect(()=>{const changed=e=>Method(e.detail);window.addEventListener('loom-edit-method',changed);return()=>window.removeEventListener('loom-edit-method',changed)},[])
 const instruction=review?'按以下维度审稿：'+rules.join('、')+'。最多列出 12 个最重要的问题，逐条独立成段，每条格式为「原文短语」｜问题｜修改建议。只报有证据的问题，不要改写全文。保护有意数量、口癖、叙述者认知差异。':talk?'和作者讨论，接续已有对话。':editing?'只输出替换选段的小说正文。':'只输出光标以后的新增正文，不重复前文。'
 const prompt=[styles[preset],instruction,editing?loomEditMethods.find(([k])=>k===method)?.[1]:'','保留视角和人物口吻，避免用抽象感悟复述动作。',talk?history.slice(-3).map(x=>'作者：'+x.q+'\n编辑：'+x.a).join('\n'):'',transfer?'上位编辑交接：'+transfer:'',note?'作者要求：'+note:'',excerpts,source?'引用原文：\n'+source:''].filter(Boolean).join('\n\n')
 const checks=useMemo(()=>review&&scope==='当前章'?localChapterChecks(w,{...chapter,content:text},app.analysis):[],[review,scope,w,chapter,text,app.analysis])
 const jobs=useMemo(()=>{
  if(!review)return prompt.length<=24000?[prompt]:[]
  const head=prompt.slice(0,prompt.length-source.length)
  if(head.length>9000)return []
  const queue=[]
  for(let tail of book.length?book:[source]){
   while(tail){
    let n=Math.min(tail.length,10000)
    if(n<tail.length){const cut=tail.lastIndexOf('\n',n);if(cut>5000)n=cut+1}
    queue.push(head+tail.slice(0,n));tail=tail.slice(n)
   }
  }
  return queue
 },[review,prompt,scope,source])
 async function send(resume=false){
  const retry=resume===true&&pending&&pending.prompt===prompt
  const queue=retry?jobs.slice(pending.index):jobs
  if(retry&&pending.tail)queue[0]+='\n\n上次输出因中断停在下文末尾，请只补充余下内容，不要重复：\n'+pending.tail
  if(queue.some(p=>p.length>24000)){B('续接后输入超长，请缩小范围');return}
  if(testing||busy||invalid||controller.current||fix)return
  if(!queue.length){B('发送内容过长，请缩小选区或减少引用资料');return}
  if(!connected){B('请重新选择模型');return}
  if((retry||remote||queue.length>1)&&!window.confirm('向 '+(connected.url||connected.label)+' 发送 '+queue.reduce((n,x)=>n+x.length,0)+' 字，共 '+queue.length+' 次请求，可能消耗额度。继续？'))return
  Usage('');Ignore([]);Fix(null)
  let inputTokens=0,outputTokens=0,reported=0
  const ac=new AbortController();controller.current=ac;let used=models[model]
  O(current);W(true);Tm(0);R(retry?result:'');P([]);A('');B('正在准备')
  let all=retry?result:'',index=retry?pending.index:0,fragment=''
  try{
   B('等待响应')
   for(const [seq,piece] of queue.entries()){
   if(ac.signal.aborted)throw Error('已停止')
   const prefix=queue.length>1?'第 '+(seq+1)+' / '+queue.length+' 段 · ':''
   B(prefix+'等待响应')
   index=seq+(retry?pending.index:0);fragment=seq===0&&retry?pending.tail:''
   if(seq)all+='\n\n'
   const totals=await loomRequest({model,prompt:piece,depth,task:mode},ac.signal,x=>{
    fragment+=x.text;all+=x.text;R(all);A(used=x.model||models[model]);B(prefix+'生成中')
   })
   const a=totals?.input??totals?.inputTokens,b=totals?.output??totals?.outputTokens
   if(Number.isFinite(a)&&Number.isFinite(b)){inputTokens+=a;outputTokens+=b;reported++}

   }
   Pending(null)
   Usage(reported===queue.length?'输入 '+inputTokens+' · 输出 '+outputTokens+' Token':'约 '+Math.ceil(queue.reduce((n,x)=>n+x.length,0)*1.2)+' 输入 / '+Math.ceil((all.length-(retry?result.length:0))*1.2)+' 输出 Token（按字数估算，不含推理）')
   if(talk){H(h=>[...h,{q:note,a:all}].slice(-10));N('')}
   addRecord({...snapshot(),origin:current,actual:used,model:used,result:all,parts:[],kind:'生成结果'});B('已完成')
  }catch(e){if(all.trim())Pending({index,tail:fragment.slice(-800),prompt});if(all.trim())addRecord({...snapshot(),origin:current,actual:used,model:used,result:all,parts:[],kind:'未完成'});else {R(result);P(parts);A(actual)}B(ac.signal.aborted?'已停止，保留已有内容':/context length|context.window|上下文长度|输入太长/i.test(e.message)?'输入超出上下文，请缩小原文或减少引用':/quota|429|余额不足/i.test(e.message)?'额度不足或限流，请检查余额或稍后重试':e.message==='fetch failed'?'服务未连接，请检查本地模型或换端':e.message)}
  finally{W(false);controller.current=null}
 }
 const button=(label,fn,disabled=false,primary=false,pressed)=>h('button',{key:label,type:'button',className:'ink-button'+(primary?' ink-primary':''),disabled,onClick:fn,'aria-pressed':pressed},label)
 const row=(...children)=>h('div',{className:'ink-tools'},...children)
 const select=(value,set,labels,title)=>h('select',{value,onChange:e=>set(e.target.value),disabled:busy,'aria-label':title},Object.entries(labels).map(([k,v])=>h('option',{key:k,value:k},v)))
 const paras=result.split(/\n+/).filter(v=>v.trim())
 const chosen=parts.length?paras.filter((_,i)=>!parts.includes(i)).join('\n\n'):result
 const next=current.text.slice(0,editing?current.a:current.b)+chosen+current.text.slice(current.b)
 function apply(){if(mismatch||!chosen||busy)return;U({before:text,next,working});write(next);R('');B('已应用到编辑区，待保存')}
 async function locate(s,revise=false,index){
  if(busy)return
  const quote=s.match(/[「“](.*?)[」”]/)?.[1]||s.split(/[｜|]/)[0].trim()
  const at=scope==='选段'&&selected.includes(quote)?current.a+selected.indexOf(quote):text.indexOf(quote)
  if(revise&&at>=0&&(scope==='选段'?selected.indexOf(quote,selected.indexOf(quote)+1)>=0:text.indexOf(quote,at+1)>=0)){B('原文有多处匹配，请手动选中后改写');return}
  if(at<0||!quote){const other=w.chapters.find(c=>c.id!==chapter.id&&quote&&c.content.includes(quote));if(other&&window.confirm('原文在《'+other.title+'》，打开此章？'))app.openInWorkshop('chapter',other.id);else B('当前章未匹配，请核对原文');return}
  field.current.focus();field.current.setSelectionRange(at,at+quote.length)
  if(!revise||!connected)return
  if(remote&&!confirm('发送此条审稿意见及所引原文至 '+(connected.url||connected.label)+'？'))return
  const ac=new AbortController()
  controller.current=ac
  const base={index,at,quote,replacement:'',partial:true}
  let answer=''
  Fix(base);W(true);Fixing(true);B('正在修订');Tm(0)
  try{
   await loomRequest({model,depth,task:'改写',prompt:'根据审稿意见修改引文。只返回替换引文的文字，不加说明或额外引号。\n'+s+'\n原文：'+quote},ac.signal,x=>{answer+=x.text;Fix({...base,replacement:answer})})
   Fix({...base,replacement:answer,partial:false});B('请核对候选稿')
  }catch(e){B(ac.signal.aborted?'已停止，保留未完成稿':e.message)}
  finally{W(false);Fixing(false);controller.current=null}
 }
 function acceptFix(){
  if(!fix||busy||mismatch||fix.partial||text.slice(fix.at,fix.at+fix.quote.length)!==fix.quote)return
  const next=text.slice(0,fix.at)+fix.replacement+text.slice(fix.at+fix.quote.length)
  U({before:text,next,working,index:fix.index})
  O({...current,text:next,a:fix.at,b:fix.at+fix.replacement.length})
  write(next);Ignore([...ignored,fix.index]);Fix(null);B('已应用到编辑区，待保存')
 }
 function issue(s,i){
  if(ignored.includes(i))return button('恢复第 '+(i+1)+' 条',()=>Ignore(ignored.filter(v=>v!==i)),busy)
  const here=fix?.index===i
  return h(React.Fragment,null,h('p',null,s),
   here?h('div',{className:'v-guide'},h('small',null,'原文'),h('blockquote',null,fix.quote),
    h('small',null,fix.partial?'候选稿 · 未完成':'候选稿 · 可编辑'),
    h('textarea',{className:'wl-textarea',rows:4,'aria-label':'修订候选稿',disabled:busy,value:fix.replacement,onChange:e=>Fix({...fix,replacement:e.target.value})}),
    row(button('采纳',acceptFix,busy||mismatch||fix.partial||!fix.replacement.trim(),true),button('换一版',()=>locate(s,true,i),busy||mismatch),button('放弃修改',()=>Fix(null),busy))):
   /[｜|]/.test(s)&&row(button('定位',()=>locate(s),busy),button('生成修改',()=>locate(s,true,i),busy||mismatch||!!fix),button('忽略',()=>Ignore([...ignored,i]),busy)))
 }
 const actions=review?null:talk?row(...['灵感','人物','设定'].map((label,i)=>button('转为'+label,()=>app.openModal(['inspiration','character','lore'][i],{item:{text:result,notes:result,content:result,title:'共创记录'}}),busy)),button('转为草稿',()=>store({name:'讨论摘录',content:result}),busy)):row(button(editing?'替换选段':'插入续写',apply,busy||mismatch||!chosen,true),button('存为草稿',()=>store({name:mode+'候选',model:actual,content:next}),busy||!chosen))
 return h('section',{className:'ink-pane ink-live-assistant v-assist','aria-label':'章节选段共创'},
 h('div',{className:'v-head'},
 h('div',{className:'loom-pickers'},select(model,chooseModel,{...models,configure:'＋ 模型与连接'},'执行模型'),select(preset,v=>{Preset(v);localStorage.setItem('loom-preset',v)},Object.fromEntries(Object.keys(styles).map(x=>[x,x])),'写作模式')),
 connected?.url?h('small',null,'推理强度由服务端控制'):h('div',{className:'loom-depth'},h('small',null,'推理强度'),...['快速','均衡','深度'].map(x=>button(x,()=>D(x),busy,false,x===depth))),
 h('div',{className:'loom-modes'},Object.keys(titles).map(x=>button(x,()=>switchMode(x),busy,false,mode===x)))),
 h('div',{className:'loom-line'},button('＋ 新建'+mode,()=>startNew(),busy),button('历史记录',()=>Panel('历史记录'),busy)),
 panel==='历史记录'&&h(LoomWritingHistory,{mode,entries,onClose:()=>Panel(''),restore:reopen,append:x=>{N(v=>[v,x.result||x.note||x.transfer].filter(Boolean).join('\n'));Panel('')}}),
 h('div',{className:'ink-assistant-scroll',ref:scroll},
 h('div',{className:'loom-line'},h('button',{className:'loom-check',onClick:check,disabled:busy||testing,title:health||'发送一条固定短句，不带作品'},testing?'检查中…':health?.startsWith('已收到')?'● 已连接 · 复测':health?'连接失败 · 重试':'检查连接'),button('模型与分工',()=>Panel('模型与分工'),busy)),
 health&&h('small',{className:'loom-health',role:'status'},health),
 panel==='模型与分工'&&h(Modal,{title:'模型与分工',size:'sm',onClose:()=>Panel('')},
 h('div',{className:'v-guide'},h('b',null,models[model]),h('small',null,model.startsWith('gguf:')?info.base+' / '+model.slice(5)+(info.runner?' · 按需加载':' · 缺少推理程序'):connected?.url?connected.url+' · '+connected.model: model==='qwen'?'本地 OpenAI 兼容服务，模型由环境变量指定。':connected?.kind==='codex'?'Codex CLI · low / medium / high':'DSH 直接调用 · off / low / high'),
 h('p',null,'写作模式使用织境本地指令。不会切换宿主 Agent、工具权限或审核设置。'),h('p',null,styles[preset]),
 h('small',null,'GGUF 深度模式开启思考。兼容服务的推理由服务端控制。'),
 button('刷新本地模型',refreshModels),
 h('details',null,h('summary',null,'分工与交接'),transfer&&h('blockquote',null,transfer),h('small',null,'按任务自动选端，手动发送。交接内容可在发送预览中核对。'),
 Object.keys(titles).map(x=>h('div',{key:x,className:'ink-tools'},x,select(team[x]||'',v=>{const next={...team,[x]:v};G(next);localStorage.setItem('loom-team',JSON.stringify(next));if(mode===x&&v)L(v)},{'':'跟随当前',...models},x+'分工'))),
 button('清除交接',()=>V(''),!transfer||busy)))),
  editing&&method&&row(h('small',null,'默认改写 · '+method),button('恢复默认',()=>{Method('');localStorage.removeItem('loom-edit-method')},busy)),
  review&&h('div',null,row(...['选段','当前章','全书'].map(x=>button(x,()=>{if(x===scope)return;saveDraft(snapshot());S(x);capture()},busy||!!fix,false,x===scope))),h('details',null,h('summary',null,'审稿规则 · '+rules.length+' 项'),tags.map(x=>h('label',{key:x,style:{display:'block'}},h('input',{type:'checkbox',checked:rules.includes(x),onChange:e=>F(e.target.checked?[...rules,x]:rules.filter(v=>v!==x))}),x)))),
 review&&scope!=='全书'&&source&&h(StoryLocalAudit,{current:text,snapshot:{text:current.text,selection:current},scope:scope==='选段'?'选区':'正文',btn:button,checks,locate:(a,b)=>{field.current.focus();field.current.setSelectionRange(a,b)}}),
 review&&scope==='当前章'&&h('details',null,h('summary',null,'高级 · 整章校核与批量修订'),h('small',null,working||text!==chapter.content?'请先保存正文并返回正文模式。':'对照时间线、人物与世界设定。默认不写回正文。'),button('打开批量修订',()=>app.openModal('review',{chapterId:chapter.id}),busy||working||text!==chapter.content)),
 h('div',{className:'loom-line'},h('small',null,(review?scope:mode==='续写'?'光标前文':'已选正文')+' · '+source.length+' 字'),button('引用资料'+(refs.length?' · '+refs.length:''),()=>Panel('引用资料'))),
 source?h('blockquote',null,source.length>800?source.slice(0,800)+'…':source):null,
 panel==='引用资料'&&h(Modal,{title:'引用资料与发送预览',onClose:()=>Panel(''),footer:h(Btn,{onClick:()=>Panel('')},'完成')},
 h('div',{className:'v-guide'},row(button('重新取文',()=>capture(),busy),!review&&mode!=='续写'&&source?button('移除选段',()=>capture({...current,a:current.b}),busy):null),
 ...Object.keys(material).map(k=>h('label',{key:k},h('input',{type:'checkbox',checked:refs.includes(k),disabled:busy||!material[k],onChange:e=>J(e.target.checked?[...refs,k]:refs.filter(x=>x!==k))}),k+'　'+(material[k]?.length||0)+' 字')),
 h('pre',{style:{whiteSpace:'pre-wrap',overflowWrap:'anywhere'}},prompt))),
 !busy&&!result&&!history.length&&h('div',{className:'v-answer'},h('b',null,{讨论:'想聊聊哪一段？',改写:selected?'输入要求，试试改写':'在正文中选一段，试试改写',续写:'从光标处继续故事',审稿:'可直接审稿，补充要求选填'}[mode])),

 talk&&history.map((x,i)=>h('div',{key:i},h('strong',null,x.q),i===history.length-1&&x.a===result?null:h('pre',null,x.a))),
 result&&h('article',{className:'v-answer'},h('small',null,actual+' · '+result.length+' 字'),
 review&&(!busy||fixing)?h(React.Fragment,null,h('small',null,'待看 '+(paras.length-ignored.length)+' · 已处理 '+ignored.length),paras.map((s,i)=>h('div',{key:i},issue(s,i)))):h('pre',null,result),
 !busy&&!review&&!talk&&paras.length>1&&h('details',null,h('summary',null,'逐段选择'),paras.map((s,i)=>h('label',{key:i,style:{display:'block'}},h('input',{type:'checkbox',checked:!parts.includes(i),onChange:e=>P(e.target.checked?parts.filter(j=>j!==i):[...parts,i])}),s.slice(0,36)))))),
 h('div',{className:'ink-compose'},
 result&&!busy&&!fix&&h('div',null,actions,row(pending?.prompt===prompt&&button('继续生成',()=>send(true),!!invalid),button('交给下一位',()=>{const t=result;startNew('讨论');V(t);N('接着上份结果提出修改建议');B('请选择接手模型并确认发送')}),button('放弃',()=>capture()))),
 undo&&button('撤回此次应用',()=>{write(undo.before);if(review&&undo.index!=null){O({...current,text:undo.before});Ignore(ignored.filter(i=>i!==undo.index))}U(null);B('已撤回')},busy||text!==undo.next||working!==undo.working),
 h('div',{className:'loom-line'},h('small',null,busy?result.length+' 字':usage||('预计 '+jobs.length+' 次 · '+jobs.reduce((n,x)=>n+x.length,0)+' 字')),connected?.kind==='codex'?h('small',null,'CLI 控制'):button('Token · '+(info.limit||'自动'),()=>app.openModal('budget'),busy)),
 h('textarea',{'aria-label':'创作要求',rows:2,disabled:busy,placeholder:{讨论:'想讨论什么？',改写:'改写要求（可选）',续写:'接下来发生什么？（可选）',审稿:'补充审稿要求（可选）'}[mode],value:note,onChange:e=>N(e.target.value),onKeyDown:e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.nativeEvent.isComposing&&e.keyCode!==229){e.preventDefault();send()}}}),
 h('div',{className:'ink-compose-actions'},h('small',{role:'status'},diskError?'历史写入失败，请保存草稿':loss?'任务未能缓存':busy?state+' · '+secs+' 秒':mismatch?invalid:state==='就绪'&&invalid?invalid:state),busy?button('停止生成',()=>controller.current?.abort()):button(result&&!talk?(review?'重新审稿':'换一版'):titles[mode],()=>send(),testing||!!invalid||!!fix,true))))
}





