
/* Writing desk: controlled text, one chapter writer, versions, and contextual tools. */
const LOOM_WRITING_STYLE = [
 '.ink-desk{--ink-paper:#f7f4e9;--ink-main:#202b23;--ink-green:#25584b}',
 '.ink-desk .wl-ch-main{background:var(--ink-paper);color:var(--ink-main)}',
 '.ink-desk .wl-ch-content{background:#fffdf7;color:var(--ink-main);line-height:1.85;min-height:390px;padding:18px;resize:vertical}',
 '.ink-desk .wl-ch-main .wl-ch-title-input{color:var(--ink-main)}',
 '.ink-desk .wl-ch-editor-body{grid-template-columns:minmax(0,1fr) minmax(250px,305px)}',
 '.ink-tools{display:flex;gap:5px;flex-wrap:wrap;align-items:center}',
 '.ink-tools input{max-width:155px}',
 '.ink-button{background:var(--wl-surface);border:1px solid var(--wl-border);padding:5px 8px;border-radius:5px;color:var(--wl-text);cursor:pointer}',
 '.ink-button[aria-pressed=true]{background:var(--ink-green);color:white}',
 '.ink-button:disabled{opacity:.55;cursor:not-allowed}',
 '.ink-pane{display:grid;gap:8px;padding:9px 0;min-width:0}',
 '.ink-pane[hidden]{display:none}',
 '.ink-pane textarea,.ink-pane select,.ink-pane input{box-sizing:border-box;max-width:100%;font:inherit;color:var(--wl-text);background:var(--wl-surface);padding:6px;border:1px solid var(--wl-border);border-radius:4px}',
 '.ink-side-heading{padding:11px 12px;border-bottom:1px solid var(--wl-border);overflow-wrap:anywhere}',
 '.ink-progress{margin:0 0 8px;color:var(--wl-muted);line-height:1.55}',
 '.ink-progress strong{display:block;color:var(--wl-text)}',
 '.ink-entry{display:grid;gap:5px;padding:7px;border:1px solid var(--wl-border);border-radius:6px;overflow-wrap:anywhere}',
 '.ink-entry pre,.ink-compare pre,.ink-audit pre{white-space:pre-wrap;word-break:break-word;max-height:260px;overflow:auto;margin:4px 0;font:inherit}',
 '.ink-compare{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;overflow-wrap:anywhere}',
 '.ink-compare>div{background:#fffdf7;border:1px solid var(--wl-border);border-radius:6px;padding:8px}',
 '.ink-audit,.ink-diff{min-width:0;border:1px solid var(--wl-border);padding:10px;border-radius:6px;background:#fffdf7;color:#27342c}',
 '.ink-diff p,.ink-audit p{margin:6px 0}',
 '.ink-desk.is-focused .wl-ch-editor-body{grid-template-columns:minmax(0,1fr)}',
 '.ink-desk.is-focused .wl-ch-main{border-right:0}',
 '.ink-workshop-focus .wl-workshop-layout{grid-template-columns:minmax(0,1fr)}',
 '@media(max-width:950px){.ink-desk .wl-ch-editor-body{grid-template-columns:minmax(0,1fr)}.ink-desk .wl-ch-meta{display:block}}',
 '@media(max-width:575px){.ink-compare{grid-template-columns:minmax(0,1fr)}}',
].join('\n')

