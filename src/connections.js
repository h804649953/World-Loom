import fs from 'node:fs'
import path from 'node:path'
import {randomUUID} from 'node:crypto'

const secrets=new WeakMap()
function keys(core){
 if(!secrets.has(core))secrets.set(core,new Map())
 return secrets.get(core)
}
const file=core=>path.join(core.dataDir,'model-connections.json')
export function settings(core){
 if(!core||!fs.existsSync(file(core)))return {profiles:[]}
 return JSON.parse(fs.readFileSync(file(core),'utf8'))
}
function write(core,data){
 const dest=file(core),tmp=dest+'.'+randomUUID()
 fs.mkdirSync(core.dataDir,{recursive:true})
 fs.writeFileSync(tmp,JSON.stringify(data,null,2),{mode:0o600})
 fs.renameSync(tmp,dest)
}
function clean(x){return typeof x==='string'?x.trim().slice(0,300):''}
function profile(input,old){
 const kind=input.kind
 if(!['api','ollama','local','codex'].includes(kind))throw Error('请选择连接类型')
 const label=clean(input.label),model=clean(input.model)
 const id=old?.id||'profile:'+randomUUID()
 if(kind==='codex')return {id,kind,label:label||'Codex CLI'}
 let u
 try{u=new URL(clean(input.url))}catch{throw Error('请输入完整服务地址')}
 if(u.username||u.password||u.search||u.hash||!/^https?:$/.test(u.protocol))throw Error('地址不能带凭据、参数或片段')
 const local=['127.0.0.1','localhost','[::1]'].includes(u.hostname)
 if(kind==='api'?u.protocol!=='https:':!local)throw Error('远程 API 须用 HTTPS，本机服务请用 localhost 或 127.0.0.1')
 const url=u.href.replace(/\/+$/,'')
 const env=clean(input.env)
 if(env&&!/^LOOM_API_KEY_[A-Z0-9_]+$/.test(env))throw Error('环境变量请使用 LOOM_API_KEY_ 加大写字母、数字或下划线')
 return {id,kind,label:label||model,model,url,env,stream:input.stream!==false}
}
// Only the local machine can bind a long-lived credential to its exact endpoint.
function boundKey(p){
 if(!p.env)return ''
 if(process.env[p.env+'_URL']?.replace(/\/+$/,'')!==p.url)return ''
 return process.env[p.env]||''
}
function auth(core,p,key){
 const secret=key||keys(core).get(p.id)|| boundKey(p)
 if(p.env&&!secret)throw Error('请核对密钥及对应的 _URL 地址环境变量，重启 DSH 后重试')
 if(p.kind==='api'&&!secret)throw Error('请在模型与连接中重新填写密钥，或指定环境变量')
 return secret?{Authorization:'Bearer '+secret}:{}
}
async function request(core,p,body,signal,key){
 const headers={'Content-Type':'application/json',...auth(core,p,key)}
 try{
  const r=await fetch(p.url+(body?'/chat/completions':'/models'),{
   headers,redirect:'error',method:body?'POST':'GET',body:body&&JSON.stringify(body),
   signal:AbortSignal.any([AbortSignal.timeout(body?180000:12000),...(signal?[signal]:[])])
  })
  if(!r.ok)throw Error('HTTP '+r.status+' · '+({413:'输入太长，请减少资料或拆分原文',401:'请检查密钥',403:'没有访问权限',402:'余额不足',404:'地址或模型不存在',429:'额度不足或请求过于频繁'}[r.status]||'服务请求失败'))
  return r
 }catch(e){
  if(e.message.startsWith('HTTP '))throw e
  throw Error(signal?.aborted?'已取消':e.name==='TimeoutError'?'服务响应超时':'连接失败，请检查服务、地址和网络')
 }
}
export async function configure(core,action,a,signal){
 const cfg=settings(core),old=cfg.profiles.find(p=>p.id===a.id)
 if(action==='model.limit'){
  const limit=a.limit
  if(!Number.isInteger(limit)||(limit!==0&&(limit<128||limit>65536)))throw Error('上限须为 128–65536 的整数，或选择自动')
  cfg.limit=limit;write(core,cfg);return {limit}
 }
 if(action==='model.remove'){
  if(!old)throw Error('连接已移除')
  cfg.profiles=cfg.profiles.filter(p=>p!==old)
  write(core,cfg);keys(core).delete(old.id);return {}
 }
 if(action==='model.gguf'){
  const dir=clean(a.dir),layers=Number(a.layers),context=Number(a.context)
  if(dir&&(!path.isAbsolute(dir)||dir.startsWith('\\\\')||!fs.statSync(dir,{throwIfNoEntry:false})?.isDirectory()))throw Error('请输入 DSH 所在电脑的有效本地目录')
  if(!Number.isInteger(layers)||layers<0||layers>999||!Number.isInteger(context)||context<2048||context>131072)throw Error('层数 0–999，上下文 2048–131072')
  Object.assign(cfg,{dir,layers,context});write(core,cfg);return {}
 }
 if(a.id&&!old)throw Error('配置已失效，请重新添加')
 const p=profile(a,old)
 const keep=old&&old.url===p.url&&old.env===p.env&&old.kind===p.kind
 const key=(a.env?'':clean(a.key))||(keep&&!a.clearKey?keys(core).get(p.id):'')
 if(p.env&&!boundKey(p))throw Error('请设置 '+p.env+' 和 '+p.env+'_URL，地址须与本次配置一致，并重启 DSH')
 if(action==='model.list'){
  const res=await request(core,{...p,id:''},null,signal,key)
  const data=await res.json().catch(()=>null)
  if(!Array.isArray(data?.data))throw Error('服务未提供模型列表，请手填模型 ID')
  return {models:data.data.map(m=>clean(m.id)).filter(Boolean).slice(0,500)}
 }
 if(p.kind==='api'&&!key&&!p.env)throw Error('请填写 API 密钥或指定环境变量')
 if(!p.model&&p.kind!=='codex')throw Error('请填写模型 ID')
 cfg.profiles=cfg.profiles.filter(x=>x!==old).concat(p)
 write(core,cfg)
 if(key)keys(core).set(p.id,key);else keys(core).delete(p.id)
 return {id:p.id}
}
export function profiles(core,cfg){
 return cfg.profiles.map(p=>({...p,hasKey:keys(core).has(p.id)||!!boundKey(p)}))
}
export async function complete(core,p,opt){
 const messages=[...(opt.system?[{role:'system',content:opt.system}]:[]),...opt.messages.map(m=>({role:m.role,content:typeof m.content==='string'?m.content:m.content.map(t=>t.text||'').join('\n')}))]
 const res=await request(core,p,{model:p.model,messages,stream:p.stream,max_tokens:opt.maxTokens||3200},opt.signal)
 let raw='',model=p.model,truncated=false,usage
 function accept(x){
  if(!x||x.error)throw Error('模型返回错误，请检查模型 ID 与接口兼容性')
  model=x.model||model
  if(x.usage)usage={input:x.usage.prompt_tokens,output:x.usage.completion_tokens}
  if(x.choices?.[0]?.finish_reason==='length')truncated=true
  const choice=x.choices?.[0],text=choice?.delta?.content??choice?.message?.content
  if(typeof text==='string'&&text){raw+=text;opt.onText?.(text,p.label,model)}
 }
 try{
  if(res.headers.get('content-type')?.includes('json')||!p.stream)accept(await res.json())
  else{
   let pending='',done=false
   function line(s){
    if(!s.startsWith('data:'))return
    const data=s.slice(5).trim()
    if(data==='[DONE]')done=true
    else if(data)accept(JSON.parse(data))
   }
   for await(const chunk of res.body.pipeThrough(new TextDecoderStream())){
    const lines=(pending+chunk).split('\n');pending=lines.pop()
    for(const s of lines)line(s)
    if(done)break
   }
   if(pending)line(pending)
   if(!done)throw Error('流式响应中断')
  }
 }catch(e){throw Error(opt.signal?.aborted?'已取消':'响应中断或格式不兼容，可关闭流式输出后重试')}
 if(truncated)throw Error('达到单次输出上限，回复未完成。可调高上限或缩短原文')
 if(!raw.trim())throw Error('模型未返回正文，请确认模型支持对话或调整输出限制')
 return {raw,model,provider:p.label,usage}
}
