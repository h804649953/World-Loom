
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {pathToFileURL,fileURLToPath} from 'node:url';
import {createServer} from 'node:http';
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const ed=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'), root=fs.existsSync(path.join(ed,'node_modules/react/umd'))?ed:path.dirname(ed);
const temp=fs.mkdtempSync(path.join(os.tmpdir(),'loom-v6-rollback-'));
const target=name=>path.join(process.env.LOOM_PLUGIN_DIR||ed,name);const bundle=fs.readFileSync(target('client.js'),'utf8');new Function(bundle);
const {WorldLoomCore}=await import(pathToFileURL(target('src/core.js')));
const {createApiHandler,createAssetHandler}=await import(pathToFileURL(target('src/routes.js')));
const core=new WorldLoomCore({dataDir:temp});core.getLlm=()=>null;
const handle=createApiHandler(core);
const files={'/r.js':path.join(root,'node_modules/react/umd/react.production.min.js'),'/d.js':path.join(root,'node_modules/react-dom/umd/react-dom.production.min.js')};
const server=createServer((req,res)=>{
 if(req.headers.host!==new URL(url).host || (req.method==='POST'&&req.headers.origin!==url)){res.writeHead(403);return res.end()}
 if(req.method==='POST')return handle(req,res);
 if(req.url.includes('/world-loom/asset/'))return createAssetHandler(core)(req,res)
 if(req.url==='/client.js'){res.setHeader('content-type','text/javascript');return res.end(bundle)}
 if(Object.hasOwn(files,req.url)){res.setHeader('content-type','text/javascript');return res.end(fs.readFileSync(files[req.url]))}
 if(req.url!=='/'){res.writeHead(404);return res.end()}
 res.setHeader('content-type','text/html;charset=utf-8');
 res.end('<title>Preview</title><style>body{margin:0}#app{height:100vh;display:flex;flex-direction:column}</style><div id=app></div><script src="/r.js"></script><script src="/d.js"></script><script>window.__ModuleLoader__={load:m=>m.factory(()=>React).apply({effect:f=>f(),slots:{inject:(n,f)=>f(),register:(o,C)=>{if(o.key)ReactDOM.createRoot(document.querySelector("#app")).render(React.createElement(C))}}})}</script><script src="/client.js"></script>');
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const url='http://127.0.0.1:'+server.address().port;
const sent=[]
const fake=createServer(async(req,res)=>{
 let raw=''
 for await(const chunk of req)raw+=chunk
 if(raw)sent.push(JSON.parse(raw))
 if(req.url==='/v1/models')return res.end(JSON.stringify({data:[{id:'test-fiction'}]}))
 res.writeHead(200,{'content-type':'text/event-stream'})
 if(raw.includes('模拟截断')&&!raw.includes('只补充余下内容'))return res.end('data: {"choices":[{"delta":{"content":"尚未写完"},"finish_reason":"length"}]}\n\ndata: [DONE]\n\n')
 if(raw.includes('按以下维度审稿')){
  const sample=sent.at(-1).messages.at(-1).content.split('引用原文：\n').at(-1).slice(0,14)
  return res.end('data: '+JSON.stringify({choices:[{delta:{content:'「'+sample+'」｜口吻生硬｜改得口语一些'}}]})+'\n\ndata: [DONE]\n\n')
 }
 res.end('data: {"choices":[{"delta":{"content":"冬天的邮局"}}]}\n\ndata: [DONE]\n\n')
})
await new Promise(r=>fake.listen(0,'127.0.0.1',r))
let browser;
try {
 const req=createRequire(pathToFileURL(path.join(root,'package.json')));
 const {chromium}=req(process.env.LOOM_PLAYWRIGHT||'playwright-core');
 browser=await chromium.launch({channel:process.env.LOOM_BROWSER||'msedge',headless:true});
 const p=await browser.newPage({viewport:{width:1440,height:900}});
 const errors=[];p.on('pageerror',e=>{errors.push(e.message);console.log('PAGE_EXCEPTION '+e.message)});p.setDefaultTimeout(12000);
 await p.route('**/*',r=>[url+'/','blob:', 'data:', 'about:'].some(x=>r.request().url().startsWith(x))?r.continue():r.abort());

 const w=core.statePayload().state.worlds[0];
 const wid=w.id, parent=core.saveRegion({worldId:wid,item:{name:'原生测试岬地',kind:'country',x:475,y:335,rx:300,ry:185}}).item;
 const middle=core.saveRegion({worldId:wid,item:{name:'原生测试城池',kind:'city',parentId:parent.id,x:575,y:350,rx:110,ry:70}}).item;
 const place=core.saveRegion({worldId:wid,item:{name:'原生测试书院',kind:'landmark',parentId:middle.id,x:616,y:385,rx:45,ry:25}}).item;
 const layer=core.saveLayer({worldId:wid,item:{name:'地下原生测试层',scopeRegionId:middle.id,color:'#516488'}}).item;
 const below=core.saveRegion({worldId:wid,item:{name:'原生测试地室',kind:'landmark',layerId:layer.id,x:580,y:385,rx:48,ry:32}}).item;
 const ch=core.saveChapter({worldId:wid,item:{id:w.chapters[0].id,expected:w.chapters[0].updatedAt,regionId:place.id,title:'原生地图章节',content:'一章用于核验原地图与写作往返。'}}).item;
 const scene={format:'loom-plan-1',id:'plugin-'+wid,title:'保留不激活的旧场景',nodes:[{name:'场景仅归档',x:450,y:320,kind:'世界',parent:-1}],events:[],links:[],roads:[],library:{chapters:[],book:{ideas:[]}}};
 const saved=await core.handle('map.scene.save',{worldId:wid,expectedRevision:null,scene});
 const original=fs.readFileSync(path.join(temp,'worlds.json'));
 await p.goto(url);
 const nav=(label)=>p.locator('.wl-nav-btn').filter({hasText:label});
 p.setDefaultTimeout(3000)
 const menu=p.locator('.wl-project-btn'), title=p.locator('.wl-project-name'), originalName=await title.innerText()
 const item=s=>p.locator('.wl-world-menu .wl-menu-item').filter({hasText:s}).first()
 const shot=async name=>{await p.waitForTimeout(320);await p.screenshot({path:path.join(temp,name+'.png')})}
 await nav('灵感库').click()
 const quick=p.locator('.paper-quick input')
 await quick.fill('阁楼里落满灰尘的木马')
 await quick.press('Enter')
 await p.getByRole('heading',{name:'阁楼里落满灰尘的木马'}).waitFor()
 await p.getByText('快捷关联章节').click()
 const checks=p.locator('.paper-ref input')
 for(const i of [0,1,0]){
   const before=await checks.nth(i).isChecked()
   await checks.nth(i).click()
   await p.waitForFunction(([i,old])=>{const c=document.querySelectorAll('.paper-ref input')[i];return c&&!c.disabled&&c.checked!==old},[i,before])
 }
 await p.reload()
 await nav('灵感库').click()
 await p.locator('.wl-lib-item').filter({hasText:'阁楼里落满灰尘的木马'}).locator('.wl-lib-open').click()
 await p.getByText('快捷关联章节').click()
 assert.equal(await checks.nth(0).isChecked(),false)
 assert.equal(await checks.nth(1).isChecked(),true)
 await p.locator('.paper-ref button').first().click()
 await p.locator('.wl-ch-content').waitFor()
 assert.equal(await p.locator('.wl-ch-content').inputValue(),ch.content)
 await p.locator('.wl-ch-content').fill(ch.content+'新段落')
 await menu.click();await item('新建世界').click()
 await p.getByText(/当前章节有未保存的修改/).first().waitFor()
 await p.getByRole('button',{name:'保存正文',exact:true}).click()
 await p.waitForTimeout(400)
 await p.reload();await nav('故事工坊').click()
 await p.locator('.wl-nav-chapter').filter({hasText:ch.title}).click()
 assert.equal(await p.locator('.wl-ch-content').inputValue(),ch.content+'新段落')
 console.log('PASS quick collect, multi-link, detach, reload, preserve chapter, edit guard, save')
 for(const [label,img] of [['灵感库','shelf'],['锚定台','anchor'],['故事工坊','desk']]){
 await nav(label).click();await shot(img)}
 await nav('锚定台').click()
 await p.getByText('有意保留 / 搁置',{exact:true}).click()
 await p.getByPlaceholder(/作者备注/).fill('留给结尾')
 await p.getByText('标记为伏笔',{exact:true}).click()
 await p.reload()
 await nav('锚定台').click()
 await p.locator('.wl-anchor-switch button').last().click()
 await p.getByText('作者备注 · 留给结尾',{exact:true}).waitFor()
 console.log('PASS author note persisted')
 await menu.click();await shot('world')
 await item('新建世界').click()
 await p.getByPlaceholder('比如：灰烬群岛').fill('小城书店')
 await p.getByText('创建世界',{exact:true}).click()
 await p.locator('.wl-project-name').filter({hasText:'小城书店'}).waitFor()
 await menu.click();await item('世界设置').click()
 await p.locator('.wl-modal input').first().fill('小城书店修订')
 await p.getByRole('button',{name:'保存',exact:true}).click()
 await title.filter({hasText:'小城书店修订'}).waitFor()
 for(const width of [800,1024,1280]){
   await p.setViewportSize({width,height:700})
   await menu.click();await item('删除当前世界').scrollIntoViewIfNeeded()
   const pos=await item('删除当前世界').boundingBox()
   assert.ok(pos.x>=0&&pos.x+pos.width<=width&&pos.y+pos.height<=700)
   await menu.click()
 }
 console.log('PASS rename, menu fit at 800,1024,1280')
 await p.locator('.wl-save-entry').click()
 await p.getByText('把当前世界存为本地存档',{exact:true}).click()
 await p.getByText(/已存档「/).first().waitFor()
 await p.keyboard.press('Escape')
 await menu.click();await item(originalName).click()
 await title.filter({hasText:originalName}).waitFor()
 await menu.click();await item('小城书店').click()
 await title.filter({hasText:'小城书店'}).waitFor()
 await menu.click();await item('删除当前世界').click()
 await p.getByText('永久删除这个世界',{exact:true}).click()
 await title.filter({hasText:originalName}).waitFor()
 await p.reload();await menu.click();assert.equal(await item('小城书店').count(),0)
 await item('模型与连接').click()
 const click=t=>p.getByText(t,{exact:true}).last().click({timeout:4000})
 await click('＋ Ollama')
 await p.getByLabel(/基础地址/).fill('http://127.0.0.1:'+fake.address().port+'/v1')
 await click('获取模型列表')
 await p.locator('select').filter({hasText:'选择模型'}).last().selectOption('test-fiction')
 await click('保存配置')
 p.once('dialog',d=>d.accept())
 await p.getByText('试生成',{exact:true}).last().click()
 await p.getByText(/已连接 · test-fiction/).waitFor()
 await click('设为默认');await click('完成')
 await nav('故事工坊').click()
 assert.equal(await p.getByText(/^(文学审读|连续性审稿)$/).count(),0)
 await click('Token · 自动')
 const limit=p.getByLabel('单次输出 Token 上限')
 await limit.fill('1');await click('保存设置')
 await p.getByText(/请填写 128/).waitFor()
 await limit.fill('512');await click('保存设置')
 await p.getByText('Token · 512').waitFor()
 await click('审稿')
 await p.locator('.ink-audit summary').first().waitFor()
 await click('高级 · 整章校核与批量修订')
 await click('打开批量修订')
 await p.getByText('仅审稿',{exact:true}).waitFor()
 assert.equal(await p.getByText('审稿并修订',{exact:true}).count(),1)
 await p.keyboard.press('Escape')
 const manuscript=p.locator('.wl-ch-content')
 const originalText=await manuscript.inputValue()
 await click('开始 AI 审稿')
 await click('生成修改')
 await p.getByLabel('修订候选稿').fill('修订后的邮局')
 await click('采纳')
 assert.ok((await manuscript.inputValue()).startsWith('修订后的邮局'))
 await click('撤回此次应用')
 assert.equal(await manuscript.inputValue(),originalText)
 await click('讨论')
 await p.locator('.v-assist textarea').fill('写一句话')
 await p.locator('.v-assist').getByRole('button',{name:'发送',exact:true}).click()
 await p.locator('.v-answer pre').filter({hasText:'冬天的邮局'}).waitFor()
 assert.equal(sent.at(-1).max_tokens,512)
 await click('改写');await click('讨论')
 await p.locator('.v-answer pre').filter({hasText:'冬天的邮局'}).waitFor()
 await p.locator('.v-assist textarea').fill('模拟截断')
 await click('发送')
 await p.getByText('尚未写完',{exact:true}).last().waitFor()
 p.once('dialog',d=>d.accept())
 await click('继续生成')
 await p.getByText('尚未写完冬天的邮局',{exact:true}).last().waitFor()
 await p.locator('select[aria-label=执行模型]').selectOption('configure')
 await click('换机 · 共创历史')
 const pending=p.waitForEvent('download');await click('导出历史')
 const history=fs.readFileSync(await (await pending).path())
 assert.ok(JSON.parse(history).rows.some(x=>x.result==='冬天的邮局'))
 p.once('dialog',d=>d.accept())
 await p.locator('details input[type=file]').last().setInputFiles({name:'history.json',mimeType:'application/json',buffer:history})
 await p.getByText(/已合并 0 条/).waitFor()
 await click('完成')
 await menu.click();await item('文学实验室').click()
 await p.getByLabel('实验原文').fill('今天河边又起雾了。')
 await click('文句精修')
 p.once('dialog',d=>d.accept())
 await click('生成 4 份改稿')
 await p.getByText('揭晓方法',{exact:true}).waitFor()
 await click('揭晓方法');await click('保存评分')
 await p.getByText(/已保存为本世界/).waitFor()
 assert.ok(sent.slice(-4).every(x=>x.max_tokens===512))
 console.log('PASS review consolidation, limit validation, model payloads, literature lab')
 console.log('PASS model settings, list, probe, generation, mode retention, history merge')
 await p.keyboard.press('Escape')
 await menu.click();await item('新建世界').click()
 await click('北岸夜邮 · 四页体验样板')
 await click('创建世界')
 await p.locator('.wl-project-name').filter({hasText:'北岸夜邮'}).waitFor()
 await p.locator('.wl-lib-open').filter({hasText:'倒着写的地址'}).waitFor()
 const lib=p.locator('.loom-scroll')
 const rail=p.locator('.wl-lib-rail')
 assert.ok(await rail.evaluate(el=>el.offsetHeight<window.innerHeight))
 assert.ok(await lib.evaluate(el=>el.scrollHeight>el.clientHeight))
 const card=t=>p.locator('.wl-lib-item').filter({hasText:t}).first()
 await p.evaluate(()=>{const k='world-loom.prefs';localStorage.setItem(k,JSON.stringify({...JSON.parse(localStorage.getItem(k)||'{}'),stageFilters:{types:{物件:false}}}))})
 await card('倒着写的地址').getByText('在舞台定位').click()
 await p.locator('.wl-detail').filter({hasText:'倒着写的地址'}).waitFor()
 const marker=p.locator('g[data-inspiration]').filter({hasText:'倒着写的地址'}).first()
 await marker.waitFor()
 const offset=await marker.evaluate(el=>{const r=el.ownerSVGElement.getBoundingClientRect(),m=el.getScreenCTM();return Math.hypot(m.e-r.x-r.width/2,m.f-r.y-r.height/2)})
 assert.ok(offset<4,'marker offset '+offset)
 assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('world-loom.prefs')).stageFilters.types.物件),false)
 await click('返回灵感库')
 await click('图片瀑布流')
 await p.waitForFunction(()=>document.querySelector('.wl-lib-cover img')?.naturalWidth>0)
 await card('白石渡的末班船').getByText('在舞台定位').click()
 await p.locator('.wl-detail').filter({hasText:'白石渡的末班船'}).waitFor()
 await click('返回灵感库');await click('卡片')
 await click('多选')
 await card('倒着写的地址').locator('.wl-lib-open').click()
 await card('野百里香').locator('.wl-lib-open').click()
 await click('整理 2')
 await p.getByPlaceholder('输入新分组名或选择已有分组').fill('新组')
 await click('确认整理')
 await rail.getByText('新组',{exact:true}).click()
 assert.equal(await p.locator('.wl-lib-item').count(),2)
 await nav('锚定台').click()
 await p.locator('.wl-anchor-reading').filter({hasText:'停航告示'}).waitFor()
 await p.getByText('尚未引用',{exact:true}).first().click()
 await p.locator('.loom-unused article').first().waitFor()
 await nav('灵感库').click();assert.equal(await p.locator('.wl-lib-item').count(),2)
 await nav('故事工坊').click()
 for(const width of [1440,1024,760]){
  await p.setViewportSize({width,height:800});await p.waitForTimeout(250)
  assert.ok(await p.locator('.wl-main').evaluate(el=>el.scrollWidth<=el.clientWidth+1))
  assert.ok(await manuscript.evaluate(el=>el.clientWidth>520))
 }
 await p.getByRole('button',{name:'共创助手',exact:true}).click()
 await p.locator('.v-assist textarea').waitFor()
 await click('收起')
 await p.locator('.v-assist textarea').waitFor({state:'hidden'})
 console.log('PASS northbank, cross-layer hidden marker, image, groups, anchor, responsive workshop')

 {
 await p.setViewportSize({width:1440,height:900})
 await nav('舞台').click()
 await p.waitForTimeout(450)
 if(process.env.LOOM_SHOTS)await p.waitForTimeout(4000)
 if(process.env.LOOM_SHOTS)await p.screenshot({path:path.join(process.env.LOOM_SHOTS,'stage.png')})
 core.createWorld({title:'地图验证'})
 const worldId=core.state().worlds.at(-1).id
 const make=name=>core.saveRegion({worldId,item:{name,kind:'city',x:800,y:500,rx:120,ry:80}}).item.id
 const a=make('码头'),b=make('船坞')
 for(const [at,title] of [[10,'出航'],[20,'到港'],[20,'离港'],[40,'终航']])core.saveEvent({worldId,item:{title,at}})
 await p.evaluate(()=>localStorage.clear())
 await p.reload()
 await nav('舞台').click()
 p.setDefaultTimeout(3500)
 const svg=p.locator('svg.wl-map-svg'),btn=name=>p.getByRole('button',{name,exact:true})
 await svg.waitFor()
 assert.equal(await svg.locator('[data-unassigned]').count(),0)
 const north=p.locator('.loom-north'),before=await north.boundingBox()
 await btn('放大 (+ / =)').click()
 assert.deepEqual(await north.boundingBox(),before)
 await btn('隐藏指南针').click()
 assert.equal(await north.count(),0)
 await btn('显示指南针').click()
 await btn('全屏地图').click()
 await p.locator('.loom-map-expanded').waitFor()
 console.log('fullscreen native',await p.evaluate(()=>!!document.fullscreenElement))
 await btn('退出全屏').click()
 await p.locator('.loom-map-expanded').waitFor({state:'detached'})
 await p.evaluate(()=>document.querySelector('.wl-root').requestFullscreen=async()=>{throw Error()})
 await btn('全屏地图').click()
 await p.locator('.loom-map-expanded').waitFor()
 await p.keyboard.press('Escape')
 await p.locator('.loom-map-expanded').waitFor({state:'detached'})
 await click('布局编辑')
 const box=await svg.boundingBox()
 await p.mouse.click(box.x+box.width/2,box.y+box.height/2)
 await p.locator('.loom-pick-list button').filter({hasText:'码头'}).click()
 const grip=p.locator('[data-move-grip]')
 await grip.waitFor()
 assert.equal(await grip.getAttribute('data-move-grip'),a)
 const pos=id=>core.state().worlds.at(-1).regions.find(r=>r.id===id).x
 const g=await grip.boundingBox()
 await p.mouse.move(g.x+g.width/2,g.y+g.height/2)
 await p.mouse.down()
 await p.mouse.move(g.x+100,g.y+10,{steps:6})
 await p.mouse.up()
 await p.waitForTimeout(500)
 assert.equal(pos(b),800)
 assert.notEqual(pos(a),800)
 console.log('PASS fullscreen, compass, overlap, move')
 const cards=p.locator('.wl-events-strip .wl-event-card')
 await click('按事件')
 const years=p.getByLabel('筛选事件年份')
 await years.waitFor()
 assert.equal(await years.inputValue(),'all')
 assert.equal(await cards.count(),4)
 await cards.last().click()
 assert.match(await p.locator('.wl-tl-now').innerText(),/终航/)
 await years.selectOption('20')
 assert.equal(await cards.count(),2)
 await years.selectOption('all')
 const track=()=>core.state().worlds.at(-1).events.slice().sort((a,b)=>a.at-b.at||a.seq-b.seq).map(e=>e.title)
 const original=track()
 const shortcut=async key=>{await p.keyboard.press(key);await p.waitForTimeout(450)}
 await cards.nth(1).dragTo(cards.nth(2))
 await p.waitForTimeout(400)
 assert.deepEqual(track(),['出航','离港','到港','终航'])
 await years.focus()
 await shortcut('Control+z')
 assert.deepEqual(track(),original)
 await shortcut('Control+y')
 assert.equal(track()[1],'离港')
 await cards.last().click()
 await btn('编辑事件 终航').click()
 await p.getByPlaceholder(/沉灯事故/).fill('折返')
 await p.locator('.wl-form-grid input[type=number]').first().fill('15')
 await click('保存修改')
 await btn('编辑事件 折返').waitFor()
 assert.equal(track()[1],'折返')
 await p.locator('.wl-event-card.is-active').filter({hasText:'折返'}).waitFor()
 await p.getByLabel('事件步骤').focus()
 await shortcut('Control+z')
 assert.equal(track().at(-1),'终航')
 await shortcut('Control+Shift+z')
 assert.equal(track()[1],'折返')
 console.log('PASS timeline all, year, drag, change date, global undo and redo')


 }

 assert.deepEqual(errors,[])
 console.log('PASS create/save/switch/delete/reload')
}finally{
 fake.close();if(browser)await browser.close();
 await new Promise(r=>server.close(r));
 const checked=fs.realpathSync(temp), parent=fs.realpathSync(os.tmpdir());
 if(path.dirname(checked)!==parent||!path.basename(checked).startsWith('loom-v6-rollback-'))throw Error('Unexpected QA path');
 fs.rmSync(checked,{recursive:true,force:true});
}






