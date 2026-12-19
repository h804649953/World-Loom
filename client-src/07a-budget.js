function LoomBudget({onClose}){
 const [limit,set]=useState(null),[error,warn]=useState(''),[busy,wait]=useState(false)
 useEffect(()=>{api('model.catalog',{}).then(d=>set(String(d.limit||''))).catch(e=>warn(e.message))},[])
 async function save(){
  const n=Number(limit)
  if(limit!==''&&(!Number.isInteger(n)||n<128||n>65536))return warn('请填写 128 至 65536 的整数')
  wait(true)
  try{await api('model.limit',{limit:n});window.dispatchEvent(new CustomEvent('loom-budget',{detail:n}));onClose()}
  catch(e){warn(e.message);wait(false)}
 }
 return h(Modal,{title:'Token 设置',size:'sm',onClose,footer:h(Btn,{variant:'primary',disabled:limit===null||busy,onClick:save},'保存设置')},
 h('div',{className:'v-guide',style:{display:'grid',gap:14}},
 h('b',null,'单次输出上限'),
 h('div',{className:'ink-tools'},...['','2048','4096','8192'].map(v=>h(Btn,{key:v,disabled:busy||limit===null,variant:v===limit?'primary':'default',onClick:()=>{set(v);warn('')}},v||'自动'))),
 h('input',{type:'number',min:128,max:65536,className:'wl-input','aria-label':'单次输出 Token 上限',placeholder:'自动 · 根据任务调整',value:limit??'',disabled:busy||limit===null,onChange:e=>{set(e.target.value);warn('')}}),
 error&&h('p',{role:'alert'},error),
 h('small',null,'留空自动。自定义范围 128–65536，适用于本机织境各作品的写作请求。模型自身限制仍然有效。'),
 h('p',null,'上限包含部分模型的推理消耗。调高上限可能增加费用。输入、分段和复审会另外计费。'),
 h('small',null,'试生成固定 64。GGUF 会为输入预留空间。Codex CLI 由执行端控制。')))
}
function LoomLab({world,onClose}){
 const [id,choose]=useState(''),[body,set]=useState('')
 return h(Modal,{title:'文学实验室',size:'lg',onClose},h('div',{className:'v-guide'},
 h('p',null,'选择已保存的章节或粘贴片段，对照不同改稿方法。不会写入作品。'),
 h('select',{className:'wl-select','aria-label':'实验章节',value:id,onChange:e=>{choose(e.target.value);set(world.chapters.find(c=>c.id===e.target.value)?.content||'')}},
 h('option',{value:''},'粘贴片段'),world.chapters.map(c=>h('option',{key:c.id,value:c.id},c.title))),
 h('textarea',{className:'wl-input',style:{width:'100%',minHeight:120},'aria-label':'实验原文',value:body,onChange:e=>set(e.target.value)}),
 h('small',null,body.length+' / 4000 字，建议先用短片段。'),h(LoomCompare,{body,worldId:world.id})))
}