function useWritingDesk(app, ch, d, setDraft, baseline, resetDraft, mainDirty) {
  const [paper, setPaper] = useState(null), [compare, setCompare] = useState(null)
  const [side, setSide] = useState('共创'), [focused, focus] = useState(false)
  const [font, setFont] = useState(()=>loadPrefs().loomFont||18), [query, setQuery] = useState('')
  const [conflict, setConflict] = useState(null), [name, setName] = useState('')
  const [busy, setBusy] = useState(false)
  useEffect(()=>savePrefs({loomFont:font}),[font])
  const field = useRef(null), selection = useRef(null), locked = useRef(false)
  const [selectionNonce,setSelectionNonce] = useState(0)
  const w = app.world
  const working = !!ch && paper?.chapterId === ch.id
  const text = working ? paper.text : d?.content || ''
  const dirty = working && paper.text !== paper.savedText
  const effectiveBusy = busy || locked.current
  const write = v => working ? setPaper(p => p ? { ...p, text: v } : p) : setDraft({ content: v })

  const clear = () => { setPaper(null); setCompare(null); setConflict(null); selection.current = null }
  useEffect(() => { clear(); setSide('共创'); setName('') }, [ch?.id])

  const btn = (label, onClick, disabled = false, active, ariaLabel = undefined) => h('button', {
    key: label, type: 'button', className: 'ink-button', onClick, disabled, 'aria-label': ariaLabel,
    ...((active === true || active === false) ? { 'aria-pressed': active } : {}),
  }, label)

  function captureSelection() {
    const f = field.current
    if (!f) return null
    return { chapterId: ch?.id, text, a: f.selectionStart, b: f.selectionEnd, working }
  }
  async function handleSaveError(err) {
    const message = err?.message || '保存失败，未保存的输入仍在。'
    app.toast(message, 'error')
    if (!message.includes('版本冲突') && !message.includes('最新正文') && err?.status !== 409) return
    try {
      const res = await api('state.get')
      const latest = res.state.worlds.find(x => x.id === w.id)?.chapters.find(x => x.id === ch.id)
      if (latest) setConflict({ latest, local: text })
      else app.toast('无法读取最新章节；你可以先导出当前输入。', 'error')
    } catch { app.toast('最新版本暂时无法读取；你可以先导出当前输入。', 'error') }
  }
  async function commit(patch, { expected, reset = false } = {}) {
    if (!ch || locked.current) return null
    locked.current = true; setBusy(true)
    try {
      const stamp = expected ?? baseline.current?.updatedAt ?? ch.updatedAt
      const res = await api('chapter.save', { worldId: w.id, item: { id: ch.id, expected: stamp, ...patch } })
      if (!res?.item) throw Error('服务器未确认保存，局部输入未清除。')
      baseline.current = res.item
      app.applyResult(res)
      if (reset) resetDraft(res.item)
      return res.item
    } catch (err) { await handleSaveError(err); return null }
    finally { locked.current = false; setBusy(false) }
  }
  async function store(manuscript) {
    const item = await commit({ manuscript })
    if (!item) return null
    if (!manuscript.remove && working && manuscript.content === paper.text) {
      const saved = (item.manuscripts || []).find(x => x.content === manuscript.content && x.name === manuscript.name)
      setPaper(p => p?.chapterId === ch.id ? { ...p, savedText: manuscript.content, id: saved?.id || p.id } : p)
    }
    if (manuscript.remove && paper?.id === manuscript.remove) {
      setPaper(p => p ? { ...p, savedText: null, id: null } : p)
    }
    app.toast(manuscript.remove ? '仅删除了这份草稿。' : '草稿已保存，正文未改动。', 'success')
    return item
  }
  const savePaper = () => store({ name: name.trim() || '手写稿', content: text })

  function begin(version) {
    if (!ch) return
    if (mainDirty && !working) { app.toast('请先保存或导出正文和资料改动，再打开草稿。', 'error'); return }
    if (dirty && !window.confirm('放弃当前草稿尚未保存的改动？')) return
    setPaper({ chapterId: ch.id, id: version?.id || null, text: version?.content ?? text, savedText: version?.content ?? null })
    setName(version?.name || '')
    setCompare(null); setSide('版本')
  }
  function returnToMain() {
    if (dirty && !window.confirm('返回正文会放弃此草稿未保存的改动。继续？')) return
    setPaper(null)
  }
  function promote(version) {
    if (dirty || mainDirty) { app.toast('请先处理当前未保存输入，再切换正式正文。', 'error'); return }
    app.confirm({
      title: '将这份版本设为正文？',
      message: '这份草稿或历史版本将保留，同时把被替换的正文存入版本历史。',
      confirmLabel: '确认设为正文',
      onConfirm: async () => {
        const item = await commit({ content: version.content }, { reset: true })
        if (item) { setCompare(null); setPaper(null); app.toast('已设为正文，原正文已留存。', 'success') }
      },
    })
  }

  function findText(e) {
    if (e.key !== 'Enter' || e.nativeEvent.isComposing || !query || !field.current) return
    const f = field.current
    let i = text.indexOf(query, f.selectionEnd)
    if (i < 0) i = text.indexOf(query)
    if (i < 0) { app.toast('当前文稿没有这段文字。'); return }
    f.focus(); f.setSelectionRange(i, i + query.length); selection.current = captureSelection()
  }
  function exportText() {
    if (!d) return
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([d.title + '\n\n' + text], { type: 'text/plain;charset=utf-8' }))
    a.download = (d.title || '章节') + (working ? ' · 草稿' : '') + '.txt'; a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 5000)
  }

  const allCh = w.chapters || []
  const main = (w.series || []).find(s => s.kind === 'main')
  const line = main ? allCh.filter(c => c.seriesId === main.id).sort((a,b) => a.order - b.order) : []
  const done = line.filter(c => c.content?.trim())
  const progress = h('div', { className: 'ink-progress' }, h('strong', null, main ? ('主线 · ' + main.title) : '暂无主线系列'),
    main ? ('已写 ' + done.length + ' / ' + line.length + ' 章' + (done.at(-1) ? (' · 最近《' + done.at(-1).title + '》') : '')) : '可从左侧新建主线。',
    d?.threads ? h('div', null, '当前章未回收：' + d.threads) : null,
    main?.description ? h('div', null, main.description) : null)
  const openAssistant = (timelineNote) => { selection.current = captureSelection(); if(selection.current&&typeof timelineNote==='string')selection.current.timelineNote=timelineNote; setSelectionNonce(n=>n+1); setSide('共创'); focus(false) }
  const toolbar = ch && h('div', { className:'ink-tools ink-editor-toolbar' },
    btn('存为草稿', savePaper, effectiveBusy),
    btn('草稿箱 · ' + (ch.manuscripts || []).length, () => {setSide('版本');focus(false)}),
    btn('撤回', () => app.doUndo?.(), !app.historyMeta?.canUndo || dirty || mainDirty || effectiveBusy),
    btn('重做', () => app.doRedo?.(), !app.historyMeta?.canRedo || dirty || mainDirty || effectiveBusy),
    btn('字−', () => setFont(v => Math.max(13, v - 1))),
    btn('字＋', () => setFont(v => Math.min(32, v + 1))),
    btn(focused ? '退出专注' : '专注', () => focus(!focused)),
    h('details',{className:'loom-manuscript-more'},h('summary',null,'更多'),h('div',null,btn('导出文稿', exportText),
    h('input', { type:'search', placeholder:'在文稿中搜索', 'aria-label':'在文稿中搜索', value:query, onChange:e=>setQuery(e.target.value), onKeyDown:findText }))))
  const editingVersion = working && (ch.manuscripts || []).find(x=>x.id===paper.id)
  const modeTools = ch && [
    btn('正文', () => { if (working) returnToMain() }, effectiveBusy, !working, working ? '返回正文' : undefined),
    btn('草稿', () => { if (!working) begin(null) }, effectiveBusy, working, !working ? '写独立草稿' : undefined),
    h('span', {key:'mode-gap',className:'ink-grow'}),
    working ? btn('设为正文', () => setCompare(editingVersion), !editingVersion || dirty || effectiveBusy) : null,
  ]
  const versionPane = ch && h('div', { className: 'ink-pane' },
    h('label', null, '草稿标题', h('input', { value: name, 'aria-label': '草稿标题', onChange: e => setName(e.target.value) })),
    btn('存为独立草稿', savePaper, effectiveBusy),
    (ch.manuscripts || []).length ? null : h('small', null, '还没有草稿或历史正文。'),
    ...(ch.manuscripts || []).map(x => h('div', { key: x.id, className: 'ink-entry' },
      h('b', null, x.name || '未命名版本'),
      h('small', null, [x.at ? new Date(x.at).toLocaleString() : '', x.source, x.model].filter(Boolean).join(' · ')),
      h('div', { className: 'ink-tools' },
        btn('比较', () => setCompare(x)),
        btn('打开作草稿', () => begin(x), effectiveBusy),
        x.source !== '正文' ? btn('删除草稿', () => app.confirm({ title: '只删除这份草稿？', message: '正式正文和历史正文不受影响。', danger: true, confirmLabel: '删除草稿', onConfirm: async () => { const item = await store({ remove: x.id }); if (item && compare?.id === x.id) setCompare(null) } }), effectiveBusy) : null))))
  const referencePane = ch && d && h('div',{className:'ink-pane'},
      h('label', null, '汇入另一章节', h('select', { value: d.joinId || '', onChange: e => setDraft({ joinId: e.target.value }) },
        h('option', { value: '' }, '无'), ...allCh.filter(c => c.id !== ch.id).map(c => h('option', { key: c.id, value: c.id }, c.title)))),
      h('label', null, '未回收伏笔', h('textarea', { rows: 2, value: d.threads || '', onChange: e => setDraft({ threads: e.target.value }) })),
      h('label', null, '人物所知与证据', h('textarea', { rows: 2, value: d.knowledge || '', onChange: e => setDraft({ knowledge: e.target.value }) })))
  const diff = ch && (conflict || compare) ? h('section', { className: 'ink-diff', 'aria-label': '并排比较版本' },
    h('b', null, conflict ? '版本冲突：服务器已有更新' : '比较 · ' + (compare.name || '保存的版本')),
    conflict ? h('p', null, '尚未覆盖新版本。可把当前文字另存为草稿。未保存的章节资料不会包含在草稿里。') : null,
    h('div', { className: 'ink-compare' },
      h('div', null, h('b', null, conflict ? '我的输入' : '已保存正文'), h('pre', null, conflict ? conflict.local : ch.content)),
      h('div', null, h('b', null, conflict ? '服务器正文' : '候选版本'), h('pre', null, conflict ? conflict.latest.content : compare.content))),
    h('div', { className: 'ink-tools' },
      conflict ? btn('将我的输入另存为草稿', async () => {
        if (!window.confirm('保存当前文字为独立草稿，随后加载服务器正文？未保存的章节资料不会保留。')) return
        const item = await commit({ manuscript: { name: '冲突中保留的稿件', content: conflict.local } }, { expected: conflict.latest.updatedAt, reset: true })
        if (item) { clear(); setSide('版本'); app.toast('本地文字已保留为草稿；服务器正文未被覆盖。', 'success') }
      }, effectiveBusy) : btn('将候选设为正文', () => promote(compare), effectiveBusy),
      btn('关闭比较', () => { setCompare(null); setConflict(null) }, effectiveBusy))) : null

  return { working, text, write, dirty, field, font, side, focused, progress, toolbar, modeTools, openAssistant, diff, busy:effectiveBusy, savePaper,
    clear, handleSaveError, captureSelection,
    paneTabs: ch && d && h('div', { className: 'ink-side-tabs', 'aria-label': '写作工具侧栏' }, ...['资料','版本'].map(t => btn(side===t?'返回共创':t, () => setSide(side===t?'共创':t), false, side === t))),
    paneDetails: side === '资料' ? referencePane : side === '版本' ? versionPane : null,
    paneAssistant: ch && d && h('div', { className:'ink-sidebar-co', hidden: side !== '共创' },
      h(InkAssistant, { key:ch.id, chapter:ch, field, text, write, store, w, d, working, takeSelection: () => selection.current, selectionNonce, open:side==='共创' })),
  }
}

