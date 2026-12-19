
/* Story Workshop: prototype paper-and-ink layout bound to the actual project. */
const LOOM_WORKSHOP_PAPER_CSS = [
  '.ink-workshop-shell{--ink-paper:#fffefa;--ink-rail:#f4f3eb;--ink-panel:#f7f8f4;--ink-rule:#e3e2d9;--ink-text:#282f2c;--ink-muted:#687269;--ink-green:#20594f;--ink-active:#e1ebe4;--ink-gold:#9c6b42;--wl-text:var(--ink-text);--wl-muted:var(--ink-muted);--wl-accent:var(--ink-green);--wl-surface:var(--ink-paper);--wl-surface2:var(--ink-panel);--wl-overlay:var(--ink-paper);--wl-border:var(--ink-rule);--wl-border2:#cacdc3;--wl-dim:#647168;--wl-faint:#41584c;--wl-sel:var(--ink-active);--wl-sel-border:#b5cbbd;background:#faf9f5;padding:0;gap:0;min-height:100%;color:var(--ink-text);font-family:"Microsoft YaHei","PingFang SC",system-ui,sans-serif;font-size:14px}',
  '.ink-workshop-shell,.ink-workshop-shell *{box-sizing:border-box}',
  '.ink-workshop-top{display:flex;flex:none;align-items:center;justify-content:space-between;flex-wrap:wrap;background:var(--ink-paper);border-bottom:1px solid var(--ink-rule)}',
  '.ink-workshop-shell .ink-workshop-top .wl-page-head{order:2;border:0;min-height:35px;padding:3px 12px}',
  '.ink-workshop-shell .ink-workshop-top .wl-page-head>div:first-child{display:none}',
  '.ink-workshop-shell .ink-workshop-top .wl-workshop-toolbar{order:1;border:0}',
  '.ink-workshop-shell .wl-page-head{position:static;padding:8px 16px;margin:0;background:var(--ink-paper);border-bottom:1px solid var(--ink-rule);min-height:43px;gap:8px}',
  '.ink-workshop-shell .wl-page-title{color:var(--ink-green);font:700 17px/1.2 "Songti SC",SimSun,Georgia,serif;margin:0;gap:7px}',
  '.ink-workshop-shell .wl-workshop-toolbar{padding:2px 14px;background:var(--ink-paper);border-bottom:1px solid var(--ink-rule)}',
  '.ink-workshop-shell .wl-workshop-layout{display:grid;grid-template-columns:clamp(205px,18vw,284px) minmax(0,1fr);gap:0;align-items:stretch;min-height:0;flex:none;height:var(--ink-desktop-height,calc(100dvh - 124px));background:var(--ink-paper)}',
  '.ink-workshop-shell .wl-workshop-main{gap:0;height:100%;min-height:0}',
  '.ink-workshop-shell .wl-story-nav{position:static;max-height:none;min-height:0;min-width:0;overflow:auto;display:flex;gap:0;padding:16px;background:var(--ink-rail);border:0;border-right:1px solid var(--ink-rule);border-radius:0}',
  '.ink-workshop-shell .wl-story-nav-head{position:static;background:transparent;padding:8px 2px;margin-top:7px;color:var(--ink-green)}',
  '.ink-workshop-shell .wl-story-nav-list{padding:5px 0}',
  '.ink-workshop-shell .wl-nav-series{background:transparent;border-color:transparent}',
  '.ink-workshop-shell .wl-nav-chapter{background:transparent;border:0;min-height:43px;text-align:left;padding:6px 8px}',
  '.ink-workshop-shell .wl-nav-chapter.is-active{background:var(--ink-active);color:var(--ink-green);border-radius:7px}',
  '.ink-workshop-shell .wl-nav-chapter-title{font-weight:650}',
  '.ink-workshop-shell .wl-nav-chapter-order{font-family:Georgia,serif;color:var(--ink-green)}',
  '.ink-workshop-identity{display:grid;gap:6px;margin-bottom:9px}',
  '.ink-workshop-cover{display:block;width:100%;aspect-ratio:300/204;object-fit:cover;border-radius:10px;border:1px solid var(--ink-rule);background:#e7e6d9;overflow:hidden}',
  '.ink-workshop-cover-placeholder{display:grid;place-items:center;color:#50766a;background:radial-gradient(circle at 70% 25%,#f8ebcd 0 15%,transparent 16%),linear-gradient(145deg,#c6dbc9,#efe7d2 66%,#d6dabe);font:500 12px/1.4 "Microsoft YaHei",sans-serif;letter-spacing:2px}',
  '.ink-workshop-identity h3{margin:6px 0 0;font:700 22px/1.35 "Songti SC",SimSun,Georgia,serif;color:var(--ink-text);overflow-wrap:anywhere}',
  '.ink-workshop-identity small,.ink-publications small{font-size:12px;color:var(--ink-muted)}',
  '.ink-workshop-identity-actions{display:flex;gap:4px;align-items:center;flex-wrap:wrap}',
  '.ink-workshop-mainline{padding:10px 11px;margin:6px 0 2px;line-height:1.64;border-radius:8px;background:var(--ink-active);color:var(--ink-green);overflow-wrap:anywhere}',
  '.ink-workshop-mainline strong{display:block;color:var(--ink-green)}',
  '.ink-workshop-mainline p{white-space:pre-wrap;margin:4px 0}',
  '.ink-workshop-mainline a{color:var(--ink-green)}',
  '.ink-workshop-chapter-context{padding:10px 1px 0;border-top:1px solid var(--ink-rule);margin-top:13px;display:grid;gap:4px}',
  '.ink-workshop-chapter-context .ink-button{justify-content:flex-start;text-align:left;width:100%;background:transparent;border-color:transparent;white-space:normal}',
  '.ink-workshop-chapter-context .ink-button:hover{background:var(--ink-active)}',
  '.ink-workshop-shell .ink-desk{display:block;min-height:0;height:100%;border:0;border-radius:0;box-shadow:none;overflow:visible;background:var(--ink-paper);color:var(--ink-text);--ink-main:var(--ink-text);--ink-paper:#fffefa}',
  '.ink-workshop-shell .ink-desk .wl-ch-editor-body{grid-template-columns:minmax(0,1fr) clamp(295px,26vw,420px);gap:0;height:100%;align-items:stretch}',
  '.ink-workshop-shell .ink-desk .wl-ch-main{display:flex;min-height:0;height:100%;padding:0;gap:0;border:0;background:var(--ink-paper);color:var(--ink-text);min-width:0}',
  '.ink-workshop-shell .ink-desk .wl-ch-meta{display:flex;flex-direction:column;min-height:0;height:100%;min-width:0;overflow:hidden;padding:0;border-left:1px solid var(--ink-rule);background:var(--ink-panel)}',
  '.ink-manuscript-bar{display:flex;gap:7px;align-items:center;flex-wrap:wrap;min-height:44px;padding:7px 13px;border-bottom:1px solid var(--ink-rule);background:var(--ink-paper)}',
  '.ink-manuscript-bar .ink-grow,.ink-manuscript-footer .ink-grow{flex:1;min-width:8px}',
  '.ink-manuscript-bar .ink-crumb{color:var(--ink-muted);min-width:88px;font-size:12px}',
  '.ink-manuscript-bar .ink-button{white-space:nowrap}',
  '.ink-manuscript-mode{display:flex;gap:6px;align-items:center;flex-wrap:wrap;min-height:39px;padding:5px 13px;border-bottom:1px solid var(--ink-rule)}',
  '.ink-manuscript-mode .ink-grow{flex:1}',
  '.ink-manuscript-mode .ink-button[aria-pressed=true],.ink-side-heading .ink-button[aria-pressed=true],.ink-editor-toolbar .ink-button[aria-pressed=true]{background:var(--ink-active);color:var(--ink-green);font-weight:700}',
  '.ink-workshop-shell .ink-button{display:inline-flex;gap:5px;align-items:center;border:1px solid transparent;background:transparent;color:var(--ink-text);font-size:12px;padding:6px 7px;border-radius:7px}',
  '.ink-workshop-shell .ink-button:hover{background:var(--ink-active)}',
  '.ink-workshop-shell .ink-button:focus-visible,.ink-workshop-shell textarea:focus-visible,.ink-workshop-shell select:focus-visible{outline:2px solid #80a99b;outline-offset:1px}',
  '.ink-workshop-shell .ink-primary{background:var(--ink-green);color:white;border:1px solid var(--ink-green)}',
  '.ink-workshop-shell .ink-primary:hover{background:#327467}',
  '.ink-workshop-shell .ink-primary:disabled{background:#879f93;border-color:transparent;opacity:.7}',
  '.ink-paper-scroll{flex:1;min-height:0;overflow:auto;padding:clamp(20px,2.3vw,38px) clamp(18px,6vw,80px);color:var(--ink-text);scrollbar-gutter:stable}',
  '.ink-paper-kicker{font:13px/1.5 Georgia,serif;letter-spacing:2px;color:var(--ink-gold);margin-bottom:10px}',
  '.ink-desk .ink-paper-scroll .wl-ch-title-input{width:100%;padding:0;margin:0 0 19px;background:transparent;border:none;border-radius:0;box-shadow:none;color:var(--ink-text);font:700 clamp(24px,2.4vw,34px)/1.38 "Songti SC",SimSun,Georgia,serif;letter-spacing:.02em}',
  '.ink-workshop-shell .ink-desk .ink-paper-scroll .wl-ch-content{display:block;width:100%;height:auto;min-height:330px;padding:0;border:0;border-radius:0;resize:vertical;box-shadow:none;background:transparent;color:var(--ink-text);line-height:1.95;font-family:"Songti SC","Noto Serif CJK SC",SimSun,Georgia,serif;letter-spacing:.04em}',
  '.ink-workshop-shell .ink-desk .ink-paper-scroll .wl-ch-content:focus{box-shadow:none}',
  '.ink-paper-scroll .wl-ch-content::selection{background:#cde3d7}',
  '.ink-paper-scroll .ink-chapter-extra{margin:11px 0 0;border-top:1px solid var(--ink-rule);padding:5px 0;color:var(--ink-muted)}',
  '.ink-paper-scroll .ink-chapter-extra summary{cursor:pointer}',
  '.ink-manuscript-footer{min-height:41px;border-top:1px solid var(--ink-rule);background:var(--ink-paper);display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:4px 13px;color:var(--ink-muted);font-size:12px}',
  '.ink-manuscript-footer .ink-button{background:var(--ink-active);color:var(--ink-green);font-weight:650}',
  '.ink-assistant-top{display:flex;justify-content:space-between;align-items:center;padding:10px 14px;min-height:46px;border-bottom:1px solid var(--ink-rule);flex:0 0 auto}',
  '.ink-assistant-top strong{font-size:15px;color:var(--ink-green)}',
  '.ink-workshop-shell .ink-side-heading{padding:8px 13px 0;border:0;min-height:0;flex:0 0 auto}',
  '.ink-workshop-shell .ink-side-heading .ink-side-tabs{display:flex;gap:3px;border-bottom:1px solid var(--ink-rule)}',
  '.ink-workshop-shell .ink-side-heading .ink-side-tabs .ink-button{flex:1;justify-content:center}',
  '.ink-workshop-shell .ink-desk .ink-pane{padding:5px 0;gap:7px}',
  '.ink-workshop-shell .wl-ch-meta[hidden],.ink-workshop-shell .ink-sidebar-co[hidden],.ink-workshop-shell .ink-sidebar-document-scroll[hidden],.ink-workshop-shell .ink-advanced-meta[hidden]{display:none!important}',
  '.ink-workshop-shell .ink-sidebar-document-scroll{display:block;flex:1;min-height:0;min-width:0;overflow-x:hidden;overflow-y:auto;scrollbar-gutter:stable;overscroll-behavior-y:contain;overflow-wrap:anywhere}',
  '.ink-workshop-shell .ink-sidebar-document-scroll:focus-visible{outline:2px solid #80a99b;outline-offset:-2px}',
  '.ink-workshop-shell .ink-sidebar-document-intro{display:block;padding:8px 12px}',
  '.ink-workshop-shell .ink-sidebar-document-intro .ink-button,.ink-workshop-shell .ink-advanced-meta .wl-checklist-label{white-space:normal;overflow-wrap:anywhere;text-align:left;word-break:break-word}',
  '.ink-workshop-shell .ink-sidebar-document-intro label,.ink-workshop-shell .ink-sidebar-document-intro :is(input,textarea,select){min-width:0;max-width:100%}',
  '.ink-workshop-shell .ink-advanced-meta :is(.wl-form-grid,.wl-field,input,textarea,select){min-width:0;max-width:100%}',
  '.ink-workshop-shell .ink-advanced-meta .wl-form-grid.cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}',
  '.ink-workshop-shell .ink-advanced-meta .wl-form-grid.cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}',
  '.ink-workshop-shell .ink-advanced-meta .wl-checklist-list{max-height:none!important;overflow:visible}',
  '.ink-workshop-shell .ink-sidebar-co{display:flex;flex-direction:column;flex:1;min-height:0;min-width:0;overflow:hidden;padding:7px 13px 8px}',
  '.ink-workshop-shell .ink-sidebar-co .ink-live-assistant{display:flex;flex-direction:column;flex:1;min-height:0}',
  '.ink-workshop-shell .ink-assistant-scroll{display:grid;gap:7px;align-content:start;flex:1;min-height:0;overflow:auto}',
  '.ink-workshop-shell .ink-select-row{display:flex;gap:7px;align-items:flex-end;flex-wrap:wrap}',
  '.ink-select-row label{flex:1;min-width:122px;font-size:11.5px;color:var(--ink-muted)}',
  '.ink-select-row select{display:block;width:100%;margin-top:3px}',
  '.ink-workshop-shell .ink-assistant-context{border-left:3px solid #b48a5c;border-top:1px solid var(--ink-rule);background:#f3efe6;padding:8px!important;width:100%;min-height:64px;margin-top:3px}',
  '.ink-workshop-shell .ink-compose{border:1px solid var(--ink-rule);background:var(--ink-paper);box-shadow:0 3px 10px #2341;border-radius:10px;padding:9px;margin-top:3px;display:grid;gap:5px;flex:none}',
  '.ink-workshop-shell .ink-compose textarea{width:100%;border:0;padding:4px;resize:vertical}',
  '.ink-workshop-shell .ink-compose-actions{display:flex;gap:5px;justify-content:space-between;align-items:center}',
  '.ink-workshop-shell .ink-candidate{background:var(--ink-paper);border-radius:10px;padding:10px;line-height:1.6}',
  '.ink-workshop-shell .ink-candidate pre{color:var(--ink-green);font:15px/1.85 "Songti SC",SimSun,Georgia,serif}',
  '.ink-workshop-shell .ink-review-audit{background:#fffefa;color:#25362e}',
  '.ink-workshop-shell .ink-advanced-meta .wl-ch-meta-block{padding:9px 11px}',
  '.ink-workshop-shell.ink-workshop-focus .wl-workshop-layout{grid-template-columns:minmax(0,1fr)}',
  '.ink-workshop-shell .ink-desk.is-focused .wl-ch-editor-body{grid-template-columns:minmax(0,1fr)}',
  '.ink-workshop-shell .ink-desk.is-focused .ink-paper-scroll{width:min(100%,940px);align-self:center}',
  '@media(max-width:1050px){.ink-workshop-shell .wl-workshop-layout{grid-template-columns:minmax(173px,21vw) minmax(0,1fr)}.ink-workshop-shell .ink-desk .wl-ch-editor-body{grid-template-columns:minmax(0,1fr) minmax(235px,29vw)}.ink-workshop-shell .wl-story-nav{padding:10px}}',
  '@media(max-width:840px){.ink-workshop-shell .wl-workshop-layout{height:auto;min-height:0;grid-template-columns:minmax(0,1fr)}.ink-workshop-shell .wl-story-nav{max-height:270px;border-right:none;border-bottom:1px solid var(--ink-rule)}.ink-workshop-shell .ink-workshop-identity{grid-template-columns:minmax(0,105px) minmax(0,1fr)}.ink-workshop-shell .ink-workshop-cover{grid-row:1/5}.ink-workshop-shell .ink-desk .wl-ch-editor-body{display:block}.ink-workshop-shell .ink-desk .wl-ch-meta{height:auto;overflow:visible;border-left:none;border-top:1px solid var(--ink-rule)}.ink-workshop-shell .ink-sidebar-document-scroll,.ink-workshop-shell .ink-sidebar-co,.ink-workshop-shell .ink-assistant-scroll{overflow:visible;flex:none;scrollbar-gutter:auto;overscroll-behavior-y:auto}.ink-workshop-shell .ink-paper-scroll{overflow:visible}.ink-workshop-shell .ink-desk .wl-ch-main{height:auto}}',
].join('\n');

