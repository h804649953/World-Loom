/* App shell, project menu, global search, history/saves/shortcuts, and modal router. */

function highlightMatch(text, q) {
  const s = cleanText(text)
  const query = cleanText(q).trim()
  if (!query) return s
  const re = new RegExp(query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi')
  const out = []; let last = 0; let m
  while ((m = re.exec(s)) !== null) {
    if (m.index > last) out.push(s.slice(last, m.index))
    out.push(h('mark', { key: `m-${m.index}` }, m[0]))
    last = m.index + m[0].length
    if (m[0].length === 0) break
  }
  if (last < s.length) out.push(s.slice(last))
  return out
}

function buildSearchIndex(world) {
  const items = []
  const unit = world.time.unit || '年'
  for (const i of world.inspirations) {
    const title = i.title || '未命名灵感'; const text = rawText(i)
    items.push({
      kind: 'inspiration', group: '灵感', id: i.id, title, text,
      searchText: `${title} ${text} ${(i.tags || []).join(' ')} ${i.type} ${T.sources[i.source && i.source.kind] || ''} ${(i.source && i.source.ref) || ''}`,
      time: i.time && (i.time.from !== null || i.time.to !== null) ? { from: i.time.from, to: i.time.to } : null,
      meta: `${i.type}${i.regionId ? ` · ${regionLabel(world, i.regionId)}` : ''}${i.anchor ? ' · ★主灵感' : ''}`, sortKey: i.anchor ? 0 : 1,
    })
  }
  for (const s of (world.series || [])) {
    const chs = world.chapters.filter((c) => c.seriesId === s.id).sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0))
    const chaptersText = chs.map((c) => `${c.title} ${c.summary || ''} ${c.content || ''}`).join(' ')
    items.push({
      kind: 'series', group: '系列', id: s.id, title: s.title || '未命名系列',
      text: `${s.description || ''} ${chaptersText}`.trim(),
      searchText: `${s.title} ${s.description || ''} ${chaptersText} ${(T.seriesKinds[s.kind] || {}).label || ''} ${s.affectsWorld ? '影响世界 世界史' : '故事'}`,
      time: null, meta: `${(T.seriesKinds[s.kind] || {}).label || '系列'} · ${chs.length} 章${s.affectsWorld ? ' · 世界史' : ''}`, sortKey: s.affectsWorld ? 0 : 1,
    })
  }
  for (const c of (world.chapters || [])) {
    const s = seriesOf(world, c.seriesId)
    const tl = s ? seriesTimeline(world, s.id) : null
    const ct = tl ? tl.chapterTimes.find((x) => x.chapterId === c.id) : null
    const pov = charOf(world, c.povCharacterId)
    items.push({
      kind: 'chapter', group: '章节', id: c.id, seriesId: c.seriesId, title: `${s ? s.title : '系列'} · ${c.title || '未命名章节'}`,
      text: c.summary || excerpt(c.content || '', 200),
      searchText: `${c.title} ${c.summary || ''} ${c.content || ''} ${s ? s.title : ''} ${pov ? pov.name : ''} ${(c.characterIds || []).map((id) => (charOf(world, id) || {}).name || '').join(' ')} ${c.time && c.time.label || ''}`,
      time: c.worldAt !== null && c.worldAt !== undefined ? { from: c.worldAt, to: c.worldAt } : null,
      meta: `${ct && c.time && c.time.label ? c.time.label : (ct ? (ct.source === 'fuzzy' ? '模糊顺延' : `${ct.from}–${ct.to} ${tl.unit}`) : '未设时间')}${s && s.affectsWorld ? ' · 世界史' : ''}${c.worldAt !== null && c.worldAt !== undefined ? ` · 世界纪年 ${c.worldAt}` : ''}`, sortKey: 2,
    })
  }
  for (const e of (world.events || [])) {
    const names = (e.participantIds || []).map((id) => (charOf(world, id) || {}).name || '').join(' ')
    const ch = e.chapterId ? chapterOf(world, e.chapterId) : null
    const s = e.seriesId ? seriesOf(world, e.seriesId) : (ch ? seriesOf(world, ch.seriesId) : null)
    items.push({
      kind: 'event', group: '事件', id: e.id, chapterId: e.chapterId || null, seriesId: e.seriesId || null,
      time: { from: e.at, to: e.end ?? e.at }, title: e.title || '未命名事件', text: e.summary || '',
      searchText: `${e.title} ${e.summary || ''} ${names} ${regionLabel(world, e.regionId)} ${s ? s.title : ''} ${ch ? ch.title : ''}`,
      meta: `${formatTimeNumber(e.at, unit)}${e.end !== null && e.end !== undefined ? `–${formatTimeNumber(e.end, unit)}` : ''}${ch ? ` · 章节《${ch.title}》` : (s ? ` · 系列《${s.title}》` : ' · 世界事件')}`, sortKey: 1,
    })
  }
  for (const l of (world.lore || [])) {
    items.push({
      kind: 'lore', group: '世界设定', id: l.id, title: l.title || '未命名设定', text: l.content || '',
      searchText: `${l.title} ${l.content || ''} ${l.category || ''} ${regionLabel(world, l.regionId)}`,
      time: l.time && (l.time.from !== null || l.time.to !== null) ? { from: l.time.from, to: l.time.to } : null,
      meta: `${l.category || '设定'}${l.regionId ? ` · ${regionLabel(world, l.regionId)}` : ''}${l.mapVisible ? ' · 地图钉点' : ''}`, sortKey: 2,
    })
  }
  for (const c of (world.characters || [])) {
    items.push({
      kind: 'character', group: '人物', id: c.id, title: c.name || '未命名角色', text: `${c.alias || ''} ${c.title || ''} ${c.faction || ''} ${c.notes || ''}`.trim(),
      searchText: `${c.name} ${c.alias || ''} ${c.title || ''} ${c.faction || ''} ${(c.tags || []).join(' ')} ${c.notes || ''} ${c.alignment || ''}`,
      time: null, meta: `${c.title || '角色'}${c.faction ? ` · ${c.faction}` : ''}`, sortKey: 2,
    })
  }
  for (const r of (world.regions || [])) {
    items.push({
      kind: 'region', group: '地点', id: r.id, title: r.name || '未命名区域', text: r.notes || '',
      searchText: `${r.name} ${r.notes || ''} ${r.kind === 'nature' ? (T.natureTypes[r.natureType] || '自然地理') : T.regionKinds[r.kind]} ${layerName(world, r.layerId)}`,
      time: null, meta: `${r.kind === 'nature' ? (T.natureTypes[r.natureType] || '自然地理') : T.regionKinds[r.kind]}${r.layerId && r.layerId !== T.defaultLayerId ? ` · ${layerName(world, r.layerId)}` : ''}`, sortKey: 3,
    })
  }
  for (const rt of (world.routes || [])) {
    items.push({
      kind: 'route', group: '道路 / 连接', id: rt.id, title: rt.name || '未命名道路', text: [rt.condition, rt.notes].filter(Boolean).join(' · '),
      searchText: `${rt.name} ${rt.fromRegionId ? regionLabel(world, rt.fromRegionId) : ''} ${rt.toRegionId ? regionLabel(world, rt.toRegionId) : ''} ${rt.condition || ''} ${rt.notes || ''} ${(T.routeKinds[rt.kind] || {}).label || ''}`,
      time: null, meta: `${regionLabel(world, rt.fromRegionId)} ↔ ${regionLabel(world, rt.toRegionId)}${rt.condition ? ' · 有通行条件' : ''}`, sortKey: 2,
    })
  }
  for (const l of (world.layers || [])) {
    items.push({
      kind: 'layer', group: '空间层级', id: l.id, title: l.name || '未命名层级', text: l.notes || '',
      searchText: `${l.name} ${l.notes || ''} ${(T.layerKinds[l.kind] || {}).label || ''}`,
      time: null, meta: `${(T.layerKinds[l.kind] || {}).label || l.kind}${l.scopeRegionId ? ` · ${regionLabel(world, l.scopeRegionId)}` : ''}`, sortKey: 2,
    })
  }
  return items
}

