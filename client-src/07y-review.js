/* Local deterministic chapter checks + evidence-based review/revision modal + reference style manager. */

function localChapterChecks(world, chapter, analysis) {
  const checks = []
  const push = (severity, code, dimension, summary, suggestion, quote = '') => checks.push({
    id: `local:${code}:${checks.length}`, code, dimension, severity, summary, suggestion, quote,
    quoteVerified: !!quote && strContains((chapter && chapter.content) || '', quote), repairScope: 'local', status: 'open', source: 'local',
  })
  const strContains = (text, q) => !!q && text.includes(q)
  if (!chapter) return checks
  const content = cleanText(chapter.content)
  const series = seriesOf(world, chapter.seriesId)
  if (!series) push('issue', 'series', '归属', '章节不属于任何系列，时间轴无法锚定。', '在章节右侧「所属系列」选择一个系列。')
  if (!cleanText(chapter.title).trim()) push('issue', 'title', '标题', '章节还没有标题。', '给章节起一个标题；标题会出现在时间轴、检索与导出中。')
  if (!content.trim()) push('issue', 'empty', '正文', '本章还没有正文。', '先写正文或让 AI 续写；审稿不能代替正文。')
  else if (content.trim().length < 120) push('note', 'short', '正文', `本章正文较短（${content.trim().length} 字）。`, '如果是有意的微型章节/片段，可以忽略；否则可以补足场景或改变。')
  const otherSameTitle = (world.chapters || []).filter((c) => c.id !== chapter.id && c.seriesId === chapter.seriesId && (c.title || '').trim() === (chapter.title || '').trim())
  if (otherSameTitle.length) push('note', 'dup-title', '标题', `同一系列里还有同名章节「${chapter.title}」。`, '考虑改成可区分的标题，方便时间轴与检索。')
  const tf = chapter.time ? parseNumField(chapter.time.from) : null
  const tt = chapter.time ? parseNumField(chapter.time.to) : null
  const anchorT = chapter.worldAt !== null && chapter.worldAt !== undefined ? Number(chapter.worldAt) : null
  const hasTime = tf !== null || tt !== null
  if (!chapter.time || (!chapter.time.label && !hasTime)) push('note', 'time-fuzzy', '时间线与因果', '本章没有时间标签或坐标，默认按系列顺序模糊顺延。', '可以只写「冬天」「多年以后」这样的标签；不确定具体年数时不要编造精确年份。')
  if (chapter.time && chapter.time.reliability === 'unreliable') push('note', 'time-unreliable', '时间线与因果', '本章标注为「不可靠叙述」：读者不能完全相信其中的时间与记忆。', '确认这正是你想要的叙述效果；可在时间备注里说明哪部分不可靠。')
  if (series) {
    const tl = seriesTimeline(world, series.id)
    const prev = tl.chapterTimes.filter((c) => c.chapterId !== chapter.id && (Number(c.order) || 0) < (Number(chapter.order) || 0)).sort((a, b) => a.order - b.order).pop()
    if (prev && (tf !== null || tt !== null)) {
      const start = tf !== null ? tf : tt
      if (start < prev.to) push('note', 'flashback', '时间线与因果', `本章起始坐标 ${formatTimeNumber(start, tl.unit)} 早于上一章《${prev.title}》的结束（${formatTimeNumber(prev.to, tl.unit)}），属于回溯/倒叙。`, '如果是回忆或时间回溯，建议在「时间备注」里说明；否则把坐标调回上一章之后。')
    }
    if (chapter.regionId && !regionOf(world, chapter.regionId)) push('issue', 'region-missing', '物品 / 位置', '章节指向的地点已不存在。', '重新选择地点或清空地点。')
  }
  if (anchorT !== null) {
    const min = numOrNull(world.time && world.time.min) ?? 0; const max = numOrNull(world.time && world.time.max) ?? 100
    if (anchorT < min || anchorT > max) push('issue', 'anchor-range', '时间线与因果', `世界纪年锚点 ${anchorT} 超出世界时间轴范围 ${min}–${max} ${world.time.unit}。`, '改成世界时间轴内的数值，或留空让状态机按当前世界时间推演。')
  }
  const cast = new Set(chapter.characterIds || [])
  const pov = charOf(world, chapter.povCharacterId)
  if (!chapter.povCharacterId) push('note', 'pov', '视角与叙述', '本章没有设置 POV（视角人物）。', '在右侧「本章 POV」里指定；若是有意群像/全知视角，可以忽略。')
  else if (pov) {
    if (!cast.has(pov.id)) push('note', 'pov-cast', '视角与叙述', `POV「${pov.name}」不在本章的登场人物列表里。`, '把 POV 加入登场人物，地图高亮与角色状态会更准确。', pov.name)
    if (anchorT !== null) {
      const st = clientStateAt(world, anchorT).characters[pov.id]
      if (st && !st.born) push('issue', 'pov-unborn', '时间线与因果', `按世界纪年锚点 ${formatTimeNumber(anchorT, world.time.unit)}，POV「${pov.name}」尚未出生。`, '确认是否为回忆/未来线；否则调整世界纪年锚点或更换 POV。', pov.name)
      if (st && st.lifeStatus === 'dead' && chapter.time && chapter.time.reliability !== 'unreliable') push('issue', 'pov-dead', '时间线与因果', `按世界纪年锚点 ${formatTimeNumber(anchorT, world.time.unit)}，POV「${pov.name}」已故。`, '如果这是回忆、亡灵视角或不可靠叙述，请在「可靠性/时间备注」里写明；否则调整锚点或 POV。', pov.name)
    }
  }
  if (!chapter.regionId) push('note', 'region', '物品 / 位置', '本章没有指定地点。', '如果故事发生在具体地点，建议选一个；地图高亮与地点检索会用到。')
  if (content.trim()) {
    let mentionCount = 0
    for (const c of world.characters || []) {
      if (mentionCount >= 4) break
      if (cast.has(c.id) || cleanText(c.name).length < 2) continue
      if (content.includes(c.name)) { mentionCount += 1; push('note', 'cast-mention', '角色', `正文提到了「${c.name}」，但 TA 不在本章登场人物列表里。`, '如果只是被提及/回忆，可以忽略；如果实际登场，把它加入登场人物。', c.name) }
    }
  }
  if (analysis && Array.isArray(analysis.conflicts)) {
    const linked = new Set(chapter.linkedInspirationIds || [])
    const open = analysis.conflicts.filter((c) => !c.resolved && !c.ignored && (linked.has(c.aId) || linked.has(c.bId)))
    for (const c of open.slice(0, 3)) {
      const a = (world.inspirations.find((i) => i.id === c.aId) || {}).title || c.aId
      const b = c.bId ? ((world.inspirations.find((i) => i.id === c.bId) || {}).title || c.bId) : '高概念'
      push('note', 'premise-conflict', '正典 / 世界规则', `本章关联的灵感存在未处理冲突：「${a}」×「${b}」。`, '先到锚定台圆设定或忽略；这不一定影响本章，但需要作者确认采用哪一边。')
    }
  }
  const events = (world.events || []).filter((e) => e.chapterId === chapter.id)
  for (const e of events.slice(0, 5)) {
    const missing = (e.participantIds || []).filter((id) => !cast.has(id))
    if (missing.length) {
      const names = missing.map((id) => (charOf(world, id) || {}).name || id).join('、')
      push('note', 'event-participants', '事件与人物', `本章事件「${e.title}」的参与者 ${names} 不在登场人物列表里。`, '把这些角色加入登场人物，或确认他们只是事件背景。')
    }
    const min = numOrNull(world.time && world.time.min) ?? 0; const max = numOrNull(world.time && world.time.max) ?? 100
    if (Number(e.at) < min || Number(e.at) > max) push('issue', 'event-range', '时间线与因果', `本章事件「${e.title}」的世界时间 ${e.at} 超出世界时间轴 ${min}–${max}。`, '修正事件时间；时间轴外的状态变化不会在正常拖动中到达。')
  }
  /* InkOS 规则维度 20–23 + 10：AI 结构痕迹本地检查（threshold 取自 v1.8.0 ai-tells.ts / continuity.ts） */
  const paras = content.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean)
  if (paras.length >= 3) {
    const lens = paras.map((p) => p.length); const mean = lens.reduce((a, b) => a + b, 0) / lens.length
    if (mean > 0) {
      const variance = lens.reduce((s, l) => s + (l - mean) ** 2, 0) / lens.length
      const cv = Math.sqrt(variance) / mean
      if (cv < 0.15) push('issue', 'ai-tell-20', '#20 · 段落等长', `段落长度变异系数仅 ${cv.toFixed(3)}（阈值 < 0.15），段落长度过于均匀，呈现 AI 生成痕迹。`, '增加段落长度差异：短段落用于冲击/加速，长段落用于沉浸描写；不要每段都差不多长。')
    }
  }
  if (content.length > 0) {
    const hedges = ['似乎', '可能', '或许', '大概', '某种程度上', '一定程度上', '在某种意义上']
    let hedgeCount = 0
    for (const w of hedges) hedgeCount += (content.match(new RegExp(w, 'g')) || []).length
    const density = hedgeCount / (content.length / 1000)
    if (density > 3) push('issue', 'ai-tell-21', '#21 · 套话密度', `模糊/套话词（似乎/可能/或许等）密度 ${density.toFixed(1)} 次/千字（阈值 > 3），语气过于犹豫。`, '用确定性叙述替代模糊表达：去掉「似乎」直接描述状态，用具体细节替代「可能」。')
    const transitions = ['然而', '不过', '与此同时', '另一方面', '尽管如此', '话虽如此', '但值得注意的是']
    const repeated = transitions.map((w) => [w, (content.match(new RegExp(w, 'g')) || []).length]).filter(([, n]) => n >= 3)
    if (repeated.length) push('issue', 'ai-tell-22', '#22 · 公式化转折', `转折词重复使用：${repeated.map(([w, n]) => `「${w}」×${n}`).join('、')}。同一转折模式 ≥3 次显得公式化。`, '用动作、时间跳跃、视角切换等自然转折替代重复的转折词。')
    const sentences = content.split(/[。！？!?\n]/).map((s) => s.trim()).filter((s) => s.length > 2)
    if (sentences.length >= 3) {
      let run = 1; let maxRun = 1
      for (let i = 1; i < sentences.length; i += 1) {
        if (sentences[i - 1].slice(0, 2) === sentences[i].slice(0, 2)) { run += 1; maxRun = Math.max(maxRun, run) } else run = 1
      }
      if (maxRun >= 3) push('note', 'ai-tell-23', '#23 · 列表式结构', `检测到连续 ${maxRun} 句以相同两字开头，呈现列表式 AI 生成节奏。`, '变换主语、时间词或动作词开头，打破排比式列表感。')
    }
    const markers = ['仿佛', '不禁', '宛如', '竟然', '忽然', '猛地']
    const threshold = Math.max(1, Math.floor(content.length / 3000))
    const hot = markers.map((w) => [w, (content.match(new RegExp(w, 'g')) || []).length]).filter(([, n]) => n > threshold)
    if (hot.length) push('note', 'ai-tell-10', '#10 · 词汇疲劳', `AI 标记词密度偏高：${hot.map(([w, n]) => `「${w}」×${n}`).join('、')}（每 3000 字超过 ${threshold} 次）。`, '替换为具体动作、感官细节或直接陈述；不要只做同义词替换。')
  }
  return checks
}