function InkWorkshopIdentity({ world, currentSeries, openAssetPicker, ink, app }) {
  const id = world.coverAssetId || ''
  const [broken,setBroken] = useState(false)
  useEffect(() => { setBroken(false) }, [id])
  return h('div', { className:'ink-workshop-identity' },
    id && !broken
      ? h('img', { src:assetUrl(id), alt:'作品封面', className:'ink-workshop-cover', onError:()=>setBroken(true) })
      : h('div', { className:'ink-workshop-cover ink-workshop-cover-placeholder', role:'img', 'aria-label':broken ? '封面文件缺失' : '未设置作品封面' },
          h('span', null, broken ? '封面文件缺失' : '未设置封面')),
    h('div', { className:'ink-workshop-identity-actions' },
      h('button', { type:'button', className:'ink-button', onClick:openAssetPicker }, h(Icon,{name:'plus',size:13}), id ? '更换封面' : '添加封面')),
    h('h3', null, world.title || '未命名作品'),
    h('small', null, currentSeries?.title || world.subtitle || '未选择章节'));
}

function InkWorkshopCoverDialog({ world, close, app }) {
  const [busy,setBusy]=useState(false),[error,setError]=useState('')
  const locked=useRef(false), cover=world.coverAssetId || ''
  const assetOptions=(world.inspirations || []).filter(x=>x.imageAssetId && /^asset-[a-z0-9-]{3,100}$/.test(x.imageAssetId))
    .filter((x,i,list)=>list.findIndex(y=>y.imageAssetId===x.imageAssetId)===i)
  async function save(makeAsset) {
    if(locked.current)return
    locked.current=true;setBusy(true);setError('')
    try {
      const assetId=await makeAsset()
      const res=await api('world.cover.set',{worldId:world.id,assetId,expectedAssetId:cover})
      if(res?.coverAssetId!==assetId)throw Error('保存结果未确认。')
      app.applyResult(res)
      app.toast(assetId?'本地作品封面已保存。':'封面关联已移除，图片原件保留。','success')
      close()
    } catch(e){setError(e.message || '封面未保存。')}
    finally{locked.current=false;setBusy(false)}
  }
  function upload(e) {
    const file=e.target.files?.[0]
    e.target.value=''
    if(!file || busy)return
    if(!/^image\/(png|jpeg|webp|gif)$/.test(file.type)) {setError('请选择 PNG、JPEG、WebP 或 GIF。');return}
    if(file.size>6*1024*1024) {setError('图片须小于 6 MB。');return}
    save(async()=>{
      const bmp=await createImageBitmap(file);bmp.close()
      const dataUrl=await new Promise((ok,fail)=>{
        const reader=new FileReader();reader.onload=()=>ok(reader.result);reader.onerror=()=>fail(Error('无法读取图片。'));reader.readAsDataURL(file)
      })
      const res=await api('asset.upload',{name:file.name,dataUrl})
      if(!res?.assetId)throw Error('未保存图片。')
      return res.assetId
    })
  }
  return h(Modal,{title:'作品封面',subtitle:'使用本机文件或这个作品已有的图片；不会调用模型。',icon:'book',size:'md',onClose:()=>{if(!locked.current)close()}},
    h('div',{className:'ink-pane'},
      h('label',null,'从本机选图片',h('input',{type:'file',accept:'image/png,image/jpeg,image/webp,image/gif','aria-label':'从本机选封面',onChange:upload,disabled:busy})),
      assetOptions.length?h('details',null,h('summary',null,'使用已有灵感图片'),
        ...assetOptions.map(i=>h('button',{key:i.imageAssetId,type:'button',className:'ink-button',onClick:()=>save(()=>i.imageAssetId),disabled:busy},i.title || '未命名图片'))):null,
      cover?h('button',{type:'button',className:'ink-button',disabled:busy,onClick:()=>save(()=>'' )},'移除封面关联'):null,
      busy ? h('small',{role:'status'},'保存中…') : null,
      error ? h('p',{role:'alert'},error) : null))
}