function SearchModal({ onClose }) {
  const app = useApp()
  const { world, setTab, setStageMode, setStageRequest, openInWorkshop, openModal, setWorkshopFocus } = app
  const [mode, setMode] = useState('all')
  const [q, setQ] = useState('')
  const [fromQ, setFromQ] = useState('')
  const [toQ, setToQ] = useState('')
  const inputRef = useRef(null)
  useEffect(() => { const t = setTimeout(() => { if (inputRef.current) inputRef.current.focus() }, 40); return () => clearTimeout(t) }, [])
  const index = useMemo(() => buildSearchIndex(world), [world])
  const results = useMemo(() => {
    const query = q.trim()
    const from = parseNumField(fromQ); const to = parseNumField(toQ)
    const timeRangeQ = from !== null || to !== null
    const hits = []
    for (const item of index) {
      let score = 0
      if (mode === 'time') {
        if (!item.time) continue
        const a = item.time.from; const b = item.time.to ?? item.time.from
        const lo = from ?? -Infinity; const hi = to ?? Infinity
        if (a !== null && a !== undefined && a > hi) continue
        if (b !== null && b !== undefined && b < lo) continue
        if (query) { score = fuzzyScore(query, `${item.title} ${item.text}`); if (score <= 0) continue } else score = 60
        hits.push({ item, score: score + (item.kind === 'event' ? 4 : 0) }); continue
      }
      if (timeRangeQ && (mode === 'all' || mode === 'event')) {
        if (!item.time) continue
        const a = item.time.from; const b = item.time.to ?? item.time.from
        if (from !== null && b !== null && b !== undefined && b < from) continue
        if (to !== null && a !== null && a !== undefined && a > to) continue
      }
      if (mode === 'name') { if (!query) continue; const s = fuzzyScore(query, item.title); if (s > 0) hits.push({ item, score: s }) }
      else if (mode === 'event') {
        if (!['event', 'chapter', 'series'].includes(item.kind)) continue
        if (!query) { hits.push({ item, score: 50 + (item.kind === 'event' ? 5 : 0) }); continue }
        const s = fuzzyScore(query, `${item.title} ${item.text}`); if (s > 0) hits.push({ item, score: s + (item.kind === 'event' ? 5 : 0) })
      } else if (mode === 'fuzzy') { if (!query) continue; const s = fuzzyScore(query, `${item.title} ${item.searchText}`); if (s >= 20) hits.push({ item, score: s }) }
      else {
        if (!query) { if (timeRangeQ) hits.push({ item, score: 30 }); else continue }
        else { const s = fuzzyScore(query, `${item.title} ${item.searchText}`); if (s > 0) hits.push({ item, score: s }) }
      }
    }
    hits.sort((a, b) => b.score - a.score || (a.item.sortKey || 0) - (b.item.sortKey || 0))
    return hits.slice(0, 90)
  }, [index, mode, q, fromQ, toQ])
  const grouped = useMemo(() => {
    const groups = []; const map = new Map()
    for (const hit of results) { if (!map.has(hit.item.group)) { map.set(hit.item.group, []); groups.push([hit.item.group, map.get(hit.item.group)]) } map.get(hit.item.group).push(hit) }
    return groups
  }, [results])
  const pickResult = (item) => {
    onClose()
    if (item.kind === 'inspiration') openModal('inspiration', { item: inspOf(world, item.id) })
    else if (item.kind === 'series') openInWorkshop('series', item.id)
    else if (item.kind === 'chapter') openInWorkshop('chapter', item.id)
    else if (item.kind === 'event') { const e = world.events.find((x) => x.id === item.id); if (e) openModal('event', { item: e }) }
    else if (item.kind === 'lore') openInWorkshop('lore', item.id)
    else if (item.kind === 'character') { setStageMode('people'); setStageRequest({ characterId: item.id, nonce: Date.now() }); setTab('stage') }
    else if (item.kind === 'region') { setStageMode('map'); setStageRequest({ regionId: item.id, focus: true, nonce: Date.now() }); setTab('stage') }
    else if (item.kind === 'route') { setStageMode('map'); setStageRequest({ routeId: item.id, layerId: 'all', nonce: Date.now() }); setTab('stage') }
    else if (item.kind === 'layer') { setStageMode('map'); setStageRequest({ layerId: item.id, nonce: Date.now() }); setTab('stage') }
  }
  const hasInput = q.trim() || fromQ || toQ || mode === 'event'
  const hint = mode === 'time' ? '按世界时间轴检索：灵感有效时间、事件、设定与章节的世界纪年锚点会参与；故事内的独立时间标签请切到「全部」或「模糊」按文字找。留空一侧表示不限。'
    : mode === 'event' ? '事件检索：列出所有事件、章节与系列；可以输入关键词，或用世界时间范围筛选。'
      : mode === 'name' ? '名称检索：只匹配标题、人名、地名、事件名。'
        : mode === 'fuzzy' ? '模糊检索：允许漏字、错序与不完整记忆，按相似度排序。'
          : '在灵感、系列、章节、事件、设定、人物、地点、道路、层级中一起找；按 Ctrl / ⌘ + K 随时打开。'
  return h(Modal, { title: '检索', subtitle: hint, icon: 'search', size: 'lg', onClose, bodyClass: 'wl-search-modal-body' },
    h('div', { className: 'wl-search-modal' },
      h('div', { className: 'wl-search-input-row' },
        h(Icon, { name: 'search', size: 17 }),
        h('input', { ref: inputRef, value: q, placeholder: mode === 'time' ? '可选：再按关键词过滤…' : '搜名称、事件、灵感、人物、地点、道路，或一句模糊的印象…', onChange: (e) => setQ(e.target.value), 'aria-label': '检索关键词' }),
        q ? h(IconBtn, { icon: 'close', label: '清空关键词', onClick: () => setQ('') }) : null),
      h('div', { className: 'wl-search-filters' },
        h(Segmented, { size: 'sm', value: mode, onChange: setMode, options: [{ value: 'all', label: '全部' }, { value: 'name', label: '名称' }, { value: 'time', label: '时间' }, { value: 'event', label: '事件' }, { value: 'fuzzy', label: '模糊' }] }),
        (mode === 'time' || mode === 'all' || mode === 'event') ? h('div', { className: 'wl-search-time' },
          h(Icon, { name: 'clock', size: 13 }),
          h('input', { className: 'wl-input', type: 'number', step: 'any', value: fromQ, placeholder: `起始（${world.time.unit}）`, 'aria-label': '起始世界时间', onChange: (e) => setFromQ(e.target.value) }),
          h('span', null, '–'),
          h('input', { className: 'wl-input', type: 'number', step: 'any', value: toQ, placeholder: `结束（${world.time.unit}）`, 'aria-label': '结束世界时间', onChange: (e) => setToQ(e.target.value) }),
          h('button', { type: 'button', className: 'wl-btn wl-btn-ghost wl-btn-xs', onClick: () => { setFromQ(''); setToQ('') } }, '清空时间')) : null),
      !hasInput && (mode === 'all' || mode === 'name' || mode === 'event' || mode === 'fuzzy')
        ? h('div', { className: 'wl-search-empty' }, h(Icon, { name: 'search', size: 22, className: 'wl-dim' }), h('div', { style: { marginTop: 8 } }, mode === 'event' ? '输入关键词，或直接点结果查看所有事件、章节与系列。' : '输入关键词开始检索；切到「时间」可以按世界时间区间找。'))
        : grouped.length === 0
          ? h('div', { className: 'wl-search-empty' }, h(Icon, { name: 'compass', size: 22, className: 'wl-dim' }), h('div', { style: { marginTop: 8 } }, '没有找到相符的条目。试试更短的关键词、换一个字，或切到「模糊」。'))
          : h('div', { className: 'wl-search-results' }, grouped.map(([group, list]) => h(React.Fragment, { key: group },
            h('div', { className: 'wl-search-group' }, `${group} · ${list.length}`),
            list.map(({ item }, ix) => {
              let snippetText = item.text || ''; const query = q.trim()
              if (query) { const idx = snippetText.toLowerCase().indexOf(query.toLowerCase()); if (idx > 0) snippetText = `…${snippetText.slice(Math.max(0, idx - 24), idx + 100)}…`; else snippetText = excerpt(snippetText, 110) } else snippetText = excerpt(snippetText, 110)
              const badge = item.kind === 'inspiration' ? { short: (T.types[inspOf(world, item.id)?.type] || { short: '灵' }).short, color: (T.types[inspOf(world, item.id)?.type] || { color: '#7b6bd6' }).color }
                : item.kind === 'character' ? { short: (charOf(world, item.id) || {}).name?.slice(0, 1) || '人', color: charColor({ name: item.title, id: item.id }) }
                  : item.kind === 'series' ? { short: '系', color: '#3b6ea5' } : item.kind === 'chapter' ? { short: '章', color: '#7b6bd6' } : item.kind === 'event' ? { short: '事', color: '#d97757' }
                    : item.kind === 'lore' ? { short: '设', color: '#3d9a8b' } : item.kind === 'route' ? { short: '路', color: '#8b7a63' } : item.kind === 'layer' ? { short: '层', color: '#6b5bd6' } : { short: '地', color: '#5b83c9' }
              return h('button', { key: `${group}-${item.kind}-${item.id}-${ix}`, type: 'button', className: 'wl-search-result', onClick: () => pickResult(item) },
                h('span', { className: 'wl-type-badge', style: { '--type-color': badge.color, width: 26, height: 26, fontSize: 11 } }, badge.short),
                h('div', { className: 'wl-search-result-main' },
                  h('div', { className: 'wl-search-result-title' }, item.title, item.meta ? h('span', { className: 'wl-badge' }, item.meta) : null),
                  snippetText ? h('div', { className: 'wl-search-result-snippet' }, highlightMatch(snippetText, query)) : null),
                h('span', { className: 'wl-search-result-meta' }, h(Icon, { name: 'chevronRight', size: 13 })))
            }))))
    ))
}

