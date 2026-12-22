/* Story workshop: series → chapters (full prose per chapter), lore library, world events, and their editors. */

function draftFromChapter(ch) {
  return {
    seriesId: ch.seriesId || '', order: ch.order ?? 0, title: ch.title || '', summary: ch.summary || '', content: ch.content || '',
    povCharacterId: ch.povCharacterId || '', regionId: ch.regionId || '', layerId: ch.layerId || '',
    timeLabel: (ch.time && ch.time.label) || '', timeFrom: ch.time && ch.time.from !== null && ch.time.from !== undefined ? ch.time.from : '',
    timeTo: ch.time && ch.time.to !== null && ch.time.to !== undefined ? ch.time.to : '',
    reliability: (ch.time && ch.time.reliability) || 'approx', timeNote: (ch.time && ch.time.note) || '',
    worldAt: ch.worldAt !== null && ch.worldAt !== undefined ? ch.worldAt : '',
    linked: [...(ch.linkedInspirationIds || [])], characters: [...(ch.characterIds || [])], brief: ch.brief || '',
    joinId: ch.joinId || '', threads: ch.threads || '', knowledge: ch.knowledge || '',
  }
}

function wordCount(text) { return (cleanText(text).match(/[\u4e00-\u9fff]|[A-Za-z0-9]+/g) || []).length }

function SeriesBadge({ series }) {
  if (!series) return null
  const meta = T.seriesKinds[series.kind] || T.seriesKinds.other
  return h('span', { className: 'wl-badge', style: { color: meta.color, borderColor: `color-mix(in srgb, ${meta.color} 40%, transparent)` }, title: '系列类型：可主线、POV 视角线、支线、前传等；不同 POV 可以拆成不同系列' }, meta.label)
}