function ObservationCard({ obs, selectable, checked, onToggle, local }) {
  const isIssue = obs.severity === 'issue'
  return h('div', { className: cls('wl-obs-card', isIssue ? 'is-issue' : 'is-note', obs.status === 'applied' && 'is-applied', checked && 'is-checked') },
    selectable ? h('button', { type: 'button', className: 'wl-obs-check', role: 'checkbox', 'aria-checked': !!checked, 'aria-label': '选择这条观察用于修订', onClick: onToggle }, h('span', { className: 'wl-checkbox' }, checked ? h(Icon, { name: 'check', size: 11 }) : null)) : null,
    h('div', { className: 'wl-obs-main' },
      h('div', { className: 'wl-obs-head' },
        h('span', { className: `wl-sev-badge ${isIssue ? 'wl-sev-high' : 'wl-sev-low'}` }, isIssue ? '问题' : '备注'),
        h('span', { className: 'wl-badge' }, obs.dimensionId ? `#${obs.dimensionId} · ${obs.dimension || '审稿'}` : (obs.dimension || '审稿')),
        local ? h('span', { className: 'wl-badge' }, '本地规则') : h('span', { className: 'wl-badge' }, 'AI 审稿'),
        obs.level === 'critical' ? h('span', { className: 'wl-badge', style: { color: '#b91c1c' } }, '严重') : obs.level === 'warning' ? h('span', { className: 'wl-badge' }, '警告') : null,
        obs.repairScope === 'structural' ? h('span', { className: 'wl-badge' }, '结构性') : obs.repairScope === 'unknown' ? h('span', { className: 'wl-badge' }, '范围待定') : null,
        obs.status === 'applied' ? h('span', { className: 'wl-badge is-gold' }, '已应用修订') : null,
        obs.quote && !obs.quoteVerified && !local ? h('span', { className: 'wl-badge', style: { color: '#b45309' } }, '引用未匹配正文') : null),
      h('div', { className: 'wl-obs-summary' }, obs.summary),
      obs.quote ? h('blockquote', { className: 'wl-obs-quote' }, h(Icon, { name: 'link', size: 12 }), h('span', null, `「${excerpt(obs.quote, 160)}」`)) : null,
      obs.suggestion ? h('div', { className: 'wl-obs-suggestion' }, h('b', null, '修复方向：'), obs.suggestion) : null))
}