function NewWorldModal({ onClose }) {
  const { applyResult, toast, setTab } = useApp()
  const [title, setTitle] = useState(''); const [template, setTemplate] = useState('blank'); const [saving, setSaving] = useState(false)
  const create = async () => {
    if (!title.trim()) { toast('给新世界起个名字。', 'error'); return }
    setSaving(true)
    try { const res = await api('world.create', { title: title.trim(), template }); applyResult(res); onClose(); setTab('inspirations'); toast(template === 'sample' ? '已从示例复制一个新世界' : '新世界已创建，开始记录灵感吧', 'success') } catch (err) { toast(err.message, 'error'); setSaving(false) }
  }
  return h(Modal, {
    title: '新建世界', subtitle: '每个世界都有独立的灵感库、空间层级、地图、系列/章节、时间轴与状态机。', icon: 'compass', size: 'sm', onClose,
    footer: [h(Btn, { key: 'c', variant: 'ghost', onClick: onClose, disabled: saving }, '取消'), h(Btn, { key: 's', variant: 'primary', icon: 'check', onClick: create, disabled: saving }, saving ? '创建中…' : '创建世界')],
  },
    h('div', { className: 'wl-col', style: { gap: 12 } },
      h(Field, { label: '世界名称', required: true }, h('input', { className: 'wl-input', value: title, placeholder: '比如：灰烬群岛', onChange: (e) => setTitle(e.target.value), onKeyDown: (e) => { if (e.key === 'Enter' && !e.nativeEvent.isComposing && e.keyCode !== 229 && !saving) create() } })),
      h(Field, { label: '起点', hint: '空白世界从零开始；复制示例会带上「盐潮纪」v2 的全部内容（独立层级、地图钉点、道路、系列与章节正文），方便边看边改。' },
        h('div', { className: 'wl-col', style: { gap: 6 } },
          h('label', { className: 'wl-row', style: { cursor: 'pointer' } }, h('input', { type: 'radio', name: 'wl-new-template', checked: template === 'blank', onChange: () => setTemplate('blank') }), h('span', null, '空白世界（推荐从一条灵感开始）')),
          h('label',{className:'wl-row'},h('input',{type:'radio',name:'wl-new-template',checked:template==='northbank',onChange:()=>{setTemplate('northbank');if(!title.trim())setTitle('北岸夜邮')}}),'北岸夜邮 · 四页体验样板'),
          h('label', { className: 'wl-row', style: { cursor: 'pointer' } }, h('input', { type: 'radio', name: 'wl-new-template', checked: template === 'post', onChange: () => setTemplate('post') }), h('span', null, '西风邮局 · 原创西幻样板')),
          h('label', {className:'wl-row'},h('input',{type:'radio',name:'wl-new-template',checked: template === 'sample', onChange: () => setTemplate('sample') }), h('span', null, '复制示例「盐潮纪」作为起点')))))
  )
}