/* Descriptive local checks, not author attribution or criticism of intentional counts. */
function StoryLocalAudit({ current, snapshot, scope, locate, btn, checks }) {
  const source = snapshot.text || ''
  const selected = snapshot.selection?.b > snapshot.selection?.a
  const sliced = scope === '选区' && selected
  const start = sliced ? snapshot.selection.a : 0
  const body = sliced ? source.slice(start, snapshot.selection.b) : source
  const length = v => Array.from(v.replace(/\s/g,'')).length
  const sentences = body.split(/[。！？!?；;\n]+/u).map(length).filter(Boolean)
  const paragraphs = body.split(/\n+/u).map(length).filter(Boolean)
  const mean = xs => xs.length ? xs.reduce((a,b) => a+b, 0)/xs.length : 0
  const average = mean(sentences)
  const spread = Math.sqrt(mean(sentences.map(n => (n-average)**2)))
  const matches = [...body.matchAll(/(?:第)?(?:[零〇一二两三四五六七八九十百千万]+|\d+(?:\.\d+)?)(?:个|位|名|只|扇|条|封|件|次|回|年|月|天|小时|刻|步|里|米|寸|章|页|遍|声|下|点|分|秒|碗|杯|盏|份|枚|口|间|座|双|匹|面|张|笔|层|段|艘|号)/gu)]
  const hints=loomLiteraryChecks(body)
  return h('details',{className:'ink-audit'},
    h('summary',null,'本地检查 · '+(hints.length+checks.length)+' 条线索 · 免费'),
    ...checks.map(c=>h('div',{className:'ink-entry',key:c.id},h('b',null,c.dimension),h('p',null,c.summary),h('small',null,c.suggestion))),
    h('p', null, '平均句长 ' + average.toFixed(1) + ' · 句长标准差 ' + spread.toFixed(1) + ' · 平均段长 ' + mean(paragraphs).toFixed(1)),
    h('b',null,'文风线索'),
    ...hints.slice(0,24).map((m,i)=>h('div',{className:'ink-entry',key:m.kind+i},h('strong',null,m.kind+' · '+m.text),h('p',null,m.hint),btn('查看位置',()=>locate(start+m.start,start+m.start+m.text.length),source!==current))),
    h('details',null,h('summary',null,'数量表达 · '+matches.length+' 处（仅供参考）'),
    ...matches.slice(0, 30).map(m => h('div', { key:m.index, className:'ink-entry' },
      h('span', null, body.slice(Math.max(0,m.index-18),m.index), h('mark',null,m[0]), body.slice(m.index+m[0].length,m.index+m[0].length+18)),
      btn('定位原文', () => locate(start + m.index, start + m.index + m[0].length), source !== current))),
    matches.length > 30 ? h('small', null, '仅列出前 30 处，可选择更小范围。') : null))
}