function StoryWorkshopPage() {
  const app = useApp()
  const { world, analysis, applyResult, toast, openModal, confirm, openInWorkshop, workshopFocus } = app
  const prefs = loadPrefs()
  const initialTab = ['lore', 'events', 'timeline'].includes(prefs.storyTab) ? prefs.storyTab : 'chapters'
  const [subTab, setSubTabState] = useState(initialTab)
  const seriesList = useMemo(() => (world.series || []).slice().sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0)), [world.series])
  const memory=loomLibraryState(world.id)
  const lastChapter=world.chapters.find(c=>c.id===memory.lastChapter)
  const [selectedSeriesId, setSelectedSeriesId] = useState(() => lastChapter?.seriesId||seriesList[0]?.id || null)
  const [selectedChapterId, setSelectedChapterId] = useState(() => {
    if(lastChapter)return lastChapter.id
    const s = seriesList[0]; if (!s) return null
    const chs = world.chapters.filter((c) => c.seriesId === s.id).sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0))
    return chs[0]?.id || null
  })
  const selectedChapter = selectedChapterId ? chapterOf(world, selectedChapterId) : null
  const selectedSeries = selectedSeriesId ? seriesOf(world, selectedSeriesId) : null
  const [chDraft, setChDraft] = useState(() => (selectedChapter ? draftFromChapter(selectedChapter) : null))
  const chapterBaseline = useRef(selectedChapter)
  const resetChapterDraft = (ch) => { chapterBaseline.current = ch; setChDraft(ch ? draftFromChapter(ch) : null) }
  const setDraft = (patch) => setChDraft((d) => ({ ...d, ...patch }))
  const sameChapter = chapterBaseline.current && chapterBaseline.current.id === selectedChapter?.id
  const chDirty = !!(sameChapter && chDraft) && JSON.stringify(chDraft) !== JSON.stringify(draftFromChapter(chapterBaseline.current))
  const ink = useWritingDesk(app, selectedChapter, chDraft, setDraft, chapterBaseline, resetChapterDraft, chDirty)
  const editDirty = chDirty || ink.dirty
  const [choice, setChoice] = useState(null)
  const [collapsedSeries, setCollapsedSeries] = useState(() => new Set())
  const [saving, setSaving] = useState(false)
  const [nleDragId, setNleDragId] = useState(null)
  const [briefBusy, setBriefBusy] = useState(false)
  const [focusLoreId, setFocusLoreId] = useState(null)
  const [coverOpen, setCoverOpen] = useState(false)
  const writingIME = useRef(false)
  const inkLayoutRef = useRef(null)
  const [width,Width]=useState(window.innerWidth),[navOverride,Nav]=useState(null),[drawer,Drawer]=useState(false)
  const [selection,Selection]=useState(false)
  const narrow=width<900,showNav=navOverride??(width>=1200||!selectedChapter)
  const [format,Format]=useState(()=>loadPrefs().loomFormat||{line:1.95,measure:780,rail:345,nav:240})
  function tune(k,v){const next={...format,[k]:Number(v)};Format(next);savePrefs({loomFormat:next})}
  const [settings,Settings]=useState(false)
  const selectedSide=useRef(ink.side)
  const paper=useRef()
  const co=()=>{ink.openAssistant();Drawer(true);Nav(narrow?false:navOverride)}
  React.useLayoutEffect(()=>{
    if(!selectedChapterId||!paper.current)return
    memory.lastChapter=selectedChapterId
    const el=paper.current,key='scroll-'+selectedChapterId+'-'+ink.working
    const y=memory[key]||0
    const timer=requestAnimationFrame(()=>{el.scrollTop=y})
    Selection(false)
    return()=>{cancelAnimationFrame(timer);memory[key]=el.scrollTop}
  },[selectedChapterId,ink.working,subTab])
  useEffect(()=>{if(narrow&&ink.side!==selectedSide.current)Drawer(true);selectedSide.current=ink.side},[ink.side,narrow])
  useEffect(() => {
    const layout = inkLayoutRef.current
    const viewport = layout?.closest('.wl-main')
    if (!layout || !viewport || subTab !== 'chapters') return
    const bar = layout.previousElementSibling
    const update = () => {
      Width(viewport.clientWidth)
      const available = Math.max(340, Math.floor(viewport.getBoundingClientRect().bottom - layout.getBoundingClientRect().top - viewport.scrollTop))
      layout.style.setProperty('--ink-desktop-height', available + 'px')
    }
    const ro = typeof ResizeObserver==='function' ? new ResizeObserver(update) : null
    ro?.observe(viewport); if(bar)ro?.observe(bar)
    window.addEventListener('resize',update); update()
    return () => { ro?.disconnect();window.removeEventListener('resize',update) }
  }, [subTab])
  useEffect(() => {
    const f = ink.field.current
    if(!f || subTab!=='chapters')return
    const grow=()=>{f.style.height='auto';f.style.height=Math.max(335,Math.min(9000,f.scrollHeight+5))+'px'}
    const ro=typeof ResizeObserver==='function' ? new ResizeObserver(grow) : null
    if(f.parentElement)ro?.observe(f.parentElement)
    grow();return()=>ro?.disconnect()
  },[subTab,selectedChapterId,ink.text,ink.font,format,showNav])
  const [loreQuery, setLoreQuery] = useState('')
  const [loreCat, setLoreCat] = useState('all')
  const dirtyRef = useRef(false); dirtyRef.current = editDirty
  const savingRef = useRef(false)
  useEffect(() => {
    const base = chapterBaseline.current
    if (!selectedChapter) { if (base) resetChapterDraft(null); return }
    if (base?.id !== selectedChapter.id || (base.updatedAt !== selectedChapter.updatedAt && !dirtyRef.current && !savingRef.current)) resetChapterDraft(selectedChapter)
  }, [selectedChapter])
  useEffect(() => {
    if (!app.setLeaveGuard) return undefined
    app.setLeaveGuard(() => (dirtyRef.current ? { title: '离开故事工坊？', message: '当前章节还有未保存的正文、草稿或资料。离开前可以回到编辑器保存或导出。' } : null))
    return () => { if (app.setLeaveGuard) app.setLeaveGuard(null) }
  }, [app.setLeaveGuard])
  useEffect(() => {
    const onBefore = (e) => { if (dirtyRef.current) { e.preventDefault(); e.returnValue = '' } }
    window.addEventListener('beforeunload', onBefore)
    return () => window.removeEventListener('beforeunload', onBefore)
  }, [])
  useEffect(() => {
    if (subTab !== 'lore' || !focusLoreId) return undefined
    const timer = setTimeout(() => { try { const el = document.getElementById(`wl-lore-${focusLoreId}`); if (el && el.scrollIntoView) el.scrollIntoView({ block: 'center', behavior: 'smooth' }) } catch {} }, 80)
    return () => clearTimeout(timer)
  }, [subTab, focusLoreId, world.lore.length])
  useEffect(() => {
    if (!workshopFocus) return
    if (workshopFocus.kind === 'lore') {
      setSubTabState('lore'); setLoreCat('all'); setLoreQuery(''); setFocusLoreId(workshopFocus.id || null)
    } else if (workshopFocus.kind === 'chapter') {
      const ch = chapterOf(world, workshopFocus.id)
      if (ch) { if (ch.id === selectedChapterId) changeSubTab('chapters'); else requestChapter(ch.id) }
    } else if (workshopFocus.kind === 'series') {
      setSubTabState('chapters')
      const s = seriesOf(world, workshopFocus.id)
      if (s) requestSeries(s.id)
    }
    if (app.setWorkshopFocus) app.setWorkshopFocus(null)
  }, [workshopFocus && workshopFocus.nonce])

  const changeSubTab = (v) => {
    if (v === subTab) return
    const go = () => { setSubTabState(v); savePrefs({ storyTab: v }) }
    if (!editDirty) { go(); return }
    setChoice({ title: '当前章节有未保存的修改', message: '切换页签前要怎么处理这些修改？', options: [
      { label: '保存并切换', variant: 'primary', onClick: async () => { if (await saveCurrent()) go() } },
      { label: '放弃并切换', variant: 'danger', onClick: () => { ink.clear(); resetChapterDraft(selectedChapter); go() } },
      { label: '继续编辑', variant: 'ghost', onClick: () => {} },
    ] })
  }
  const openChapterNow = (id) => {
    if(width<1200)Nav(false)
    const ch = chapterOf(world, id)
    if (!ch) { setSelectedChapterId(null); resetChapterDraft(null); return }
    resetChapterDraft(ch); setSelectedSeriesId(ch.seriesId); setSelectedChapterId(ch.id); setSubTabState('chapters')
  }
  const openSeriesNow = (id) => { setSelectedSeriesId(id); setSelectedChapterId(null); resetChapterDraft(null); setSubTabState('chapters') }
  const guardAction = (fn) => {
    if (!editDirty) { fn(); return }
    setChoice({ title: '当前章节有未保存的修改', message: '继续操作前要怎么处理这些修改？', options: [
      { label: '保存并继续', variant: 'primary', onClick: async () => { if (await saveCurrent()) fn() } },
      { label: '放弃并继续', variant: 'danger', onClick: () => { ink.clear(); resetChapterDraft(selectedChapter); fn() } },
      { label: '继续编辑', variant: 'ghost', onClick: () => {} },
    ] })
  }
  const requestChapter = (id) => {
    if (id === selectedChapterId) return
    guardAction(() => openChapterNow(id))
  }
  const requestSeries = (id) => {
    const chs = world.chapters.filter((c) => c.seriesId === id).sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0))
    guardAction(() => { if (chs[0]) openChapterNow(chs[0].id); else openSeriesNow(id) })
  }
  const saveCurrent = async (reference) => {
    if (!selectedChapter || !chDraft || savingRef.current || ink.busy) return false
    if (ink.working) return !!(await ink.savePaper())
    if (!chDraft.seriesId) { toast('章节必须属于一个系列。', 'error'); return false }
    savingRef.current = true; setSaving(true)
    try {
      const payload = {
        id: selectedChapter.id, expected: chapterBaseline.current?.updatedAt ?? selectedChapter.updatedAt, seriesId: chDraft.seriesId, order: Number(chDraft.order) || 0, title: chDraft.title.trim() || `第 ${(Number(chDraft.order) || 0) + 1} 章`,
        summary: chDraft.summary, content: chDraft.content, povCharacterId: chDraft.povCharacterId || null, regionId: chDraft.regionId || null, layerId: chDraft.layerId || '',
        linkedInspirationIds: chDraft.linked, characterIds: chDraft.characters,
        time: { label: chDraft.timeLabel, from: parseNumField(chDraft.timeFrom), to: parseNumField(chDraft.timeTo), reliability: chDraft.reliability, note: chDraft.timeNote },
        worldAt: parseNumField(chDraft.worldAt),
        brief: chDraft.brief || '', joinId: chDraft.joinId, threads: chDraft.threads, knowledge: chDraft.knowledge,
      }
      if(Array.isArray(reference?.linked)){payload.linkedInspirationIds=reference.linked;if(reference.characters)payload.characterIds=reference.characters;if(reference.regionId!==undefined){payload.regionId=reference.regionId||null;payload.layerId=world.regions.find(r=>r.id===reference.regionId)?.layerId||''}}
      const res = await api('chapter.save', { worldId: world.id, item: payload })
      if (!res?.item) throw Error('服务器未确认保存，局部输入未清除。')
      resetChapterDraft(res.item)
      applyResult(res)
      setSelectedSeriesId(res.item.seriesId); setSelectedChapterId(res.item.id)
      toast('本章已保存到本地（顶栏撤销 / Ctrl+Z 可撤回这一版）', 'success')
      return true
    } catch (err) { await ink.handleSaveError(err); return false }
    finally { savingRef.current = false; setSaving(false) }
  }
  const createChapter = async (seriesId) => {
    const s = seriesOf(world, seriesId); if (!s) { toast('先新建一个系列。', 'error'); return }
    try {
      const chs = world.chapters.filter((c) => c.seriesId === seriesId)
      const order = chs.reduce((m, c) => Math.max(m, Number(c.order) || 0), -1) + 1
      const res = await api('chapter.save', { worldId: world.id, item: { seriesId, order, title: `第 ${order + 1} 章`, content: '', summary: '', time: { label: '', from: null, to: null, reliability: 'fuzzy', note: '' } } })
      applyResult(res)
      resetChapterDraft(res.item); setSelectedSeriesId(res.item.seriesId); setSelectedChapterId(res.item.id); setSubTabState('chapters')
      setCollapsedSeries((prev) => { const n = new Set(prev); n.delete(seriesId); return n })
      toast('已新建章节，正文可以直接在这里写', 'success')
    } catch (err) { toast(err.message, 'error') }
  }
  const requestCreateChapter = (seriesId) => guardAction(() => { createChapter(seriesId) })
  const addEventForChapter = () => { if (!selectedChapter) return; openModal('event', { preset: { seriesId: selectedChapter.seriesId, chapterId: selectedChapter.id, at: Number(chDraft && chDraft.worldAt !== '' ? chDraft.worldAt : (world.time.now ?? 0)), regionId: selectedChapter.regionId } }) }
  const generateBrief = async () => {
    if (briefBusy || !selectedChapterId) return
    setBriefBusy(true)
    try {
      const res = await api('ai.generateBrief', { worldId: world.id, chapterId: selectedChapterId })
      setDraft({ brief: res.brief || '' })
      toast('AI 写作指导已生成并填入「本章简报」；可以修改，记得保存本章', 'success')
    } catch (err) { toast(err.message, 'error') } finally { setBriefBusy(false) }
  }

  const chapterEvents = selectedChapter ? world.events.filter((e) => e.chapterId === selectedChapter.id).sort((a, b) => (Number(a.at) || 0) - (Number(b.at) || 0)) : []
  const chapterEventBuckets = eventBucketsOf(chapterEvents)
  const allEventBuckets = eventBucketsOf(world.events || [])
  const reorderEventGroup = async (ids) => {
    try {
      const res = await api('event.reorder', { worldId: world.id, ids })
      applyResult(res); toast(res.state?.worlds?.find(w=>w.id===world.id)?.chapters?.some(ch=>ch.timelineReview?.length)?'事件顺序已调整 · 请到故事工坊复核正文（Ctrl+Z 撤回）':'事件顺序已调整（Ctrl+Z 撤回）', 'success')
    } catch (err) { toast(err.message, 'error') }
  }
  const dropNleEvent = (group, targetId) => {
    if (!nleDragId || nleDragId === targetId) return
    const ids = group.events.map((e) => e.id)
    const from = ids.indexOf(nleDragId); const to = ids.indexOf(targetId)
    if (from < 0 || to < 0) return
    ids.splice(from, 1); ids.splice(to, 0, nleDragId)
    setNleDragId(null); reorderEventGroup(ids)
  }
  const renderNleRow = (group, opts = {}) => h('div', { className: 'wl-nle-row', 'data-bucket': group.bucket },
    h('div', { className: 'wl-nle-year' }, h('span', null, `${group.bucket}`), h('small', null, world.time.unit || '年')),
    h('div', { className: 'wl-nle-clips' }, group.events.map((e, idx) => {
      const ch = e.chapterId ? chapterOf(world, e.chapterId) : null
      const subText = opts.showChapter
        ? [ch ? `《${ch.title}》` : '世界事件', e.summary ? excerpt(e.summary, 56) : ''].filter(Boolean).join(' · ')
        : (e.summary ? excerpt(e.summary, 64) : `${(e.effects || []).length} 项状态变化`)
      return h('div', {
        key: e.id, className: cls('wl-nle-clip', nleDragId === e.id && 'dragging'), draggable: true, 'data-event-id': e.id,
        title: `事件 ${idx + 1} · ${e.title}${e.summary ? `：${e.summary}` : ''}（拖动改变同一年内的编年顺序；点击编辑）`,
        onDragStart: (ev) => { setNleDragId(e.id); try { ev.dataTransfer.effectAllowed = 'move'; ev.dataTransfer.setData('text/plain', e.id) } catch (_) {} },
        onDragEnd: () => setNleDragId(null),
        onDragOver: (ev) => { ev.preventDefault(); try { ev.dataTransfer.dropEffect = 'move' } catch (_) {} },
        onDrop: (ev) => { ev.preventDefault(); dropNleEvent(group, e.id) },
        onClick: () => openModal('event', { item: e }),
      },
        h('div', { className: 'wl-nle-clip-head' },
          h(Icon, { name: 'drag', size: 11 }), h('span', { className: 'wl-nle-clip-num' }, `事件 ${idx + 1}`),
          h(Icon, { name: 'edit', size: 11 })),
        h('div', { className: 'wl-nle-clip-title' }, e.title || '未命名事件'),
        h('div', { className: 'wl-nle-clip-sub' }, subText || `${(e.effects || []).length} 项状态变化`),
        h('div', { className: 'wl-nle-clip-foot' },
          (e.participantIds || []).length ? h('span', { className: 'wl-badge' }, `${e.participantIds.length} 人`) : null,
          (e.effects || []).length ? h('span', { className: 'wl-badge' }, `${e.effects.length} 项变化`) : null)
      )
    })))
  const seriesTimelineInfo = (selectedSeries && selectedChapter) ? seriesTimeline(world, selectedSeries.id) : null
  const fuzzPreview = (() => {
    if (!selectedSeries || !chDraft) return null
    const tl = seriesTimeline(world, selectedSeries.id)
    const prev = tl.chapterTimes.filter((c) => c.chapterId !== selectedChapter?.id && (Number(c.order) || 0) < (Number(chDraft.order) || 0)).sort((a, b) => a.order - b.order)
    const cursor = prev.length ? prev[prev.length - 1].to : tl.start
    const gap = (selectedSeries.timeline && Number(selectedSeries.timeline.gap)) || 1
    return { from: cursor + gap, unit: tl.unit }
  })()
  const draftHasCoords = chDraft && (chDraft.timeFrom !== '' || chDraft.timeTo !== '')
  const draftFromNum = chDraft ? parseNumField(chDraft.timeFrom) : null
  const draftToNum = chDraft ? parseNumField(chDraft.timeTo) : null
  const seriesStyleRef = selectedSeries ? (world.styleRefs || []).find((s) => s.id === selectedSeries.styleRefId) : null
  const chapterTimeText = selectedChapter ? (selectedChapter.time && selectedChapter.time.label) || '未设置时间标签' : ''
  const selectedStatus = (() => {
    if (!selectedChapter || !seriesTimelineInfo) return null
    const ct = seriesTimelineInfo.chapterTimes.find((c) => c.chapterId === selectedChapter.id)
    const tl = seriesTimelineInfo
    const tNow = numOrNull(world.time && world.time.now) ?? 0
    return { ct, tl, worldAt: selectedChapter.worldAt }
  })()

  /* ------------------------------ left navigator ------------------------------ */
  const navSeriesNodes = seriesList.map((s) => {
    const chs = world.chapters.filter((c) => c.seriesId === s.id).sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0))
    const collapsed = collapsedSeries.has(s.id)
    const activeSeries = selectedSeriesId === s.id
    const tl = seriesTimeline(world, s.id)
    const pov = charOf(world, s.povCharacterId)
    const chapterButtons = chs.map((ch) => h('button', {
      key: ch.id, type: 'button', className: cls('wl-nav-chapter', selectedChapterId === ch.id && 'is-active'), onClick: () => requestChapter(ch.id), title: ch.summary || ch.title,
    },
      h('span', { className: 'wl-nav-chapter-order' }, String((Number(ch.order) || 0) + 1).padStart(2, '0')),
      h('span', { className: 'wl-nav-chapter-copy' },
        h('span', { className: 'wl-nav-chapter-title' }, ch.timelineReview?.length?'● 待复核 · ':'', ch.title || '未命名章节'),
        h('span', { className: 'wl-nav-chapter-sub' }, `${ch.time && ch.time.label ? excerpt(ch.time.label, 14) : '时间未定'}${ch.content ? ` · ${wordCount(ch.content)} 字` : ' · 无正文'}`))))
    const chapterArea = collapsed ? null : (chs.length === 0
      ? h('div', { className: 'wl-nav-chapters-empty' }, '还没有章节。', h('button', { type: 'button', className: 'wl-linkbtn', onClick: () => requestCreateChapter(s.id) }, '写第一章'))
      : h('div', { className: 'wl-nav-chapters' }, chapterButtons))
    return h('div', { key: s.id, className: cls('wl-nav-series', activeSeries && 'is-active') },
      h('div', { className: 'wl-nav-series-head' },
        h('button', { type: 'button', className: 'wl-tree-caret', title: collapsed ? '展开章节' : '折叠章节', onClick: () => setCollapsedSeries((prev) => { const n = new Set(prev); if (n.has(s.id)) n.delete(s.id); else n.add(s.id); return n }), 'aria-expanded': !collapsed }, h(Icon, { name: collapsed ? 'chevronRight' : 'chevronDown', size: 12 })),
        h('button', { type: 'button', className: 'wl-nav-series-main', onClick: () => requestSeries(s.id) },
          h('span', { className: 'wl-series-dot', style: { background: s.color || '#3b6ea5' } }),
          h('span', { className: 'wl-nav-series-name' }, s.title),
          s.affectsWorld ? h('span', { className: 'wl-side-flag', title: '影响世界：同时属于故事世界' }, '世') : null),
        h('span', { className: 'wl-nav-series-count' }, `${chs.length} 章`),
        h('button', { type: 'button', className: 'wl-row-act', title: '编辑系列设置', onClick: () => openModal('series', { item: s }) }, h(Icon, { name: 'edit', size: 12 })),
        h('button', { type: 'button', className: 'wl-row-act', title: '在本系列新建章节', onClick: () => requestCreateChapter(s.id) }, h(Icon, { name: 'plus', size: 13 }))),
      h('div', { className: 'wl-nav-series-meta' }, h(SeriesBadge, { series: s }), pov ? h('span', { className: 'wl-tiny wl-dim' }, `主 POV · ${pov.name}`) : null, tl && tl.fuzzyCount ? h('span', { className: 'wl-tiny wl-dim' }, `${tl.fuzzyCount} 章模糊顺延`) : null),
      chapterArea)
  })
  const chapterPeople = selectedChapter ? Array.from(new Set([selectedChapter.povCharacterId,...(selectedChapter.characterIds || [])])).filter(Boolean).map(id=>charOf(world,id)).filter(Boolean) : []
  const chapterRegion = selectedChapter?.regionId ? regionOf(world, selectedChapter.regionId) : null
  const chapterInspirations = (selectedChapter?.linkedInspirationIds || []).map(id=>inspOf(world,id)).filter(Boolean)
  const nav = h('aside', { className: 'wl-story-nav', 'aria-label':'作品、主线与章节' },
    h(InkWorkshopIdentity,{world,currentSeries:selectedSeries,openAssetPicker:()=>setCoverOpen(true)}),
    h('section',{className:'ink-workshop-mainline','aria-label':'作品主线'},ink.progress),
    h('div', { className: 'wl-story-nav-head' },
      h('div', { className: 'wl-story-nav-title' }, h(Icon, { name: 'book', size: 15 }), '主线与章节'),
      h('button', { type: 'button', className: 'wl-row-act', title: '新建系列', 'aria-label': '新建系列', onClick: () => openModal('series', {}) }, h(Icon, { name: 'plus', size: 14 }))),
    seriesList.length === 0
      ? h('div', { className: 'wl-nav-empty' }, h('p', null, '还没有系列。一个系列可以只有一章，也可以有几百章；不同 POV、不同时间线的叙事可以拆成不同系列。'), h(Btn, { size: 'sm', variant: 'primary', icon: 'plus', onClick: () => openModal('series', {}) }, '新建第一个系列'))
      : h('div', { className: 'wl-story-nav-list' }, navSeriesNodes),
    selectedChapter ? h('section',{className:'ink-workshop-chapter-context','aria-label':'本章资料'},
      h('strong',null,'本章资料'),
      chapterRegion ? h('button',{type:'button',className:'ink-button',onClick:()=>app.openMapRecord('chapter',selectedChapterId)},h(Icon,{name:'map',size:14}),chapterRegion.name) : h('small',null,'本章尚未关联地点'),
      ...chapterPeople.map(c=>h('button',{key:'person-'+c.id,type:'button',className:'ink-button',onClick:()=>openModal('character',{item:c})},h(Icon,{name:'people',size:14}),c.name)),
      ...chapterInspirations.map(i=>h('button',{key:'ref-'+i.id,type:'button',className:'ink-button',onClick:()=>openModal('inspiration',{item:i})},h(Icon,{name:'sparkles',size:14}),i.title || '关联灵感')),
      !chapterPeople.length && !chapterInspirations.length ? h('small',null,'可在右栏「资料」关联人物和灵感。') : null) : null)

  /* ------------------------------ chapter workspace --------------------------- */
  const changes=selectedChapter?.timelineReview||[]
  const promptTimeline=()=>{
    const pos=ink.captureSelection()
    if(!pos||pos.a===pos.b){toast('请先在正文中选中需要调整的段落','info');ink.field.current?.focus();return}
    ink.openAssistant('请根据最新事件调整选段，只改有冲突的地方，保留倒叙和人物口吻。以下是事件记录：'+changes.map(c=>'原：'+c.before+'；现：'+c.after).join('\n'))
    Drawer(true);Nav(narrow?false:navOverride)
  }
  const acknowledge=async()=>{
    try{applyResult(await api('timeline.ack',{worldId:world.id,chapterId:selectedChapter.id,revision:selectedChapter.timelineRevision}))}
    catch(e){toast(e.message,'error')}
  }
  const chapterEditor = selectedChapter && chDraft ? h('section', { className: cls('wl-ch-editor', 'ink-desk', ink.focused && 'is-focused') },
    h('div', { className: 'wl-ch-editor-body' },
      h('section', { className:'wl-ch-main', 'aria-label':'章节文稿区' },
        h('header', { className:'ink-manuscript-bar' },
          h(Icon,{name:'book',size:15}),h('b',null,selectedSeries?.title||'未命名系列'),
          h('span',{className:'ink-crumb'},'第 '+((Number(selectedChapter.order)||0)+1)+' 章'),
          h('span',{className:'ink-grow'}),ink.toolbar,h(Btn,{size:'sm',onClick:()=>Settings(true)},'排版')),
        h('div',{className:'ink-manuscript-mode','aria-label':'正文与草稿切换'},
          ink.modeTools,
          h('button',{type:'button',className:'ink-button ink-primary',onClick:saveCurrent,disabled:saving||ink.busy||!editDirty,title:'Ctrl/⌘ + Enter'},(saving||ink.busy)?'保存中…':ink.working?'保存草稿':'保存正文')),
        changes.length>0&&h('details',{className:'loom-tl-review',style:{background:'#fff4dc',color:'#684116',padding:'6px 12px',fontSize:13,maxHeight:'32%',overflow:'auto',flexShrink:0}},
          h('summary',{style:{cursor:'pointer'}},'时间线有变动 · 正文待复核（'+changes.length+'）'),
          changes.map(x=>h('div',{key:x.key,style:{overflowWrap:'anywhere',margin:'6px 0'}},h('b',null,x.scope),h('div',null,'原：'+x.before),h('div',null,'现：'+x.after))),
          h('div',null,'正文未自动修改。可手动修订，或先选中正文，再交给共创助手。'),
          h(Btn,{size:'sm',disabled:ink.working,onMouseDown:e=>e.preventDefault(),onClick:promptTimeline},'带入选段改写'),
          h(Btn,{size:'sm',disabled:editDirty||saving||ink.busy,onClick:acknowledge},'已核对')),
        h('div',{className:'ink-paper-scroll',ref:paper},
          selection&&h('button',{className:'loom-selection',onMouseDown:e=>e.preventDefault(),onClick:co},'选段共创'),
          ink.diff,
          h('div',{className:'ink-paper-kicker'},[selectedSeries?.title,chapterTimeText].filter(Boolean).join('　·　')),
          h('input',{className:'wl-ch-title-input',readOnly:ink.working,value:chDraft.title,placeholder:'章节标题','aria-label':'章节标题',onChange:e=>setDraft({title:e.target.value})}),
          h('textarea',{ref:ink.field,onSelect:e=>Selection(e.target.selectionEnd>e.target.selectionStart),style:{fontSize:ink.font,lineHeight:format.line},className:'wl-ch-content',value:ink.text,placeholder:'从第一句开始写，或保存为独立草稿。','aria-label':ink.working?'章节草稿':'章节正文',spellCheck:false,onChange:e=>ink.write(e.target.value),
            onCompositionStart:()=>{writingIME.current=true},onCompositionEnd:()=>{writingIME.current=false},
            onKeyDown:e=>{if((e.ctrlKey||e.metaKey)&&e.key==='Enter'&&!e.nativeEvent.isComposing&&!writingIME.current&&e.keyCode!==229){e.preventDefault();e.stopPropagation();if(editDirty)saveCurrent()}}}),
          h('details',{className:'ink-chapter-extra'},h('summary',null,'章节概要、事件与状态变化 · '+chapterEvents.length+' 件'),
            h('textarea',{className:'wl-ch-summary-input',rows:2,readOnly:ink.working,value:chDraft.summary,placeholder:'一句话概要（会出现在时间轴、检索和共创上下文里）','aria-label':'章节概要',onChange:e=>setDraft({summary:e.target.value})}),
            h('div',{className:'wl-ch-events'},
              h('div',{className:'wl-ch-block-head'},h('div',{className:'wl-ch-block-title'},h(Icon,{name:'clock',size:14}),'本章事件与状态变化'),h(Btn,{size:'xs',icon:'plus',onClick:addEventForChapter},'添加本章事件')),
              chapterEvents.length ? h('div',{className:'wl-ch-nle'},h('p',{className:'wl-tiny wl-muted'},'拖动只改事件编年顺序，不会改变章序。'),chapterEventBuckets.map(group=>h('div',{key:group.bucket},renderNleRow(group)))) : h('div',{className:'wl-side-empty small'},'还没有事件。本章仍然可以出现在章节时间轴上。')))),
        h('footer',{className:'ink-manuscript-footer'},
          h('span',{role:'status',className:cls('wl-ch-save-state',editDirty?'is-dirty':'is-saved')},(saving||ink.busy)?'保存中…':editDirty?'● 有未保存修改':ink.working?'草稿已保存':'正文已保存'),
          h('span',{className:'ink-grow'},wordCount(ink.text)+' 字'),
          h('button',{type:'button',className:'ink-button',onClick:()=>app.openMapRecord('chapter',selectedChapterId)},'章节地图'),
          narrow&&h(Btn,{onClick:co},'共创助手'))),
      h('aside', { className:'wl-ch-meta', 'aria-label':'共创、资料与版本', hidden:ink.focused },
        h('header',{className:'ink-assistant-top'},h('strong',null,h(Icon,{name:'sparkles',size:15}),' 共创助手'),h('div',{className:'loom-nav'},narrow&&h(Btn,{size:'sm',onClick:()=>Drawer(false)},'收起'),h('button',{type:'button',className:'ink-button',onClick:()=>openModal('gallery')},'图片'),ink.paneTabs)),
        h('section', { key:ink.side, className:'ink-sidebar-document-scroll', 'aria-label':ink.side==='资料'?'本章资料与设置':'文稿版本列表', tabIndex:0, hidden:ink.side==='共创' },
          ink.side==='资料'?h(ChapterSources,{key:selectedChapter.id,w:world,d:chDraft,working:ink.working,pending:chDirty,busy:saving||ink.busy,commit:saveCurrent,more:ink.paneDetails,advanced:
        h('div', { className:'ink-advanced-meta', hidden: ink.side !== '资料' || ink.working },
        h('div', { className: 'wl-ch-meta-block' },
          h('div', { className: 'wl-ch-block-title' }, h(Icon, { name: 'compass', size: 14 }), '本章简报与文风'),
          h(Field, { label: '本章简报（作者意图，审稿与修订都以此为准）', hint: '可选：本章要完成什么、要兑现/暂不掀什么、章尾必须发生什么改变、不要做什么。稀疏简报是合法的，不必填满。' }, h('textarea', { className: 'wl-textarea wl-textarea-sm', rows: 3, value: chDraft.brief, placeholder: '例如：目标——让阿蘅的死与全城遗忘同时发生；章尾必须改变——失忆名录多一个被划掉的名字；不要做——不要提前揭露潮眼会归还。', onChange: (e) => setDraft({ brief: e.target.value }) })),
          h('div', { className: 'wl-row', style: { justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' } },
            h('span', { className: 'wl-tiny wl-dim', style: { lineHeight: 1.55, flex: 1, minWidth: 160 } }, 'AI 会读世界正典、系列、前后章摘要/结尾、关联灵感与文风参考，生成一份可执行的章节简报；不会直接改正文。'),
            h(Btn, { size: 'xs', icon: briefBusy ? 'refresh' : 'sparkles', onClick: generateBrief, disabled: briefBusy }, briefBusy ? 'AI 正在写指导…' : 'AI 生成写作指导')),
          h('div', { className: 'wl-ch-style-ref' }, h(Icon, { name: 'sparkles', size: 12 }), seriesStyleRef ? `文风参考：${seriesStyleRef.name}（只作写法指导，不是正典）` : '未启用文风参考；可在「编辑系列」中选择，或点页头「文风参考」添加。')),
        h('div', { className: 'wl-ch-meta-block' },
          h('div', { className: 'wl-ch-block-title' }, h(Icon, { name: 'clock', size: 14 }), '故事时间（独立时间轴）'),
          h(Field, { label: '时间标签', hint: '写给人看的时间：冬天 / 第三天夜里 / 八年后 / 不明确。可以只写标签，不写坐标。' }, h('input', { className: 'wl-input wl-input-sm', value: chDraft.timeLabel, placeholder: '如：冬天 · 三天三夜', onChange: (e) => setDraft({ timeLabel: e.target.value }) })),
          h('div', { className: 'wl-form-grid cols-3' },
            h(Field, { label: '起点年份（整数）' }, h('input', { className: 'wl-input wl-input-sm', type: 'number', step: '1', value: chDraft.timeFrom, placeholder: '留空=模糊；如 2020', onChange: (e) => setDraft({ timeFrom: e.target.value }) })),
            h(Field, { label: '终点年份（整数）' }, h('input', { className: 'wl-input wl-input-sm', type: 'number', step: '1', value: chDraft.timeTo, placeholder: '可留空；同年内用事件序列', onChange: (e) => setDraft({ timeTo: e.target.value }) })),
            h(Field, { label: '单位' }, h('div', { className: 'wl-input wl-input-sm wl-readonly', title: '系列时间轴单位在「编辑系列」里修改' }, (selectedSeries && selectedSeries.timeline && selectedSeries.timeline.unit) || '年'))),
          h(Field, { label: '可靠性' }, h('select', { className: 'wl-select wl-select-sm', value: chDraft.reliability, onChange: (e) => setDraft({ reliability: e.target.value }) }, T.reliabilityList.map((k) => h('option', { key: k, value: k, label: T.reliability[k] })))),
          h(Field, { label: '时间备注（可选）', hint: '回忆？角色记忆错乱？这一带时间流速不同？写在这里，检索和审稿都会读到。' }, h('input', { className: 'wl-input wl-input-sm', value: chDraft.timeNote, placeholder: '如：主角把三天记成了三年', onChange: (e) => setDraft({ timeNote: e.target.value }) })),
          h('div', { className: 'wl-ch-time-preview' },
            draftHasCoords
              ? [h('b', { key: 'b' }, `故事坐标：${formatTimeNumber(draftFromNum ?? draftToNum, (selectedSeries && selectedSeries.timeline && selectedSeries.timeline.unit) || '年')}${draftFromNum !== null && draftToNum !== null && draftToNum !== draftFromNum ? ` – ${formatTimeNumber(draftToNum, (selectedSeries && selectedSeries.timeline && selectedSeries.timeline.unit) || '年')}` : ''}`), h('span', { key: 's', className: 'wl-tiny wl-dim' }, `可靠性：${T.reliability[chDraft.reliability] || chDraft.reliability}${chDraft.reliability === 'unreliable' ? ' · 不保证叙述属实' : ''}`)]
              : [h('b', { key: 'b' }, '当前未设坐标 → 模糊顺延'), fuzzPreview ? h('span', { key: 's', className: 'wl-tiny wl-dim' }, `按系列顺序与间隔顺延到约 ${formatTimeNumber(fuzzPreview.from, fuzzPreview.unit)}；直到某一章设了坐标再重新锚定。`) : null]),
          h(Field, { label: '世界纪年锚点（可选）', hint: '仅用于地图的状态机：选中本章时，人物/区域状态会跳到这个年（同一年内的细节由事件序列控制）；不填则按世界当前时间或相同单位推算。' }, h('input', { className: 'wl-input wl-input-sm', type: 'number', step: '1', value: chDraft.worldAt, placeholder: `如：20（整数年，世界单位：${world.time.unit}）`, onChange: (e) => setDraft({ worldAt: e.target.value }) }))),
        h('div', { className: 'wl-ch-meta-block' },
          h('div', { className: 'wl-ch-block-title' }, h(Icon, { name: 'book', size: 14 }), '所属与 POV'),
          h(Field, { label: '所属系列' }, h('select', { className: 'wl-select wl-select-sm', value: chDraft.seriesId, onChange: (e) => setDraft({ seriesId: e.target.value }) }, seriesList.map((s) => h('option', { key: s.id, value: s.id, label: s.title })))),
          h('div', { className: 'wl-form-grid cols-2' },
            h(Field, { label: '章序' }, h('input', { className: 'wl-input wl-input-sm', type: 'number', value: chDraft.order, onChange: (e) => setDraft({ order: e.target.value }) })),
            h(Field, { label: '本章 POV' }, h('select', { className: 'wl-select wl-select-sm', value: chDraft.povCharacterId, onChange: (e) => setDraft({ povCharacterId: e.target.value }) }, h('option', { value: '', label: '不指定 / 继承系列' }), world.characters.map((c) => h('option', { key: c.id, value: c.id, label: c.name }))))),
          h(Field, { label: '地点' }, h('select', { className: 'wl-select wl-select-sm', value: chDraft.regionId, onChange: (e) => setDraft({ regionId: e.target.value }) }, h('option', { value: '', label: '不指定' }), world.regions.map((r) => h('option', { key: r.id, value: r.id, label: `${r.name}${r.layerId && r.layerId !== T.defaultLayerId ? `（${layerName(world, r.layerId)}）` : ''}` })))),
          h(Field, { label: '空间层级（可选覆盖）', hint: '不选则跟随地点所在层级。' }, h('select', { className: 'wl-select wl-select-sm', value: chDraft.layerId, onChange: (e) => setDraft({ layerId: e.target.value }) }, h('option', { value: '', label: '跟随地点 / 地表' }), world.layers.map((l) => h('option', { key: l.id, value: l.id, label: l.name }))))),
        h('div', { className: 'wl-ch-meta-block' },
          h('div', { className: 'wl-ch-block-title' }, h(Icon, { name: 'link', size: 14 }), '关联素材', h('span', { className: 'wl-side-count' }, `${chDraft.linked.length} 灵感 · ${chDraft.characters.length} 人物`)),
          h(Field, { label: '登场人物' }, h(CheckList, { options: world.characters.map((c) => ({ id: c.id, label: c.name, desc: [c.title, c.faction].filter(Boolean).join(' '), badge: c.alias || '' })), value: chDraft.characters, onChange: (v) => setDraft({ characters: v }), height: 110, emptyText: '还没有人物' }))),
        (selectedChapter.continuityNotes || []).length ? h('div', { className: 'wl-ch-meta-block' },
          h('div', { className: 'wl-ch-block-title' }, h(Icon, { name: 'info', size: 14 }), '连续性注记（圆设定写入）'),
          h('div', { className: 'wl-col', style: { gap: 5 } }, selectedChapter.continuityNotes.map((n, i) => h('div', { key: i, className: 'wl-note-item' }, n.text)))) : null,
        h('div', { className: 'wl-ch-meta-block wl-ch-danger-zone' },
          h('div', { className: 'wl-ch-block-title' }, h(Icon, { name: 'alert', size: 14 }), '章节操作'),
          h('div', { className: 'wl-row', style: { gap: 6, flexWrap: 'wrap' } },
            h(Btn, { size: 'xs', icon: 'sparkles', onClick: async () => { if (chDirty && !(await saveCurrent())) return; openModal('ai', { mode: 'story', targetSeriesId: selectedSeriesId, seriesId: selectedSeriesId, chapterId: selectedChapterId, inspirationIds: chDraft.linked }) } }, 'AI 续写本系列'),
            h(Btn, { size: 'xs', variant: 'ghost', icon: 'trash', onClick: () => confirm({ title: `删除章节《${selectedChapter.title || '未命名'}》？`, message: '这一章的正文、事件（章节专属）与连续性注记都会删除；可以先保存或导出工程备份。', danger: true, confirmLabel: '删除章节', onConfirm: async () => { try { const res = await api('chapter.delete', { worldId: world.id, id: selectedChapter.id }); applyResult(res); const next = world.chapters.filter((c) => c.seriesId === selectedChapter.seriesId && c.id !== selectedChapter.id).sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0)); if (next[0]) openChapterNow(next[0].id); else { setSelectedChapterId(null); resetChapterDraft(null) } toast('章节已删除（Ctrl+Z 可撤回）', 'success') } catch (err) { toast(err.message, 'error') } } }) }, '删除本章'))))}):ink.paneDetails),
        ink.paneAssistant),
    )) : null

  const seriesOverview = selectedSeries ? h('section', { className: 'wl-series-overview' },
    h('div', { className: 'wl-series-overview-head' },
      h('div', { className: 'wl-detail-kicker' }, h('span', { className: 'wl-badge' }, '系列'), h(SeriesBadge, { series: selectedSeries }), selectedSeries.affectsWorld ? h('span', { className: 'wl-badge is-gold' }, '影响世界 · 同时属于故事世界') : null),
      h('h2', { className: 'wl-series-overview-title' }, selectedSeries.title),
      selectedSeries.description ? h('p', { className: 'wl-series-overview-desc' }, selectedSeries.description) : null),
    h('div', { className: 'wl-detail-meta' },
      h('div', null, h('b', null, '主 POV'), selectedSeries.povCharacterId ? regionLabel(world, selectedSeries.povCharacterId) || (charOf(world, selectedSeries.povCharacterId) || {}).name || '—' : '未指定'),
      h('div', null, h('b', null, '时间轴'), `${(selectedSeries.timeline && selectedSeries.timeline.unit) || '年'} · 起点 ${(selectedSeries.timeline && selectedSeries.timeline.start) ?? 0} · 模糊顺延间隔 ${(selectedSeries.timeline && selectedSeries.timeline.gap) ?? 1}`),
      h('div', null, h('b', null, '章节'), `${world.chapters.filter((c) => c.seriesId === selectedSeries.id).length} 章`),
      selectedSeries.timeline && selectedSeries.timeline.note ? h('div', null, h('b', null, '时间轴说明'), selectedSeries.timeline.note) : null),
    h('div', { className: 'wl-detail-actions' },
      h(Btn, { size: 'sm', variant: 'primary', icon: 'plus', onClick: () => requestCreateChapter(selectedSeries.id) }, '写第一章'),
      h(Btn, { size: 'sm', icon: 'edit', onClick: () => openModal('series', { item: selectedSeries }) }, '编辑系列'),
      h(Btn, { size: 'sm', icon: 'sparkles', onClick: () => openModal('ai', { mode: 'story', targetSeriesId: selectedSeries.id, seriesId: selectedSeries.id, inspirationIds: [] }) }, 'AI 共创这个系列')),
    world.chapters.filter((c) => c.seriesId === selectedSeries.id).length === 0
      ? h(EmptyState, { icon: 'book', title: '这个系列还没有章节', desc: '点「写第一章」在工坊里直接写正文；每个章节都有独立标题、完整正文、时间坐标与 POV。', action: h(Btn, { variant: 'primary', icon: 'plus', onClick: () => requestCreateChapter(selectedSeries.id) }, '写第一章') })
      : h('div', { className: 'wl-chapter-cards' }, world.chapters.filter((c) => c.seriesId === selectedSeries.id).sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0)).map((ch) => h('button', { key: ch.id, type: 'button', className: 'wl-chapter-card', onClick: () => requestChapter(ch.id) },
        h('div', { className: 'wl-chapter-card-top' }, h('span', { className: 'wl-badge' }, `第 ${(Number(ch.order) || 0) + 1} 章`), ch.time && ch.time.label ? h('span', { className: 'wl-badge' }, excerpt(ch.time.label, 18)) : null, ch.povCharacterId ? h('span', { className: 'wl-tiny wl-dim' }, (charOf(world, ch.povCharacterId) || {}).name || '') : null),
        h('div', { className: 'wl-chapter-card-title' }, ch.title || '未命名章节'),
        ch.summary ? h('div', { className: 'wl-chapter-card-sum' }, excerpt(ch.summary, 80)) : null,
        h('div', { className: 'wl-tiny wl-dim' }, `${wordCount(ch.content)} 字${ch.content ? '' : ' · 尚未写正文'}`))))) : null

  /* ------------------------------ lore tab ------------------------------ */
  const loreCategories = loreCategoriesFor(world).filter((c) => world.lore.some((l) => l.category === c))
  const loreItems = world.lore.filter((l) => (loreCat === 'all' || l.category === loreCat) && (!loreQuery.trim() || `${l.title} ${l.content} ${l.category} ${regionLabel(world, l.regionId)} ${(l.linkedInspirationIds || []).map((id) => (inspOf(world, id) || {}).title || '').join(' ')}`.toLowerCase().includes(loreQuery.trim().toLowerCase()))).slice().sort((a, b) => a.category.localeCompare(b.category, 'zh-CN'))
  const loreView = h('div', { className: 'wl-lore-view' },
    h('div', { className: 'wl-lore-toolbar' },
      h('div', { className: 'wl-searchbox', style: { flex: '1 1 220px', minWidth: 180 } }, h(Icon, { name: 'search', size: 14 }), h('input', { value: loreQuery, placeholder: '搜设定标题、正文、区域、灵感…', onChange: (e) => setLoreQuery(e.target.value), 'aria-label': '检索世界设定' })),
      h('div', { className: 'wl-chip-row' },
        h(Chip, { color: '#3d9a8b', active: loreCat === 'all', onClick: () => setLoreCat('all') }, `全部 ${world.lore.length}`),
        loreCategories.map((c) => h(Chip, { key: c, color: loreMetaFor(c).color, active: loreCat === c, onClick: () => setLoreCat(c) }, `${c} ${world.lore.filter((l) => l.category === c).length}`)))),
    world.lore.length === 0
      ? h(EmptyState, { icon: 'layers', title: '还没有世界设定', desc: '把灵感沉淀成可以直接引用的规则、地理、势力、文化、历史，或一株只生长在某地的植物、一条只有特定条件才能通行的道路。开启「显示在地图上」后，它会以钉点出现在舞台边栏与地图里。', action: [h(Btn, { key: 'new', variant: 'primary', icon: 'plus', onClick: () => openModal('lore', {}) }, '写第一条设定'), h(Btn, { key: 'gen', icon: 'sparkles', onClick: () => openModal('ai', { mode: 'world' }) }, 'AI 起稿')] })
      : loreItems.length === 0
        ? h('div', { className: 'wl-inline-empty' }, '没有符合筛选的设定。试试清空搜索或切到「全部」类别。')
        : h('div', { className: 'wl-lore-grid' }, loreItems.map((l) => {
          const meta = loreMetaFor(l.category)
          return h('div', { key: l.id, id: `wl-lore-${l.id}`, className: cls('wl-lore-card', focusLoreId === l.id && 'is-focused') },
            h('div', { className: 'wl-row', style: { justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 } },
              h('h4', { className: 'wl-lore-card-title' }, l.title, h('span', { className: 'wl-lore-badge sm', style: { '--lore-color': meta.color } }, meta.short), h('span', { className: 'wl-chip', style: { '--chip-color': meta.color } }, h('span', { className: 'wl-chip-dot' }), l.category || '其他')),
              h('div', { className: 'wl-row', style: { gap: 2 } },
                l.mapVisible ? h('span', { className: 'wl-badge is-gold', title: '显示在地图上' }, '地图钉点') : null,
                h('button', { type: 'button', className: 'wl-row-act', title: '编辑设定', onClick: () => openModal('lore', { item: l }) }, h(Icon, { name: 'edit', size: 13 })))),
            h('p', { className: 'wl-lore-card-text' }, excerpt(l.content, 240)),
            h('div', { className: 'wl-lore-card-meta' },
              h('span', null, h(Icon, { name: 'map', size: 12 }), l.regionId ? regionLabel(world, l.regionId) : '未指定区域'),
              l.mapVisible ? h('span', null, h(Icon, { name: 'layers', size: 12 }), layerName(world, l.layerId || (l.regionId ? regionOf(world, l.regionId)?.layerId : ''))) : null,
              (l.linkedInspirationIds || []).length ? h('span', null, h(Icon, { name: 'link', size: 12 }), `${l.linkedInspirationIds.length} 条灵感`) : null,
              l.time && (l.time.from !== null || l.time.to !== null) ? h('span', null, h(Icon, { name: 'clock', size: 12 }), `${l.time.from ?? '—'}–${l.time.to ?? '—'} ${world.time.unit}`) : null),
            (l.linkedInspirationIds || []).length ? h('div', { className: 'wl-pick-list', style: { marginTop: 6 } }, l.linkedInspirationIds.slice(0, 6).map((id) => { const i = inspOf(world, id); return i ? h(Chip, { key: id, color: (T.types[i.type] || {}).color, onClick: () => openModal('inspiration', { item: i }) }, i.title) : null })) : null)
        })))

  /* ------------------------------ world events tab ------------------------------ */
  const worldEvents = sortEventsChronologically(world.events.filter((e) => !e.chapterId))
  const worldEventsView = h('div', { className: 'wl-events-view' },
    h('div', { className: 'wl-card' },
      h(SectionHead, { title: '世界事件', sub: '不属于任何章节的事件。它们同样会在世界时间轴上触发、由本地状态机按时间折叠，出现在地图与检索里；章节专属的事件请到那一章里编辑。', actions: h(Btn, { size: 'sm', variant: 'soft', icon: 'plus', onClick: () => openModal('event', { preset: { seriesId: null, chapterId: null, at: world.time.now ?? 0 } }) }, '添加世界事件') }),
      worldEvents.length === 0 ? h(InlineEmpty, null, '还没有独立于章节的世界事件。点「添加世界事件」创建一个：比如一场地震、一次政变、一条规则在某个时间点生效。') :
        h('div', { className: 'wl-col', style: { gap: 7 } }, worldEvents.map((e) => {
          const s = e.seriesId ? seriesOf(world, e.seriesId) : null
          const region = e.regionId ? regionOf(world, e.regionId) : null
          return h('div', { key: e.id, className: 'wl-event-row' },
            h('button', { type: 'button', className: 'wl-event-main', onClick: () => openModal('event', { item: e }) },
              h('span', { className: 'wl-event-time' }, `${formatTimeNumber(e.at, world.time.unit)}${e.end !== null && e.end !== undefined ? ` – ${formatTimeNumber(e.end, world.time.unit)}` : ''}`),
              h('span', { className: 'wl-event-copy' }, h('b', null, e.title), e.summary ? h('span', { className: 'wl-tiny wl-muted' }, excerpt(e.summary, 100)) : null, h('span', { className: 'wl-tiny wl-dim' }, [region ? regionLabel(world, e.regionId) : null, s ? `系列《${s.title}》` : null, (e.participantIds || []).length ? `${e.participantIds.length} 人参与` : null, (e.effects || []).length ? `${e.effects.length} 项状态变化` : null].filter(Boolean).join(' · ')))),
            h('button', { type: 'button', className: 'wl-row-act', title: '编辑事件', onClick: () => openModal('event', { item: e }) }, h(Icon, { name: 'edit', size: 13 })))
        }))),
    worldEvents.length ? h('p', { className: 'wl-tiny wl-dim', style: { margin: 0 } }, '提示：在事件编辑器里，可以把事件挂到某个系列的某章名下，或改回「世界事件」；章节事件在对应章节的编辑区里列出。') : null)

  const timelineView = h('div', { className: 'wl-nle' },
    h('div', { className: 'wl-nle-head' },
      h('div', { className: 'wl-nle-head-copy' },
        h('div', { className: 'wl-nle-title' }, h(Icon, { name: 'clock', size: 16 }), '事件时间线', h('span', { className: 'wl-badge' }, `${(world.events || []).length} 件`)),
        h('div', { className: 'wl-nle-note' }, '剪贴板式编年时间线：长跨度按年分桶（如 20 年、28 年），同一年里发生的事按「事件 1、2、3…」排列，拖拽卡片就能改变先后。事件顺序＝事件实际发生的时间先后；章节 order 是故事叙述顺序，两者完全独立——故事可以倒叙、插叙、回忆，不需要改这里的顺序。跨年份的事件不能互相拖拽（年份本身就是编年顺序）；拖动只改同一年内的编年顺序，Ctrl+Z 可撤回。')),
      h(Btn, { size: 'sm', variant: 'primary', icon: 'plus', onClick: () => openModal('event', { preset: { seriesId: null, chapterId: null, at: world.time.now ?? 0 } }) }, '添加事件')),
    (world.events || []).length === 0
      ? h('div', { className: 'wl-nle-empty' }, '还没有事件。点击「添加事件」，把同一年内发生的几件事依次建出来，然后在这里拖动排序。')
      : allEventBuckets.map((group) => h('div', { key: group.bucket, className: 'wl-nle-yearblock' }, renderNleRow(group, { showChapter: true }))),
    h('div', { className: 'wl-tiny wl-dim', style: { lineHeight: 1.6, maxWidth: 860 } }, '提示：章节编辑器下方也会显示本章的事件时间线；舞台时间轴的「按事件」模式同样支持拖动。三处都写同一份事件序号（seq），所以一处调整，处处一致。'))

  /* ------------------------------ page shell ------------------------------ */
  const headActions = subTab === 'chapters'
    ? [h(Btn,{key:'nav',size:'sm',onClick:()=>{Drawer(false);Nav(!showNav)}},showNav?'收起目录':'章节目录'),h(Btn, { key: 'sty', size: 'sm', icon: 'book', onClick: () => openModal('styles', {}) }, '文风参考'), h(Btn, { key: 'ns', size: 'sm', icon: 'plus', onClick: () => openModal('series', {}) }, '新建系列'), h(Btn, { key: 'nc', size: 'sm', variant: 'primary', icon: 'plus', onClick: () => { if (!selectedSeries) { toast('先新建一个系列。', 'error'); openModal('series', {}); return } requestCreateChapter(selectedSeriesId) } }, '新建章节')]
    : subTab === 'lore'
      ? [h(Btn, { key: 'ai', size: 'sm', icon: 'sparkles', onClick: () => openModal('ai', { mode: 'world' }) }, 'AI 起稿'), h(Btn, { key: 'sty', size: 'sm', icon: 'book', onClick: () => openModal('styles', {}) }, '文风参考'), h(Btn, { key: 'nl', size: 'sm', variant: 'primary', icon: 'plus', onClick: () => openModal('lore', {}) }, '写设定')]
      : subTab === 'timeline'
        ? [h(Btn, { key: 'ne', size: 'sm', variant: 'primary', icon: 'plus', onClick: () => openModal('event', { preset: { seriesId: null, chapterId: null, at: world.time.now ?? 0 } }) }, '添加事件')]
        : [h(Btn, { key: 'ne', size: 'sm', variant: 'primary', icon: 'plus', onClick: () => openModal('event', { preset: { seriesId: null, chapterId: null, at: world.time.now ?? 0 } }) }, '添加世界事件')]
  return h('div', { className: cls('wl-page','wl-workshop-page',subTab === 'chapters' && 'ink-workshop-shell',subTab === 'chapters' && ink.focused && 'ink-workshop-focus') },
    settings&&h(Modal,{title:'阅读与排版',size:'sm',onClose:()=>Settings(false)},
      h('div',{className:'wl-col'},...[[ 'line','行距',1.4,2.6,0.05],['measure','正文最大宽度',480,1120,20],['rail','助手宽度',290,490,10],['nav','目录宽度',190,370,10]].map(([key,title,min,max,step])=>h('label',{key},title+' · '+format[key],h('input',{style:{width:'100%'},type:'range',min,max,step,value:format[key],onChange:e=>tune(key,e.target.value)}))),
      h('small',null,'窄窗口自动收纳侧栏，保留正文空间。'),h(Btn,{onClick:()=>{const v={line:1.95,measure:780,rail:345,nav:240};Format(v);savePrefs({loomFormat:v})}},'恢复默认'))),
    subTab === 'chapters' ? h('style',null,LOOM_WRITING_STYLE+'\n'+LOOM_WORKSHOP_PAPER_CSS) : null,
    h('div',{className:subTab==='chapters'?'ink-workshop-top':undefined},
    h('div', { className: 'wl-page-head' },
      h('div', null,
        h('h2', { className: 'wl-page-title' }, h(Icon, { name: 'book', size: 20 }), '故事工坊'),
        subTab === 'chapters' ? null : h('p', { className: 'wl-page-sub' }, '系列是叙事线；章节是独立文稿。事件编年和读者看到的章序彼此独立。')),
      h('div', { className: 'wl-page-actions' }, headActions)),
    h('div', { className: 'wl-workshop-toolbar' },
      h(Tabs, { value: subTab, onChange: changeSubTab, tabs: [
        { id: 'chapters', label: '章节写作', icon: 'book', count: world.chapters.length },
        { id: 'timeline', label: '事件时间线', icon: 'clock', count: (world.events || []).length },
        { id: 'lore', label: '世界设定', icon: 'layers', count: world.lore.length },
        { id: 'events', label: '世界事件', icon: 'clock', count: worldEvents.length },
      ] }))),
    subTab === 'chapters'
      ? h('div', { className:cls('wl-workshop-layout','loom-desk',(!showNav||ink.focused)&&'no-nav',narrow&&'narrow',drawer&&'drawer'),style:{'--measure':format.measure+'px','--rail':format.rail+'px','--nav':format.nav+'px'},ref:inkLayoutRef }, ink.focused||!showNav ? null : nav,
        h('div', { className: 'wl-workshop-main' },
          selectedChapter && chDraft ? chapterEditor : (selectedSeries ? seriesOverview : h(EmptyState, { icon: 'book', title: '故事工坊从这里开始', desc: '新建一个系列，然后在系列里写第一章。一个系列可以只有一章，也可以有几百章；多 POV 交叉叙事可以拆成不同系列。', action: [h(Btn, { key: 's', variant: 'primary', icon: 'plus', onClick: () => openModal('series', {}) }, '新建系列'), h(Btn, { key: 'a', icon: 'sparkles', onClick: () => openModal('ai', { mode: 'story' }) }, 'AI 起稿')] }))))
      : subTab === 'lore' ? loreView : subTab === 'timeline' ? timelineView : worldEventsView,
    coverOpen ? h(InkWorkshopCoverDialog,{world,app,close:()=>setCoverOpen(false)}) : null,
    choice ? h(ChoiceModal, { title: choice.title, message: choice.message, options: choice.options, onClose: () => setChoice(null) }) : null
  )
}