function SavesModal({ onClose }) {
  const app = useApp()
  const { world, applyResult, toast, confirm, setStageRequest, setWorkshopFocus } = app
  const [saves, setSaves] = useState([])
  const [loading, setLoading] = useState(true)
  const [name, setName] = useState(() => `手动存档 · ${new Date().toLocaleString('zh-CN', { hour12: false, month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' })}`)
  const [note, setNote] = useState('')
  const [busy, setBusy] = useState(false)
  const load = async () => { try { const res = await api('save.list', {}); setSaves(res.saves || []) } catch (err) { toast(err.message, 'error') } finally { setLoading(false) } }
  useEffect(() => { load() }, [])
  const create = async () => {
    if (busy) return
    if (!name.trim()) { toast('给存档起个名字，之后回档时好认。', 'error'); return }
    setBusy(true)
    try {
      const res = await api('save.create', { worldId: world.id, name: name.trim(), note: note.trim() })
      applyResult(res); setSaves(res.saves || []); setName(`手动存档 · ${new Date().toLocaleString('zh-CN', { hour12: false, month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' })}`); setNote('')
      toast(`已存档「${res.save.name}」，之后可随时回档`, 'success')
    } catch (err) { toast(err.message, 'error') } finally { setBusy(false) }
  }
  const restore = (s) => confirm({
    title: `回档到「${s.name}」？`, message: `会用这份存档替换当前世界「${s.worldTitle}」的现在内容（灵感、地图、系列章节、设定、事件、人物全部恢复）；回档前的状态会进入撤回历史，可按需 Ctrl+Z 撤回。`, danger: true, confirmLabel: '确认回档',
    onConfirm: async () => {
      try {
        const res = await api('save.restore', { saveId: s.id }); applyResult(res)
        if (setStageRequest) setStageRequest(null); if (setWorkshopFocus) setWorkshopFocus(null)
        onClose(); toast(`已回档到「${s.name}」（回档本身也可撤回）`, 'success')
      } catch (err) { toast(err.message, 'error') }
    },
  })
  const remove = (s) => confirm({
    title: `删除存档「${s.name}」？`, message: '只删除这份存档快照，不影响当前世界，也不影响撤回历史。', danger: true, confirmLabel: '删除存档',
    onConfirm: async () => { try { const res = await api('save.delete', { saveId: s.id }); applyResult(res); setSaves(res.saves || []); toast('存档已删除', 'success') } catch (err) { toast(err.message, 'error') } },
  })
  const cur = saves.filter((s) => s.worldId === world.id)
  const others = saves.filter((s) => s.worldId !== world.id)
  const saveRow = (s) => h('div', { key: s.id, className: 'wl-save-row' },
    h('div', { className: 'wl-save-copy' },
      h('div', { className: 'wl-save-name' }, s.name, s.worldId === world.id ? h('span', { className: 'wl-badge' }, '当前世界') : h('span', { className: 'wl-badge' }, s.worldTitle)),
      s.note ? h('div', { className: 'wl-tiny wl-muted' }, s.note) : null,
      h('div', { className: 'wl-tiny wl-dim' }, `${new Date(s.createdAt).toLocaleString('zh-CN', { hour12: false })}${s.worldId !== world.id ? ' · 回档时会切换到这个世界' : ''}`)),
    h('div', { className: 'wl-save-actions' },
      h(Btn, { size: 'xs', icon: 'refresh', onClick: () => restore(s) }, '回档'),
      h(Btn, { size: 'xs', variant: 'ghost', icon: 'trash', onClick: () => remove(s) }, '删除')))
  return h(Modal, {
    title: '本地存档与回档', subtitle: '存档保存在本机数据目录的 history.json 里，不依赖网络。回档会先把你现在的世界状态放进撤回历史，所以回档本身也可以撤回。快捷键：Ctrl / ⌘ + S。', icon: 'save', size: 'lg', onClose,
    footer: [h(Btn, { key: 'close', variant: 'ghost', onClick: onClose }, '完成')],
  },
    h('div', { className: 'wl-saves-modal' },
      h('div', { className: 'wl-save-form' },
        h(Field, { label: '存档名称', required: true }, h('input', { className: 'wl-input', value: name, onChange: (e) => setName(e.target.value), placeholder: '例如：改稿前 / 第一版世界观 / 圆设定之前', onKeyDown: (e) => { if (e.key === 'Enter' && !e.nativeEvent.isComposing && e.keyCode!==229 && !busy) create() } })),
        h(Field, { label: '备注（可选）' }, h('input', { className: 'wl-input', value: note, onChange: (e) => setNote(e.target.value), placeholder: '这份存档为什么值得留下？' })),
        h(Btn, { variant: 'primary', icon: 'save', onClick: create, disabled: busy }, busy ? '保存中…' : '把当前世界存为本地存档')),
      loading ? h(LoadingBlock, { label: '正在读取本地存档…' }) : h('div', { className: 'wl-save-lists' },
        h('div', { className: 'wl-save-section' }, h('div', { className: 'wl-save-section-title' }, h(Icon, { name: 'save', size: 14 }), `当前世界「${world.title}」的存档`, h('span', { className: 'wl-side-count' }, cur.length)),
          cur.length === 0 ? h('div', { className: 'wl-side-empty' }, '还没有当前世界的存档。先在上面写个名字保存一份，再继续大改。') : h('div', { className: 'wl-col', style: { gap: 6 } }, cur.map(saveRow))),
        others.length ? h('div', { className: 'wl-save-section' }, h('div', { className: 'wl-save-section-title' }, h(Icon, { name: 'layers', size: 14 }), '其他世界的存档', h('span', { className: 'wl-side-count' }, others.length)), h('div', { className: 'wl-col', style: { gap: 6 } }, others.map(saveRow))) : null,
        h('div', { className: 'wl-save-tip' }, h(Icon, { name: 'info', size: 13 }), '顶栏的撤销 / 重做按钮（Ctrl/⌘+Z、Ctrl+Shift+Z 或 Ctrl+Y）可以连续撤回最近 60 步各类修改：灵感、锚定台、舞台、故事工坊、AI 采纳与圆设定都在内。')))
  )
}

