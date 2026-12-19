import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import {spawn} from 'node:child_process'
import {external} from './studio.js'
import {settings,profiles,complete} from './connections.js'
function local(core){
 const c=settings(core)
 return {base:c.dir||process.env.LOOM_GGUF_DIR||'',exe:process.env.LOOM_LLAMA_CLI||c.runner||'',layers:c.layers??Number(process.env.LOOM_GPU_LAYERS||0),context:c.context||12288}
}
export function catalog(core){
 const {base,exe,layers,context}=local(core)
 const choices=[]
 let entries=[]
 if(base)try{entries=fs.readdirSync(base,{withFileTypes:true})}catch{return {base,runner:fs.existsSync(exe),layers,context,choices,warning:'无法读取 GGUF 目录，请检查路径及权限'}}
 for(const d of entries){
  if(!d.isFile()||!d.name.toLowerCase().endsWith('.gguf')||/^(mmproj|ggml-vocab|LocateAnything)/i.test(d.name))continue
  const name=d.name;try{
  const header=Buffer.alloc(4096),fd=fs.openSync(path.join(base,name),'r')
  try{fs.readSync(fd,header,0,header.length,0)}finally{fs.closeSync(fd)}
  if(header.toString('ascii',0,4)!=='GGUF')continue
  const q=header.includes('Qwen3.5')&&header.includes('9B')
  choices.push({id:'gguf:'+name,name,label:q?'Qwen3.5 · 9B（本机）':name,rank:q?0:1})
  }catch{continue}
 }
 return {base,runner:fs.existsSync(exe),layers,context,choices:choices.sort((a,b)=>a.rank-b.rank)}
}
export function directory(core){
 const localInfo=catalog(core),cfg=settings(core),list=profiles(core,cfg)
 const current=core.getDefaultModel?.()
 const choices=[{id:'default',label:'DSH · '+(current?.model||'宿主默认')},...localInfo.choices,...list]
 if(process.env.LOOM_QWEN_URL)choices.push({id:'qwen',label:'本机服务 · 环境变量'})
 return {...localInfo,limit:cfg.limit||0,choices,profiles:list,host:!!core.getLlm?.()?.stream}
}
let locked=false
async function generate(core,args,emit,signal){
 const {base,exe,layers,context}=local(core)
 const item=catalog(core).choices.find(i=>i.id===args.model)
 if(!item)throw Error('本地模型文件已移动，请重新选择')
 if(!fs.existsSync(exe))throw Error('未找到 llama-completion.exe，请指定 LOOM_LLAMA_CLI')
 if(locked)throw Error('本地模型正在处理另一项任务')
 const limit=args.maxTokens
 const content=args.prompt.replaceAll('<|','＜|')
 if(Buffer.byteLength(content)>Math.min(28000,context*2))throw Error('本地模型上下文有限，请缩小引用范围')
 const raw='<|im_start|>system\n你是中文文学编辑，直接输出所需内容。<|im_end|>\n<|im_start|>user\n'+content+'<|im_end|>\n<|im_start|>assistant\n'+(args.depth==='深度'&&!args.check?'<think>\n':'<think>\n\n</think>\n\n')
 const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'loom-gguf-')),file=path.join(tmp,'input.txt')
 locked=true
 try{
  fs.writeFileSync(file,raw,{mode:0o600})
  let buffer='',thinking=raw.endsWith('<think>\n'),has=false,errors=''
  await new Promise((resolve,reject)=>{
   const p=spawn(exe,['-m',path.join(base,item.name),'-f',file,'-c',args.check?'2048':String(context),'-ngl',String(layers),'-n',String(Math.min(limit,Math.max(128,context-Math.ceil(Buffer.byteLength(content)*0.55)-160))),'--temp',args.check?'0':'0.65','--no-display-prompt','--no-warmup','--no-conversation','--no-escape','--no-context-shift','--simple-io'],{stdio:['ignore','pipe','pipe'],windowsHide:true,signal})
   p.once('error',reject)
   p.stderr.setEncoding('utf8');p.stderr.on('data',s=>errors=(errors+s).slice(-1600))
   function flush(end){
    if(thinking){if(!buffer.includes('</think>'))return;buffer=buffer.slice(buffer.indexOf('</think>')+8);thinking=false}
    if(!has&&buffer.trimStart().startsWith('<think>')){thinking=true;return flush(end)}
    if(end)buffer=buffer.replace(/\s*\[end of text\]\s*$/,'');const left=end?buffer.length:Math.max(0,buffer.length-24)
    const text=buffer.slice(0,left).replace(/<\|im_end\|>|<\|endoftext\|>/g,'')
    buffer=buffer.slice(left)
    if(text.trim())has=true
    if(has&&text)emit({text,model:item.label,provider:'llama.cpp'})
   }
   p.stdout.setEncoding('utf8');p.stdout.on('data',s=>{buffer+=s;flush(false)})
   p.once('close',code=>{flush(true);if(code)reject(Error(/memory|cudaMalloc/i.test(errors)?'显存不足，请降低 LOOM_GPU_LAYERS':'本地推理进程退出，代码 '+code));else if(!has)reject(Error(thinking?'推理达到上限，请切换均衡':'本地模型未生成可用正文'));else resolve()})
  })
 }finally{locked=false;fs.rmSync(file,{force:true});fs.rmdirSync(tmp)}
}
export function routeModel(core,args){
 const cfg=settings(core)
 const profile=cfg.profiles.find(x=>x.id===args.model)
 const id=profile?.kind==='codex'?'codex':args.model||'default'
 if(typeof id!=='string')throw Error('模型选择无效')
 const budget=opt=>{
  const base=opt.maxTokens||3200
  const size=Math.min(24000,args.prompt?.length||0)
  const estimate=['改写','盲评'].includes(args.task)?Math.min(16384,Math.max(3200,Math.ceil(size*1.8)+1024)):
   args.task==='审稿'?Math.min(8192,Math.max(3200,Math.ceil(size*.45)+1024)):base
  return {...opt,maxTokens:args.check?64:cfg.limit||estimate}
 }
 if(profile&&id!=='codex'){
  const instance=Object.create(core)
  instance.callLlm=opt=>complete(core,profile,budget(opt))
  return instance
 }
 if(!['default','deepseek-flash','deepseek-v4-pro','qwen','codex'].includes(id)&&!id.startsWith('gguf:'))throw Error('未知模型')
 const inst=Object.create(core)
 inst.callLlm=async opt=>{
  opt=budget(opt)
  if(['qwen','codex'].includes(id)||id.startsWith('gguf:')){
   const prompt=[opt.system,...opt.messages.map(m=>typeof m.content==='string'?m.content:m.content.map(x=>x.text||'').join('\n'))].join('\n')
   let raw='',model=id
   await (id.startsWith('gguf:')?generate.bind(null,core):external)({...args,model:id,prompt,maxTokens:opt.maxTokens},x=>{raw+=x.text;model=x.model||model;opt.onText?.(x.text,id,model)},opt.signal)
   if(!raw.trim())throw Error('没有收到有效文字')
   return {raw,model,provider:id}
  }
  const selected=core.getDefaultModel?.()
  const chosen=id==='default'?selected:{provider:selected?.model===id?selected.provider:'deepseek-official',model:id}
  return core.callLlm({...opt,chosen,reasoningEffort:args.check?'off':({快速:'off',均衡:'low',深度:'high'}[args.depth]||'low')})
 }
 return inst
}

