function ChapterSources({w,d,working,commit,pending,busy,advanced,more}){
 const {openModal}=useApp()
 const [step,S]=useState(0),[ids,I]=useState([]),[q,Q]=useState(''),[extras,E]=useState({}),[saving,B]=useState(false)
 const picked=w.inspirations.filter(x=>ids.includes(x.id)),used=w.inspirations.filter(x=>d.linked.includes(x.id))
 const pick=(x,on)=>I(on?[...ids,x.id]:ids.filter(i=>i!==x.id))
 const btn=(label,fn,disabled=false,primary=false)=>h('button',{className:'ink-button'+(primary?' ink-primary':''),onClick:fn,disabled},label)
 const row=(...c)=>h('div',{className:'ink-tools'},...c)
 async function save(){
  B(true)
  try{if(await commit({linked:ids,...extras})){S(0);Q('')}}finally{B(false)}
 }
 if(working)return h('p',null,'回到正文可调整本章引用。')
 return h('div',{className:'v-sources'},
 !step?h(React.Fragment,null,
 h('h3',null,'本章灵感 · '+used.length),
 used.map(x=>h('button',{key:x.id,className:'source-line',onClick:()=>openModal('inspiration',{item:x})},x.title||x.text)),
 !used.length?h('p',null,'从灵感库挑选本章要用的素材。'):null,
 row(btn(used.length?'调整引用':'选择灵感',()=>{I(d.linked);E({});S(1)},busy,true),btn('新建灵感',()=>openModal('inspiration'))),
 h('small',null,'与灵感库共用记录。编辑原文会同步到所有引用。'),
 h('details',null,h('summary',null,'伏笔与人物所知'),more),
 h('details',null,h('summary',null,'简报、时间与章节设置'),advanced)):
 h(React.Fragment,null,h('small',null,'第 '+step+' / 3 步'),h('h3',null,['','选择灵感','补充关联（可跳过）','确认本章引用'][step]),
 step===1?h(React.Fragment,null,h('input',{className:'wl-input',placeholder:'查找灵感、来源',value:q,onChange:e=>Q(e.target.value)}),
 w.inspirations.filter(x=>[x.title,x.text,x.source?.ref].join(' ').includes(q)).map(x=>h('label',{key:x.id,className:'source-line'},h('input',{type:'checkbox',checked:ids.includes(x.id),onChange:e=>pick(x,e.target.checked)}),x.title||x.text,h('small',null,x.source?.ref||x.text?.slice(0,50))))):
 step===2?h(React.Fragment,null,h('label',null,'发生地点',h('select',{className:'wl-select',value:extras.regionId??d.regionId??'',onChange:e=>E({...extras,regionId:e.target.value})},h('option',{value:''},'未指定'),w.regions.map(r=>h('option',{key:r.id,value:r.id},r.name)))),
 h('p',null,'登场人物'),w.characters.map(c=>{const a=extras.characters||d.characters;return h('label',{className:'source-line',key:c.id},h('input',{type:'checkbox',checked:a.includes(c.id),onChange:e=>E({...extras,characters:e.target.checked?[...a,c.id]:a.filter(i=>i!==c.id)})}),c.name)})):
 h(React.Fragment,null,h('p',null,d.title+' · '+ids.length+' 条灵感'),picked.map(x=>h('div',{key:x.id,className:'source-line'},x.title)),h('p',null,'解除 '+d.linked.filter(i=>!ids.includes(i)).length+' 处引用，保留灵感原文。'),
 h('p',null,'地点 · '+(w.regions.find(r=>r.id===(extras.regionId??d.regionId))?.name||'未指定')),h('p',null,'人物 · '+(w.characters.filter(c=>(extras.characters||d.characters).includes(c.id)).map(c=>c.name).join('、')||'未指定')),
 pending?h('strong',null,'确认会同时保存本章尚未保存的正文和资料。'):null),
 h('div',{className:'source-foot'},btn(step===1?'取消':'上一步',()=>S(step-1),saving),btn(step===3?'确认并保存':step===2?'继续 / 跳过':'下一步 · '+ids.length,step===3?save:()=>S(step+1),saving||busy||(!ids.length&&!d.linked.length),true))))
}