function ShortcutsModal({ onClose }) {
  const groups = [
    { title: '全局', items: [['Ctrl / ⌘ + Z', '撤销上一步修改（输入框内保留原生文本撤销）'], ['Ctrl + Shift + Z / Ctrl + Y', '重做'], ['Ctrl / ⌘ + S', '打开本地存档（保存 / 回档）'], ['Ctrl / ⌘ + K', '打开全局检索'], ['? 或 F1', '打开这个快捷键表'], ['Alt + 1…4', '切换页签：灵感库 / 锚定台 / 舞台 / 故事工坊'], ['N', '记录一条新灵感'], ['Esc', '关闭最上层弹窗 / 确认框']] },
    { title: '章节写作', items: [['Ctrl / ⌘ + Enter', '保存当前章节'], ['切换章节 / 页签 / 离开故事工坊', '有未保存修改时会先询问：保存、放弃或继续编辑']] },
    { title: '舞台地图', items: [['滚轮', '以指针为中心缩放地图'], ['拖动空白处', '平移地图'], ['布局编辑', '拖动区域即可保存位置'], ['多选灵感', '点击地图或边栏里的灵感加入 / 移出 AI 共创素材']] },
    { title: '圆设定', items: [['切换方案', '补充说明不为空时会询问：保留 / 清空 / 取消'], ['重新生成 AI 圆场说法', '会先确认清除当前补充说明'], ['和 AI 多轮讨论', '聊完可把落实包带回弹窗确认，不会自动写入']] },
  ]
  return h(Modal, { title: '快捷键与操作约定', subtitle: '输入框里打字时，纯字母 / 数字快捷键不会触发；撤销 / 重做在输入框内保留浏览器原生文本撤销。', icon: 'keyboard', size: 'lg', onClose },
    h('div', { className: 'wl-shortcuts' }, groups.map((g) => h('div', { key: g.title, className: 'wl-shortcut-group' },
      h('div', { className: 'wl-shortcut-title' }, g.title),
      g.items.map(([key, desc]) => h('div', { key, className: 'wl-shortcut-row' }, h('kbd', null, key), h('span', null, desc)))))))
}