/* ------------------------------ series modal ------------------------------ */

function SeriesModal({ item, onClose }) {
  const { world, applyResult, toast, confirm, openInWorkshop } = useApp()
  const existing = item && item.id
  const [draft, setDraft] = useState(() => {
    const base = item || { title: '', kind: 'main', povCharacterId: null, description: '', color: '#3b6ea5', order: world.series.length, affectsWorld: false, timeline: { unit: world.time.unit || '年', gap: 1, start: 0, note: '' } }
    return { id: base.id, title: base.title || '', kind: base.kind || 'main', povCharacterId: base.povCharacterId || '', description: base.description || '', color: base.color || '#3b6ea5', order: base.order ?? world.series.length, affectsWorld: !!base.affectsWorld, styleRefId: base.styleRefId || '', unit: (base.timeline && base.timeline.unit) || world.time.unit || '年', gap: (base.timeline && base.timeline.gap) ?? 1, start: (base.timeline && base.timeline.start) ?? 0, note: (base.timeline && base.timeline.note) || '' }
  })
  const dirty = useDirtyBaseline(draft)
  const [saving, setSaving] = useState(false)
  const set = (k, v) => setDraft((d) => ({ ...d, [k]: v }))
  const save = async () => {
    if (!draft.title.trim()) { toast('给这个系列起个名字。', 'error'); return }
    setSaving(true)
    try {
      const res = await api('series.save', { worldId: world.id, item: {
        ...(draft.id ? { id: draft.id } : {}), title: draft.title.trim(), kind: draft.kind, povCharacterId: draft.povCharacterId || null, description: draft.description,
        color: draft.color, order: Number(draft.order) || 0, affectsWorld: !!draft.affectsWorld,
        styleRefId: draft.styleRefId || null,
        timeline: { unit: draft.unit.trim() || world.time.unit || '年', gap: Number(draft.gap) || 1, start: Number(draft.start) || 0, note: draft.note },
      } })
      applyResult(res); onClose(); toast(existing ? '系列设置已更新' : `系列「${draft.title.trim()}」已创建；点「写第一章」或「+」开始写正文`, 'success')
      if (!existing && openInWorkshop) openInWorkshop('series', res.item.id)
    } catch (err) { toast(err.message, 'error'); setSaving(false) }
  }
  const remove = () => confirm({
    title: `删除系列「${draft.title || '未命名'}」及其章节？`, message: '这个系列下的所有章节、章节专属事件都会一起删除；关联灵感、地图区域与设定不会被删除。可以用 Ctrl+Z 撤回。', danger: true, confirmLabel: '删除系列与章节',
    onConfirm: async () => { try { const res = await api('series.delete', { worldId: world.id, id: draft.id }); applyResult(res); onClose(); toast('系列已删除', 'success') } catch (err) { toast(err.message, 'error') } },
  })
  return h(Modal, {
    title: existing ? '编辑系列' : '新建系列', subtitle: '系列是一条叙事线：可以只有一章，也可以有几百章；不同角色的 POV、不同时间地点跳跃的故事，可以拆成不同系列。每个系列有自己独立的故事时间轴单位。', icon: 'book', size: 'lg', onClose, dirty,
    footer: [
      existing ? h(Btn, { key: 'del', variant: 'danger', icon: 'trash', onClick: remove, disabled: saving }, '删除系列') : null,
      h('span', { key: 'n', className: 'wl-foot-note' }, existing ? '删除系列会连带删除它的章节与章节事件。' : '创建后可以直接在工坊里写第一章。'),
      h(Btn, { key: 'c', variant: 'ghost', onClick: onClose, disabled: saving }, '取消'),
      h(Btn, { key: 's', variant: 'primary', icon: 'check', onClick: save, disabled: saving }, saving ? '保存中…' : (existing ? '保存系列' : '创建系列')),
    ],
  },
    h('div', { className: 'wl-form-grid' },
      h(Field, { label: '系列名称', required: true, className: 'wl-span-2' }, h('input', { className: 'wl-input', value: draft.title, placeholder: '如：盐潮纪 / 冰与火之歌 · 丹妮线 / 无灯之夜（单章系列）', onChange: (e) => set('title', e.target.value) })),
      h(Field, { label: '叙事类型' }, h('select', { className: 'wl-select', value: draft.kind, onChange: (e) => set('kind', e.target.value) }, T.seriesKindList.map((k) => h('option', { key: k, value: k, label: T.seriesKinds[k].label })))),
      h(Field, { label: '主 POV 角色（章节可覆盖）' }, h('select', { className: 'wl-select', value: draft.povCharacterId, onChange: (e) => set('povCharacterId', e.target.value) }, h('option', { value: '', label: '不指定（多视角或群像）' }), world.characters.map((c) => h('option', { key: c.id, value: c.id, label: c.name })))),
      h(Field, { label: '系列简介 / 这条叙事线的钩子', className: 'wl-span-2' }, h('textarea', { className: 'wl-textarea wl-textarea-sm', rows: 2, value: draft.description, placeholder: '这一系列跟谁走、横跨多长时间、与其他系列怎么交叉？', onChange: (e) => set('description', e.target.value) })),
      h(Field, { label: '文风参考（只作写法指导，不是正典）', hint: '在页头「文风参考」里粘贴片段并提取指纹；选中后，AI 写故事、续写和审稿修订都会参考它的写法，但不会把它当世界事实，也不会照抄原句。' }, h('select', { className: 'wl-select', value: draft.styleRefId || '', onChange: (e) => set('styleRefId', e.target.value) }, h('option', { value: '', label: '不使用文风参考' }), (world.styleRefs || []).map((r) => h('option', { key: r.id, value: r.id, label: r.name })))),
      h('div', { className: 'wl-span-2' }, h(Toggle, { checked: !!draft.affectsWorld, onChange: (v) => set('affectsWorld', v), label: '影响世界（同时属于故事世界）', hint: '开启后整个系列会进入「故事 / 故事世界」分流页的世界史列表。注意：不开这个开关，章节里的事件依然会推动角色与区域状态；这个开关只决定是否提升为世界史。' })),
      h('div', { className: 'wl-span-2 wl-form-section' },
        h('div', { className: 'wl-form-section-title' }, '独立的故事时间轴（不是世界纪年）'),
        h('p', { className: 'wl-small wl-muted', style: { margin: '0 0 10px', lineHeight: 1.6 } }, '每个系列可自定单位（天 / 年 / 月 / 自定义）。章节坐标不填就是模糊顺延；可以写区间、回溯（回忆）或标注不可靠叙述。世界事件仍用世界时间轴；地图里可用章节的「世界纪年锚点」把两套时间对上。'),
        h('div', { className: 'wl-form-grid cols-4' },
          h(Field, { label: '时间单位' }, h('input', { className: 'wl-input', value: draft.unit, placeholder: '年 / 天 / 月 / 潮历…', onChange: (e) => set('unit', e.target.value) })),
          h(Field, { label: '模糊顺延间隔' }, h('input', { className: 'wl-input', type: 'number', step: 'any', value: draft.gap, onChange: (e) => set('gap', e.target.value) })),
          h(Field, { label: '起始坐标' }, h('input', { className: 'wl-input', type: 'number', step: 'any', value: draft.start, onChange: (e) => set('start', e.target.value) })),
          h(Field, { label: '主色' }, h('input', { type: 'color', value: /^#[0-9a-fA-F]{6}$/.test(draft.color) ? draft.color : '#3b6ea5', onChange: (e) => set('color', e.target.value), style: { width: 38, height: 32, padding: 0, border: '1px solid var(--wl-border)', borderRadius: 8, background: 'transparent', cursor: 'pointer' } }))),
        h(Field, { label: '时间轴说明（可选）' }, h('input', { className: 'wl-input', value: draft.note, placeholder: '例如：以盐潮历纪年；回忆章的时间坐标可以早于上一章。', onChange: (e) => set('note', e.target.value) }))),
    )
  )
}

/* ------------------------------ lore modal ------------------------------ */

function LoreModal({ item, preset, onClose }) {
  const { world, applyResult, toast, confirm } = useApp()
  const existing = item && item.id
  const [draft, setDraft] = useState(() => ({
    id: existing ? item.id : undefined, title: (item && item.title) || '', category: (item && item.category) || (preset && preset.category) || '规则', content: (item && item.content) || '',
    regionId: item ? (item.regionId || null) : ((preset && preset.regionId) || null),
    layerId: item ? (item.layerId || '') : ((preset && preset.layerId) || ''),
    mapVisible: item ? !!item.mapVisible : (preset && preset.mapVisible !== undefined ? !!preset.mapVisible : false),
    linkedInspirationIds: [...((item && item.linkedInspirationIds) || [])],
    icon: (item && item.icon) || '',
    time: { from: item && item.time ? item.time.from : null, to: item && item.time ? item.time.to : null },
  }))
  const dirty = useDirtyBaseline(draft)
  const [saving, setSaving] = useState(false)
  const set = (k, v) => setDraft((d) => ({ ...d, [k]: v }))
  const inspOptions = world.inspirations.map((i) => ({ id: i.id, label: i.title, color: (T.types[i.type] || {}).color, badge: i.type, keywords: [i.type, i.text, ...(i.tags || [])] }))
  const save = async () => {
    if (!draft.title.trim() && !draft.content.trim()) { toast('设定至少需要一个标题或一段正文。', 'error'); return }
    if (draft.mapVisible && !draft.regionId) { toast('要钉在地图上，请选一个归属区域（或先关掉「显示在地图上」）。', 'error'); return }
    setSaving(true)
    try {
      const res = await api('lore.save', { worldId: world.id, item: { ...draft, mapVisible: !!draft.mapVisible, layerId: draft.layerId || '', time: { from: parseNumField(draft.time.from), to: parseNumField(draft.time.to) } } })
      applyResult(res); onClose(); toast(existing ? '设定已更新' : '新设定已入库', 'success')
    } catch (err) { toast(err.message, 'error'); setSaving(false) }
  }
  const remove = () => confirm({ title: `删除设定「${draft.title || '未命名设定'}」？`, message: '这条设定会从世界设定中移除，关联灵感不受影响；可以用 Ctrl+Z 撤回。', danger: true, confirmLabel: '删除设定', onConfirm: async () => { try { const res = await api('lore.delete', { worldId: world.id, id: draft.id }); applyResult(res); onClose(); toast('设定已删除', 'success') } catch (err) { toast(err.message, 'error') } } })
  return h(Modal, {
    title: existing ? '编辑世界设定' : '新建世界设定', subtitle: '设定是世界的常驻事实：规则、地理、势力、文化、历史，或只生长在某地的植物、只生活在某片海的动物、只在特定条件下生效的规则。开启「显示在地图上」后，它会成为舞台边栏与地图上的钉点。', icon: 'layers', size: 'lg', onClose, dirty,
    footer: [
      existing ? h(Btn, { key: 'del', variant: 'danger', icon: 'trash', onClick: remove, disabled: saving }, '删除') : null,
      h('span', { key: 'grow', className: 'wl-foot-note' }, '地图钉点会同步出现在「舞台」的地图与边栏世界设定分组里。'),
      h(Btn, { key: 'cancel', variant: 'ghost', onClick: onClose, disabled: saving }, '取消'),
      h(Btn, { key: 'save', variant: 'primary', icon: 'check', onClick: save, disabled: saving }, saving ? '保存中…' : (existing ? '保存修改' : '创建设定')),
    ],
  },
    h('div', { className: 'wl-form-grid' },
      h(Field, { label: '设定标题', className: 'wl-span-2' }, h('input', { className: 'wl-input', value: draft.title, placeholder: '如：潮汐契约 / 灯芯苔 / 守灯人 / 灯塔地宫入口', onChange: (e) => set('title', e.target.value) })),
      h(Field, { label: '类别', hint: '从已有类别里选，或直接输入新类目（例如：矿物 / 宗教 / 服饰）；保存后新类目会自动出现在筛选里，并按关键词自动关联图标（也可以下面手动选图标）。' }, h('input', { className: 'wl-input', list: 'wl-lore-category-options', value: draft.category, placeholder: '选择或输入类别', onChange: (e) => set('category', e.target.value) }), h('datalist', { id: 'wl-lore-category-options' }, loreCategoriesFor(world).map((c) => h('option', { key: c, value: c })))),
      h(Field, { label: '设定图标', hint: '不选则按类别自动关联（植物/动物/势力/规则…）；钉在地图上时，图标会替代原来的单字方块。' }, h(IconPickerField, { world, value: draft.icon || '', onChange: (v) => set('icon', v), autoId: autoIconFor(world, 'lore', { category: draft.category, name: draft.title }), groups: ['lore', 'content', 'world'] })),
      h(Field, { label: '归属区域', hint: '钉在地图上的设定必须指定区域；规则/总纲可以留空。' }, h('select', { className: 'wl-select', value: draft.regionId || '', onChange: (e) => set('regionId', e.target.value || null) }, h('option', { value: '', label: '不限定区域' }), world.regions.map((r) => h('option', { key: r.id, value: r.id, label: `${r.name}${r.layerId && r.layerId !== T.defaultLayerId ? `（${layerName(world, r.layerId)}）` : ''}` })))),
      h(Field, { label: '所在空间层级（可选）', hint: '不选则跟随归属区域的层级。' }, h('select', { className: 'wl-select', value: draft.layerId || '', onChange: (e) => set('layerId', e.target.value) }, h('option', { value: '', label: '跟随区域 / 地表' }), world.layers.map((l) => h('option', { key: l.id, value: l.id, label: l.name })))),
      h('div', { className: 'wl-span-2' }, h(Toggle, { checked: !!draft.mapVisible, onChange: (v) => set('mapVisible', v), label: '显示在地图上（世界设定钉点）', hint: '适合植物、动物、只在某地生效的规则、势力、文化、地理等。会在舞台边栏的「世界设定钉点」里按类别列出，点击可选中、编辑或删除。' })),
      h(Field, { label: '起始时间（可选）' }, h('input', { className: 'wl-input', type: 'number', value: draft.time.from ?? '', placeholder: '一直存在', onChange: (e) => set('time', { ...draft.time, from: parseNumField(e.target.value) }) })),
      h(Field, { label: '结束时间（可选）' }, h('input', { className: 'wl-input', type: 'number', value: draft.time.to ?? '', placeholder: '至今', onChange: (e) => set('time', { ...draft.time, to: parseNumField(e.target.value) }) })),
      h(Field, { label: '设定正文', className: 'wl-span-2' }, h('textarea', { className: 'wl-textarea', rows: 7, value: draft.content, placeholder: '写清这条设定是什么、如何运转、代价是什么、有什么例外。例如：灯芯苔只长在灯塔背光面与地宫石壁，离开石壁三天就会枯死。', onChange: (e) => set('content', e.target.value) })),
      h(Field, { label: '支撑它的灵感', className: 'wl-span-2' }, h(CheckList, { options: inspOptions, value: draft.linkedInspirationIds, onChange: (v) => set('linkedInspirationIds', v), height: 150, emptyText: '灵感库还是空的' })))
  )
}

/* -------------------------------- event modal ------------------------------ */

function blankEffect(type = 'move') {
  return { type, characterId: '', regionId: '', status: 'dead', from: '', to: '', kind: 'ally', label: '', control: '', note: '' }
}

function EffectRow({ effect, idx, onChange, onRemove }) {
  const { world } = useApp()
  const e = effect
  const set = (k, v) => onChange({ ...e, [k]: v })
  const charOpts = world.characters.map((c) => h('option', { key: c.id, value: c.id, label: c.name }))
  const regionOpts = world.regions.map((r) => h('option', { key: r.id, value: r.id, label: r.name }))
  const charSel = (value, key, label) => h('select', { key: label, className: 'wl-select', value, 'aria-label': label, onChange: (ev) => set(key, ev.target.value) }, h('option', { value: '', label }), charOpts)
  const regionSel = (value, key, label) => h('select', { key: label, className: 'wl-select', value, 'aria-label': label, onChange: (ev) => set(key, ev.target.value) }, h('option', { value: '', label }), regionOpts)
  return h('div', { className: 'wl-row', style: { alignItems: 'flex-start', gap: 6, border: '1px solid var(--wl-border)', borderRadius: 9, padding: '7px 8px', background: 'var(--wl-surface2)' } },
    h('div', { className: 'wl-grow', style: { display: 'grid', gridTemplateColumns: '128px repeat(2, minmax(0,1fr))', gap: 6 } },
      h('select', { className: 'wl-select', value: e.type, 'aria-label': '状态变化类型', onChange: (ev) => onChange(blankEffect(ev.target.value)) }, Object.entries(T.effectTypes).map(([k, v]) => h('option', { key: k, value: k, label: v }))),
      e.type === 'move' ? [charSel(e.characterId, 'characterId', '谁移动'), regionSel(e.regionId, 'regionId', '移到哪里')] : null,
      e.type === 'life' ? [charSel(e.characterId, 'characterId', '角色'), h('select', { key: 'life-status', className: 'wl-select', value: e.status, 'aria-label': '生死状态', onChange: (ev) => set('status', ev.target.value) }, T.lifeList.map((k) => h('option', { key: k, value: k, label: T.life[k] })))] : null,
      e.type === 'relation' ? [charSel(e.from, 'from', '角色 A'), charSel(e.to, 'to', '角色 B'), h('select', { key: 'rel-kind', className: 'wl-select', value: e.kind, style: { gridColumn: 'span 1' }, 'aria-label': '关系类型', onChange: (ev) => set('kind', ev.target.value) }, T.relationList.map((k) => h('option', { key: k, value: k, label: T.relationKinds[k].label }))), h('input', { key: 'rel-label', className: 'wl-input', placeholder: '关系说明，如：互相责怪', value: e.label, style: { gridColumn: 'span 2' }, onChange: (ev) => set('label', ev.target.value) })] : null,
      e.type === 'relationRemove' ? [charSel(e.from, 'from', '角色 A'), charSel(e.to, 'to', '角色 B')] : null,
      e.type === 'region' ? [regionSel(e.regionId, 'regionId', '区域'), h('input', { key: 'region-control', className: 'wl-input', placeholder: '状态短语，如：灯火管制', value: e.control, onChange: (ev) => set('control', ev.target.value) }), h('input', { key: 'region-note', className: 'wl-input', placeholder: '补充说明（可选）', value: e.note, style: { gridColumn: '1 / -1' }, onChange: (ev) => set('note', ev.target.value) })] : null,
      e.type === 'tag' ? [charSel(e.characterId, 'characterId', '角色'), h('input', { key: 'tag-add', className: 'wl-input', placeholder: '添加标签，用逗号分隔', value: (e.add || []).join('，'), onChange: (ev) => set('add', ev.target.value.split(/[,，]/).map((x) => x.trim()).filter(Boolean)) }), h('input', { key: 'tag-remove', className: 'wl-input', placeholder: '移除标签，用逗号分隔', value: (e.remove || []).join('，'), style: { gridColumn: '1 / -1' }, onChange: (ev) => set('remove', ev.target.value.split(/[,，]/).map((x) => x.trim()).filter(Boolean)) })] : null),
    h(IconBtn, { icon: 'trash', label: '移除这项状态变化', onClick: onRemove }))
}

function EventModal({ item, preset, onClose }) {
  const { world, applyResult, toast, confirm } = useApp()
  const existing = item && item.id
  const [draft, setDraft] = useState(() => {
    const base = item || { seriesId: (preset && preset.seriesId) || null, chapterId: (preset && preset.chapterId) || null, title: '', at: (preset && preset.at) ?? world.time.now ?? 0, end: null, regionId: (preset && preset.regionId) || null, participantIds: [], summary: '', effects: [] }
    return { id: existing ? base.id : undefined, seriesId: base.seriesId || null, chapterId: base.chapterId || null, title: base.title || '', at: base.at ?? 0, end: base.end ?? null, regionId: base.regionId || null, participantIds: [...(base.participantIds || [])], summary: base.summary || '', icon: base.icon || '', effects: (base.effects || []).map((e) => ({ ...blankEffect(e.type), ...e })) }
  })
  const dirty = useDirtyBaseline(draft)
  const [saving, setSaving] = useState(false)
  const set = (k, v) => setDraft((d) => ({ ...d, [k]: v }))
  const charOptions = world.characters.map((c) => ({ id: c.id, label: c.name, desc: `${c.title || ''} ${c.faction || ''}`, badge: c.title || '' }))
  const chapterOptions = world.chapters.filter((c) => !draft.seriesId || c.seriesId === draft.seriesId).sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0))
  const setChapter = (chapterId) => { const ch = chapterOf(world, chapterId); setDraft((d) => ({ ...d, chapterId: chapterId || null, seriesId: ch ? ch.seriesId : (d.chapterId ? d.seriesId : d.seriesId) })) }
  const addEffect = () => setDraft((d) => ({ ...d, effects: [...d.effects, blankEffect('move')] }))
  const updateEffect = (i, ef) => setDraft((d) => ({ ...d, effects: d.effects.map((x, ix) => (ix === i ? ef : x)) }))
  const removeEffect = (i) => setDraft((d) => ({ ...d, effects: d.effects.filter((_, ix) => ix !== i) }))
  const validEffect = (e) => {
    if (e.type === 'move') return !!(e.characterId && e.regionId)
    if (e.type === 'life') return !!(e.characterId && T.life[e.status])
    if (e.type === 'relation') return !!(e.from && e.to && e.from !== e.to)
    if (e.type === 'relationRemove') return !!(e.from && e.to)
    if (e.type === 'region') return !!(e.regionId && ((e.control || '').trim() || (e.note || '').trim()))
    if (e.type === 'tag') return !!(e.characterId && ((e.add || []).length || (e.remove || []).length))
    return false
  }
  const save = async () => {
    if (!draft.title.trim()) { toast('事件需要一个标题。', 'error'); return }
    const effects = draft.effects.filter(validEffect)
    if (effects.length !== draft.effects.length) toast('有未填完的状态变化被忽略了（缺少角色/区域/内容）。', 'info')
    setSaving(true)
    try {
      const res = await api('event.save', { worldId: world.id, item: {
        ...(existing ? { id: draft.id } : {}), seriesId: draft.seriesId || null, chapterId: draft.chapterId || null, title: draft.title.trim(), at: Number(draft.at) || 0,
        end: draft.end === '' || draft.end === null || draft.end === undefined ? null : Number(draft.end), regionId: draft.regionId || null, participantIds: draft.participantIds,
        summary: draft.summary, icon: draft.icon || '', effects,
      } })
      applyResult(res); onClose(); toast(existing ? '事件已更新，状态机已重算' : '事件已添加，时间轴与角色状态已刷新', 'success')
    } catch (err) { toast(err.message, 'error'); setSaving(false) }
  }
  const remove = () => confirm({ title: `删除事件「${draft.title || '未命名事件'}」？`, message: '删除后时间轴与角色状态会立即重算。', danger: true, confirmLabel: '删除事件', onConfirm: async () => { try { const res = await api('event.delete', { worldId: world.id, id: draft.id }); applyResult(res); onClose(); toast('事件已删除', 'success') } catch (err) { toast(err.message, 'error') } } })
  return h(Modal, {
    title: existing ? '编辑事件' : '添加事件 / 状态变化', subtitle: '事件在「世界时间轴」的 at 触发，由本地状态机按时间顺序折叠；它可以属于某个系列/章节，也可以是世界事件。章节自己的故事时间（冬天、三天三夜…）在章节编辑器里维护。', icon: 'clock', size: 'lg', onClose, dirty,
    footer: [
      existing ? h(Btn, { key: 'del', variant: 'danger', icon: 'trash', onClick: remove, disabled: saving }, '删除') : null,
      h('span', { key: 'grow', className: 'wl-foot-note' }, '本地状态机计算，不消耗 token。保存后可在时间轴上拖动查看变化。'),
      h(Btn, { key: 'cancel', variant: 'ghost', onClick: onClose, disabled: saving }, '取消'),
      h(Btn, { key: 'save', variant: 'primary', icon: 'check', onClick: save, disabled: saving }, saving ? '保存中…' : (existing ? '保存修改' : '添加事件')),
    ],
  },
    h('div', { className: 'wl-form-grid' },
      h(Field, { label: '事件标题', required: true, className: 'wl-span-2' }, h('input', { className: 'wl-input', value: draft.title, placeholder: '如：沉灯事故：阿蘅坠入潮眼', onChange: (e) => set('title', e.target.value) })),
      h(Field, { label: '所属系列（可选）', hint: '只决定章节下拉里出现哪些章节；不选章节时，它就是世界事件。' }, h('select', { className: 'wl-select', value: draft.seriesId || '', onChange: (e) => { const sid = e.target.value || null; setDraft((d) => ({ ...d, seriesId: sid, chapterId: d.chapterId && chapterOf(world, d.chapterId) && chapterOf(world, d.chapterId).seriesId !== sid ? null : d.chapterId })) } }, h('option', { value: '', label: '不限定' }), world.series.map((s) => h('option', { key: s.id, value: s.id, label: `《${s.title}》` })))),
      h(Field, { label: '所属章节（可选）', hint: '不选则作为世界事件（或系列级事件）；选了就只在该章的事件列表里出现。' }, h('select', { className: 'wl-select', value: draft.chapterId || '', onChange: (e) => setChapter(e.target.value || null) }, h('option', { value: '', label: '不属于任何章节（世界事件）' }), chapterOptions.map((c) => h('option', { key: c.id, value: c.id, label: `第 ${(Number(c.order) || 0) + 1} 章 · ${c.title}` })))),
      h(Field, { label: '发生地点' }, h('select', { className: 'wl-select', value: draft.regionId || '', onChange: (e) => set('regionId', e.target.value || null) }, h('option', { value: '', label: '不指定地点' }), world.regions.map((r) => h('option', { key: r.id, value: r.id, label: `${r.name}${r.layerId && r.layerId !== T.defaultLayerId ? `（${layerName(world, r.layerId)}）` : ''}` })))),
      h(Field, { label: '发生年份（整数）', hint: `世界时间轴：${world.time.min}–${world.time.max} ${world.time.unit}。长跨度按年记；同一年内的先后顺序由事件序列决定，不写小数年份。新增事件默认排在本年事件末尾，可在「事件时间线」拖动调整。` }, h('input', { className: 'wl-input', type: 'number', step: '1', value: draft.at, onChange: (e) => set('at', e.target.value) })),
      h(Field, { label: '结束年份（可选）', hint: '仅用于「正在发生」的跨越年份标记；事件的状态变化仍只在事件序列到达它时触发。' }, h('input', { className: 'wl-input', type: 'number', step: '1', value: draft.end ?? '', placeholder: '不填 = 瞬时事件', onChange: (e) => set('end', parseNumField(e.target.value)) })),
      h(Field, { label: '事件概要', className: 'wl-span-2' }, h('textarea', { className: 'wl-textarea wl-textarea-sm', rows: 2, value: draft.summary, placeholder: '发生了什么？一句话即可。', onChange: (e) => set('summary', e.target.value) })),
      h(Field, { label: '事件图标', hint: '可选；自动默认按事件使用统一的像素图标。会显示在事件卡片/时间线上。' }, h(IconPickerField, { world, value: draft.icon || '', onChange: (v) => set('icon', v), autoId: autoIconFor(world, 'event', { title: draft.title, icon: '' }), groups: ['event', 'content', 'world'] })),
      h(Field, { label: '参与者', className: 'wl-span-2' }, h(CheckList, { options: charOptions, value: draft.participantIds, onChange: (v) => set('participantIds', v), height: 130, emptyText: '还没有角色' }))),
    h('div', { className: 'wl-form-section' },
      h(SectionHead, { title: '状态变化', sub: '每一条效果都会在该事件发生时作用于角色或区域；在这里定义「谁移动、谁生死、谁和谁的关系变了、哪片区域进入什么状态」。', actions: h(Btn, { size: 'sm', icon: 'plus', onClick: addEffect }, '添加一条状态变化') }),
      draft.effects.length === 0 ? h('div', { className: 'wl-inline-empty' }, '没有状态变化的事件只会在时间轴上标记为一个节点。') :
        h('div', { className: 'wl-col', style: { gap: 7 } }, draft.effects.map((ef, i) => h(EffectRow, { key: i, effect: ef, idx: i, onChange: (x) => updateEffect(i, x), onRemove: () => removeEffect(i) }))))
  )
}

/* ------------------------------ character modal ----------------------------- */

function CharacterModal({ item, onClose }) {
  const { world, applyResult, toast, confirm } = useApp()
  const existing = item && item.id
  const [draft, setDraft] = useState(() => ({
    id: existing ? item.id : undefined, name: (item && item.name) || '', alias: (item && item.alias) || '', title: (item && item.title) || '',
    faction: (item && item.faction) || '', alignment: (item && item.alignment) || '绝对中立', regionId: item ? (item.regionId || null) : null,
    birth: item && item.birth !== null && item.birth !== undefined ? item.birth : '', lifeStatus: (item && item.lifeStatus) || 'alive',
    tags: [...((item && item.tags) || [])], notes: (item && item.notes) || '', linkedInspirationIds: [...((item && item.linkedInspirationIds) || [])],
    accessory: (item && item.accessory) || '',
  }))
  const dirty = useDirtyBaseline(draft)
  const [saving, setSaving] = useState(false)
  const set = (k, v) => setDraft((d) => ({ ...d, [k]: v }))
  const inspOptions = world.inspirations.map((i) => ({ id: i.id, label: i.title, color: (T.types[i.type] || {}).color, badge: i.type, keywords: [i.type, i.text, ...(i.tags || [])] }))
  const save = async () => {
    if (!draft.name.trim()) { toast('角色需要一个名字。', 'error'); return }
    setSaving(true)
    try { const res = await api('character.save', { worldId: world.id, item: { ...draft, birth: parseNumField(draft.birth) } }); applyResult(res); onClose(); toast(existing ? '角色已更新，时间轴状态已刷新' : '新角色已加入世界', 'success') } catch (err) { toast(err.message, 'error'); setSaving(false) }
  }
  const remove = () => confirm({ title: `删除角色「${draft.name || '未命名'}」？`, message: '相关的关系、章节登场、事件参与者以及指向他/她的状态变化都会被清理；可以用 Ctrl+Z 撤回。', danger: true, confirmLabel: '删除角色', onConfirm: async () => { try { const res = await api('character.delete', { worldId: world.id, id: draft.id }); applyResult(res); onClose(); toast('角色已删除', 'success') } catch (err) { toast(err.message, 'error') } } })
  return h(Modal, {
    title: existing ? '编辑角色' : '新建角色', subtitle: '这里填的是初始状态（世界第 0 帧）；之后的生死、迁移、标签变化由事件在世界时间轴上推动。章节里的 POV 只是叙事视角，不会改变角色状态。', icon: 'people', size: 'lg', onClose, dirty,
    footer: [
      existing ? h(Btn, { key: 'del', variant: 'danger', icon: 'trash', onClick: remove, disabled: saving }, '删除') : null,
      h('span', { key: 'grow', className: 'wl-foot-note' }, '想让角色在某个时间点死亡或复活？在章节或世界事件里添加一个事件，并加上生死状态变化。'),
      h(Btn, { key: 'cancel', variant: 'ghost', onClick: onClose, disabled: saving }, '取消'),
      h(Btn, { key: 'save', variant: 'primary', icon: 'check', onClick: save, disabled: saving }, saving ? '保存中…' : (existing ? '保存修改' : '创建角色')),
    ],
  },
    h('div', { className: 'wl-form-grid' },
      h(Field, { label: '姓名', required: true }, h('input', { className: 'wl-input', value: draft.name, placeholder: '如：沈潮生', onChange: (e) => set('name', e.target.value) })),
      h(Field, { label: '别名 / 绰号' }, h('input', { className: 'wl-input', value: draft.alias, placeholder: '如：潮生', onChange: (e) => set('alias', e.target.value) })),
      h(Field, { label: '身份 / 头衔' }, h('input', { className: 'wl-input', value: draft.title, placeholder: '如：守灯人', onChange: (e) => set('title', e.target.value) })),
      h(Field, { label: '所属势力' }, h('input', { className: 'wl-input', value: draft.faction, placeholder: '如：守灯人·点灯派', onChange: (e) => set('faction', e.target.value) })),
      h(Field, { label: '九阵营' }, h('select', { className: 'wl-select', value: draft.alignment, onChange: (e) => set('alignment', e.target.value) }, T.alignments.map((a) => h('option', { key: a, value: a, label: a })))),
      h(Field, { label: '初始所在区域' }, h('select', { className: 'wl-select', value: draft.regionId || '', onChange: (e) => set('regionId', e.target.value || null) }, h('option', { value: '', label: '未归属' }), world.regions.map((r) => h('option', { key: r.id, value: r.id, label: r.name })))),
      h(Field, { label: '出生年份', hint: '世界时间轴上的数字，用来计算年龄；留空表示不计算年龄。' }, h('input', { className: 'wl-input', type: 'number', step: 'any', value: draft.birth, placeholder: '如：2', onChange: (e) => set('birth', e.target.value) })),
      h(Field, { label: '初始生死状态', hint: '在世界开始前就已是亡灵/失踪，可在这里设；后续变化用事件。' }, h('select', { className: 'wl-select', value: draft.lifeStatus, onChange: (e) => set('lifeStatus', e.target.value) }, T.lifeList.map((k) => h('option', { key: k, value: k, label: T.life[k] })))),
      h(Field, { label: '人物配饰（保留字+框，只加配饰）', className: 'wl-span-2', hint: '留空按身份/势力/标签/名字自动识别（国王→王冠，公主/王后→头冠，学者→博士帽，骑士→头盔，法师→法师帽，修女/牧师→光环等）。也可以手动选，或点「不佩戴」。' }, h(IconPickerField, { world, value: draft.accessory || '', onChange: (v) => set('accessory', v), autoId: resolveAccessory(world, { ...draft, accessory: '' }), groups: ['accessory'], allowNone: true })),
      h(Field, { label: '标签', className: 'wl-span-2' }, h(TagInput, { value: draft.tags, onChange: (v) => set('tags', v), placeholder: '如：守灯人、旧友、记得太多的人' })),
      h(Field, { label: '人物小传 / 备注', className: 'wl-span-2' }, h('textarea', { className: 'wl-textarea wl-textarea-sm', rows: 3, value: draft.notes, onChange: (e) => set('notes', e.target.value) })),
      h(Field, { label: '关联灵感', className: 'wl-span-2', hint: '选中这个人物时，这些灵感会在地图上亮起。' }, h(CheckList, { options: inspOptions, value: draft.linkedInspirationIds, onChange: (v) => set('linkedInspirationIds', v), height: 150, emptyText: '灵感库还是空的' })))
  )
}