function resolveClientStyleRef(world, series) {
  if (!series || !series.styleRefId) return null
  return (world.styleRefs || []).find((s) => s.id === series.styleRefId) || null
}

function StyleRefsModal({ onClose }) {
  const { world, applyResult, toast, confirm } = useApp()
  const refs = world.styleRefs || []
  const [editingId, setEditingId] = useState(null)
  const [name, setName] = useState('')
  const [sourceText, setSourceText] = useState('')
  const [saving, setSaving] = useState(false)
  const [guideBusyId, setGuideBusyId] = useState(null)
  const editing = editingId ? refs.find((r) => r.id === editingId) : null
  const load = (r) => { setEditingId(r.id); setName(r.name || ''); setSourceText(r.sourceText || '') }
  const reset = () => { setEditingId(null); setName(''); setSourceText('') }
  const save = async () => {
    if (saving) return
    if (!sourceText.trim()) { toast('先粘贴一段参考文本，才能提取文风指纹。', 'error'); return }
    setSaving(true)
    try {
      const res = await api('style.save', { worldId: world.id, item: { ...(editingId ? { id: editingId } : {}), name: name.trim(), sourceText } })
      applyResult(res); toast(editingId ? '文风参考已更新，指纹已重新提取' : '已在本机提取文风指纹，保存为写作参考（不是正典）', 'success'); reset()
    } catch (err) { toast(err.message, 'error') } finally { setSaving(false) }
  }
  const remove = (r) => confirm({
    title: `删除文风参考「${r.name}」？`, message: '使用它的系列会自动取消绑定；当前草稿与世界内容不受影响。', danger: true, confirmLabel: '删除参考',
    onConfirm: async () => { try { const res = await api('style.delete', { worldId: world.id, id: r.id }); applyResult(res); if (editingId === r.id) reset(); toast('文风参考已删除', 'success') } catch (err) { toast(err.message, 'error') } },
  })
  const genGuide = async (r) => {
    if (guideBusyId) return
    setGuideBusyId(r.id)
    try {
      const res = await api('style.generateGuide', { worldId: world.id, styleRefId: r.id })
      applyResult(res); toast(`AI 8 段文风指南已生成（${(res.sections || []).length} 段）；写故事、续写、审稿与修订时都会注入`, 'success')
    } catch (err) { toast(err.message, 'error') } finally { setGuideBusyId(null) }
  }
  const renderCard = (r) => {
    const usedBy = (world.series || []).filter((s) => s.styleRefId === r.id).map((s) => s.title)
    return h('div', { key: r.id, className: 'wl-style-card' },
      h('div', { className: 'wl-style-head' },
        h('div', null, h('b', null, r.name), usedBy.length ? h('span', { className: 'wl-badge is-gold' }, `用于：${usedBy.join('、')}`) : h('span', { className: 'wl-badge' }, '未绑定系列')),
        h('div', { className: 'wl-row', style: { gap: 3 } },
          h(Btn, { size: 'xs', variant: 'soft', icon: guideBusyId === r.id ? 'refresh' : 'sparkles', onClick: () => genGuide(r), disabled: !!guideBusyId }, guideBusyId === r.id ? 'AI 指南生成中…' : (r.guideSource === 'ai' ? '重新生成 AI 8 段指南' : 'AI 提炼 8 段指南')),
          h(Btn, { size: 'xs', variant: 'ghost', icon: 'edit', onClick: () => load(r) }, '编辑'),
          h(Btn, { size: 'xs', variant: 'ghost', icon: 'trash', onClick: () => remove(r) }, '删除'))),
      h('div', { className: 'wl-style-summary' }, r.guideSource === 'ai' ? h('span', { className: 'wl-badge is-gold' }, 'AI 8 段指南') : h('span', { className: 'wl-badge' }, '本机指纹指南'), r.aiSummary || r.summary || '（未提取到稳定特征）'),
      r.excerpt ? h('blockquote', { className: 'wl-obs-quote' }, h(Icon, { name: 'link', size: 12 }), h('span', null, `「${excerpt(r.excerpt, 140)}」`)) : null,
      h('details', { className: 'wl-style-details' },
        h('summary', null, r.guideSource === 'ai' ? '查看 8 段 AI 文风指南' : '查看这份参考的写法提示'),
        h('pre', { className: 'wl-style-guide' }, r.guide || r.summary || '（无）'),
        (r.guideCautions || []).length ? h('div', { className: 'wl-tiny wl-dim', style: { marginTop: 6, lineHeight: 1.6 } }, `使用边界：${r.guideCautions.join('；')}`) : null))
  }
  return h(Modal, {
    title: '文风参考（只是写法指导）', subtitle: '粘贴你喜欢的写法片段，在本机提取指纹（平均句长、对白比例、段落节奏、常用句首等），然后在系列设置里选择「文风参考」，AI 写故事时就会参考它。它不是正典：不会成为灵感、设定或世界事实；不要照抄原句、专名与情节组合；不要粘贴整本受版权保护的作品。', icon: 'book', size: 'xl', onClose,
    footer: [h(Btn, { key: 'close', variant: 'ghost', onClick: onClose }, '完成')],
  },
    h('div', { className: 'wl-style-modal' },
      h('div', { className: 'wl-save-form' },
        h(Field, { label: '参考名称', hint: '例如：冷潮短句 / 海明威对白 / 某篇你喜欢的短篇（只写风格标签）' }, h('input', { className: 'wl-input', value: name, placeholder: '给这份文风参考起个名字', onChange: (e) => setName(e.target.value) })),
        h(Field, { label: '参考片段', required: true, hint: '建议 300–2000 字；只粘贴最能代表写法的片段。提取完全在本机完成，不调用模型。' }, h('textarea', { className: 'wl-textarea', rows: 6, value: sourceText, placeholder: '粘贴一段参考文字…', onChange: (e) => setSourceText(e.target.value) })),
        h('div', { className: 'wl-row', style: { gap: 6, flexWrap: 'wrap' } },
          h(Btn, { variant: 'primary', icon: 'sparkles', onClick: save, disabled: saving }, saving ? '正在提取…' : (editingId ? '更新并重新提取指纹' : '保存并提取文风指纹')),
          editing ? h(Btn, { variant: 'ghost', onClick: reset, disabled: saving }, '取消编辑') : null)),
      refs.length === 0 ? h('div', { className: 'wl-review-empty' }, '还没有文风参考。保存一份之后，可以在「编辑系列」里选择它；AI 写新章节、续写与审稿修订都会参考它的写法。') :
        h('div', { className: 'wl-style-list' }, refs.map(renderCard)))
  )
}

