function loomChoices(data){
 return Object.fromEntries(data.choices.map(p=>[p.id,p.label]))
}
function LoomConnections({onClose}){
 const [data,set]=useState({profiles:[],choices:[]}),[draft,edit]=useState(null),[msg,status]=useState(''),[busy,wait]=useState(false),[ids,options]=useState([])
 const [active,select]=useState(loomEngine()?.model||'default')
 const row={display:'flex',gap:8,alignItems:'center',flexWrap:'wrap'}
 const card={display:'grid',gap:12,padding:16,background:'var(--wl-bg, #f7f8f4)',borderRadius:12}
 const btn=(label,fn,primary=false)=>h(Btn,{onClick:fn,disabled:busy,variant:primary?"primary":"default"},label)
 const patch=o=>{edit({...draft,...o});status('');if(o.url!==undefined)options([])}
 const field=(k,label,type='text',placeholder='')=>h('label',{style:{display:'grid',gap:5}},label,h('input',{type,placeholder,className:'wl-input',autoComplete:'off',value:draft[k]??'',disabled:busy,onChange:e=>patch({[k]:e.target.value})}))
 async function run(fn){wait(true);status('处理中…');try{status(await fn()||'')}catch(e){status(e.message)}finally{wait(false)}}
 async function reload(){const d=await api('model.catalog',{});set(d);return d}
 useEffect(()=>{run(async()=>{await reload()})},[])
 function pick(id,d=data){
  const p=d.choices.find(x=>x.id===id)
  if(!p)return
  const engine={model:id,depth:loomEngine()?.depth||'均衡'}
  localStorage.setItem('loom-active-engine',JSON.stringify(engine))
  select(id);window.dispatchEvent(new CustomEvent('loom-connections',{detail:{data:d,id}}))
  status('已选用 '+p.label)
 }
 function start(p){edit({...p});options([]);status('')}
 function save(){run(async()=>{
  const r=await api(draft.kind==='gguf'?'model.gguf':'model.save',draft)
  const d=await reload();edit(null)
  const id=d.choices.some(x=>x.id===active)?active:'default'
  pick(id,d)
  return r.id?'连接已保存，请点击「试生成」验证后选用。':'已刷新目录，发现 '+d.choices.filter(x=>x.name).length+' 个写作模型。'
 })}
 function remove(p){
  if(!confirm('移除连接「'+p.label+'」？模型文件和作品都会保留。'))return
  run(async()=>{await api('model.remove',{id:p.id});const d=await reload();pick(active===p.id?'default':active,d);return '已移除连接'})
 }
 function test(p){
  if(!confirm('向 '+(p.url||p.label)+' 发送一条测试短句，不含作品，可能消耗额度。'))return
  run(async()=>{const r=await api('model.check',{model:p.id});return '已连接 · '+r.model+' · '+r.ms+' ms · '+r.reply})
 }
 const link=(url,text)=>h('a',{href:url,target:'_blank',rel:'noreferrer'},text)
 const kinds={api:'云端 API',ollama:'Ollama',local:'本地服务',gguf:'GGUF 目录',codex:'Codex CLI'}
 const footer=h('div',{style:{...row,width:'100%'}},h('span',{role:'status',style:{flex:1,overflowWrap:'anywhere'}},msg),draft&&btn('返回',()=>{edit(null);status('')}),btn(draft?'保存配置':'完成',draft?save:onClose,true))
 return h(Modal,{title:'模型与连接',size:'md',footer,onClose},
 draft?h('div',{style:card},h('b',null,kinds[draft.kind]),
 draft.kind==='gguf'?h(React.Fragment,null,
 field('dir','模型目录 · DSH 所在电脑的绝对路径'),field('layers','GPU 卸载层数 · 0 使用 CPU','number'),field('context','上下文长度','number'),
 h('small',null,'仅扫描当前目录下的 GGUF 文件。直载适用于 ChatML 兼容模型。'+(data.runner?'推理程序已找到。':'请在本机环境变量 LOOM_LLAMA_CLI 填入可信 llama-completion 程序路径，重启 DSH。其他格式建议通过 Ollama 接入。'))):
 h(React.Fragment,null,field('label','连接名称（选填）'),
 draft.kind==='codex'?h('p',null,'使用本机已安装并登录的 Codex CLI，调用时会消耗账号额度。'):
 h(React.Fragment,null,field('url','基础地址 · 不含 /chat/completions','url','https://api.deepseek.com'),
 field('key',draft.hasKey?'更换密钥（留空保留，变更地址需重填）':'API 密钥 · 仅保留到 DSH 进程退出','password'),
 h('details',null,h('summary',null,'使用本机环境变量'),field('env','密钥变量名','text','LOOM_API_KEY_WRITING'),h('small',null,'请同时设置同名加 _URL 的环境变量，值为完整基础地址。密钥栏留空，重启 DSH 生效。')),
 h('div',{style:row},btn('获取模型列表',()=>run(async()=>{const x=await api('model.list',draft);options(x.models);return x.models.length?'请选择模型或手填 ID':'未发现模型'})),
 ids.length>0&&h('select',{className:'wl-select',value:draft.model||'',onChange:e=>patch({model:e.target.value})},h('option',{value:''},'选择模型'),ids.map(id=>h('option',{key:id,value:id},id)))),
 field('model','模型 ID（必填）'),h('label',null,h('input',{type:'checkbox',checked:draft.stream!==false,onChange:e=>patch({stream:e.target.checked})}),' 流式输出 · 推理由服务端控制')))):
 h('div',{style:{display:'grid',gap:14}},
 h('div',{style:row},Object.entries(kinds).map(([kind,label])=>h(Btn,{key:kind,disabled:busy,onClick:()=>start({kind,url:kind==='ollama'?'http://127.0.0.1:11434/v1':'',dir:data.base,layers:data.layers,context:data.context})},(kind==='gguf'?'':'＋ ')+label))),
 h('details',{style:card},h('summary',null,'我没有模型，怎么开始？'),
 h('p',null,'① 已经能用 DSH 聊天？直接试生成。也可跳过设置，照常写作和保存。'),
 h('p',null,'② 云端：登录 ',link('https://platform.deepseek.com/','DeepSeek 开放平台'),'，在 API Keys 创建密钥并确认余额。添加云端 API，地址填 https://api.deepseek.com ，粘贴密钥并获取模型列表，保存后试生成。发送的片段会交给服务商。'),
 h('p',null,'③ 本机：',link('https://ollama.com/download','下载并启动 Ollama'),'，打开终端执行 ollama run qwen3:1.7b，下载完成后输入你好。保持服务运行，添加 Ollama → 获取模型列表 → 保存配置 → 试生成。')),
 data.warning&&h('small',null,data.warning),
 !data.host&&h('small',null,'暂未检测到宿主模型服务，可添加其他连接。'),
 data.choices.map(p=>h('div',{key:p.id,style:card},h('b',{style:{overflowWrap:'anywhere'}},active===p.id?'✓ 当前 · ':'',p.label),
 h('small',{style:{overflowWrap:'anywhere'}},p.url?p.url+' · '+p.model+(p.kind==='api'&&!p.hasKey?' · 请补充密钥':''):p.name?p.name+(data.runner?'':' · 缺少推理程序'):p.id==='default'?'跟随 DSH 当前选择':kinds[p.kind]),
 h('div',{style:row},btn('试生成',()=>test(p)),active!==p.id&&btn('设为默认',()=>pick(p.id),true),p.kind&&btn('编辑',()=>start(p)),p.kind&&btn('移除',()=>remove(p))))),
 h('small',null,'默认模型保存在当前浏览器。各任务可在共创助手的「模型与分工」单独指定。'),
 h(LoomHistoryTransfer,{run,btn})))
}
function LoomHistoryTransfer({run,btn}){
 const input=useRef(null)
 async function backup(){
  const rows=await historyOp('all')
  downloadText('织境共创历史.json',JSON.stringify({format:'loom-history-1',rows}),'application/json')
  return '已导出 '+rows.length+' 条共创记录，请妥善保管私人资料。'
 }
 async function restore(file){
  const {format,rows}=JSON.parse(await file.text())
  if(format!=='loom-history-1'||!Array.isArray(rows)||!rows.every(r=>r&&typeof r.id==='string'&&typeof r.chapter==='string'&&r.chapter.startsWith('loom-task-')&&typeof r.mode==='string'))throw Error('无效的共创历史文件')
  if(!confirm('合并 '+rows.length+' 条共创记录？相同 ID 将跳过。'))return ''
  const count=await historyOp('merge',null,rows)
  return '已合并 '+count+' 条，重新打开原章节查看。'
 }
 return h('details',null,h('summary',null,'换机 · 共创历史'),h('p',null,'单独备份此浏览器全部作品的共创记录。需配合相同世界、章节 ID 的作品数据使用。'),
 btn('导出历史',()=>run(backup)),btn('合并历史',()=>input.current.click()),h('input',{hidden:true,type:'file',accept:'.json',ref:input,onChange:e=>{const f=e.target.files[0];e.target.value='';if(f)run(()=>restore(f))}}))
}
