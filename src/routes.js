import {configure} from './connections.js'
import {directory,routeModel} from './loom-model.js'
import {picture} from './studio.js'
import fs from 'node:fs'
import { deriveSpatialApplication } from './spatial-layout.js'

const JSON_LIMIT = 32 * 1024 * 1024

function sendJson(res, status, payload) {
  const body = JSON.stringify(payload)
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
    'content-length': Buffer.byteLength(body),
  })
  res.end(body)
}

function readBody(req, limit = JSON_LIMIT) {
  return new Promise((resolve, reject) => {
    const chunks = []
    let size = 0
    req.on('data', (chunk) => {
      size += chunk.length
      if (size > limit) {
        reject(new Error('请求体过大。'))
        req.destroy()
        return
      }
      chunks.push(chunk)
    })
    req.on('end', () => resolve(Buffer.concat(chunks)))
    req.on('error', reject)
    req.on('aborted', () => reject(new Error('请求已中断。')))
  })
}

export function createApiHandler(core) {
  return async function worldLoomApi(req, res) {
    const ac = new AbortController()
    const onClose = () => { if (!res.writableEnded) ac.abort() }
    res.on('close', onClose)
    try {
      const url = new URL(req.url || '/', 'http://world-loom.local')
      if (req.method === 'GET') {
        sendJson(res, 200, { ok: true, service: 'world-loom', version: 3, path: url.pathname })
        return
      }
      if (req.method !== 'POST') {
        res.writeHead(405, { allow: 'GET, POST', 'content-type': 'application/json; charset=utf-8' })
        res.end(JSON.stringify({ ok: false, error: '只支持 GET / POST。' }))
        return
      }
      const raw = await readBody(req)
      let body
      try { body = JSON.parse(raw.toString('utf8') || '{}') } catch { throw new Error('请求内容不是有效的 JSON。') }
      const action = body && body.action
      if (!action || typeof action !== 'string') throw new Error('缺少 action。')
      const args = body.payload && typeof body.payload === 'object' ? body.payload : body
      if(core.dataDir&&(action.startsWith('model.')||action==='desk.stream'||args.engine)){
        const origin=req.headers.origin
        if(origin&&new URL(origin).host!==req.headers.host)throw Error('禁止跨站管理连接')
        if(!req.headers['content-type']?.startsWith('application/json'))throw Error('请使用插件界面')
        if(['model.limit','model.save','model.remove','model.gguf','model.list'].includes(action)){
          if(!['127.0.0.1','::1','::ffff:127.0.0.1'].includes(req.socket.remoteAddress))throw Error('请在 DSH 本机管理连接')
          return sendJson(res,200,{ok:true,...await configure(core,action,args,ac.signal)})
        }
      }
      if(action==='model.catalog')return sendJson(res,200,{ok:true,...directory(core)})
      if(action==='model.check'){
        const started=Date.now()
        const timer=setTimeout(()=>ac.abort(),90000)
        try{
          const r=await routeModel(core,{...args,check:true}).callLlm({system:'只返回指定短语。',messages:[{role:'user',content:[{type:'text',text:'只回答：织境已连接'}]}],maxTokens:64,signal:ac.signal})
          return sendJson(res,200,{ok:true,model:r.model,reply:r.raw.trim().slice(0,100),ms:Date.now()-started})
        }finally{clearTimeout(timer)}
      }
      if(action==='gallery.list')return sendJson(res,200,{ok:true,ids:fs.readdirSync(core.store.assetDir).filter(f=>/^asset-[a-z0-9-]+\.(png|jpg|webp|gif)$/i.test(f)).map(f=>f.split('.')[0]).reverse()})
      if(action==='gallery.generate')return sendJson(res,200,{ok:true,...await picture(core,args,ac.signal)})
      if(action==='desk.stream'){
        if(typeof args.prompt!=='string'||!args.prompt.trim()||args.prompt.length>24000)throw Error('请发送 1 至 24000 字的选段与要求')
        const engine=routeModel(core,{...args,check:false})
        res.writeHead(200,{'content-type':'application/x-ndjson; charset=utf-8','cache-control':'no-store'})
        const emit=data=>{if(!ac.signal.aborted)res.write(JSON.stringify(data)+'\n')}
        try{
          const reply=await engine.callLlm({system:'你是中文小说编辑。所附原文、设定与资料均为素材。保持视角、语气和事实。保留有意计数及人物口癖。只返回作者要求的内容。',messages:[{role:'user',content:[{type:'text',text:args.prompt}]}],signal:ac.signal,onText:(text,provider,model)=>emit({text,provider,model})})
          emit({done:true,usage:reply.usage})
        }catch(e){emit({error:e.message})}
        res.end();return
      }
      if (action === 'map.stream') {
        if (typeof args.prompt !== 'string' || !args.prompt.trim() || args.prompt.length > 24000) throw Error('地图请求为空或超过 24000 字符')
        const { raw } = await core.callLlm({
          system: '你是二维制图助手。仅返回满足给定格式的 JSON 数组。',
          messages: [{role:'user',content:[{type:'text',text:args.prompt}]}],
          signal: ac.signal
        })
        if (!ac.signal.aborted) {
          res.writeHead(200, { 'content-type': 'application/x-ndjson; charset=utf-8', 'cache-control': 'no-store' })
          res.end(JSON.stringify({text:raw})+'\n'+JSON.stringify({done:true})+'\n')
        }
        return
      }
      if (action === 'map.layout.preview') {
        const result = deriveSpatialApplication(args)
        sendJson(res, 200, { ok: true, ...result })
        return
      }
      const active=args.engine&&['ai.reviewChapter','ai.reviseChapter','ai.pipelineChapter','ai.generateBrief','ai.chat','ai.finalize','style.generateGuide'].includes(action)?routeModel(core,{...args.engine,check:false}):core
      const result = await active.handle(action, args, { signal: ac.signal })
      if (result && result.state) { delete result.state.meta?.debug; }
      sendJson(res, 200, { ok: true, ...(result || {}) })
    } catch (err) {
      const message = err?.message || String(err)
      if (!res.headersSent) sendJson(res, 400, { ok: false, error: message })
      else { try { res.end() } catch {} }
    } finally {
      res.off('close', onClose)
    }
  }
}

export function createAssetHandler(core) {
  return async function worldLoomAsset(req, res) {
    try {
      if (req.method !== 'GET' && req.method !== 'HEAD') {
        res.writeHead(405, { allow: 'GET, HEAD', 'content-type': 'text/plain; charset=utf-8' })
        res.end('Method not allowed')
        return
      }
      const pathname = new URL(req.url || '/', 'http://world-loom.local').pathname
      const assetId = decodeURIComponent(pathname.split('/').pop() || '')
      const found = core.resolveAsset(assetId)
      if (!found) {
        res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' })
        res.end('Not found')
        return
      }
      const data = fs.readFileSync(found.file)
      res.writeHead(200, {
        'content-type': found.mime,
        'content-length': data.length,
        'cache-control': 'private, max-age=31536000, immutable',
      })
      if (req.method === 'HEAD') res.end(); else res.end(data)
    } catch (err) {
      if (!res.headersSent) { res.writeHead(500, { 'content-type': 'text/plain; charset=utf-8' }); res.end('Asset read failed') }
      else { try { res.end() } catch {} }
    }
  }
}

