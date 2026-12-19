const loomEditMethods=[
 ['连续性','检查事实顺序、 POV、人物知识、时间和世界规则。只改有证据的问题。'],
 ['逐场证据','保留数字、人物知道的事情、前后因果。逐场看作者意图和阅读负担，修复人物为读者解释剧情的对白。'],
 ['文句精修','检查转译腔、命名情绪、总结句和过度解释。动作若已传达情绪，就保留动作。'],
 ['人物口吻','保留私人记忆、具体习惯、说话时的迟疑与弦外音。避免给所有人换上同一种流利文风。'],
 ['综合','先核实事实、视角与时间，再处理节奏、解释性对白和情绪复述。保护刻意的计数和人物口癖。']]
function LoomCompare({body,worldId}){
 const variants=loomEditMethods
 const key='loom-lab-'+worldId
 const [local,Local]=useState([]),[picked,Pick]=useState(variants.map(x=>x[0])),[depth,D]=useState(loomEngine()?.depth||'均衡')
 const methods=variants.filter(x=>picked.includes(x[0]))
 useEffect(()=>{api('model.catalog',{}).then(r=>Local(r.choices)).catch(()=>{})},[])
 const [model,M]=useState(loomEngine()?.model||(window.loomDesktop?'qwen':'default')),[state,S]=useState(''),[rows,R]=useState([]),[show,V]=useState(false),[running,B]=useState(false)
 const ctrl=useRef()
 function restore(){
  try{
   const saved=JSON.parse(localStorage.getItem(key))
   if(!saved?.rows?.length)return S('还没有保存的评分')
   R(saved.rows);V(true);S('已载入上次保存的评分 · '+saved.model)
  }catch{S('评分读取失败')}
 }
 function save(){
  try{localStorage.setItem(key,JSON.stringify({model,rows}));S('已保存为本世界最近一次评分，包含原稿与改稿')}
  catch{S('本地空间不足，请导出结果')}
 }
 function useMethod(name){
  localStorage.setItem('loom-edit-method',name)
  window.dispatchEvent(new CustomEvent('loom-edit-method',{detail:name}))
  S(name?'改写默认采用「'+name+'」':'已恢复默认改写')
 }
 useEffect(()=>()=>ctrl.current?.abort(),[])
 async function run(){
  if(!body.trim()||body.length>4000)return S('请选取 1 至 4000 字做对照。')
  const target=local.find(x=>x.id===model);if(!target)return S('请选择可用的模型');if(!window.confirm('会向 '+(target.url||target.label)+' 发送同一段 '+body.length+' 字原文，共 '+methods.length+' 次，可能产生费用。是否继续？'))return
  const ac=ctrl.current=new AbortController()
  B(true);R([]);V(false)
  const out=[{name:'原稿',text:body,ms:0}]
  try{
   for(const [name,policy] of methods){
    const t=Date.now()
    S('生成第 '+out.length+' / '+methods.length+' 份改稿')
    const prompt=policy+'\n输出精修后的原文，不加说明。没有必要改动时保留原句。\n\n'+body
    let text=''
    try{await loomRequest({model,prompt,depth,task:'盲评'},ac.signal,x=>{text+=x.text})}
    catch(e){if(text)out.push({name:name+'（未完成）',text,ms:Date.now()-t});throw e}
    out.push({name,text,ms:Date.now()-t})
   }
   S('请先盲读打分，再揭晓方法。')
  }catch(e){S('已中止 · '+e.message)}
  finally{
   for(let i=out.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]]}
   R(out.length>1?out:[]);B(false)
  }
 }
 return h('section',{className:'v-compare'},
 h('div',{className:'ink-tools'},variants.map(([k])=>h('label',{key:k},h('input',{type:'checkbox',disabled:running,checked:picked.includes(k),onChange:e=>Pick(e.target.checked?[...picked,k]:picked.filter(x=>x!==k))}),k))),
 local.find(p=>p.id===model)?.url?h('small',null,'推理由服务端控制'):h('select',{className:'wl-select','aria-label':'实验推理强度',value:depth,disabled:running,onChange:e=>D(e.target.value)},['快速','均衡','深度'].map(x=>h('option',{key:x},x))),
 h('div',{className:'ink-tools'},h('select',{className:'wl-select',value:model,disabled:running,onChange:e=>M(e.target.value)},Object.entries(loomChoices({choices:local})).map(([k,v])=>h('option',{key:k,value:k},v))),
 h(Btn,{disabled:!running&&(!methods.length||!body.trim()||body.length>4000),onClick:running?()=>ctrl.current.abort():run},running?'停止盲评':'生成 '+methods.length+' 份改稿'),
 h(Btn,{disabled:running,onClick:restore},'上次评分'),show&&h(Btn,{onClick:save},'保存评分'),!show&&rows.length>1?h(Btn,{onClick:()=>V(true)},'揭晓方法'):null,
 show?h(Btn,{onClick:()=>downloadText('盲评结果.json',JSON.stringify({model,rows},null,2),'application/json')},'导出结果'):null),
 h('p',{role:'status'},state),rows.map((x,i)=>h('div',{className:'ink-entry',key:i},
 show&&variants.some(([name])=>name===x.name)&&h(Btn,{onClick:()=>useMethod(x.name)},'设为默认改写'),
 h('b',null,'文本 '+(i+1)+(show?' · '+x.name+' · '+x.ms+' ms':'')),h('p',{style:{whiteSpace:'pre-wrap'}},x.text),
 ['口吻','情感','节奏','事实保留','采纳意愿'].map(k=>h('label',{key:k},k,h('select',{value:x[k]||'',onChange:e=>R(rows.map((v,j)=>i===j?{...v,[k]:e.target.value}:v))},['',1,2,3,4,5].map(n=>h('option',{key:n,value:n},n||'—'))))))))
}

