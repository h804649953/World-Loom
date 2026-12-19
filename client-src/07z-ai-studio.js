/* AI Co-Creation Studio: multi-turn chat, persisted threads, format finalization, preview and adoption. */

const AI_STARTERS = {
  story: ['先给我三个方向，并比较它们各自的时间线', '把主线收紧到三天内，只让两个角色正面对抗', '帮我指出这个方向最大的逻辑漏洞和补法'],
  world: ['先看看现在这个世界最薄弱的部分是什么', '围绕选中的灵感，补三条只属于这个世界的规则', '给我一个更具体的地理或生态细节，能直接钉在地图上'],
  reconcile: ['先帮我比较现有方案，不要急着定稿', '我想保留两边的设定，但加一个明确的代价或边界', '这个圆场会不会削弱高概念？请直接说风险'],
}

function AiStudioModal({ mode: initialMode, inspirationIds, conflictKey, targetSeriesId, seriesId, chapterId, onClose }) {
  const app = useApp()
  const { world, toast, applyResult, openModal, openInWorkshop, confirm } = app
  const [mode, setMode] = useState(initialMode === 'world' ? 'world' : initialMode === 'reconcile' ? 'reconcile' : 'story')
  const [threads, setThreads] = useState([])
  const [currentThread, setCurrentThread] = useState(null)
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [finalizing, setFinalizing] = useState(false)
  const [adopting, setAdopting] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [finalResult, setFinalResult] = useState(null)
  const [selInsp, setSelInsp] = useState(() => (inspirationIds || []).filter((id) => inspOf(world, id)))
  const [affectsWorld, setAffectsWorld] = useState(false)
  const [direction, setDirection] = useState('')
  const [targetSeries, setTargetSeries] = useState(() => (targetSeriesId && seriesOf(world, targetSeriesId) ? targetSeriesId : (seriesId && seriesOf(world, seriesId) ? seriesId : null)))
  const [ctxOpen, setCtxOpen] = useState(() => !(inspirationIds && inspirationIds.length) && initialMode !== 'reconcile')
  const [planBundle, setPlanBundle] = useState(null)
  const abortRef = useRef(null)
  const chatEndRef = useRef(null)
  const inputRef = useRef(null)
  const imeRef = useRef({ active: false, endedAt: -Infinity })

  useEffect(() => () => { if (abortRef.current) abortRef.current.abort() }, [])
  useEffect(() => {
    let cancelled = false
    api('ai.threads.list', { worldId: world.id, mode }).then((res) => {
      if (cancelled) return
      let list = res.threads || []
      if (mode === 'reconcile') list = list.filter((t) => t.conflictKey === conflictKey)
      setThreads(list)
    }).catch(() => {})
    return () => { cancelled = true }
  }, [world.id, mode, conflictKey])
  useEffect(() => { if (chatEndRef.current && chatEndRef.current.scrollIntoView) { try { chatEndRef.current.scrollIntoView({ block: 'end' }) } catch {} } }, [messages.length, loading])

  useEffect(() => {
    if (mode !== 'reconcile' || !conflictKey) { setPlanBundle(null); return undefined }
    let cancelled = false
    api('reconcile.plan', { worldId: world.id, conflictKey, note: '' }).then((res) => { if (!cancelled) setPlanBundle(res) }).catch(() => { if (!cancelled) setPlanBundle(null) })
    return () => { cancelled = true }
  }, [mode, conflictKey, world.id, world.updatedAt])
  const conflictInfo = planBundle ? planBundle.conflict : null
  const aInsp = conflictInfo ? inspOf(world, conflictInfo.aId) : null
  const bInsp = conflictInfo && conflictInfo.bId ? inspOf(world, conflictInfo.bId) : null

  const refreshThreads = async (m = mode) => {
    try {
      const res = await api('ai.threads.list', { worldId: world.id, mode: m })
      let list = res.threads || []
      if (m === 'reconcile') list = list.filter((t) => t.conflictKey === conflictKey)
      setThreads(list)
    } catch {}
  }
  const resetConversation = () => {
    if (loading || finalizing) return
    setCurrentThread(null); setMessages([]); setFinalResult(null); setErrorMsg(''); setInput('')
    if (mode === 'reconcile') { setSelInsp([]); setAffectsWorld(false); setTargetSeries(null) }
    setTimeout(() => { if (inputRef.current) inputRef.current.focus() }, 50)
  }
  const changeMode = (m) => {
    if (m === mode || loading || finalizing) return
    if (m === 'reconcile' && !conflictKey) { toast('「圆设定」需要从锚定台的冲突卡片进入。', 'info'); return }
    setMode(m); setThreads([]); setCurrentThread(null); setMessages([]); setFinalResult(null); setErrorMsg('')
    if (m !== 'story') setTargetSeries(null)
    if (m === 'reconcile') { setSelInsp([]); setDirection('') }
  }
  const openThread = async (id) => {
    if (loading || finalizing) return
    try {
      const res = await api('ai.thread.get', { threadId: id })
      const t = res.thread
      setCurrentThread(t); setMessages(t.messages || []); setFinalResult(null); setErrorMsg(''); setInput('')
      setSelInsp((t.inspirationIds || []).filter((x) => inspOf(world, x)))
      setAffectsWorld(!!t.affectsWorld); setDirection(t.direction || '')
      setTargetSeries(t.targetSeriesId && seriesOf(world, t.targetSeriesId) ? t.targetSeriesId : null)
    } catch (err) { toast(err.message, 'error') }
  }
  const deleteThread = (t) => {
    confirm({
      title: `删除对话「${t.title}」？`, message: '这段对话会从本机删除，不影响世界数据与已采纳的草案。', danger: true, confirmLabel: '删除对话',
      onConfirm: async () => {
        try {
          await api('ai.thread.delete', { threadId: t.id })
          if (currentThread && currentThread.id === t.id) { setCurrentThread(null); setMessages([]); setFinalResult(null) }
          refreshThreads()
        } catch (err) { toast(err.message, 'error') }
      },
    })
  }
  const basePayload = () => ({
    worldId: world.id, mode, inspirationIds: selInsp, affectsWorld, direction,
    conflictKey: mode === 'reconcile' ? conflictKey : undefined,
    targetSeriesId: mode === 'story' ? targetSeries : null,
    chapterId: mode === 'story' ? chapterId || null : null,
  })
  const send = async () => {
    const text = input.trim()
    if (!text || loading || finalizing || abortRef.current) return
    if (mode === 'reconcile' && !conflictKey) { toast('请从锚定台的冲突卡片进入多轮圆场。', 'info'); return }
    setLoading(true); setErrorMsg(''); setFinalResult(null)
    const ctrl = new AbortController(); abortRef.current = ctrl
    try {
      const res = await api('ai.chat', { ...basePayload(), threadId: currentThread ? currentThread.id : undefined, message: text }, { signal: ctrl.signal })
      setCurrentThread(res.thread); setMessages(res.thread.messages || []); setInput('')
      if (res.threads) setThreads(res.threads.filter((t) => mode !== 'reconcile' || t.conflictKey === conflictKey))
      if (res.thread.targetSeriesId && seriesOf(world, res.thread.targetSeriesId)) setTargetSeries(res.thread.targetSeriesId)
    } catch (err) {
      if (err && (err.name === 'AbortError' || /中断|取消/.test(err.message || ''))) { /* user cancelled */ }
      else setErrorMsg(err.message || '发送失败')
    } finally { setLoading(false); abortRef.current = null }
  }
  const finalize = async () => {
    if (loading || finalizing) return
    if (mode === 'reconcile' && !conflictKey) { toast('请从锚定台的冲突卡片进入多轮圆场。', 'info'); return }
    setFinalizing(true); setErrorMsg('')
    const ctrl = new AbortController(); abortRef.current = ctrl
    try {
      const res = await api('ai.finalize', { ...basePayload(), threadId: currentThread ? currentThread.id : undefined }, { signal: ctrl.signal })
      setFinalResult(res)
    } catch (err) {
      if (err && (err.name === 'AbortError' || /中断|取消/.test(err.message || ''))) { /* user cancelled */ }
      else setErrorMsg(err.message || '定稿失败')
    } finally { setFinalizing(false); abortRef.current = null }
  }
  const adopt = async () => {
    if (!finalResult || adopting) return
    setAdopting(true); setErrorMsg('')
    try {
      const res = await api('generation.adopt', {
        worldId: world.id, mode, draft: finalResult.draft, affectsWorld, inspirationIds: selInsp,
        targetSeriesId: mode === 'story' ? targetSeries : null, direction,
      })
      applyResult(res)
      toast(mode === 'story' ? (targetSeries ? 'AI 草案已追加为系列新章节' : 'AI 故事草案已采纳为新的系列') : 'AI 世界观草案已采纳入库', 'success')
      onClose()
      if (mode === 'story' && res.seriesId) {
        if (res.chapterIds && res.chapterIds[0]) openInWorkshop('chapter', res.chapterIds[0])
        else openInWorkshop('series', res.seriesId)
      }
    } catch (err) { setErrorMsg(err.message || '采纳失败'); setAdopting(false) }
  }
  const sendOffToReconcile = () => {
    if (!finalResult || mode !== 'reconcile') return
    onClose()
    openModal('reconcile', {
      conflictKey, initialPlanId: finalResult.planId, initialNote: finalResult.note || '',
      extraLore: finalResult.extraLore || [], aiSummary: finalResult.summary || '',
    })
  }
  const isDirty = !!input.trim() || !!finalResult
  const modeOptions = [{ value: 'story', label: '写故事 / 章节' }, { value: 'world', label: '写世界观' }]
  if (conflictKey) modeOptions.push({ value: 'reconcile', label: '圆设定' })
  const inspOptions = world.inspirations.map((i) => ({ id: i.id, label: i.title, color: (T.types[i.type] || {}).color, badge: i.type, keywords: [i.type, i.text, ...(i.tags || [])] }))
  const selectedThreads = threads
  const titleSubtitle = mode === 'reconcile' ? '多轮讨论怎么圆这个冲突；定稿后会生成可执行方案，并带入圆设定弹窗由你最终确认。' : mode === 'story' ? '像聊天一样多轮讨论，随时人工干预方向；满意后点「按格式定稿」，预览后再决定是否入库。' : '把灵感聊成能落地的设定；定稿后仍然只写入你确认采纳的部分。'

  const threadPane = h('aside', { className: 'wl-ai-threads' },
    h('div', { className: 'wl-ai-threads-head' },
      h('span', { className: 'wl-ai-threads-title' }, h(Icon, { name: 'clock', size: 13 }), '本机对话'),
      h(Btn, { size: 'xs', icon: 'plus', onClick: resetConversation, disabled: loading || finalizing }, '新对话')),
    h('div', { className: 'wl-ai-thread-list' },
      selectedThreads.length === 0
        ? h('div', { className: 'wl-ai-empty-small' }, '还没有保存的对话。发送第一条消息后会自动保存到本机，之后可以随时回来接着聊。')
        : selectedThreads.map((t) => h('div', { key: t.id, className: cls('wl-ai-thread', currentThread && currentThread.id === t.id && 'is-active') },
          h('button', { type: 'button', className: 'wl-ai-thread-main', onClick: () => openThread(t.id), title: `${t.title} · ${t.messageCount} 条消息` },
            h('span', { className: 'wl-ai-thread-title' }, t.title),
            h('span', { className: 'wl-ai-thread-meta' }, `${t.messageCount} 条 · ${typeof t.updatedAt === 'string' ? t.updatedAt.slice(5, 16).replace('T', ' ') : ''}`)),
          h('button', { type: 'button', className: 'wl-row-act', title: '删除对话', 'aria-label': '删除对话', onClick: () => deleteThread(t) }, h(Icon, { name: 'trash', size: 12 }))))))

  const ctxSummary = mode === 'reconcile'
    ? h('div', { className: 'wl-ai-context-summary' },
      h('span', { className: 'wl-badge' }, '冲突'), aInsp ? h('b', null, `${aInsp.title} × ${bInsp ? bInsp.title : '高概念'}`) : conflictKey,
      h('span', { className: 'wl-tiny wl-dim' }, '讨论与定稿只针对这条冲突；最终改动仍需你确认'))
    : h('div', { className: 'wl-ai-context-summary' },
      h('span', { className: 'wl-badge' }, `已选 ${selInsp.length} 条灵感`),
      mode === 'story' && targetSeries ? h('span', { className: 'wl-badge is-gold' }, `追加到系列《${(seriesOf(world, targetSeries) || {}).title || ''}》`) : null,
      mode === 'story' && chapterId && chapterOf(world, chapterId) ? h('span', { className: 'wl-badge' }, `续写当前章《${excerpt(chapterOf(world, chapterId).title || '', 14)}》`) : null,
      mode === 'story' && !targetSeries ? h('span', { className: 'wl-badge' }, '将新建系列') : null,
      mode === 'story' && affectsWorld ? h('span', { className: 'wl-badge' }, '影响世界') : null,
      h('button', { type: 'button', className: 'wl-btn wl-btn-ghost wl-btn-xs', onClick: () => setCtxOpen(!ctxOpen) }, h(Icon, { name: ctxOpen ? 'chevronDown' : 'chevronRight', size: 12 }), h('span', { className: 'wl-btn-label' }, '素材与方向')))
  const ctxEditor = ctxOpen && mode !== 'reconcile' ? h('div', { className: 'wl-ai-context' },
    h('div', { className: 'wl-ai-context-col' },
      h('div', { className: 'wl-field-label' }, '参与灵感（不选则用主灵感；也可只靠对话里的方向）'),
      h(CheckList, { options: inspOptions, value: selInsp, onChange: setSelInsp, height: 120, emptyText: '灵感库还是空的' })),
    h('div', { className: 'wl-ai-context-col' },
      mode === 'story' ? h(Field, { label: '续写到哪个系列？' }, h('select', { className: 'wl-select wl-select-sm', value: targetSeries || '', onChange: (e) => setTargetSeries(e.target.value || null) },
        h('option', { value: '', label: '新建一个系列' }), (world.series || []).map((s) => h('option', { key: s.id, value: s.id, label: `追加到《${s.title}》` })))) : null,
      mode === 'story' ? h('div', { style: { marginTop: 8 } }, h(Toggle, { checked: affectsWorld, onChange: setAffectsWorld, label: '重要到影响世界', hint: '只对「新建系列」生效；追加到已有系列时沿用那个系列的设置。', small: true })) : null,
      h(Field, { label: '最初的方向 / 你想讨论的问题（可选）', hint: '这不等于补充说明；它只用于给 AI 一个起点，随时可以在对话里改方向。' }, h('textarea', { className: 'wl-textarea wl-textarea-sm', rows: 3, value: direction, placeholder: '例如：我想写一个关于「归还」的故事，时间跨度八年，但大部分场景发生在三个晚上。', onChange: (e) => setDirection(e.target.value) })))) : null
  const conflictBox = mode === 'reconcile' ? h('div', { className: 'wl-ai-conflict-box' },
    conflictInfo ? h(React.Fragment, null,
      h('div', { className: 'wl-ai-conflict-head' }, h('span', { className: `wl-badge is-${conflictInfo.severity}` }, `严重度 · ${T.severities[conflictInfo.severity] || conflictInfo.severity}`), h('span', { className: 'wl-tiny wl-dim' }, conflictInfo.reason)),
      h('div', { className: 'wl-ai-conflict-sides' },
        aInsp ? h('div', { className: 'wl-ai-side' }, h('b', null, aInsp.title), h('span', null, excerpt(rawText(aInsp), 130))) : null,
        h('div', { className: 'wl-ai-side' }, h('b', null, bInsp ? bInsp.title : '高概念'), h('span', null, bInsp ? excerpt(rawText(bInsp), 130) : excerpt((world.highConcept && world.highConcept.statement) || '', 130)))),
      planBundle && planBundle.plans ? h('div', { className: 'wl-ai-plan-chips' }, planBundle.plans.map((p) => h('span', { key: p.strategy, className: cls('wl-chip', p.recommended && 'is-active'), style: { '--chip-color': '#5b83c9' } }, h('span', { className: 'wl-chip-dot' }), `${p.label} · ${p.strategy}`))) : null)
      : h('div', { className: 'wl-small wl-muted' }, '正在读取这条冲突…（如果它已被处理或内容已修改，请关闭后回到锚定台重新选择。）'))
    : null

  const chatEmpty = h('div', { className: 'wl-ai-empty' },
    h('div', { className: 'wl-ai-empty-icon' }, h(Icon, { name: 'sparkles', size: 28 })),
    h('h3', null, mode === 'reconcile' ? '先聊聊，再决定怎么圆' : '像聊天一样把想法聊出来'),
    h('p', null, mode === 'reconcile'
      ? '这里没有预设的固定问答。你可以比较方案、问设定知识、提出新的边界与代价；聊到满意后，再按格式定稿。'
      : '你可以只讨论、问问题、让我比较方向，甚至来回几十轮；聊天记录会保存在本机。定稿前不会写入世界，草案也要你点采纳才入库。'),
    (AI_STARTERS[mode] || []).map((s, i) => h('button', { key: i, type: 'button', className: 'wl-ai-starter', onClick: () => { setInput(s); setTimeout(() => { if (inputRef.current) inputRef.current.focus() }, 30) } }, s)))
  const messageList = h('div', { className: 'wl-ai-messages', role: 'log', 'aria-live': 'polite' },
    messages.length === 0 ? chatEmpty : messages.map((m, i) => h('div', { key: i, className: cls('wl-ai-msg', m.role === 'user' ? 'is-user' : 'is-assistant') },
      h('div', { className: 'wl-ai-msg-role' }, m.role === 'user' ? '你' : '织境助手'),
      h('div', { className: 'wl-ai-msg-body' }, m.content))),
    loading ? h('div', { className: 'wl-ai-msg is-assistant is-loading' }, h('div', { className: 'wl-ai-msg-role' }, '织境助手'), h('div', { className: 'wl-ai-msg-body' }, h('span', { className: 'wl-spinner' }), '正在思考…'), ) : null,
    h('div', { ref: chatEndRef }))
  const composer = h('div', { className: 'wl-ai-composer' },
    errorMsg ? h('div', { className: 'wl-ai-error', role: 'alert' }, h(Icon, { name: 'alert', size: 14 }), h('span', null, errorMsg), h('button', { type: 'button', className: 'wl-row-act', onClick: () => setErrorMsg(''), title: '关闭' }, h(Icon, { name: 'close', size: 12 }))) : null,
    h('textarea', {
      ref: inputRef, className: 'wl-ai-input', rows: 3, value: input, disabled: loading || finalizing,
      placeholder: mode === 'reconcile' ? '说说你想怎么处理这条冲突；可以问问题，也可以否定我的建议…（Enter 发送，Shift+Enter 换行）' : '说说你的想法、修改方向，或者问我一个关于这个世界的问题…（Enter 发送，Shift+Enter 换行）',
      onChange: (e) => setInput(e.target.value),
      onCompositionStart: () => { imeRef.current.active = true },
      onCompositionEnd: () => { imeRef.current.active = false; imeRef.current.endedAt = performance.now() },
      onBlur: () => { imeRef.current.active = false },
      onKeyDown: (e) => {
        if (e.key !== 'Enter' || e.shiftKey || e.altKey || e.ctrlKey || e.metaKey || e.repeat || e.defaultPrevented) return
        if (imeRef.current.active || e.nativeEvent?.isComposing || e.nativeEvent?.keyCode === 229) return
        if (performance.now() - imeRef.current.endedAt < 60) { e.preventDefault(); return }
        e.preventDefault(); send()
      },
    }),
    h('div', { className: 'wl-ai-composer-actions' },
      h('span', { className: 'wl-tiny wl-dim' }, finalizing ? '正在按格式整理…' : loading ? 'AI 正在回复…' : (currentThread ? `对话已保存 · ${currentThread.title}` : '新对话 · 发送后自动保存')),
      h('div', { className: 'wl-row', style: { gap: 6 } },
        loading || finalizing ? h(Btn, { size: 'sm', variant: 'ghost', onClick: () => { if (abortRef.current) abortRef.current.abort() } }, '取消') : null,
        h(Btn, { size: 'sm', variant: 'primary', icon: 'arrowRight', onClick: send, disabled: loading || finalizing || !input.trim() }, '发送'),
        h(Btn, { size: 'sm', icon: 'check', onClick: finalize, disabled: loading || finalizing, title: '把上面讨论的共识按固定格式整理成可入库草案；不会自动写入' }, finalizing ? '整理中…' : (mode === 'reconcile' ? '生成圆场落实包' : '按格式定稿')))))

  const chapterPreviewNodes = finalResult && finalResult.draft && mode === 'story'
    ? (finalResult.draft.chapters || []).map((ch, i) => {
      const metaLine = [ch.povCharacterId ? `POV：${(charOf(world, ch.povCharacterId) || {}).name || ch.povCharacterId}` : null, ch.regionId ? `地点：${regionLabel(world, ch.regionId)}` : null, ch.time && ch.time.reliability ? `可靠性：${T.reliability[ch.time.reliability] || ch.time.reliability}` : null, ch.worldAt !== null && ch.worldAt !== undefined ? `世界纪年：${ch.worldAt}` : null].filter(Boolean).join(' · ')
      const timeText = ch.time && ch.time.label ? ` · ${ch.time.label}` : (ch.time && ch.time.from !== null && ch.time.from !== undefined ? ` · ${formatTimeNumber(ch.time.from, finalResult.draft.timeline && finalResult.draft.timeline.unit || '年')}` : ' · 模糊顺延')
      const eventNodes = (ch.events || []).map((e, k) => h('div', { key: k, className: 'wl-ai-event-preview' }, h('span', { className: 'wl-badge' }, `${e.at}`), h('b', null, e.title), h('span', { className: 'wl-tiny wl-muted' }, excerpt(e.summary || '', 80))))
      return h('details', { key: i, className: 'wl-ai-chapter-preview', open: i === 0 },
        h('summary', null, h('span', { className: 'wl-badge' }, `第 ${i + 1} 章`), h('b', null, ch.title || '未命名章节'), h('span', { className: 'wl-tiny wl-dim' }, `${wordCount(ch.content)} 字${timeText}`), (ch.events || []).length ? h('span', { className: 'wl-badge' }, `${ch.events.length} 事件`) : null),
        h('div', { className: 'wl-ai-chapter-meta' }, metaLine),
        h('div', { className: 'wl-ai-pre wl-ai-chapter-body' }, ch.content || '（正文为空）'),
        eventNodes.length ? h('div', { className: 'wl-ai-chapter-events' }, eventNodes) : null)
    }) : []
  const chapterPreview = finalResult && finalResult.draft ? (mode === 'story'
    ? h('div', { className: 'wl-ai-draft-chapters' }, chapterPreviewNodes.length ? chapterPreviewNodes : h('div', { className: 'wl-inline-empty' }, '草案里没有章节。'))
    : h('div', { className: 'wl-ai-draft-chapters' }, h('div', { className: 'wl-ai-pre wl-ai-chapter-body' }, finalResult.draft.content || '（正文为空）'))) : null
  const draftLoreNodes = finalResult && finalResult.draft ? (finalResult.draft.loreEntries || []).map((l, i) => h('div', { key: i, className: 'wl-ai-extra-lore' },
    h('div', null, h('span', { className: 'wl-badge' }, l.category), h('b', null, l.title), l.mapVisible ? h('span', { className: 'wl-badge is-gold' }, '地图钉点') : null, l.regionId ? h('span', { className: 'wl-tiny wl-dim' }, regionLabel(world, l.regionId)) : null),
    h('p', null, excerpt(l.content, 220)))) : []
  const draftCharNodes = finalResult && finalResult.draft ? (finalResult.draft.characters || []).map((c, i) => h('div', { key: i, className: 'wl-ai-extra-lore' },
    h('div', null, h('b', null, c.name), h('span', { className: 'wl-tiny wl-dim' }, [c.title, c.faction, c.regionId ? regionLabel(world, c.regionId) : null].filter(Boolean).join(' · '))),
    c.notes ? h('p', null, c.notes) : null)) : []
  const extraLoreResultNodes = finalResult && finalResult.extraLore ? finalResult.extraLore.map((l, i) => h('div', { key: i, className: 'wl-ai-extra-lore' }, h('div', null, h('span', { className: 'wl-badge' }, l.category || '规则'), h('b', null, l.title || 'AI 补充条款')), h('p', null, l.content))) : []
  const reconcilePane = finalResult ? h('div', { className: 'wl-ai-reconcile-result' },
    h('div', { className: 'wl-row', style: { gap: 8, flexWrap: 'wrap' } }, h('span', { className: 'wl-badge' }, '选定方案'), h('b', null, `${finalResult.planLabel || ''} · ${finalResult.planTitle || ''}`), h('span', { className: 'wl-tiny wl-dim' }, `strategy = ${finalResult.planId}`)),
    finalResult.summary ? h('div', { className: 'wl-ai-result-box' }, h('b', null, '一句话落实说明'), h('p', null, finalResult.summary)) : null,
    h('div', { className: 'wl-ai-result-box' }, h('b', null, '补充说明（会写进圆场注记与条款）'), h('p', { className: 'wl-ai-pre' }, finalResult.note || '（没有补充说明）')),
    extraLoreResultNodes.length ? h('div', { className: 'wl-ai-result-box' }, h('b', null, `额外写入的世界设定条款（${extraLoreResultNodes.length}）`), extraLoreResultNodes) : null,
    h('div', { className: 'wl-ai-preview-actions' }, h(Btn, { variant: 'primary', icon: 'check', onClick: sendOffToReconcile }, '带入圆设定确认'))) : null
  const draftPane = finalResult && finalResult.draft ? h('div', { className: 'wl-ai-draft' },
    h('div', { className: 'wl-ai-draft-head' },
      h('div', null, h('h3', null, finalResult.draft.title || '未命名草案'), h('p', { className: 'wl-small wl-muted' }, finalResult.draft.description || finalResult.draft.logline || '')),
      h('div', { className: 'wl-ai-draft-badges' },
        h('span', { className: 'wl-badge' }, finalResult.parsed ? '已按结构解析' : '模型返回纯文本，按单章存入'),
        finalResult.provider ? h('span', { className: 'wl-badge' }, `${finalResult.provider} · ${finalResult.model}`) : null,
        (finalResult.unresolved || []).length ? h('span', { className: 'wl-badge', style: { color: '#b45309' } }, `${finalResult.unresolved.length} 个未匹配名称`) : null)),
    (finalResult.unresolved || []).length ? h('div', { className: 'wl-ai-unresolved' }, h('b', null, '这些名称没有匹配到已有角色/区域，入库时会被忽略：'), h('span', null, finalResult.unresolved.join('、'))) : null,
    chapterPreview,
    draftLoreNodes.length ? h('div', { className: 'wl-ai-draft-block' }, h('div', { className: 'wl-ai-draft-block-title' }, `附加世界设定（${draftLoreNodes.length}）`), draftLoreNodes) : null,
    draftCharNodes.length ? h('div', { className: 'wl-ai-draft-block' }, h('div', { className: 'wl-ai-draft-block-title' }, `建议新增角色（${draftCharNodes.length}）`), draftCharNodes) : null,
    mode === 'story' && finalResult.draft.chapters ? h('div', { className: 'wl-ai-draft-summary' }, h('span', { className: 'wl-badge' }, `${finalResult.draft.chapters.length} 章 · ${finalResult.draft.chapters.reduce((n, c) => n + wordCount(c.content), 0)} 字`), h('span', { className: 'wl-tiny wl-dim' }, targetSeries ? `将追加到系列《${(seriesOf(world, targetSeries) || {}).title || ''}》` : '将作为一个新系列入库')) : null,
    h('div', { className: 'wl-ai-preview-actions' }, h(Btn, { variant: 'ghost', onClick: () => setFinalResult(null), disabled: adopting }, '返回继续讨论'), h(Btn, { variant: 'primary', icon: 'check', onClick: adopt, disabled: adopting }, adopting ? '正在写入…' : (mode === 'story' ? (targetSeries ? '采纳为系列新章节' : '采纳并入库') : '采纳并入库')))) : null
  const previewPane = finalResult ? h('div', { className: 'wl-ai-preview' },
    h('div', { className: 'wl-ai-preview-head' },
      h('div', null, h('h3', null, mode === 'reconcile' ? '圆场落实包（预览）' : '按格式定稿的草案（预览）'), h('p', { className: 'wl-small wl-muted' }, mode === 'reconcile' ? '还没有写入任何东西；下一步会带入圆设定弹窗，由你选择改动项并确认。' : '还没有写入任何东西；只有点「采纳并入库」才会保存。')),
      h(Btn, { size: 'sm', variant: 'ghost', icon: 'chevronLeft', onClick: () => setFinalResult(null), disabled: adopting }, '返回继续讨论')),
    errorMsg ? h('div', { className: 'wl-ai-error', role: 'alert' }, h(Icon, { name: 'alert', size: 14 }), h('span', null, errorMsg)) : null,
    mode === 'reconcile' ? reconcilePane : (finalResult.draft ? draftPane : h('div', { className: 'wl-small wl-muted' }, '草案为空，请返回继续讨论或重新定稿。'))) : null

  return h(Modal, {
    title: mode === 'reconcile' ? 'AI 圆场共创室' : 'AI 共创室', subtitle: titleSubtitle, icon: 'sparkles', size: 'xl', onClose, dirty: isDirty && !adopting, bodyClass: 'wl-ai-modal-body',
  },
    h('div', { className: 'wl-ai-studio' },
      threadPane,
      h('section', { className: 'wl-ai-main' },
        h('div', { className: 'wl-ai-mode-row' },
          h('div', { className: 'wl-ai-mode-tabs' }, h(Segmented, { size: 'sm', value: mode, onChange: changeMode, options: modeOptions })),
          mode === 'story' ? h('span', { className: 'wl-tiny wl-dim' }, '定稿会保留多轮讨论的结论；不会自动写入，除非你在预览里点采纳。') : null),
        ctxSummary, conflictBox, ctxEditor,
        finalResult ? previewPane : h(React.Fragment, null, messageList, composer))))
}