function WorldLoomApp() {
  const [store, setStore] = useState(null)
  const [loading, setLoading] = useState(true)
  const [fatal, setFatal] = useState('')
  const [tab,setTabState]=useState(['inspirations','analyze','stage','stories'].includes(loadPrefs().tab)?loadPrefs().tab:loadPrefs().tab==='atlas'?'stage':'inspirations')
  const [stageMode,setStageModeState]=useState('map')
  const [modal, setModal] = useState(null)
  const [toasts, setToasts] = useState([])
  const [confirmCfg, setConfirmCfg] = useState(null)
  const [analysis, setAnalysis] = useState(null)
  const [stageRequest, setStageRequest] = useState(null)
  const [workshopFocus, setWorkshopFocus] = useState(null)
  const [projectMenu, setProjectMenu] = useState(false)
  const [historyMeta, setHistoryMeta] = useState(null)
  const [saves, setSaves] = useState([])
  const menuRef = useRef(null)
  const importRef = useRef(null)
  const guardRef = useRef(null)
  const tabStateRef = useRef(tab); tabStateRef.current = tab
  const modalRef = useRef(modal); modalRef.current = modal
  const histRef = useRef(historyMeta); histRef.current = historyMeta

  const toast = useCallback((message, kind = 'info') => {
    const id = uid('toast')
    setToasts((list) => [...list.slice(-1), { id, message, kind }])
    setTimeout(() => setToasts((list) => list.filter((t) => t.id !== id)), kind === 'error' ? 6000 : 3200)
  }, [])
  const applyResult = useCallback((res) => {
    if (res && res.state) setStore(res.state)
    if (res && res.history) setHistoryMeta(res.history)
    if (res && res.saves) setSaves(res.saves)
  }, [])
  const askConfirm = useCallback((config) => setConfirmCfg(config), [])
  const openModal = useCallback((type, payload = {}) => {
    if (type==='saves' && guardRef.current?.()) { toast('请先保存当前编辑，再创建存档或回档。','error');return }
    setModal({ type, ...payload })
  }, [toast])
  const closeModal = useCallback(() => setModal(null), [])
  const setStageMode = useCallback((v) => { setStageModeState(v); savePrefs({ stageMode: v }) }, [])
  const setLeaveGuard = useCallback((fn) => { guardRef.current = typeof fn === 'function' ? fn : null }, [])
  const setTab = useCallback((v) => {
    if (v === tabStateRef.current) return
    const proceed = () => { guardRef.current = null; setTabState(v); savePrefs({ tab: v }) }
    const guard = guardRef.current
    const g = guard ? guard() : null
    if (g) {
      askConfirm({ title: g.title || '离开当前页面？', message: g.message || '当前页面还有未保存的修改，离开后这些修改会丢失。', danger: true, confirmLabel: '放弃并离开', cancelLabel: '继续编辑', onConfirm: proceed })
      return
    }
    proceed()
  }, [askConfirm])
  const openInWorkshop = useCallback((kind, id) => { setWorkshopFocus({ kind, id, nonce: Date.now() }); setTab('stories') }, [setTab])
  const refresh = useCallback(async () => {
    setLoading(true); setFatal('')
    try { const res = await api('state.get'); setStore(res.state); setHistoryMeta(res.history || null); setSaves(res.saves || []) } catch (err) { setFatal(err.message || '加载失败') } finally { setLoading(false) }
  }, [])
  useEffect(() => { refresh() }, [refresh])

  const doUndo = useCallback(async () => {
    if (!histRef.current || !histRef.current.canUndo) { toast('没有可以撤回的步骤。', 'info'); return }
    const run = async () => {
      try {
        const res = await api('history.undo'); applyResult(res); setStageRequest(null); setWorkshopFocus(null)
        toast(`已撤回：${res.label}`, 'info')
      } catch (err) { toast(err.message, 'error') }
    }
    const g = guardRef.current ? guardRef.current() : null
    if (g) {
      askConfirm({ title: '撤销前先确认', message: `${g.message || '当前页面有未保存的修改'} 撤销会用历史版本覆盖当前编辑区草稿。`, danger: true, confirmLabel: '撤销并覆盖草稿', cancelLabel: '取消', onConfirm: () => { guardRef.current = null; run() } })
      return
    }
    run()
  }, [applyResult, toast, askConfirm])
  const doRedo = useCallback(async () => {
    if (!histRef.current || !histRef.current.canRedo) { toast('没有可以重做的步骤。', 'info'); return }
    const run = async () => {
      try {
        const res = await api('history.redo'); applyResult(res); setStageRequest(null); setWorkshopFocus(null)
        toast(`已重做：${res.label}`, 'success')
      } catch (err) { toast(err.message, 'error') }
    }
    const g = guardRef.current ? guardRef.current() : null
    if (g) {
      askConfirm({ title: '重做前先确认', message: `${g.message || '当前页面有未保存的修改'} 重做会用历史版本覆盖当前编辑区草稿。`, danger: true, confirmLabel: '重做并覆盖草稿', cancelLabel: '取消', onConfirm: () => { guardRef.current = null; run() } })
      return
    }
    run()
  }, [applyResult, toast, askConfirm])

  useEffect(() => {
    const isTyping = (t) => !!(t && t.closest && t.closest('input, textarea, select, [contenteditable="true"]'))
    const onKey = (e) => {
      const mod = e.ctrlKey || e.metaKey
      const key = String(e.key || '').toLowerCase()
      const typing = isTyping(e.target)
      if (mod && key === 'k') {
        e.preventDefault(); e.stopPropagation()
        if (!modalRef.current) openModal('search')
        return
      }
      if (mod && key === 's') {
        e.preventDefault(); e.stopPropagation()
        if (!modalRef.current) openModal('saves')
        return
      }
      if (mod && (key === 'z' || key === 'y') && (!typing || e.target.closest?.('.wl-tl select, .wl-tl input[type=range]'))) {
        if (modalRef.current) return
        e.preventDefault()
        if (key === 'y' || e.shiftKey) doRedo(); else doUndo()
        return
      }
      if (e.altKey && !typing && !modalRef.current && ['1', '2', '3', '4'].includes(e.key)) {
        e.preventDefault()
        const ids = ['inspirations', 'analyze', 'stage', 'stories']; setTab(ids[Number(e.key) - 1])
        return
      }
      if (!mod && !e.altKey && (e.key === '?' || e.key === 'F1') && !typing && !modalRef.current) { e.preventDefault(); openModal('shortcuts'); return }
      if (!mod && !e.altKey && key === 'n' && !typing && !modalRef.current) { e.preventDefault(); openModal('inspiration', {}); return }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [openModal, doUndo, doRedo, setTab])
  useEffect(() => {
    if (!projectMenu) return undefined
    const onDown = (e) => { if (menuRef.current && !menuRef.current.contains(e.target)) setProjectMenu(false) }
    document.addEventListener('mousedown', onDown)
    return () => document.removeEventListener('mousedown', onDown)
  }, [projectMenu])

  const world = store ? (store.worlds.find((w) => w.id === store.activeWorldId) || store.worlds[0] || null) : null
  const worldId = world ? world.id : ''
  const worldUpdated = world ? world.updatedAt : ''
  useEffect(() => {
    if (!worldId) { setAnalysis(null); return undefined }
    let cancelled = false
    api('analyze', { worldId }).then((res) => { if (!cancelled) setAnalysis({ worldId: res.worldId, ...res.analysis }) }).catch(() => {})
    return () => { cancelled = true }
  }, [worldId, worldUpdated])
  const currentAnalysis = analysis && world && analysis.worldId === world.id ? analysis : null

  const allowWorldChange = () => {
    if (!guardRef.current?.()) return true
    setProjectMenu(false)
    toast('当前章节有未保存的修改，请先保存正文、草稿或资料，再管理世界。','error')
    return false
  }
  const switchWorld = async (id) => {
    setProjectMenu(false)
    if (id === world.id || !allowWorldChange()) return
    try { const res = await api('world.setActive', { worldId: id }); applyResult(res); setStageRequest(null); setWorkshopFocus(null); toast('已切换世界', 'info') } catch (err) { toast(err.message, 'error') }
  }
  const exportMd = async () => {
    setProjectMenu(false)
    try { const res = await api('export.markdown', { worldId: world.id }); downloadText(res.filename || '世界观设定.md', res.markdown || '', 'text/markdown;charset=utf-8'); toast('设定集已导出为 Markdown', 'success') } catch (err) { toast(err.message, 'error') }
  }
  const exportPortable=async()=>{
    setProjectMenu(false)
    try{
      const images={}
      for(const id of new Set([world.coverAssetId,...world.inspirations.map(i=>i.imageAssetId)].filter(Boolean))){
        const res=await fetch(assetUrl(id));if(!res.ok)throw Error('图片缺失，无法打包 '+id)
        const blob=await res.blob()
        images[id]=await new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=reject;r.readAsDataURL(blob)})
      }
      downloadText('织境-'+world.title+'.loom.json',JSON.stringify({format:'loom-portable',version:1,world,images}),'application/json;charset=utf-8')
      toast('已导出世界、章节草稿与引用图片。独立存档及聊天记录不随包分享。','success')
    }catch(e){toast(e.message,'error')}
  }
  const exportJson = () => {
    setProjectMenu(false)
    downloadText(`${(world.title || 'world').replace(/[\\/:*?"<>|\s]+/g, '_')}.world-loom.json`, JSON.stringify({ format: 'world-loom-world', version: 2, exportedAt: new Date().toISOString(), world }, null, 2), 'application/json;charset=utf-8')
    toast('工程 JSON 已导出，可用于备份或分享', 'success')
  }
  const importJson = async (file) => {
    setProjectMenu(false)
    if (!file) return
    try {
      const text = await file.text(); let parsed
      try { parsed = JSON.parse(text) } catch { throw new Error('这个文件不是有效的 JSON。') }
      const payload = parsed && parsed.world ? parsed.world : parsed
      if (!payload || typeof payload !== 'object' || !Array.isArray(payload.inspirations)) throw new Error('文件里没有找到织境世界工程（缺少 inspirations 数组）。')
      if(parsed.format==='loom-portable'){
        const map=new Map()
        for(const id of new Set([payload.coverAssetId,...payload.inspirations.map(i=>i.imageAssetId)].filter(Boolean))){
          const url=parsed.images?.[id]
          if(typeof url!=='string')throw Error('图片包不完整')
          map.set(id,(await api('asset.upload',{dataUrl:url})).assetId)
        }
        if(payload.coverAssetId)payload.coverAssetId=map.get(payload.coverAssetId)
        for(const i of payload.inspirations)if(i.imageAssetId)i.imageAssetId=map.get(i.imageAssetId)
      }
      const res = await api('world.import', { world: payload }); applyResult(res); setProjectMenu(false); toast('世界工程已导入为新的世界（旧版工程会自动迁移）', 'success')
    } catch (err) { toast(err.message, 'error') }
  }
  const deleteWorld = () => {
    if (!allowWorldChange()) return
    setProjectMenu(false)
    askConfirm({
      title: `删除世界「${world.title}」？`, message: '这个世界的灵感、地图层级、系列章节、人物、设定与事件都会被永久删除；本地存档不会跟着删除，之后仍可从存档回档到这个世界。建议先导出工程 JSON 备份。', danger: true, confirmLabel: '永久删除这个世界',
      onConfirm: async () => { try { const res = await api('world.delete', { worldId: world.id }); applyResult(res); setStageRequest(null); setWorkshopFocus(null); toast('世界已删除（Ctrl+Z 可撤回）', 'success') } catch (err) { toast(err.message, 'error') } },
    })
  }
  const ctxValue = {
    openLibrary(id,back=false){
      const memory=loomLibraryState(world.id)
      if(id&&(!back||memory.returnId!==id))Object.assign(memory,{returnId:null,picked:id,query:'',type:'all',status:'all',shelf:'all',onlyAnchors:false,mode:'cards',reveal:true})
      setTab('inspirations')
    },
    openMapRecord(kind,id){
      const target={chapter:'chapterId',region:'regionId',route:'routeId',inspiration:'inspirationId',character:'characterId'}[kind]
      if(!target||!id)return
      setStageMode(kind==='character'?'people':'map')
      setStageRequest({[target]:id,focus:true,returnChapter:kind==='chapter'?id:null,nonce:Date.now()})
      setTab('stage')
    },
    state: store, world, analysis: currentAnalysis, loading, toast, confirm: askConfirm, openModal, closeModal, applyResult,
    refresh, setTab, stageMode, setStageMode, stageRequest, setStageRequest, openInWorkshop, workshopFocus, setWorkshopFocus, setLeaveGuard,
    historyMeta, saves, doUndo, doRedo,
  }
  if (!showAppReady(store, loading, fatal)) return h('div', { className: 'wl-panel' }, h('div', { className: 'wl-root' },
    loading && !store ? h(LoadingBlock, { label: '正在打开织境…' }) : null,
    fatal && !store ? h('div', { className: 'wl-page' }, h(EmptyState, { icon: 'alert', title: '织境暂时打不开', desc: fatal, action: h(Btn, { variant: 'primary', icon: 'refresh', onClick: refresh }, '重试') })) : null,
    !loading && !fatal && store && !world ? h(LoadingBlock, { label: '正在准备工作区…' }) : null))

  const pendingConflicts = currentAnalysis ? currentAnalysis.conflicts.filter((c) => !c.resolved && !c.ignored && !c.disposition).length : 0
  const nav = [
    { id: 'inspirations', label: '灵感库', icon: 'inbox', shortcut: 'Alt 1' },
    { id: 'analyze', label: '锚定台', icon: 'anchor', shortcut: 'Alt 2', dot: pendingConflicts > 0, dotTitle: `${pendingConflicts} 处冲突待处理` },
    { id: 'stage', label: '舞台', icon: 'map', shortcut: 'Alt 3' },
    { id: 'stories', label: '故事工坊', icon: 'book', shortcut: 'Alt 4' },
  ]
  let modalNode = null
  if (modal) {
    const key = `${modal.type}:${(modal.item && modal.item.id) || modal.conflictKey || modal.targetSeriesId || modal.chapterId || modal.mode || ''}`
    if(modal.type==='guide')modalNode=h(IdeaGuide,{key,onClose:closeModal})
    else if(modal.type==='gallery')modalNode=h(LoomGallery,{key,onClose:closeModal})
    else if(modal.type==='inspiration') modalNode = h(InspirationModal, { key, item: modal.item, preset: modal.preset, onClose: closeModal })
    else if (modal.type === 'series') modalNode = h(SeriesModal, { key, item: modal.item, onClose: closeModal })
    else if (modal.type === 'lore') modalNode = h(LoreModal, { key, item: modal.item, preset: modal.preset, onClose: closeModal })
    else if (modal.type === 'event') modalNode = h(EventModal, { key, item: modal.item, preset: modal.preset, onClose: closeModal })
    else if (modal.type === 'character') modalNode = h(CharacterModal, { key, item: modal.item, onClose: closeModal })
    else if (modal.type === 'region') modalNode = h(RegionModal, { key, item: modal.item, preset: modal.preset, onClose: closeModal })
    else if (modal.type === 'layer') modalNode = h(LayerModal, { key, item: modal.item, onClose: closeModal })
    else if (modal.type === 'route') modalNode = h(RouteModal, { key, item: modal.item, preset: modal.preset, onClose: closeModal })
    else if (modal.type === 'relation') modalNode = h(RelationModal, { key, relation: modal.relation, fromId: modal.fromId, onClose: closeModal })
    else if (modal.type === 'relations') modalNode = h(RelationsModal, { key, charId: modal.charId, onClose: closeModal })
    else if (modal.type === 'reconcile') modalNode = h(ReconcileModal, { key, conflictKey: modal.conflictKey, initialPlanId: modal.initialPlanId, initialNote: modal.initialNote, extraLore: modal.extraLore, aiSummary: modal.aiSummary, onClose: closeModal })
    else if (modal.type === 'ai') modalNode = h(AiStudioModal, { key, mode: modal.mode, inspirationIds: modal.inspirationIds, conflictKey: modal.conflictKey, targetSeriesId: modal.targetSeriesId, seriesId: modal.seriesId, chapterId: modal.chapterId, onClose: closeModal })
    else if (modal.type === 'review') modalNode = h(ReviewModal, { key, chapterId: modal.chapterId, onClose: closeModal })
    else if (modal.type === 'styles') modalNode = h(StyleRefsModal, { key, onClose: closeModal })
    else if (modal.type === 'icons') modalNode = h(IconLibraryModal, { key, onClose: closeModal })
    else if (modal.type === 'worldSettings') modalNode = h(WorldSettingsModal, { key, onClose: closeModal })
    else if (modal.type === 'healthForm') modalNode = h(HealthFormModal, { key, onClose: closeModal })
    else if (modal.type === 'newWorld') modalNode = h(NewWorldModal, { key, onClose: closeModal })
    else if (modal.type === 'search') modalNode = h(SearchModal, { key, onClose: closeModal })
    else if (modal.type === 'budget') modalNode = h(LoomBudget,{key,onClose:closeModal})
    else if (modal.type === 'lab') modalNode = h(LoomLab,{key,world,onClose:closeModal})
    else if (modal.type === 'connections') modalNode = h(LoomConnections, {key,onClose: closeModal})
    else if (modal.type === 'saves') modalNode = h(SavesModal, { key, onClose: closeModal })
    else if (modal.type === 'shortcuts') modalNode = h(ShortcutsModal, { key, onClose: closeModal })
  }
  const undoTitle = historyMeta && historyMeta.canUndo ? `撤销 (Ctrl+Z)：${historyMeta.undoLabel}` : '撤销 (Ctrl+Z)：没有可撤回的步骤'
  const redoTitle = historyMeta && historyMeta.canRedo ? `重做 (Ctrl+Shift+Z / Ctrl+Y)：${historyMeta.redoLabel}` : '重做 (Ctrl+Shift+Z / Ctrl+Y)：没有可重做的步骤'
  return h(AppContext.Provider, { value: ctxValue },
    h('div', { className: 'wl-panel' },
      h('div', { className: 'wl-root' },
        h('header', { className: 'wl-topbar' },
          h('div', { className: 'wl-brand' },
            h('span', { className: 'wl-brand-mark' }, h(LoomMark, { size: 21 })),
            h('div', { className: 'wl-brand-copy' }, h('span', { className: 'wl-brand-name' }, '织境'), h('span', { className: 'wl-brand-sub' }, 'World Loom'))),
          h('div', { className: 'wl-menu-wrap', ref: menuRef },
            h('button', { type: 'button', className: 'wl-project-btn', onClick: () => setProjectMenu(!projectMenu), 'aria-haspopup': 'menu', 'aria-expanded': projectMenu, title: '切换 / 管理世界 · '+world.title },
              h('span',{className:'wl-world-caption'},'世界'),
              h('span', { className: 'wl-project-name' }, world.title),
              world.isSample ? h('span', { className: 'wl-badge', style: { height: 18, fontSize: 10, padding: '0 5px' } }, '示例') : null,
              h(Icon, { name: 'chevronDown', size: 13 })),
            projectMenu ? h('div', { className: 'wl-menu wl-world-menu', role: 'menu', 'aria-label':'世界管理' },
              h('div', { className: 'wl-menu-label' }, '我的世界 · '+store.worlds.length),
              h('div',{className:'wl-world-list'},
              (store.worlds || []).map((w) => h('button', { key: w.id, title:w.title, type: 'button', role: 'menuitem', className: cls('wl-menu-item', w.id === world.id && 'is-active'), onClick: () => switchWorld(w.id) },
                h('span', { className: 'wl-grow', style: { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } }, w.title),
                w.id === world.id ? h(Icon, { name: 'check', size: 13 }) : null))),
              h('div', { className: 'wl-menu-sep' }),
              h('button', { type: 'button', role: 'menuitem', className: 'wl-menu-item', onClick: () => { if (!allowWorldChange()) return; setProjectMenu(false); openModal('newWorld') } }, h(Icon, { name: 'plus', size: 14 }), '新建世界'),
              h('button', { type: 'button', role: 'menuitem', className: 'wl-menu-item', onClick: () => { setProjectMenu(false); openModal('worldSettings') } }, h(Icon, { name: 'compass', size: 14 }), '世界设置 · 高概念与时间轴'),
              h('button', { type: 'button', role: 'menuitem', className: 'wl-menu-item', onClick: () => { setProjectMenu(false); openModal('icons') } }, h(Icon, { name: 'image', size: 14 }), '图标库 / 生成同风格图标'),
            h('button',{type:'button',role:'menuitem',className:'wl-menu-item',onClick:()=>{setProjectMenu(false);openModal('connections')}},h(Icon,{name:'sparkles',size:14}),'模型与连接'),
            ...[['budget','Token 设置'],['lab','文学实验室']].map(([id,label])=>h('button',{key:id,type:'button',role:'menuitem',className:'wl-menu-item',onClick:()=>{setProjectMenu(false);openModal(id)}},h(Icon,{name:'book',size:14}),label)),
              h('button', { type: 'button', role: 'menuitem', className: 'wl-menu-item', onClick: () => { setProjectMenu(false); openModal('saves') } }, h(Icon, { name: 'save', size: 14 }), '本地存档与回档 (Ctrl+S)'),
              h('button', { type:'button', role:'menuitem', className:'wl-menu-item', title:undoTitle, disabled:!historyMeta?.canUndo, onClick:()=>{setProjectMenu(false);doUndo()} }, h(Icon,{name:'undo',size:14}),'撤销作品上次保存的操作'),
              h('button', { type:'button', role:'menuitem', className:'wl-menu-item', title:redoTitle, disabled:!historyMeta?.canRedo, onClick:()=>{setProjectMenu(false);doRedo()} }, h(Icon,{name:'redo',size:14}),'重做作品上次撤销的操作'),
              h('button', { type:'button', role:'menuitem', className:'wl-menu-item', onClick:()=>{setProjectMenu(false);openModal('ai',{mode:tab==='stories'?'story':'world'})} }, h(Icon,{name:'sparkles',size:14}),'共创长谈'),
              h('button', { type: 'button', role: 'menuitem', className: 'wl-menu-item', onClick: () => { setProjectMenu(false); openModal('shortcuts') } }, h(Icon, { name: 'keyboard', size: 14 }), '快捷键与操作约定'),
              h('div', { className: 'wl-menu-sep' }),
              h('button', { type: 'button', role: 'menuitem', className: 'wl-menu-item', onClick: exportMd }, h(Icon, { name: 'download', size: 14 }), '导出设定集（Markdown）'),
              h('button',{type:'button',role:'menuitem',className:'wl-menu-item',onClick:exportPortable},h(Icon,{name:'download',size:14}),'导出工程包（含引用图片）'),
              h('button', { type: 'button', role: 'menuitem', className: 'wl-menu-item', onClick: exportJson }, h(Icon, { name: 'download', size: 14 }), '导出当前世界数据（JSON）'),
              h('button', { type: 'button', role: 'menuitem', className: 'wl-menu-item', onClick: () => allowWorldChange() && importRef.current && importRef.current.click() }, h(Icon, { name: 'upload', size: 14 }), '导入世界工程（JSON）'),
              h('div', { className: 'wl-menu-sep' }),
              h('button', { type: 'button', role: 'menuitem', className: 'wl-menu-item is-danger', onClick: deleteWorld }, h(Icon, { name: 'trash', size: 14 }), '删除当前世界')) : null),
          h('nav', { className: 'wl-nav', 'aria-label': '主导航' }, nav.map((n) => h('button', {
            key: n.id, type: 'button', className: cls('wl-nav-btn', tab === n.id && 'is-active'), onClick: () => setTab(n.id), title: `${n.label}（${n.shortcut}）`, 'aria-label': n.label, 'aria-current': tab === n.id ? 'page' : undefined,
          }, h(Icon, { name: n.icon, size: 15 }), h('span', { className: 'wl-nav-label' }, n.label), n.dot ? h('span', { className: 'wl-nav-dot', title: n.dotTitle }) : null))),
          h('div', { className: 'wl-top-right' },
            h('button',{className:'wl-top-search',title:'全局图片库',onClick:()=>openModal('gallery')},h(Icon,{name:'image',size:15}),h('span',null,'图片')),
            h('button',{type:'button',className:'wl-top-search wl-save-entry',title:'本地存档与回档 (Ctrl+S)','aria-label':'本地存档与回档',onClick:()=>openModal('saves')},h(Icon,{name:'save',size:15}),h('span',null,'存档')),
            h('button', { type: 'button', className: 'wl-top-search', onClick: () => openModal('search'), title: '全局搜索（Ctrl/⌘ + K）', 'aria-label':'全局搜索' }, h(Icon, { name: 'search', size: 15 }), h('span', null, '全局搜索'), h('kbd', null, 'Ctrl K')))),
        historyMeta?.writeBlocked ? h('div', { role: 'alert', style: { padding: '10px 18px', background: '#fff1cf', color: '#5b390c', borderBottom: '1px solid #e6cd91', fontWeight: 600 } }, '作品处于只读保护：原文件已保留，未确认保存。请先复制未保存的编辑内容，再检查或恢复存档。', h('span', { style: { display: 'block', fontSize: 12, fontWeight: 400 } }, String(historyMeta.writeBlocked))) : null,
        h('main', { className: cls('wl-main', ['stage','atlas'].includes(tab) && 'is-flush') },
          tab === 'inspirations' ? h(InspirationsPage, { key: world.id }) : null,
          tab === 'analyze' ? h(AnalyzePage, { key: world.id }) : null,
          tab === 'stage' ? h(StagePage, { key: world.id }) : null,
          tab === 'stories' ? h(StoryWorkshopPage, { key: world.id }) : null),
        h('input', { ref: importRef, type: 'file', accept: 'application/json,.json', style: { display: 'none' }, onChange: (e) => { const f = e.target.files && e.target.files[0]; e.target.value = ''; if (f) importJson(f) } }),
        h('style',null,LOOM_PAGES_CSS),modalNode,
        h(ConfirmModal, { config: confirmCfg, onClose: () => setConfirmCfg(null) }),
        h(ToastStack, { toasts, onDismiss: (id) => setToasts((list) => list.filter((t) => t.id !== id)) }))))
}

function showAppReady(store, loading, fatal) { return !(loading && !store) && !(fatal && !store) && !(!loading && !fatal && store && !store.worlds?.length) }