function ReviewModal({ chapterId, onClose }) {
  const { world, analysis, applyResult, toast, confirm, openInWorkshop } = useApp()
  const ch = chapterOf(world, chapterId)
  const series = ch ? seriesOf(world, ch.seriesId) : null
  const localChecks = useMemo(() => (ch ? localChapterChecks(world, ch, analysis) : []), [world, ch, analysis])
  const observations = ch ? (ch.observations || []) : []
  const [selected, setSelected] = useState([])
  const [reviewing, setReviewing] = useState(false)
  const [revising, setRevising] = useState(false)
  const [pipelineBusy, setPipelineBusy] = useState(false)
  const [rounds, setRounds] = useState(2)
  const [pipeline, setPipeline] = useState(null)
  const [error, setError] = useState('')
  const [instruction, setInstruction] = useState('')
  const [revision, setRevision] = useState(null)
  const [adopting, setAdopting] = useState(false)
  const busy = reviewing || revising || pipelineBusy
  const reviewingCall=useRef(null)
  const [elapsed,tick]=useState(0)
  useEffect(()=>{if(!busy)return;tick(0);const id=setInterval(()=>tick(v=>v+1),1000);return ()=>clearInterval(id)},[busy])
  useEffect(()=>()=>reviewingCall.current?.abort(),[])
  const runWithSignal=async(action,data)=>{
    const ctrl=new AbortController();reviewingCall.current=ctrl
    try{return await api(action,data,{signal:ctrl.signal})}
    catch(e){if(ctrl.signal.aborted)throw Error('已停止本次调用。');throw e}
    finally{reviewingCall.current=null}
  }
  const obsKey = observations.map((o) => `${o.id}:${o.status || 'open'}`).join('|')
  useEffect(() => { setSelected(observations.filter((o) => o.status !== 'applied' && o.severity === 'issue').map((o) => o.id)) }, [chapterId, obsKey])
  if (!ch) return h(Modal, { title: '整章校核与批量修订', icon: 'check', size: 'lg', onClose }, h(EmptyState, { icon: 'alert', title: '章节已不存在', desc: '它可能已被删除或撤回。' }))
  const issueCount = observations.filter((o) => o.severity === 'issue' && o.status !== 'applied').length
  const localIssueCount = localChecks.filter((c) => c.severity === 'issue').length
  const toggle = (id) => setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  const lastReview = ch.lastReview
  const styleRef = resolveClientStyleRef(world, series)
  const initialIssues = pipeline ? pipeline.initialReview.observations.filter((o) => o.severity === 'issue' && !o.unavailable) : []
  const remainingIssues = pipeline ? (pipeline.finalObservations || []).filter((o) => o.severity === 'issue' && !o.unavailable) : []
  const pipelineCandidate = pipeline && pipeline.changed ? {
    revisedContent: pipeline.finalContent, baseline: pipeline.baselineContent,
    changeSummary: (pipeline.rounds.filter((r) => r.revision).slice(-1)[0]?.revision?.changeSummary) || '自动流水线修订稿',
    changedRegions: pipeline.rounds.flatMap((r) => (r.revision && r.revision.changedRegions) || []),
    resolvedObservationIds: pipeline.baselineIssueIds || [], remainingObservations: remainingIssues,
    source: 'pipeline', pipeline,
  } : null
  const candidate = pipelineCandidate || (revision ? { ...revision, baseline: ch.content, source: 'manual' } : null)
  const runReview = async () => {
    if (busy) return
    setReviewing(true); setError(''); setRevision(null); setPipeline(null)
    try {
      const res = await runWithSignal('ai.reviewChapter', { worldId: world.id, chapterId })
      applyResult(res); toast(`审稿完成：${res.observations.length} 条带引用的观察${res.score !== null && res.score !== undefined ? `，评分 ${res.score}` : ''}。审稿没有改动正文。`, 'success')
    } catch (err) { setError(err.message || '审稿失败') } finally { setReviewing(false) }
  }
  const runPipeline = async () => {
    if (busy) return
    if(!window.confirm('整章校核与修订最多需要 '+(1+2*rounds)+' 次模型调用，可能产生费用。继续？'))return
    setPipelineBusy(true); setError(''); setRevision(null); setPipeline(null)
    try {
      const res = await runWithSignal('ai.pipelineChapter', { worldId: world.id, chapterId, rounds: Number(rounds) || 2, instruction: instruction.trim() })
      applyResult(res); setPipeline(res)
      const msg = res.error ? `自动流水线在第 ${res.rounds.length} 轮中断：${res.error}` : res.changed
        ? `自动流水线完成：初始 ${res.initialReview.score ?? '—'} 分 → 候选稿 ${res.finalScore ?? '—'} 分；还剩 ${res.unresolvedIssueCount} 个问题。候选稿尚未写入正文。`
        : (initialIssueCount(res) ? '自动流水线没有产生可用的修订稿，正文未改动。' : '自动审稿完成：没有发现需要修订的问题。')
      toast(msg, res.error ? 'error' : 'success')
    } catch (err) { setError(err.message || '批量修订失败') } finally { setPipelineBusy(false) }
  }
  const runRevise = async () => {
    if (busy) return
    if (!selected.length) { toast('先勾选至少一条审稿观察（问题或备注），再让 AI 按所选问题修订。也可以直接点「审稿并修订」，不用手填任何东西。', 'error'); return }
    setRevising(true); setError(''); setPipeline(null)
    try {
      const res = await runWithSignal('ai.reviseChapter', { worldId: world.id, chapterId, observationIds: selected, instruction: instruction.trim() })
      setRevision(res)
    } catch (err) { setError(err.message || '修订失败') } finally { setRevising(false) }
  }
  const adopt = () => {
    if (!candidate || adopting) return
    const srcText = candidate.source === 'pipeline' ? `自动流水线（${candidate.pipeline.rounds.length} 轮修订 + 复审）` : '手动勾选观察修订'
    confirm({
      title: '采用这份修订稿？', message: `会用修订稿替换本章当前正文（${wordCount(candidate.revisedContent)} 字），并把本次处理的观察标为「已应用」。来源：${srcText}；审稿与修订分离，替换前不会自动改稿；替换后仍可用顶栏撤销。\n\n改动说明：${candidate.changeSummary || '（未提供）'}`, danger: false, confirmLabel: '采用修订稿',
      onConfirm: async () => {
        setAdopting(true)
        try {
          const res = await api('chapter.applyRevision', {
            worldId: world.id, chapterId, revisedContent: candidate.revisedContent,
            resolvedObservationIds: candidate.resolvedObservationIds || selected, remainingObservations: candidate.remainingObservations || [],
            changeSummary: candidate.changeSummary || '',
          })
          applyResult(res); setRevision(null); setPipeline(null); toast('修订稿已应用到章节正文；顶栏撤销 / Ctrl+Z 可以撤回', 'success'); onClose()
        } catch (err) { setError(err.message || '应用修订失败'); setAdopting(false) }
      },
    })
  }
  const requestClose = () => {
    if (candidate || pipeline || instruction.trim()) {
      confirm({ title: '关闭审稿窗口？', message: '当前有未采用的流水线结果/修订候选或未提交的修订要求，关闭会丢失它们；正文不会被改动。', danger: true, confirmLabel: '放弃并关闭', cancelLabel: '继续查看', onConfirm: onClose })
      return
    }
    onClose()
  }
  return h(Modal, {
    title:'整章校核与批量修订 · '+ch.title, subtitle:'使用已保存正文与关联设定。修订稿经确认才会写入正文。',icon: 'check', size: 'xl', onClose: requestClose,
    footer: [busy?h('span',{key:'time',role:'status'},'正在处理 · '+elapsed+' 秒'):null,busy?h(Btn,{key:'stop',onClick:()=>reviewingCall.current?.abort()},'停止调用'):h(Btn,{key:'review',onClick:runReview},'仅审稿'),h(Btn,{key:'auto',variant:'primary',disabled:busy,onClick:runPipeline},'审稿并修订'),h(Btn,{key:'close',variant:'ghost',onClick:requestClose},'关闭')],
  },
    h('div', { className: 'wl-review' },
      h('div', { className: 'wl-review-auto' },
        h('div', { className: 'wl-review-auto-head' },
          h('div', null,
            h('div', { className: 'wl-review-kicker' }, h(Icon, { name: 'sparkles', size: 13 }), '自动审稿修订流水线', h('span', { className: 'wl-badge is-gold' }, '37 维审稿 · 自动修订 · 复审')),
            h('div', { className: 'wl-tiny wl-muted', style: { lineHeight: 1.6, marginTop: 3 } }, '先校核，再按问题修订并复审。仅生成候选稿，保留原文。')),
          h('div', { className: 'wl-review-actions' },
            h('label', { className: 'wl-inline-label' }, '最多',
              h('select', { className: 'wl-select wl-select-sm', value: rounds, onChange: (e) => setRounds(Number(e.target.value)), 'aria-label': '自动修订最多轮数' }, [1, 2, 3].map((n) => h('option', { key: n, value: n }, `${n} 轮`)))),
            null)),
        pipelineBusy ? h('div', { className: 'wl-pipeline-progress' }, h(Icon, { name: 'refresh', size: 13 }), 'AI 正在跑审稿与修订；长章节可能需要 1–3 分钟，期间可以取消（关闭窗口不会保存候选稿）。') : null,
        pipeline ? h('div', { className: 'wl-pipeline-result' },
          h('div', { className: 'wl-pipeline-head' },
            h('span', { className: 'wl-badge is-gold' }, '流水线结果'),
            h('span', { className: 'wl-badge' }, `初始：${pipeline.initialReview.score ?? '未评分'} 分 · ${initialIssues.length} 个问题`),
            pipeline.changed ? h('span', { className: 'wl-badge is-gold' }, `候选：${pipeline.finalScore ?? '未评分'} 分 · 还剩 ${pipeline.unresolvedIssueCount} 个问题`) : h('span', { className: 'wl-badge' }, '没有产生修订稿'),
            pipeline.error ? h('span', { className: 'wl-badge' }, '中途出错') : null),
          pipeline.error ? h('div', { className: 'wl-ai-error', role: 'alert' }, h(Icon, { name: 'alert', size: 14 }), h('span', null, pipeline.error)) : null,
          (pipeline.rounds || []).length ? h('div', { className: 'wl-pipeline-rounds' }, pipeline.rounds.map((r) => h('div', { key: r.round, className: 'wl-round' },
            r.error ? `第 ${r.round} 轮：出错 — ${r.error}` : `第 ${r.round} 轮：${r.changed ? '已修订' : '没有有效改动'}；复审 ${r.review?.score ?? '未评分'} 分 · ${r.review?.passed === false ? '未通过' : r.review?.passed === true ? '通过' : '无判定'} · 还剩 ${r.remainingIssues} 个问题${r.revision?.changeSummary ? ` · ${excerpt(r.revision.changeSummary, 70)}` : ''}`))) : h('div', { className: 'wl-round' }, initialIssues.length ? '初始有 issue，但没有进入修订轮次。' : '初始审稿没有 issue，未进入修订。'),
          remainingIssues.length ? h('div', { className: 'wl-pipeline-remaining' }, h('b', null, `候选稿复审仍有 ${remainingIssues.length} 个问题：`), remainingIssues.slice(0, 4).map((o, i) => h('div', { key: o.id || i, className: 'wl-tiny wl-muted' }, `· ${o.dimensionId ? `#${o.dimensionId} ` : ''}${o.dimension || ''}：${excerpt(o.summary, 90)}${o.quoteVerified === false ? '（引用未匹配）' : ''}`))) : null,
          h('div', { className: 'wl-tiny wl-dim', style: { marginTop: 4 } }, pipeline.changed ? '下方「修订候选」是最终稿；点「采用修订到正文」并再次确认才会替换正文。' : (pipeline.initialReview.observations.some((o) => o.severity === 'issue') ? '模型没有返回可用的修订稿或修订后无变化；可以查看下面的观察，手动补要求后再试。' : '审稿没有发现需要修订的 issue。'))) : null),
      h('div', { className: 'wl-review-top' },
        h('div', { className: 'wl-review-kicker' }, h(Icon, { name: 'info', size: 13 }), '本地规则检查（零 token）', h('span', { className: 'wl-side-count' }, `${localIssueCount} 问题 · ${localChecks.length - localIssueCount} 备注`)),
        null),
      h('p', { className: 'wl-small wl-muted', style: { margin: '0 0 8px', lineHeight: 1.6 } }, '本地规则检查时间、锚点、POV 生死/出生、角色与地点、事件参与者、未处理冲突，以及段落等长/套话密度/公式化转折/列表式结构等 AI 生成痕迹；AI 审稿负责 37 维语义层（设定、时间线、视角、信息边界、节奏、简报偏离等）。文笔偏好只作备注，不计入问题。'),
      error ? h('div', { className: 'wl-ai-error', role: 'alert' }, h(Icon, { name: 'alert', size: 14 }), h('span', null, error), h('button', { type: 'button', className: 'wl-row-act', onClick: () => setError(''), title: '关闭' }, h(Icon, { name: 'close', size: 12 }))) : null,
      h('div', { className: 'wl-review-section-title' }, '本地规则检查', h('span', { className: 'wl-side-count' }, localChecks.length)),
      localChecks.length === 0 ? h('div', { className: 'wl-review-empty' }, '本地规则没有发现需要标注的问题。') :
        h('div', { className: 'wl-obs-list' }, localChecks.map((c) => h(ObservationCard, { key: c.id, obs: c, local: true }))),
      h('div', { className: 'wl-review-section-title' }, 'AI 审稿观察（37 维 · 证据引用）',
        lastReview ? h('span', { className: 'wl-tiny wl-dim' }, `上次审稿：${new Date(lastReview.at).toLocaleString('zh-CN', { hour12: false })}${lastReview.score !== null && lastReview.score !== undefined ? ` · ${lastReview.score} 分` : ''}${lastReview.passed === false ? ' · 未通过' : lastReview.passed === true ? ' · 通过' : ''}${lastReview.parsed === false ? ' · 不可用' : ''}`) : null),
      observations.length === 0
        ? h('div', { className: 'wl-review-empty' }, '还没有 AI 审稿意见。点上方「一键审稿并修订」或「只让 AI 审稿」；每条观察都带 37 维编号与原文引用，没有通过原文校验的引用会标出来。')
        : h('div', { className: 'wl-obs-list' }, observations.map((o) => h(ObservationCard, { key: o.id, obs: o, selectable: o.status !== 'applied', checked: selected.includes(o.id), onToggle: () => toggle(o.id) }))),
      h('div', { className: 'wl-review-revise' },
        h('div', { className: 'wl-review-section-title' }, '手动修订（可选）', h('span', { className: 'wl-side-count' }, selected.length ? `已勾选 ${selected.length} 条` : '尚未勾选')),
        h('div', { className: 'wl-tiny wl-muted', style: { lineHeight: 1.6 } }, '只修订勾选的问题，额外要求可留空。'),
        h('textarea', { className: 'wl-textarea wl-textarea-sm', rows: 2, value: instruction, placeholder: '可选：额外修订要求（自动流水线也可以用它；留空也能跑）…', onChange: (e) => setInstruction(e.target.value) }),
        h('div', { className: 'wl-row', style: { justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' } },
          h('span', { className: 'wl-tiny wl-dim' }, styleRef ? `文风参考：${styleRef.name}（只作写法指导，已注入修订）` : '未启用文风参考'),
          h(Btn, { size: 'sm', variant: 'soft', icon: revising ? 'refresh' : 'edit', onClick: runRevise, disabled: busy || selected.length === 0 }, revising ? 'AI 正在修订…' : '按所选问题修订（AI）'))),
      candidate ? h('div', { className: 'wl-revision-preview' },
        h('div', { className: 'wl-revision-head' },
          h('div', null, h('div', { className: 'wl-review-section-title', style: { margin: 0 } }, h(Icon, { name: 'edit', size: 13 }), candidate.source === 'pipeline' ? '流水线修订候选（尚未写入正文）' : '手动修订候选（尚未写入正文）'),
            h('div', { className: 'wl-tiny wl-muted' }, candidate.changeSummary || '（没有改动说明）')),
          h('div', { className: 'wl-row', style: { gap: 6 } },
            h(Btn, { size: 'sm', variant: 'ghost', onClick: () => { setRevision(null); setPipeline(null) }, disabled: adopting }, '放弃候选'),
            h(Btn, { size: 'sm', variant: 'primary', icon: 'check', onClick: adopt, disabled: adopting }, adopting ? '应用中…' : '采用修订到正文'))),
        (candidate.changedRegions || []).length ? h('div', { className: 'wl-revision-diffs' }, candidate.changedRegions.slice(0, 8).map((r, i) => h('div', { key: i, className: 'wl-revision-diff' }, h('span', { className: 'wl-diff-del' }, r.before || '（无）'), h(Icon, { name: 'arrowRight', size: 12 }), h('span', { className: 'wl-diff-add' }, r.after || '（无）')))) : null,
        h('div', { className: 'wl-revision-cols' },
          h('div', { className: 'wl-revision-col' }, h('b', null, `当前正文 · ${wordCount(candidate.baseline ?? ch.content)} 字`), h('pre', null, candidate.baseline ?? ch.content ?? '（空）')),
          h('div', { className: 'wl-revision-col is-new' }, h('b', null, `修订候选 · ${wordCount(candidate.revisedContent)} 字${candidate.source === 'pipeline' ? ` · 复审 ${pipeline?.finalScore ?? '—'} 分` : ''}`), h('pre', null, candidate.revisedContent || '（空）')))) : null)
  )
}

function initialIssueCount(pipeline) {
  return pipeline && pipeline.initialReview ? pipeline.initialReview.observations.filter((o) => o.severity === 'issue' && !o.unavailable).length : 0
}

