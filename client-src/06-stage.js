/* Stage page: map + people tabs, collapsible information sidebar, detail cards, spatial editors, relation editors. */

const STAGE_DEFAULT_SECTIONS = { layers: true, filters: false, characters: true, lore: true, chapters: true, regions: true, routes: false, insp: false, series: true }

function ChapterStatusBadge({ status }) {
  const label = status === 'active' ? '正在发生' : status === 'past' ? '已发生' : status === 'future' ? '尚未发生' : status === 'other' ? '其他系列' : '时间未定'
  return h('span', { className: cls('wl-badge', 'wl-ch-status', `is-${status || 'active'}`) }, label)
}

function StageDetail({ selected, stateAt, t, chapterStatusMap, onPick, onClose, focusRegion, setStageMode, openModal }) {
  const { world, analysis, applyResult, toast, confirm, openInWorkshop,openLibrary } = useApp()
  if (!selected) return null
  const close = onClose
  if (selected.kind === 'chapter') {
    const ch = chapterOf(world, selected.id); if (!ch) return null
    const s = seriesOf(world, ch.seriesId) || {}
    const st = chapterStatusMap[ch.id] || 'active'
    const tl = seriesTimeline(world, ch.seriesId)
    const ct = tl ? tl.chapterTimes.find((x) => x.chapterId === ch.id) : null
    const pov = charOf(world, ch.povCharacterId)
    return h('div', { className: 'wl-detail wl-detail-rich' },
      h('div', { className: 'wl-detail-head' },
        h('div', { className: 'wl-detail-titles' },
          h('div', { className: 'wl-detail-kicker' }, h('span', { className: 'wl-badge' }, `第 ${(Number(ch.order) || 0) + 1} 章`), s.affectsWorld ? h('span', { className: 'wl-badge is-gold' }, '影响世界') : null, h(ChapterStatusBadge, { status: st }), h('span', { className: 'wl-badge' }, s.title || '系列')),
          h('h3', { className: 'wl-detail-title' }, `《${ch.title}》`)),
        h(IconBtn, { icon: 'close', label: '关闭详情', onClick: close })),
      ch.summary ? h('div', { className: 'wl-detail-text' }, ch.summary) : null,
      h('div', { className: 'wl-detail-meta' },
        h('div', null, h('b', null, '故事时间'), ch.time && ch.time.label ? ch.time.label : (ct && ct.source === 'fuzzy' ? '模糊顺延' : (ct ? `${ct.from}–${ct.to} ${tl.unit}` : '未设定'))),
        ct && ct.source !== 'fuzzy' ? h('div', null, h('b', null, '时间坐标'), `${ct.from}–${ct.to} ${tl.unit} · ${T.reliability[ct.reliability] || ''}${ct.reliability === 'unreliable' ? ' · 记忆/叙述可能错乱' : ''}`) : null,
        ch.time && ch.time.note ? h('div', null, h('b', null, '时间备注'), ch.time.note) : null,
        h('div', null, h('b', null, '视角 / 地点'), `${pov ? pov.name : '未设置'}${ch.regionId ? ` · ${regionLabel(world, ch.regionId)}` : ''}${ch.layerId ? ` · ${layerName(world, ch.layerId)}` : ''}`),
        ch.worldAt !== null && ch.worldAt !== undefined ? h('div', null, h('b', null, '世界纪年锚点'), `${formatTimeNumber(ch.worldAt, world.time.unit)}（用于角色/区域状态跳转）`) : null,
        (ch.linkedInspirationIds || []).length ? h('div', null, h('b', null, '关联灵感'), `${ch.linkedInspirationIds.length} 条 · 选中时在地图上亮起`) : null),
      h('div', { className: 'wl-detail-text wl-detail-excerpt' }, excerpt(ch.content, 260) || '（本章还没有正文。打开编辑器写第一段吧。）'),
      (ch.linkedInspirationIds || []).length ? h('div', { className: 'wl-pick-list' }, ch.linkedInspirationIds.map((id) => { const i = inspOf(world, id); return i ? h(Chip, { key: id, color: (T.types[i.type] || {}).color, onClick: () => onPick('inspiration', id), title: '在地图上选中这条灵感' }, i.title) : null })) : null,
      h('div', { className: 'wl-detail-actions' },
        h(Btn, { size: 'sm', variant: 'primary', icon: 'edit', onClick: () => openInWorkshop('chapter', ch.id) }, '编辑章节'),
        h(Btn, { size: 'sm', icon: 'book', onClick: () => openInWorkshop('chapter', ch.id) }, '在工坊阅读'),
        ch.regionId ? h(Btn, { size: 'sm', icon: 'target', onClick: () => focusRegion(ch.regionId) }, '聚焦地点') : null,
        h(Btn, { size: 'sm', variant: 'ghost', icon: 'people', onClick: () => { setStageMode('people'); if (ch.povCharacterId) onPick('character', ch.povCharacterId) } }, '看人物')))
  }
  if (selected.kind === 'character') {
    const c = stateAt.characters[selected.id] || charOf(world, selected.id); if (!c) return null
    const base = charOf(world, selected.id) || c
    return h('div', { className: 'wl-detail wl-detail-rich' },
      h('div', { className: 'wl-detail-head' },
        h('div', { className: 'wl-detail-titles' },
          h('div', { className: 'wl-detail-kicker' }, h('span', { className: 'wl-badge' }, '人物'), h('span', { className: 'wl-chip', style: { '--chip-color': c.lifeStatus === 'dead' ? '#8796a8' : c.lifeStatus === 'alive' ? '#3d9a8b' : '#d99a2b' } }, h('span', { className: 'wl-chip-dot' }), T.life[c.lifeStatus] || c.lifeStatus)),
          h('h3', { className: 'wl-detail-title' }, base.name, base.alias ? h('span', { className: 'wl-muted wl-small', style: { fontWeight: 400 } }, ` · ${base.alias}`) : null)),
        h(IconBtn, { icon: 'close', label: '关闭详情', onClick: close })),
      c.lifeStatus === 'dead' && c.ageAtDeath !== null ? h('div', { className: 'wl-detail-text' }, `在 ${formatTimeNumber(t, world.time.unit)} 时已故，享年 ${c.ageAtDeath} 岁。`) : null,
      h('div', { className: 'wl-detail-meta' },
        h('div', null, h('b', null, '身份'), [base.title, base.faction].filter(Boolean).join(' · ') || '—'),
        h('div', null, h('b', null, '此刻'), `${regionLabel(world, c.regionId)}${c.age !== null && c.lifeStatus !== 'dead' ? ` · ${c.age} 岁` : ''}${c.born ? '' : ' · 尚未出生'}`),
        base.tags && base.tags.length ? h('div', null, h('b', null, '标签'), base.tags.join('、')) : null,
        base.notes ? h('div', null, h('b', null, '备注'), excerpt(base.notes, 90)) : null),
      h('div', { className: 'wl-detail-actions' },
        h(Btn, { size: 'sm', variant: 'primary', icon: 'people', onClick: () => { setStageMode('people'); onPick('character', selected.id) } }, '查看人物关系网'),
        h(Btn, { size: 'sm', icon: 'edit', onClick: () => openModal('character', { item: base }) }, '编辑')))
  }
  if (selected.kind === 'region') {
    const r = regionOf(world, selected.id); if (!r) return null
    const rs = stateAt.regionStates[r.id]
    const sub = subtreeIds(world.regions, r.id)
    const inspCount = world.inspirations.filter((i) => sub.has(i.regionId)).length
    const chCount = world.chapters.filter((c) => sub.has(c.regionId)).length
    const loreCount = world.lore.filter((l) => l.mapVisible && sub.has(l.regionId)).length
    return h('div', { className: 'wl-detail wl-detail-rich' },
      h('div', { className: 'wl-detail-head' },
        h('div', { className: 'wl-detail-titles' },
          h('div', { className: 'wl-detail-kicker' }, h('span', { className: 'wl-badge' }, r.kind === 'nature' ? (T.natureTypes[r.natureType] || '自然地理') : T.regionKinds[r.kind]), h('span', { className: 'wl-badge', style: { color: (layerOf(world, r.layerId) || {}).color || undefined } }, layerName(world, r.layerId)), r.overlay && r.kind === 'nature' ? h('span', { className: 'wl-badge' }, '叠层') : null),
          h('h3', { className: 'wl-detail-title' }, r.name)),
        h(IconBtn, { icon: 'close', label: '关闭详情', onClick: close })),
      h('div', { className: 'wl-detail-meta' },
        h('div', null, h('b', null, '上级'), r.parentId ? regionLabel(world, r.parentId) : '无（顶级）'),
        h('div', null, h('b', null, '包含'), `灵感 ${inspCount} 条 · 章节 ${chCount} 个 · 设定钉点 ${loreCount} 个 · 人物 ${Object.values(stateAt.characters).filter((c) => c.born && sub.has(c.regionId)).length} 位`),
        rs && rs.control ? h('div', null, h('b', null, '此刻状态'), h('span', { className: 'wl-chip', style: { '--chip-color': 'var(--wl-accent)' } }, h('span', { className: 'wl-chip-dot' }), rs.control), rs.note ? ` ${rs.note}` : '') : null,
        r.notes ? h('div', null, h('b', null, '说明'), r.notes) : null),
      h('div', { className: 'wl-detail-actions' },
        h(Btn, { size: 'sm', variant: 'primary', icon: 'edit', onClick: () => openModal('region', { item: r }) }, '编辑区域'),
        h(Btn, { size: 'sm', icon: 'plus', onClick: () => openModal('region', { preset: { parentId: r.id, layerId: r.layerId, x: clamp(r.x + 50, 40, 1560), y: clamp(r.y + 40, 40, 960) } }) }, '新增子区域'),
        h(Btn, { size: 'sm', icon: 'route', onClick: () => openModal('route', { preset: { fromRegionId: r.id } }) }, '修一条路'),
        h(Btn, { size: 'sm', icon: 'target', onClick: () => focusRegion(r.id) }, '聚焦')))
  }
  if (selected.kind === 'lore') {
    const l = world.lore.find((x) => x.id === selected.id); if (!l) return null
    const meta = T.loreCategoryMeta[l.category] || T.loreCategoryMeta.其他
    const linkedChapters = world.chapters.filter((c) => (c.linkedInspirationIds || []).some((id) => (l.linkedInspirationIds || []).includes(id)))
    const hide = async () => { try { const res = await api('lore.save', { worldId: world.id, item: { id: l.id, mapVisible: false } }); applyResult(res); close(); toast('已从地图隐藏；在工坊里仍可编辑这条设定', 'success') } catch (err) { toast(err.message, 'error') } }
    const remove = () => confirm({ title: `删除世界设定「${l.title}」？`, message: '这条设定会从设定列表与地图上移除，可以用 Ctrl+Z 撤回。', danger: true, confirmLabel: '删除设定', onConfirm: async () => { try { const res = await api('lore.delete', { worldId: world.id, id: l.id }); applyResult(res); close(); toast('设定已删除', 'success') } catch (err) { toast(err.message, 'error') } } })
    return h('div', { className: 'wl-detail wl-detail-rich' },
      h('div', { className: 'wl-detail-head' },
        h('span', { className: 'wl-lore-badge', style: { '--lore-color': meta.color } }, meta.short),
        h('div', { className: 'wl-detail-titles' }, h('div', { className: 'wl-detail-kicker' }, h('span', { className: 'wl-badge' }, '世界设定'), h('span', { className: 'wl-badge', style: { color: meta.color } }, l.category), l.mapVisible ? h('span', { className: 'wl-badge is-gold' }, '地图钉点') : null), h('h3', { className: 'wl-detail-title' }, l.title)),
        h(IconBtn, { icon: 'close', label: '关闭详情', onClick: close })),
      h('div', { className: 'wl-detail-text wl-detail-excerpt' }, excerpt(l.content, 220) || '（还没有内容）'),
      h('div', { className: 'wl-detail-meta' },
        h('div', null, h('b', null, '位于'), `${l.regionId ? regionLabel(world, l.regionId) : '未指定区域'} · ${layerName(world, l.layerId || (l.regionId ? regionOf(world, l.regionId)?.layerId : ''))}`),
        (linkedChapters.length) ? h('div', null, h('b', null, '出现章节'), linkedChapters.map((c) => c.title).join('、')) : null,
        (l.linkedInspirationIds || []).length ? h('div', null, h('b', null, '依据灵感'), `${l.linkedInspirationIds.length} 条`) : null),
      (l.linkedInspirationIds || []).length ? h('div', { className: 'wl-pick-list' }, l.linkedInspirationIds.map((id) => { const i = inspOf(world, id); return i ? h(Chip, { key: id, color: (T.types[i.type] || {}).color, onClick: () => onPick('inspiration', id) }, i.title) : null })) : null,
      h('div', { className: 'wl-detail-actions' },
        h(Btn, { size: 'sm', variant: 'primary', icon: 'edit', onClick: () => openModal('lore', { item: l, preset: { regionId: l.regionId, layerId: l.layerId, mapVisible: true } }) }, '编辑设定'),
        h(Btn, { size: 'sm', icon: 'book', onClick: () => openInWorkshop('lore', l.id) }, '打开设定集'),
        l.mapVisible ? h(Btn, { size: 'sm', variant: 'ghost', icon: 'eye', onClick: hide }, '从地图隐藏') : null,
        h(Btn, { size: 'sm', variant: 'ghost', icon: 'trash', onClick: remove }, '删除')))
  }
  if (selected.kind === 'route') {
    const rt = routeOf(world, selected.id); if (!rt) return null
    const meta = T.routeKinds[rt.kind] || T.routeKinds.other
    const remove = () => confirm({ title: `删除「${rt.name}」？`, message: '这条连接会从地图与道路列表里移除，端点区域本身不受影响。', danger: true, confirmLabel: '删除道路', onConfirm: async () => { try { const res = await api('route.delete', { worldId: world.id, id: rt.id }); applyResult(res); close(); toast('道路已删除', 'success') } catch (err) { toast(err.message, 'error') } } })
    return h('div', { className: 'wl-detail wl-detail-rich' },
      h('div', { className: 'wl-detail-head' },
        h('span', { className: 'wl-route-badge', style: { '--route-color': meta.color } }, h(Icon, { name: 'route', size: 15 })),
        h('div', { className: 'wl-detail-titles' }, h('div', { className: 'wl-detail-kicker' }, h('span', { className: 'wl-badge' }, '道路 / 连接'), h('span', { className: 'wl-badge', style: { color: meta.color } }, meta.label)), h('h3', { className: 'wl-detail-title' }, rt.name)),
        h(IconBtn, { icon: 'close', label: '关闭详情', onClick: close })),
      h('div', { className: 'wl-route-endpoints' },
        h('button', { type: 'button', className: 'wl-route-end', onClick: () => onPick('region', rt.fromRegionId) }, h(Icon, { name: 'map', size: 13 }), regionLabel(world, rt.fromRegionId)),
        h(Icon, { name: 'arrowRight', size: 15 }),
        h('button', { type: 'button', className: 'wl-route-end', onClick: () => onPick('region', rt.toRegionId) }, h(Icon, { name: 'map', size: 13 }), regionLabel(world, rt.toRegionId))),
      rt.condition ? h('div', { className: 'wl-route-condition' }, h('b', null, '通行条件'), h('span', null, rt.condition)) : h('div', { className: 'wl-detail-text wl-muted' }, '没有设置特殊通行条件：两端之间默认可以来往。'),
      rt.notes ? h('div', { className: 'wl-detail-text' }, rt.notes) : null,
      h('div', { className: 'wl-detail-meta' }, h('div', null, h('b', null, '层级'), `${layerName(world, regionOf(world, rt.fromRegionId)?.layerId)} ↔ ${layerName(world, regionOf(world, rt.toRegionId)?.layerId)}`)),
      h('div', { className: 'wl-detail-actions' },
        h(Btn, { size: 'sm', variant: 'primary', icon: 'edit', onClick: () => openModal('route', { item: rt }) }, '编辑道路'),
        h(Btn, { size: 'sm', variant: 'ghost', icon: 'trash', onClick: remove }, '删除')))
  }
  const insp = inspOf(world, selected.id); if (!insp) return null
  const meta = typeMetaFor(insp.type, world)
  const rank = analysis && analysis.ranking ? analysis.ranking[insp.id] : null
  const toggleAnchor = async () => { try { const res = await api('inspiration.save', { worldId: world.id, item: { id: insp.id, anchor: !insp.anchor } }); applyResult(res); toast(!insp.anchor ? '已设为主灵感，锚定台同步更新' : '已取消主灵感', 'success') } catch (err) { toast(err.message, 'error') } }
  const remove = () => confirm({ title: `删除灵感「${insp.title}」？`, message: '这条灵感会从灵感库、地图和所有关联里移除；可以用 Ctrl+Z 撤回。', danger: true, confirmLabel: '删除灵感', onConfirm: async () => { try { const res = await api('inspiration.delete', { worldId: world.id, id: insp.id }); applyResult(res); close(); toast('灵感已删除', 'success') } catch (err) { toast(err.message, 'error') } } })
  const linkedChapters = world.chapters.filter((c) => (c.linkedInspirationIds || []).includes(insp.id))
  return h('div', { className: 'wl-detail wl-detail-rich' },
    h('div', { className: 'wl-detail-head' },
      h('span', { className: 'wl-type-badge', style: { '--type-color': meta.color } }, meta.short),
      h('div', { className: 'wl-detail-titles' },
        h('div', { className: 'wl-detail-kicker' }, h('span', null, insp.type), rank ? h('span', { className: 'wl-tier-badge', style: { '--tier-color': T.tiers[rank.tier].color } }, T.tiers[rank.tier].label) : null, insp.anchor ? h('span', { className: 'wl-badge is-gold' }, '★ 主灵感') : null, insp.processedText ? h('span', { className: 'wl-badge' }, '已加工') : null, insp.status === 'draft' ? h('span', { className: 'wl-badge' }, '草稿箱') : null),
        h('h3', { className: 'wl-detail-title' }, insp.title)),
      h(IconBtn, { icon: 'close', label: '关闭详情', onClick: close })),
    h('div', { className: 'wl-detail-text wl-detail-excerpt' }, rawText(insp) || '（还没有描述）'),
    h('div', { className: 'wl-detail-meta' },
      h('div', null, h('b', null, '归属'), `${insp.regionId ? regionLabel(world, insp.regionId) : '未归属'} · ${layerName(world, insp.layerId || (insp.regionId ? regionOf(world, insp.regionId)?.layerId : ''))}`),
      (insp.time && (insp.time.from !== null || insp.time.to !== null)) ? h('div', null, h('b', null, '世界时间窗'), `${insp.time.from === null ? '最早' : formatTimeNumber(insp.time.from, world.time.unit)} – ${insp.time.to === null ? '至今' : formatTimeNumber(insp.time.to, world.time.unit)}`) : null,
      insp.tags && insp.tags.length ? h('div', null, h('b', null, '标签'), insp.tags.join('、')) : null,
      linkedChapters.length ? h('div', null, h('b', null, '出现章节'), linkedChapters.map((c) => c.title).join('、')) : null,
      insp.reconcileNotes && insp.reconcileNotes.length ? h('div', null, h('b', null, '调和注记'), insp.reconcileNotes.map((n) => n.text).join(' ')) : null),
    h('div', { className: 'wl-detail-actions' },
      h(Btn,{size:'sm',onClick:()=>openLibrary(insp.id)},'查看原件'),
      h(Btn, { size: 'sm', variant: 'primary', icon: 'edit', onClick: () => openModal('inspiration', { item: insp }) }, '编辑灵感'),
      h(Btn, { size: 'sm', variant: insp.anchor ? 'ghost' : 'soft', icon: 'star', onClick: toggleAnchor }, insp.anchor ? '取消主灵感' : '设为主灵感'),
      h(Btn, { size: 'sm', variant: 'ghost', icon: 'trash', onClick: remove }, '删除'),
      (insp.links || []).filter((l) => l.kind === 'conflict').length ? h(Btn, { size: 'sm', icon: 'alert', onClick: () => openModal('reconcile', { conflictKey: `pair:${[insp.id, insp.links.find((l) => l.kind === 'conflict').targetId].sort().join(':')}` }) }, '去圆设定') : null))
}

/* ------------------------------------------------------------------ */
/* People view (radial relationship graph)                             */
/* ------------------------------------------------------------------ */

function PeopleView({ stateAt, t, selectedCharId, onSelectChar, openModal, timeLabel }) {
  const { world, openModal: open } = useApp()
  const [query, setQuery] = useState('')
  const chars = world.characters.map((c) => stateAt.characters[c.id] || { ...c, born: true, age: null, lifeStatus: c.lifeStatus || 'alive' })
  const filtered = chars.filter((c) => !query.trim() || `${c.name} ${c.alias || ''} ${c.title || ''} ${c.faction || ''} ${(c.tags || []).join(' ')}`.toLowerCase().includes(query.trim().toLowerCase()))
  const activeId = (selectedCharId && stateAt.characters[selectedCharId]) ? selectedCharId : ((chars.find((c) => c.born) || chars[0]) || {}).id
  const active = activeId ? stateAt.characters[activeId] : null
  const base = active ? (charOf(world, activeId) || active) : null
  const related = active ? stateAt.relations.filter((r) => r.from === activeId || r.to === activeId) : []
  const neighborIds = [...new Set(related.map((r) => (r.from === activeId ? r.to : r.from)))]
  const sidebar = h('div', { className: 'wl-stage-side' },
    h('div', { className: 'wl-side-block' },
      h('div', { className: 'wl-side-title' }, h('span', null, '人物'), h('span', { className: 'wl-layer-count' }, `${chars.length} 位`)),
      h('div', { className: 'wl-searchbox', style: { minWidth: 0, flex: '1 1 100%' } }, h(Icon, { name: 'search', size: 13 }), h('input', { value: query, placeholder: '搜姓名、身份、势力…', onChange: (e) => setQuery(e.target.value), 'aria-label': '搜索人物' })),
      h('div', { className: 'wl-col', style: { gap: 2 } }, filtered.length === 0 ? h(InlineEmpty, null, '没有匹配的人物。') : filtered.map((c) => h('button', {
        key: c.id, type: 'button', className: cls('wl-people-side-item', c.id === activeId && 'is-active'), onClick: () => onSelectChar(c.id),
      },
        h('span', { className: 'wl-avatar-wrap' }, h('span', { className: cls('wl-avatar', c.lifeStatus === 'dead' && 'is-dead'), style: { '--avatar-color': charColor(c), width: 26, height: 26, fontSize: 11 } }, (c.name || '?').slice(0, 1)), h(AccessoryBadge, { world, character: c, size: 15 })),
        h('div', { className: 'wl-people-side-copy' },
          h('div', { className: 'wl-people-side-name' }, c.name),
          h('div', { className: 'wl-people-side-sub' }, !c.born ? '尚未出生' : `${T.life[c.lifeStatus]}${c.lifeStatus === 'dead' && c.ageAtDeath !== null ? ` · 享年${c.ageAtDeath}` : c.age !== null ? ` · ${c.age}岁` : ''} · ${regionLabel(world, c.regionId)}`))))),
      h('div', { style: { marginTop: 4 } }, h(Btn, { size: 'sm', icon: 'plus', onClick: () => openModal('character', {}) }, '新建角色'))),
    h('div', { className: 'wl-side-block' },
      h('div', { className: 'wl-side-title' }, '操作提示'),
      h('div', { className: 'wl-tiny wl-muted', style: { lineHeight: 1.6 } }, '选中人物后拖动下方时间轴：年龄、生死、所在区域、人物关系网都会随本地状态机即时变化。若时间轴切到某个系列，人物状态会按当前章节的世界纪年锚点跳转。')))
  if (!chars.length) {
    return h(React.Fragment, null, sidebar,
      h('div', { className: 'wl-graph-wrap' },
        h('div', { className: 'wl-graph-empty', style: { inset: 0 } },
          h(EmptyState, { icon: 'people', title: '还没有人物', desc: '先建一个角色，再把关系连起来；章节里的事件会改变他们的状态。', action: h(Btn, { variant: 'primary', icon: 'plus', onClick: () => openModal('character', {}) }, '新建角色') }))))
  }
  if (!active) {
    return h(React.Fragment, null, sidebar, h('div', { className: 'wl-graph-wrap' }, h('div', { className: 'wl-graph-empty', style: { inset: 0 } }, h(EmptyState, { icon: 'people', title: '没有选中的人物', desc: '从左侧选择一位人物。' }))))
  }
  const W = 920; const H = 600; const cx = W / 2; const cy = H / 2 + 10
  const M = neighborIds.length
  const rx = M <= 2 ? 250 : 330; const ry = M <= 2 ? 185 : 225
  const pos = new Map()
  neighborIds.forEach((id, i) => {
    let angle = -Math.PI / 2 + (i * Math.PI * 2) / Math.max(M, 1)
    if (M === 2) angle = i === 0 ? -Math.PI / 2 : Math.PI / 2
    pos.set(id, { x: cx + Math.cos(angle) * rx, y: cy + Math.sin(angle) * ry })
  })
  const edges = related.map((r, idx) => {
    const otherId = r.from === activeId ? r.to : r.from
    const p = pos.get(otherId) || { x: cx, y: cy + 80 }
    const dx = p.x - cx; const dy = p.y - cy; const len = Math.hypot(dx, dy) || 1
    const ux = dx / len; const uy = dy / len
    const same = related.filter((x) => (x.from === activeId ? x.to : x.from) === otherId)
    const dup = same.indexOf(r); const offset = (dup - (same.length - 1) / 2) * 16
    const p1 = { x: cx + ux * 35 - uy * offset, y: cy + uy * 35 + ux * offset }
    const p2 = { x: p.x - ux * 38 - uy * offset, y: p.y - uy * 38 + ux * offset }
    const lx = p1.x + (p2.x - p1.x) * 0.52 - uy * 7; const ly = p1.y + (p2.y - p1.y) * 0.52 + ux * 7
    const kind = T.relationKinds[r.kind] || T.relationKinds.other
    return { r, otherId, p1, p2, lx, ly, color: kind.color, kind }
  })
  const nodeColor = (id) => { const c = stateAt.characters[id] || charOf(world, id) || {}; return charColor(c) }
  const ageText = (c) => !c.born ? '尚未出生' : c.lifeStatus === 'dead' && c.ageAtDeath !== null ? `已故 · 享年 ${c.ageAtDeath} 岁` : `${T.life[c.lifeStatus]}${c.age !== null ? ` · ${c.age} 岁` : ''}`
  const graph = h('div', { className: 'wl-graph-wrap' },
    h('div', { className: 'wl-people-head' },
      h('span', { className: 'wl-avatar-wrap' }, h('span', { className: cls('wl-avatar', active.lifeStatus === 'dead' && 'is-dead'), style: { '--avatar-color': charColor(base) } }, (active.name || '?').slice(0, 1)), h(AccessoryBadge, { world, character: base, size: 19 })),
      h('div', { className: 'wl-people-head-main' },
        h('div', { className: 'wl-people-name' }, active.name, base.alias ? h('span', { className: 'wl-muted wl-small', style: { fontWeight: 400 } }, `· ${base.alias}`) : null,
          h('span', { className: 'wl-chip', style: { '--chip-color': active.lifeStatus === 'dead' ? '#8796a8' : active.lifeStatus === 'alive' ? '#3d9a8b' : '#d99a2b' } }, h('span', { className: 'wl-chip-dot' }), ageText(active)),
          active.born && active.regionId ? h(Chip, { color: '#5e93c9' }, regionLabel(world, active.regionId)) : null),
        h('div', { className: 'wl-people-sub' },
          h('span', null, [base.title, base.faction, base.alignment].filter(Boolean).join(' · ') || '还没有身份设定'),
          base.tags && base.tags.length ? h('span', { className: 'wl-dim' }, `标签：${base.tags.join('、')}`) : null),
        (base.linkedInspirationIds || []).length ? h('div', { className: 'wl-pick-list', style: { marginTop: 6 } },
          h('span', { className: 'wl-tiny wl-dim', style: { alignSelf: 'center' } }, '关联灵感：'),
          base.linkedInspirationIds.map((id) => { const i = inspOf(world, id); return i ? h(Chip, { key: id, color: (T.types[i.type] || {}).color, onClick: () => openModal('inspiration', { item: i }) }, i.title) : null })) : null),
      h('div', { className: 'wl-people-head-actions' },
        h(Btn, { size: 'sm', icon: 'edit', onClick: () => openModal('character', { item: base }) }, '编辑角色'),
        h(Btn, { size: 'sm', icon: 'plus', onClick: () => openModal('relation', { fromId: activeId }) }, '添加关系'),
        h(Btn, { size: 'sm', variant: 'ghost', icon: 'link', onClick: () => openModal('relations', { charId: activeId }) }, '管理关系'))),
    !active.born
      ? h('div', { className: 'wl-graph-empty' }, h(EmptyState, { icon: 'clock', title: '此刻尚未出生', desc: `把下方时间轴拉到 ${base.birth ?? '出生'} ${world.time.unit} 之后，就能看到 ${active.name} 的状态与关系网。`, compact: true }))
      : h(React.Fragment, null,
        h('svg', { className: 'wl-graph-svg', viewBox: `0 0 ${W} ${H}`, preserveAspectRatio: 'xMidYMid meet', role: 'img', 'aria-label': `${active.name} 的人物关系网` },
          h('rect', { x: 0, y: 0, width: W, height: H, fill: 'var(--wl-surface2)' }),
          edges.map((e, i) => h('line', { key: `line-${i}`, x1: e.p1.x, y1: e.p1.y, x2: e.p2.x, y2: e.p2.y, stroke: e.color, strokeWidth: 2, strokeOpacity: 0.72, strokeDasharray: e.r.kind === 'enemy' || e.r.kind === 'rival' ? '6 5' : undefined, strokeLinecap: 'round' })),
          edges.map((e, i) => h('text', { key: `label-${i}`, x: e.lx, y: e.ly, textAnchor: 'middle', fontSize: 11, fontWeight: 600, fill: e.color, paintOrder: 'stroke', stroke: 'var(--wl-surface2)', strokeWidth: 4, strokeLinejoin: 'round', pointerEvents: 'none' }, excerpt(e.r.label || e.kind.label, 12))),
          neighborIds.map((id) => {
            const c = stateAt.characters[id]; const p = pos.get(id); if (!c || !p) return null
            const isDead = c.lifeStatus === 'dead'; const color = nodeColor(id)
            return h('g', { key: id, transform: `translate(${p.x} ${p.y})`, style: { cursor: 'pointer', opacity: isDead ? 0.72 : 1 }, onClick: () => onSelectChar(id) },
              h('title', null, `点击查看 ${c.name} 的关系网`),
              h('circle', { r: 27, fill: color, stroke: '#fff', strokeWidth: 2, strokeDasharray: isDead ? '4 3' : undefined }),
              isDead ? h('path', { d: 'M-7 -7 L7 7 M7 -7 L-7 7', stroke: '#fff', strokeWidth: 2.2, strokeLinecap: 'round' }) : h('text', { y: 5.5, textAnchor: 'middle', fontSize: 18, fontWeight: 700, fill: '#fff' }, (c.name || '?').slice(0, 1)),
              (() => { const acc = resolveAccessory(world, c); return acc ? h(SvgIconTile, { key: 'acc', world, iconId: acc, x: 13, y: -40, size: 20 }) : null })(),
              h('text', { y: 43, textAnchor: 'middle', fontSize: 12.5, fontWeight: 650, fill: 'var(--wl-text)', paintOrder: 'stroke', stroke: 'var(--wl-surface2)', strokeWidth: 4, strokeLinejoin: 'round' }, c.name),
              h('text', { y: 59, textAnchor: 'middle', fontSize: 10.5, fill: 'var(--wl-muted)', paintOrder: 'stroke', stroke: 'var(--wl-surface2)', strokeWidth: 4, strokeLinejoin: 'round' }, excerpt(`${ageText(c)} · ${regionLabel(world, c.regionId)}`, 18)))
          }),
          h('g', { transform: `translate(${cx} ${cy})` },
            h('circle', { r: 36, fill: 'none', stroke: 'var(--wl-accent)', strokeWidth: 2, opacity: 0.5 }),
            h('circle', { r: 31, fill: charColor(base), stroke: 'var(--wl-accent)', strokeWidth: 3 }),
            active.lifeStatus === 'dead' ? h('path', { d: 'M-8 -8 L8 8 M8 -8 L-8 8', stroke: '#fff', strokeWidth: 2.6, strokeLinecap: 'round' }) : h('text', { y: 6.5, textAnchor: 'middle', fontSize: 21, fontWeight: 700, fill: '#fff' }, (active.name || '?').slice(0, 1)),
            (() => { const acc = resolveAccessory(world, base); return acc ? h(SvgIconTile, { key: 'acc', world, iconId: acc, x: 16, y: -48, size: 24 }) : null })(),
            h('text', { y: 52, textAnchor: 'middle', fontSize: 14.5, fontWeight: 700, fill: 'var(--wl-text)', paintOrder: 'stroke', stroke: 'var(--wl-surface2)', strokeWidth: 4, strokeLinejoin: 'round' }, active.name),
            h('text', { y: 69, textAnchor: 'middle', fontSize: 11, fill: 'var(--wl-muted)', paintOrder: 'stroke', stroke: 'var(--wl-surface2)', strokeWidth: 4, strokeLinejoin: 'round' }, `${ageText(active)} · ${regionLabel(world, active.regionId)}`)),
          M === 0 ? h('text', { x: cx, y: cy + 150, textAnchor: 'middle', fontSize: 12.5, fill: 'var(--wl-muted)' }, '此刻还没有任何人际关系') : null),
        M === 0 ? h('div', { className: 'wl-graph-empty' }, h(EmptyState, { icon: 'link', title: '还没有关系', desc: '给这个人物加一条关系；关系会随事件与时间轴变化。', compact: true, action: h(Btn, { size: 'sm', variant: 'primary', icon: 'plus', onClick: () => openModal('relation', { fromId: activeId }) }, '添加第一条关系') })) : null,
        h('div', { className: 'wl-graph-legend' },
          h('span', null, h(Icon, { name: 'clock', size: 11 }), timeLabel || `时间点 ${t} ${world.time.unit}`),
          Object.entries(T.relationKinds).map(([k, v]) => h('span', { key: k }, h('span', { className: 'wl-dot', style: { background: v.color } }), v.label)),
          h('span', { className: 'wl-dim' }, '虚线 = 敌对 / 对手')))
  )
  return h(React.Fragment, null, sidebar, graph)
}

/* ------------------------------------------------------------------ */
/* Stage page                                                          */
/* ------------------------------------------------------------------ */

function StagePage() {
  const app = useApp()
  const { world, analysis, applyResult, toast, openModal, stageMode, setStageMode, confirm, setStageRequest, openInWorkshop } = app
  const prefs = loadPrefs()
  const stageMemory=loomLibraryState(world.id)
  const [selected,setSelected]=useState(()=>app.stageRequest?null:stageMemory.selected||null)
  const [pin,Pin]=useState(null),[hideSide,HideSide]=useState(false)
  const [returnChapterId,setReturnChapterId]=useState(null)
  const [selectedSeriesId, setSelectedSeriesId] = useState(null)
  const [activeLayerId, setActiveLayerIdState] = useState(() => {
    const saved = prefs.stageLayer
    if (saved === 'all' || (saved && (world.layers || []).some((l) => l.id === saved))) return saved
    return 'all'
  })
  const worldRange = timeRange(world, null)
  const [t, setT] = useState(() => clamp(numOrNull(world.time && world.time.now) ?? worldRange.min, worldRange.min, worldRange.max))
  const [view,setView]=useState(()=>app.stageRequest?{k:1,x:0,y:0}:stageMemory.view||{k:1,x:0,y:0})
  useEffect(()=>{if(!pin&&!app.stageRequest)Object.assign(stageMemory,{selected,view})},[selected,view,pin,app.stageRequest])
  const [layers, setLayers] = useState(() => {
    const base = { types: Object.fromEntries(typeListFor(world).map((tp) => [tp, true])), chapters: true, characters: true, lore: true, routes: true }
    const saved = prefs.stageFilters && typeof prefs.stageFilters === 'object' ? prefs.stageFilters : null
    if (saved) {
      for (const k of ['chapters', 'characters', 'lore', 'routes']) if (typeof saved[k] === 'boolean') base[k] = saved[k]
      if (saved.types && typeof saved.types === 'object') {
        for (const tp of Object.keys(base.types)) if (typeof saved.types[tp] === 'boolean') base.types[tp] = saved.types[tp]
        for (const [tp, v] of Object.entries(saved.types)) if (!(tp in base.types) && typeof v === 'boolean') base.types[tp] = v
      }
    }
    return base
  })
  const [openSections, setOpenSections] = useState(() => ({ ...STAGE_DEFAULT_SECTIONS, ...(prefs.stageSections || {}) }))
  const [collapsedRegions, setCollapsedRegions] = useState(() => new Set(prefs.stageCollapsedRegions || []))
  const [collapsedSeries, setCollapsedSeries] = useState(() => new Set(prefs.stageCollapsedSeries || []))
  const [tool,Tool]=useState('pan'),[overlap,chooseAt]=useState(null)
  const [compass,Compass]=useState(prefs.mapCompass!==false)
  const [expanded,Expand]=useState(false),stageRef=useRef(null)
  const toggleFull=async()=>{
    const root=stageRef.current?.closest('.wl-root')
    if(!root)return
    if(expanded){
      Expand(false)
      if(document.fullscreenElement===root)await document.exitFullscreen().catch(()=>{})
      return
    }
    Expand(true)
    // Embedded hosts may disallow the native API. Keep the maximized workspace in that case.
    try{if(!document.fullscreenElement&&root.requestFullscreen)await root.requestFullscreen()}catch{}
  }
  useEffect(()=>{
    if(!expanded)return
    const root=stageRef.current.closest('.wl-root')
    root.classList.add('loom-map-expanded')
    const change=()=>{if(document.fullscreenElement!==root)Expand(false)}
    const escape=e=>{if(e.key==='Escape'&&!root.querySelector('[role="dialog"]')){
      if(root.querySelector('.loom-pick-list'))chooseAt(null)
      else Expand(false)
    }}
    document.addEventListener('fullscreenchange',change)
    document.addEventListener('keydown',escape)
    return()=>{
      root.classList.remove('loom-map-expanded')
      document.removeEventListener('fullscreenchange',change)
      document.removeEventListener('keydown',escape)
      if(document.fullscreenElement===root)document.exitFullscreen().catch(()=>{})
    }
  },[expanded])
  useEffect(()=>{if(stageMode!=='map'){Expand(false);chooseAt(null)}},[stageMode])


  const [layoutEdit, setLayoutEdit] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [multiSelect, setMultiSelect] = useState(false)
  const [pickedIds, setPickedIds] = useState([])
  const [granularity, setGranularity] = useState(() => (prefs.stageGranularity === 'events' ? 'events' : 'years'))
  const [eventBucket, setEventBucket] = useState('all')
  const [eventCursor, setEventCursor] = useState(0)
  const [stageQuery, setStageQuery] = useState('')
  const [charQuery, setCharQuery] = useState('')
  const [regionFocusId, setRegionFocusId] = useState(null)
  const applyStageFilters = (next) => {
    setLayers(next)
    savePrefs({ stageFilters: { types: { ...next.types }, chapters: next.chapters !== false, characters: next.characters !== false, lore: next.lore !== false, routes: next.routes !== false } })
  }

  const activeSeries = selectedSeriesId ? seriesOf(world, selectedSeriesId) : null
  const seriesTl = activeSeries ? seriesTimeline(world, activeSeries.id) : null
  const scopeEvents = useMemo(() => {
    if (!selectedSeriesId) return world.events || []
    const chSeries = new Map((world.chapters || []).map((c) => [c.id, c.seriesId]))
    return (world.events || []).filter((e) => e.seriesId === selectedSeriesId || (e.chapterId && chSeries.get(e.chapterId) === selectedSeriesId))
  }, [world.events, world.chapters, selectedSeriesId])
  const scopeEventBuckets = useMemo(() => eventBucketsOf(scopeEvents), [scopeEvents])
  const eventsMode = granularity === 'events'
  const allEvents = useMemo(() => scopeEventBuckets.flatMap(b=>b.events), [scopeEventBuckets])
  const activeBucketObj = useMemo(() => {
    if(!eventsMode || !allEvents.length)return null
    if(eventBucket==='all')return {bucket:'all',events:allEvents,count:allEvents.length}
    return scopeEventBuckets.find(b=>b.bucket===eventBucket)||null
  },[eventsMode,eventBucket,scopeEventBuckets,allEvents])
  const range = seriesTl ? { min: seriesTl.min, max: seriesTl.max, unit: seriesTl.unit } : { min: worldRange.min, max: worldRange.max, unit: worldRange.unit }
  const worldTimeUnit = (world.time && world.time.unit) || '年'
  const activeChapterPoint = seriesTl ? (seriesTl.chapterTimes.find((c) => t >= c.from && t <= c.to) || [...seriesTl.chapterTimes].reverse().find((c) => t >= c.from) || null) : null
  const stateT = (() => {
    if(activeBucketObj)return eventBucketOf(activeBucketObj.events[clamp(eventCursor-1,0,activeBucketObj.count-1)])
    if (!seriesTl) return t
    if (activeChapterPoint && activeChapterPoint.chapter && activeChapterPoint.chapter.worldAt !== null && activeChapterPoint.chapter.worldAt !== undefined) return Number(activeChapterPoint.chapter.worldAt)
    const unitMatches = (activeSeries.timeline && activeSeries.timeline.unit || worldTimeUnit) === worldTimeUnit
    return unitMatches ? t : (numOrNull(world.time && world.time.now) ?? worldRange.min)
  })()
  const eventCut = useMemo(() => {
    if (!eventsMode || !activeBucketObj) return null
    const ev = eventCursor > 0 ? activeBucketObj.events[Math.min(eventCursor, activeBucketObj.events.length) - 1] : null
    return { bucket: stateT, seqLimit: ev ? eventSeqOf(ev, world.events.indexOf(ev)) : -1 }
  }, [eventsMode, activeBucketObj, eventCursor, stateT, world])
  const stateAt = useMemo(() => clientStateAt(world, stateT, eventCut ? { eventCut } : {}), [world, stateT, eventsMode, activeBucketObj, eventCut])
  useEffect(() => {
    setT((prev) => clamp(prev, range.min, range.max))
  }, [range.min, range.max, selectedSeriesId, world.id])
  useEffect(() => {
    if (!eventsMode) return
    if(eventBucket!=='all'&&!scopeEventBuckets.some(b=>b.bucket===eventBucket))setEventBucket('all')
  }, [eventsMode, scopeEventBuckets, eventBucket])
  // Keep the same event selected through edits, sorting and history operations.
  const lastStep=useRef(null)
  useEffect(()=>{
    const old=lastStep.current
    if(!activeBucketObj){lastStep.current=null;return}
    const list=activeBucketObj.events
    let next=Math.min(eventCursor,list.length)
    if(old?.id && old.bucket===eventBucket && old.index===eventCursor && old.list!==list){
      const index=list.findIndex(e=>e.id===old.id)
      if(index>=0)next=index+1
    }
    lastStep.current={id:list[next-1]?.id,bucket:eventBucket,index:next,list}
    if(next!==eventCursor)setEventCursor(next)
  },[activeBucketObj,eventCursor,eventBucket])

  const activeLayer = activeLayerId === 'all' ? null : layerOf(world, activeLayerId)
  const scopeRegion = activeLayer && activeLayer.scopeRegionId ? regionOf(world, activeLayer.scopeRegionId) : null
  const visibleRegions = activeLayerId === 'all' ? (world.regions || []) : (world.regions || []).filter((r) => regionLayerId(r) === activeLayerId)
  const regionsEff = scopeRegion && !visibleRegions.some((r) => r.id === scopeRegion.id) ? [...visibleRegions, { ...scopeRegion, __scope: true }] : visibleRegions

  const selectedChapter = selected && selected.kind === 'chapter' ? chapterOf(world, selected.id) : null
  const selectedChar = selected && selected.kind === 'character' ? (stateAt.characters[selected.id] || charOf(world, selected.id)) : null
  const selectedRegion = selected && selected.kind === 'region' ? regionOf(world, selected.id) : null
  const selectedInsp = selected && selected.kind === 'inspiration' ? inspOf(world, selected.id) : null
  const selectedLore = selected && selected.kind === 'lore' ? world.lore.find((l) => l.id === selected.id) : null
  const selectedRoute = selected && selected.kind === 'route' ? routeOf(world, selected.id) : null
  const seriesMode = !!selectedSeriesId

  const chapterStatusMap = useMemo(() => {
    const map = {}
    for (const ch of world.chapters || []) {
      if(seriesTl && eventsMode && ch.seriesId!==selectedSeriesId){map[ch.id]='other';continue}
      if (seriesTl && !eventsMode) {
        if (ch.seriesId === selectedSeriesId) { const ct = seriesTl.chapterTimes.find((c) => c.chapterId === ch.id); map[ch.id] = ct ? rangeStatusAt(ct.from, ct.to, t) : 'other' }
        else map[ch.id] = 'other'
      } else {
        if (ch.worldAt === null || ch.worldAt === undefined) map[ch.id] = 'normal'
        else if (stateT < Number(ch.worldAt)) map[ch.id] = 'future'
        else if (stateT > Number(ch.worldAt)) map[ch.id] = 'past'
        else map[ch.id] = 'active'
      }
    }
    return map
  }, [world.chapters, world.chapters.length, seriesTl, selectedSeriesId, t, stateT, eventsMode])

  let highlightInsp = null; let focusCharIds = null; let focusChapterIds = null; let focusRegionIds = null
  if (selectedChapter) {
    highlightInsp = new Set(selectedChapter.linkedInspirationIds || [])
    focusCharIds = new Set(selectedChapter.characterIds || [])
    focusChapterIds = new Set([selectedChapter.id])
    focusRegionIds = selectedChapter.regionId ? subtreeIds(world.regions, selectedChapter.regionId) : null
  } else if (selectedChar) {
    const linked = new Set(selectedChar.linkedInspirationIds || [])
    highlightInsp = linked
    const neighborIds = stateAt.relations.filter((r) => r.from === selectedChar.id || r.to === selectedChar.id).map((r) => (r.from === selectedChar.id ? r.to : r.from))
    focusCharIds = new Set([selectedChar.id, ...neighborIds])
    focusChapterIds = new Set(world.chapters.filter((c) => (c.characterIds || []).includes(selectedChar.id) || (c.linkedInspirationIds || []).some((id) => linked.has(id))).map((c) => c.id))
    focusRegionIds = selectedChar.regionId ? subtreeIds(world.regions, selectedChar.regionId) : null
  } else if (selectedRegion) {
    const sub = subtreeIds(world.regions, selectedRegion.id)
    highlightInsp = new Set(world.inspirations.filter((i) => sub.has(i.regionId)).map((i) => i.id))
    focusCharIds = new Set(Object.values(stateAt.characters).filter((c) => c.born && sub.has(c.regionId)).map((c) => c.id))
    focusChapterIds = new Set(world.chapters.filter((c) => sub.has(c.regionId)).map((c) => c.id))
    focusRegionIds = sub
  } else if (selectedLore) {
    const linked = new Set(selectedLore.linkedInspirationIds || [])
    highlightInsp = linked
    focusRegionIds = selectedLore.regionId ? subtreeIds(world.regions, selectedLore.regionId) : null
    focusChapterIds = new Set(world.chapters.filter((c) => (c.linkedInspirationIds || []).some((id) => linked.has(id)) || (selectedLore.regionId && c.regionId === selectedLore.regionId)).map((c) => c.id))
    focusCharIds = new Set(Object.values(stateAt.characters).filter((c) => c.born && selectedLore.regionId && focusRegionIds && focusRegionIds.has(c.regionId)).map((c) => c.id))
  } else if (selectedRoute) {
    focusRegionIds = new Set([...subtreeIds(world.regions, selectedRoute.fromRegionId), ...subtreeIds(world.regions, selectedRoute.toRegionId)])
    focusChapterIds = new Set(world.chapters.filter((c) => focusRegionIds.has(c.regionId)).map((c) => c.id))
    focusCharIds = new Set(Object.values(stateAt.characters).filter((c) => c.born && focusRegionIds.has(c.regionId)).map((c) => c.id))
    highlightInsp = new Set(world.inspirations.filter((i) => focusRegionIds.has(i.regionId)).map((i) => i.id))
  } else if (selectedInsp) {
    const linked = new Set([selectedInsp.id, ...(selectedInsp.links || []).map((l) => l.targetId), ...world.inspirations.filter((i) => (i.links || []).some((l) => l.targetId === selectedInsp.id)).map((i) => i.id)])
    highlightInsp = linked
    focusChapterIds = new Set(world.chapters.filter((c) => (c.linkedInspirationIds || []).includes(selectedInsp.id)).map((c) => c.id))
    const charIds = new Set(world.characters.filter((c) => (c.linkedInspirationIds || []).includes(selectedInsp.id)).map((c) => c.id))
    for (const c of world.chapters) if ((c.linkedInspirationIds || []).includes(selectedInsp.id)) for (const id of c.characterIds || []) charIds.add(id)
    focusCharIds = charIds
    focusRegionIds = selectedInsp.regionId ? subtreeIds(world.regions, selectedInsp.regionId) : null
  } else if (seriesTl) {
    const started = new Set(seriesTl.chapterTimes.filter((c) => c.from <= t).map((c) => c.chapterId))
    highlightInsp = new Set(world.chapters.filter((c) => started.has(c.id)).flatMap((c) => c.linkedInspirationIds || []))
  }

  const setActiveLayer = (id) => {
    setActiveLayerIdState(id); savePrefs({ stageLayer: id })
    if (!selected) return
    const ent = selected.kind === 'region' ? regionOf(world, selected.id)
      : selected.kind === 'chapter' ? chapterOf(world, selected.id)
        : selected.kind === 'inspiration' ? inspOf(world, selected.id)
          : selected.kind === 'lore' ? world.lore.find((l) => l.id === selected.id)
            : selected.kind === 'character' ? stateAt.characters[selected.id]
              : selectedRoute
    if (id !== 'all' && ent && !onActiveLayer(world, ent, id)) { if (selected.kind === 'character' || selected.kind === 'inspiration' || selected.kind === 'lore' || selected.kind === 'chapter' || selected.kind === 'region') setSelected(null) }
  }

  const selectChapter = (chapterId) => {
    const ch = chapterOf(world, chapterId); if (!ch) return
    setSelected({ kind: 'chapter', id: ch.id }); setMobileOpen(false)
    setGranularity('years'); setEventBucket(null); savePrefs({ stageGranularity: 'years' })
    if (ch.seriesId) {
      const tl = seriesTimeline(world, ch.seriesId)
      setSelectedSeriesId(ch.seriesId)
      if (tl) { const ct = tl.chapterTimes.find((c) => c.chapterId === ch.id); setT(clamp(ct ? ct.from : tl.min, tl.min, tl.max)) }
    }
    const lid = entityLayerId(world, ch)
    if (activeLayerId !== 'all' && lid !== activeLayerId) { setActiveLayerIdState('all'); savePrefs({ stageLayer: 'all' }) }
  }
  const pick = (kind, id) => {
    if (kind === 'chapter') { selectChapter(id); return }
    if (kind === 'region') setRegionFocusId(id)
    if (kind === 'lore' || kind === 'inspiration' || kind === 'character' || kind === 'route') {
      const ent = kind === 'lore' ? world.lore.find((l) => l.id === id) : kind === 'inspiration' ? inspOf(world, id) : kind === 'character' ? (stateAt.characters[id] || charOf(world, id)) : routeOf(world, id)
      if (ent && activeLayerId !== 'all') {
        if (kind === 'route') {
          const a = regionOf(world, ent.fromRegionId); const b = regionOf(world, ent.toRegionId)
          if (a && b && regionLayerId(a) !== activeLayerId && regionLayerId(b) !== activeLayerId) { setActiveLayerIdState('all'); savePrefs({ stageLayer: 'all' }) }
        } else if (!onActiveLayer(world, ent, activeLayerId)) { setActiveLayerIdState('all'); savePrefs({ stageLayer: 'all' }) }
      }
    }
    setSelected({ kind, id }); setMobileOpen(false)
  }
  const clearSelection = () => { setSelected(null); setRegionFocusId(null); setMobileOpen(false) }
  const changeTimelineTarget = (seriesId) => {
    setSelectedSeriesId(seriesId || null)
    setGranularity('years'); setEventBucket(null); savePrefs({ stageGranularity: 'years' })
    if (!seriesId) {
      if (selected && selected.kind === 'chapter') setSelected(null)
      const wr = timeRange(world, null); setT((prev) => clamp(prev, wr.min, wr.max))
      return
    }
    const tl = seriesTimeline(world, seriesId)
    if (tl) setT((prev) => clamp(prev, tl.min, tl.max))
    if (selected && selected.kind === 'chapter') { const ch = chapterOf(world, selected.id); if (ch && ch.seriesId !== seriesId) setSelected(null) }
  }
  const zoomBy = (factor) => setView((v) => { const k = clamp(v.k * factor, 0.55, 7); const ratio = k / v.k; const px = 800; const py = 500; return { k, x: px - (px - v.x) * ratio, y: py - (py - v.y) * ratio } })
  const changeGranularity = (g) => {
    const next = g === 'events' ? 'events' : 'years'
    setGranularity(next); savePrefs({ stageGranularity: next })
    if (next === 'events') {
      setEventBucket('all')
      setEventCursor(allEvents.filter(e=>eventBucketOf(e)<=stateT).length)
    } else {
      setT((prev) => clamp(Math.round(seriesTl?prev:stateT), range.min, range.max))
    }
  }
  const changeEventBucket = (bucket) => {
    if(bucket==='all'){
      const current=activeBucketObj?.events[eventCursor-1]
      setEventBucket('all')
      setEventCursor(current?allEvents.indexOf(current)+1:allEvents.filter(e=>eventBucketOf(e)<stateT).length)
      return
    }
    const b = scopeEventBuckets.find((x) => x.bucket === Number(bucket))
    if (!b) return
    setEventBucket(b.bucket); setEventCursor(b.count); savePrefs({ stageEventBucket: b.bucket })
    setT((prev) => clamp(b.bucket, range.min, range.max))
  }
  const reorderTimelineEvents = async (ids) => {
    try {
      const res = await api('event.reorder', { worldId: world.id, ids })
      applyResult(res); toast(res.state?.worlds?.find(w=>w.id===world.id)?.chapters?.some(ch=>ch.timelineReview?.length)?'事件顺序已调整 · 请到故事工坊复核正文（Ctrl+Z 撤回）':'事件顺序已调整（Ctrl+Z 撤回）', 'success')
    } catch (err) { toast(err.message, 'error') }
  }
  const openEventAt = (eventId) => {
    const ev = (world.events || []).find((e) => e.id === eventId); if (!ev) return
    setSelectedSeriesId(null); setGranularity('events'); setEventBucket('all')
    setEventCursor(sortEventsChronologically(world.events).findIndex(e=>e.id===eventId)+1)
    savePrefs({stageGranularity:'events'})
    setT(clamp(eventBucketOf(ev),worldRange.min,worldRange.max));setMobileOpen(false)
  }
  const focusRegion = (id) => {
    const r = regionOf(world, id); if (!r) return
    if (regionLayerId(r) !== activeLayerId && activeLayerId !== 'all') { setActiveLayerIdState('all'); savePrefs({ stageLayer: 'all' }) }
    const k = clamp(420 / Math.max(r.rx, 40), 1.2, 4)
    setRegionFocusId(id); setView({ k, x: 800 - r.x * k, y: 500 - r.y * k }); setSelected({ kind: 'region', id }); setMobileOpen(false)
  }
  const moveRegion = async (id, x, y) => {
    try { const res = await api('region.save', { worldId: world.id, item: { id, x: Math.round(x), y: Math.round(y) } }); applyResult(res); toast('区域位置已保存（Ctrl+Z 可撤回）', 'success') } catch (err) { toast(err.message, 'error') }
  }
  const createChapterInSeries = async (seriesId) => {
    const s = seriesId ? seriesOf(world, seriesId) : (selectedSeriesId ? seriesOf(world, selectedSeriesId) : null)
    if (!s) { openModal('series', {}); toast('先新建一个系列，再在里面写章节。', 'info'); return }
    try {
      const chs = world.chapters.filter((c) => c.seriesId === s.id)
      const order = chs.reduce((m, c) => Math.max(m, Number(c.order) || 0), -1) + 1
      const res = await api('chapter.save', { worldId: world.id, item: { seriesId: s.id, order, title: `第 ${order + 1} 章`, content: '', summary: '', time: { label: '', from: null, to: null, reliability: 'fuzzy', note: '' } } })
      applyResult(res); toast('已新建章节，正在打开故事工坊', 'success'); openInWorkshop('chapter', res.item.id)
    } catch (err) { toast(err.message, 'error') }
  }
  const toggleSection = (id) => setOpenSections((prev) => { const next = { ...prev, [id]: !prev[id] }; savePrefs({ stageSections: next }); return next })
  const toggleRegionCollapse = (id) => setCollapsedRegions((prev) => { const next = new Set(prev); if (next.has(id)) next.delete(id); else next.add(id); savePrefs({ stageCollapsedRegions: [...next] }); return next })
  const toggleSeriesCollapse = (id) => setCollapsedSeries((prev) => { const next = new Set(prev); if (next.has(id)) next.delete(id); else next.add(id); savePrefs({ stageCollapsedSeries: [...next] }); return next })

  const stageRequest = app.stageRequest
  useEffect(() => {
    if (!stageRequest) return
    const enter = () => { if (stageRequest.characterId) setStageMode('people') }
    enter()
    if (stageRequest.returnChapter) setReturnChapterId(stageRequest.returnChapter)
    if (stageRequest.chapterId) {
      const ch=chapterOf(world,stageRequest.chapterId)
      if (stageRequest.focus && ch?.regionId) focusRegion(ch.regionId)
      selectChapter(stageRequest.chapterId)
    }
    else if (stageRequest.seriesId || stageRequest.storyId) {
      const sid = stageRequest.seriesId || stageRequest.storyId
      if (seriesOf(world, sid)) { changeTimelineTarget(sid); if (!stageRequest.chapterId) setSelected(null) }
    }
    if (stageRequest.t !== undefined && stageRequest.t !== null) setT(Number(stageRequest.t))
    if (stageRequest.characterId) setSelected({ kind: 'character', id: stageRequest.characterId })
    if (stageRequest.regionId && !stageRequest.chapterId && !stageRequest.seriesId && !stageRequest.storyId) { if (stageRequest.focus) focusRegion(stageRequest.regionId); else { const r = regionOf(world, stageRequest.regionId); if (r && activeLayerId !== 'all' && regionLayerId(r) !== activeLayerId) { setActiveLayerIdState('all'); savePrefs({ stageLayer: 'all' }) } setSelected({ kind: 'region', id: stageRequest.regionId }) } }
    if (stageRequest.loreId) { const l = world.lore.find((x) => x.id === stageRequest.loreId); if (l && activeLayerId !== 'all' && !onActiveLayer(world, l, activeLayerId)) { setActiveLayerIdState('all'); savePrefs({ stageLayer: 'all' }) } setSelected({ kind: 'lore', id: stageRequest.loreId }) }
    if (stageRequest.routeId) { setSelected({ kind: 'route', id: stageRequest.routeId }) }
    if(stageRequest.inspirationId){
      const item=inspOf(world,stageRequest.inspirationId)
      if(item&&regionOf(world,item.regionId)){
        const layer=entityLayerId(world,item)
        setActiveLayerIdState(layerOf(world,layer)?layer:'all')
        setRegionFocusId(null);setMobileOpen(false)
        Pin({id:item.id,nonce:stageRequest.nonce})
        setSelected({kind:'inspiration',id:item.id})
      }else toast('地点已失效，请重新关联','info')
    }
    if (stageRequest.layerId) setActiveLayer(stageRequest.layerId)
    if (setStageRequest) setStageRequest(null)
  }, [stageRequest && stageRequest.nonce])

  const selectedInspIds = (() => {
    if (pickedIds.length) return pickedIds
    if (selectedInsp) return [selectedInsp.id]
    if (selectedChapter) return selectedChapter.linkedInspirationIds || []
    if (selectedLore) return selectedLore.linkedInspirationIds || []
    if (selectedChar) return selectedChar.linkedInspirationIds || []
    if (selectedRegion) { const sub = subtreeIds(world.regions, selectedRegion.id); return world.inspirations.filter((i) => sub.has(i.regionId)).map((i) => i.id) }
    return []
  })()
  const togglePick = (id) => setPickedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  const toggleType = (tp) => applyStageFilters({ ...layers, types: { ...layers.types, [tp]: layers.types[tp] === false } })
  const allTypesOn = typeListFor(world).every((tp) => layers.types[tp] !== false)
  const inspCounts = useMemo(() => { const m = {}; for (const i of world.inspirations) if (onActiveLayer(world, i, activeLayerId)) m[i.type] = (m[i.type] || 0) + 1; return m }, [world.inspirations, activeLayerId])
  const inspList = useMemo(() => world.inspirations.filter((i) => layers.types[i.type] !== false && onActiveLayer(world, i, activeLayerId)).slice().sort((a, b) => (Number(!!b.anchor) - Number(!!a.anchor)) || String(a.title).localeCompare(String(b.title), 'zh-CN')), [world.inspirations, layerActiveKey(activeLayerId), layers.types])
  const visibleLore = world.lore.filter((l) => l.mapVisible && onActiveLayer(world, l, activeLayerId))
  const visibleRoutes = (world.routes || []).filter((rt) => { if (activeLayerId === 'all') return true; const a = regionOf(world, rt.fromRegionId); const b = regionOf(world, rt.toRegionId); return a && b && (regionLayerId(a) === activeLayerId || regionLayerId(b) === activeLayerId) })
  const visibleChapters = world.chapters.filter((c) => onActiveLayer(world, c, activeLayerId))
  const visibleStoryChars = Object.values(stateAt.characters).filter((c) => c.born && regionOf(world, c.regionId) && onActiveLayer(world, c, activeLayerId))

  const layerCount = (lid) => ({ regions: (world.regions || []).filter((r) => regionLayerId(r) === lid).length, pins: world.lore.filter((l) => l.mapVisible && onActiveLayer(world, l, lid)).length + world.inspirations.filter((i) => onActiveLayer(world, i, lid)).length })
  const regionRows = useMemo(() => {
    const allowed = activeLayerId === 'all' ? world.regions : world.regions.filter((r) => regionLayerId(r) === activeLayerId)
    const allowedIds = new Set((activeLayerId === 'all' ? world.regions : world.regions.filter((r) => regionLayerId(r) === activeLayerId)).map((r) => r.id))
    const children = new Map()
    for (const r of allowed) { const k = r.parentId && allowedIds.has(r.parentId) ? r.parentId : '__root__'; if (!children.has(k)) children.set(k, []); children.get(k).push(r) }
    const out = []
    const walk = (pid, depth) => {
      for (const r of children.get(pid) || []) {
        const kids = children.get(r.id) || []
        const sub = subtreeIds(allowed, r.id)
        const pins = world.inspirations.filter((i) => sub.has(i.regionId)).length + world.chapters.filter((c) => sub.has(c.regionId)).length + world.lore.filter((l) => l.mapVisible && sub.has(l.regionId)).length
        out.push({ r, depth, kids: kids.length, pins, collapsed: collapsedRegions.has(r.id) })
        if (!collapsedRegions.has(r.id)) walk(r.id, depth + 1)
      }
    }
    walk('__root__', 0)
    return out
  }, [world.regions, world.inspirations, world.chapters, world.lore, activeLayerId, collapsedRegions])

  const sec = (id, title, count, body, actions, icon) => h('section', { key: id, className: cls('wl-side-section', openSections[id] ? 'is-open' : 'is-collapsed') },
    h('div', { className: 'wl-side-section-head' },
      h('button', { type: 'button', className: 'wl-side-toggle', 'aria-expanded': !!openSections[id], onClick: () => toggleSection(id), title: openSections[id] ? '折叠' : '展开' },
        h(Icon, { name: openSections[id] ? 'chevronDown' : 'chevronRight', size: 13 }),
        icon ? h(Icon, { name: icon, size: 13, className: 'wl-side-sec-icon' }) : null,
        h('span', { className: 'wl-side-section-title' }, title),
        count !== undefined && count !== null ? h('span', { className: 'wl-side-section-count' }, count) : null),
      actions ? h('div', { className: 'wl-side-section-actions' }, Array.isArray(actions) ? actions.map((a, i) => h(React.Fragment, { key: i }, a)) : actions) : null),
    openSections[id] ? h('div', { className: 'wl-side-section-body' }, body) : null)
  const plusAct = (title, onClick) => h('button', { type: 'button', className: 'wl-row-act', title, 'aria-label': title, onClick }, h(Icon, { name: 'plus', size: 13 }))
  const editAct = (title, onClick) => h('button', { type: 'button', className: 'wl-row-act', title, 'aria-label': title, onClick: (e) => { e.stopPropagation(); onClick() } }, h(Icon, { name: 'edit', size: 12 }))

  const selectedRegionId = selectedRegion ? selectedRegion.id : null
  const presetSpatial = { regionId: selectedRegionId, layerId: activeLayerId !== 'all' ? activeLayerId : (selectedRegion ? selectedRegion.layerId : '') }

  const sections = []
  sections.push(sec('layers', '空间层级', `${(world.layers || []).length} 层`, h('div', { className: 'wl-side-list' },
    h('div', { className: cls('wl-side-layer', activeLayerId === 'all' && 'is-active') },
      h('button', { type: 'button', className: 'wl-side-layer-main', onClick: () => setActiveLayer('all'), title: '显示全部层级的区域与钉点；单层视图也会显示本层的跨层门标记，全部层级可看到完整连线' },
        h('span', { className: 'wl-side-layer-dot', style: { background: 'conic-gradient(#5b83c9 0 50%, #6b5bd6 50% 100%)' } }),
        h('span', { className: 'wl-side-layer-name' }, '全部层级'),
        h('span', { className: 'wl-side-layer-kind' }, '总览')),
      h('span', { className: 'wl-side-count' }, `${(world.regions || []).length} 区`)),
    (world.layers || []).map((l) => {
      const c = layerCount(l.id)
      return h('div', { key: l.id, className: cls('wl-side-layer', activeLayerId === l.id && 'is-active') },
        h('button', { type: 'button', className: 'wl-side-layer-main', onClick: () => setActiveLayer(l.id), title: l.notes || l.name },
          h('span', { className: 'wl-side-layer-dot', style: { background: l.color || '#8796a8' } }),
          h('span', { className: 'wl-side-layer-name' }, l.name),
          h('span', { className: 'wl-side-layer-kind' }, (T.layerKinds[l.kind] || {}).label || l.kind)),
        l.scopeRegionId ? h('span', { className: 'wl-side-layer-scope', title: `属于 ${regionLabel(world, l.scopeRegionId)}` }, `↳ ${regionLabel(world, l.scopeRegionId)}`) : null,
        h('span', { className: 'wl-side-count' }, `${c.regions} 区 · ${c.pins} 钉`),
        editAct('编辑层级', () => openModal('layer', { item: l })))
    }),
    activeLayer && activeLayer.notes ? h('div', { className: 'wl-side-note' }, activeLayer.notes) : null,
  ), plusAct('新增空间层级', () => openModal('layer', {})), 'layers'))

  sections.push(sec('filters', '显示筛选', null, h('div', { className: 'wl-col', style: { gap: 8 } },
    h('div', { className: 'wl-filter-group' },
      h('div', { className: 'wl-filter-group-title' }, '故事世界'),
      h('div', { className: 'wl-filter-row' }, h('span', { className: 'wl-filter-label' }, '章节 / 事件'), h('span', { className: 'wl-side-count' }, `${visibleChapters.length} 章`)),
      h('div', { className: 'wl-chip-row' },
        h(Chip, { color: '#3b6ea5', active: layers.chapters !== false, onClick: () => applyStageFilters({ ...layers, chapters: layers.chapters === false }) }, '章节'),
        h(Chip, { color: '#5b83c9', active: layers.characters !== false, onClick: () => applyStageFilters({ ...layers, characters: layers.characters === false }) }, '人物'),
        h(Chip, { color: '#8b7a63', active: layers.routes !== false, onClick: () => applyStageFilters({ ...layers, routes: layers.routes === false }) }, '道路'),
        h(Chip, { color: '#5f9b58', active: layers.lore !== false, onClick: () => applyStageFilters({ ...layers, lore: layers.lore === false }) }, '设定钉点'))),
    h('div', { className: 'wl-filter-group' },
      h('div', { className: 'wl-filter-group-title' }, h('span', null, '灵感类型'), h('button', { type: 'button', className: 'wl-btn wl-btn-ghost wl-btn-xs', onClick: () => applyStageFilters({ ...layers, types: Object.fromEntries(typeListFor(world).map((tp) => [tp, !allTypesOn])) }) }, allTypesOn ? '清空' : '全选')),
      h('div', { className: 'wl-chip-row' }, typeListFor(world).map((tp) => h(Chip, { key: tp, color: typeMetaFor(tp, world).color, active: layers.types[tp] !== false, onClick: () => toggleType(tp), title: `显示或隐藏「${tp}」` }, `${tp} ${inspCounts[tp] || 0}`)))))))

  const charPickQuery = charQuery.trim().toLowerCase()
  const charPickList = Object.values(stateAt.characters).filter((c) => {
    if (!charPickQuery) return true
    return [c.name, c.alias, c.title, c.faction, ...(c.tags || []), regionLabel(world, c.regionId)].join(' ').toLowerCase().includes(charPickQuery)
  })
  const charPickBody = h('div', { className: 'wl-char-pick-wrap' },
    h('div', { className: 'wl-searchbox wl-char-search' }, h(Icon, { name: 'search', size: 12 }), h('input', { value: charQuery, placeholder: '按姓名 / 身份 / 势力 / 标签 / 所在区域筛选…', 'aria-label': '在舞台边栏筛选人物', onChange: (e) => setCharQuery(e.target.value) })),
    charPickList.length === 0
      ? h('div', { className: 'wl-side-empty small' }, charQuery.trim() ? '没有匹配的人物。' : '还没有人物。点右上角「+」创建第一个角色。')
      : h('div', { className: 'wl-char-pick-list', role: 'list' }, charPickList.map((c) => h('button', {
        key: c.id, type: 'button', role: 'listitem', className: cls('wl-char-pick', selected && selected.kind === 'character' && selected.id === c.id && 'is-active'),
        title: `在世界地图上选中 ${c.name}（不必切到人物界面）；当前状态：${!c.born ? '尚未出生' : (T.life[c.lifeStatus] || c.lifeStatus || '')}${c.regionId ? ` · ${regionLabel(world, c.regionId)}` : ''}`,
        onClick: () => pick('character', c.id),
      },
        h('span', { className: 'wl-avatar-wrap' }, h('span', { className: cls('wl-avatar', c.lifeStatus === 'dead' && 'is-dead'), style: { '--avatar-color': charColor(c), width: 25, height: 25, fontSize: 10.5 } }, (c.name || '?').slice(0, 1)), h(AccessoryBadge, { world, character: c, size: 14 })),
        h('span', { className: 'wl-char-pick-copy' }, h('b', { className: 'wl-side-row-name' }, c.name), h('span', { className: 'wl-side-row-sub' }, `${!c.born ? '尚未出生' : (T.life[c.lifeStatus] || c.lifeStatus || '')}${c.regionId ? ` · ${regionLabel(world, c.regionId)}` : ''}`)),
        (c.title || c.faction) ? h('span', { className: 'wl-char-pick-tag', title: [c.title, c.faction].filter(Boolean).join(' · ') }, c.title || c.faction) : null))))
  sections.push(sec('characters', '人物', Object.keys(stateAt.characters).length, charPickBody, plusAct('新建人物', () => openModal('character', {})), 'people'))

  const loreGroups = loreCategoriesFor(world).map((cat) => ({ cat, items: visibleLore.filter((l) => l.category === cat) })).filter((g) => g.items.length)
  sections.push(sec('lore', '世界设定钉点', visibleLore.length, loreGroups.length === 0
    ? h('div', { className: 'wl-side-empty' }, '当前层还没有地图钉点。点「+」添加一条设定，打开「显示在地图上」；植物、动物、道路、规则都能钉在具体地点。')
    : h('div', { className: 'wl-col', style: { gap: 9 } }, loreGroups.map(({ cat, items }) => {
      const meta = loreMetaFor(cat)
      return h('div', { key: cat, className: 'wl-lore-group' },
        h('div', { className: 'wl-lore-group-title' }, h(IconTile, { world, iconId: autoIconFor(world, 'lore', { category: cat }), size: 18, accent: meta.color }), cat, h('span', { className: 'wl-side-count' }, items.length)),
        items.map((l) => h('div', { key: l.id, className: cls('wl-side-row', selected && selected.kind === 'lore' && selected.id === l.id && 'is-active') },
          h('button', { type: 'button', className: 'wl-side-row-main', onClick: () => pick('lore', l.id), title: l.content ? excerpt(l.content, 120) : l.title },
            h(IconTile, { world, iconId: resolveIcon(world, 'lore', l), size: 22, accent: meta.color }),
            h('span', { className: 'wl-side-row-name' }, l.title),
            h('span', { className: 'wl-side-row-sub' }, regionLabel(world, l.regionId))),
          editAct('编辑设定', () => openModal('lore', { item: l, preset: { regionId: l.regionId, layerId: l.layerId, mapVisible: true } })))))
    })), plusAct('新增地图设定钉点', () => openModal('lore', { preset: { ...presetSpatial, mapVisible: true, category: '植物' } })), 'sparkles'))

  const seriesList = (world.series || []).slice().sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0))
  const seriesSideNodes = seriesList.map((s) => {
    const chs = world.chapters.filter((c) => c.seriesId === s.id).sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0))
    const tl = seriesTimeline(world, s.id)
    const pov = charOf(world, s.povCharacterId)
    const collapsed = collapsedSeries.has(s.id)
    const chapterNodes = chs.map((ch) => {
      const ct = tl ? tl.chapterTimes.find((x) => x.chapterId === ch.id) : null
      const st = chapterStatusMap[ch.id] || 'active'
      const isActive = selected && selected.kind === 'chapter' && selected.id === ch.id
      return h('div', { key: ch.id, className: cls('wl-side-row', 'wl-chapter-row', isActive && 'is-active') },
        h('button', { type: 'button', className: 'wl-side-row-main', onClick: () => selectChapter(ch.id), title: ch.summary || ch.title },
          h('span', { className: 'wl-chapter-index' }, String((Number(ch.order) || 0) + 1)),
          h('span', { className: 'wl-side-row-name' }, ch.title),
          h('span', { className: 'wl-side-row-sub' }, ch.time && ch.time.label ? excerpt(ch.time.label, 12) : (ct && ct.source === 'fuzzy' ? '模糊顺延' : (ct ? formatTimeNumber(ct.from, tl.unit) : '未设时间')))),
        h(ChapterStatusBadge, { status: st }),
        editAct('编辑章节', () => openInWorkshop('chapter', ch.id)))
    })
    const chapterList = !collapsed ? h('div', { className: 'wl-chapter-list' }, chs.length === 0
      ? h('div', { className: 'wl-side-empty small' }, '还没有章节。点系列右侧的「+」添加。')
      : chapterNodes) : null
    return h('div', { key: s.id, className: 'wl-series-group' },
      h('div', { className: 'wl-series-head' },
        h('button', { type: 'button', className: 'wl-tree-caret', title: collapsed ? '展开章节' : '折叠章节', 'aria-expanded': !collapsed, onClick: () => toggleSeriesCollapse(s.id) }, h(Icon, { name: collapsed ? 'chevronRight' : 'chevronDown', size: 12 })),
        h('button', { type: 'button', className: cls('wl-side-row-main', selectedSeriesId === s.id && 'is-active'), onClick: () => changeTimelineTarget(s.id), title: `切到这个系列的时间轴（${tl ? tl.unit : ''}）` },
          h(IconTile, { world, iconId: resolveIcon(world, 'series', s), size: 20, accent: s.color || '#3b6ea5' }),
          h('span', { className: 'wl-side-row-name' }, s.title),
          s.affectsWorld ? h('span', { className: 'wl-side-flag', title: '影响世界：同时属于故事世界' }, '世') : null),
        h('span', { className: 'wl-side-row-sub' }, pov ? pov.name : (T.seriesKinds[s.kind] || {}).label || ''),
        h('span', { className: 'wl-side-count' }, `${chs.length} 章`),
        plusAct('新建章节', () => createChapterInSeries(s.id)),
        editAct('编辑系列', () => openModal('series', { item: s }))),
      chapterList)
  })
  const chaptersSideBody = seriesList.length === 0
    ? h('div', { className: 'wl-side-empty' }, '还没有系列。点「+」新建一个系列，再给它加章节。一个系列可以只有一章，也可以有几百章；不同 POV 可以拆成不同系列。')
    : h('div', { className: 'wl-col', style: { gap: 8 } }, seriesSideNodes)
  sections.push(sec('chapters', '系列与章节', `${seriesList.length} 系列`, chaptersSideBody, [
    plusAct('新建系列', () => openModal('series', {})),
    plusAct('新建章节', () => createChapterInSeries(selectedSeriesId || seriesList[0]?.id)),
  ], 'book'))

  sections.push(sec('regions', '区域与层级', regionRows.length, regionRows.length === 0
    ? h('div', { className: 'wl-side-empty' }, '当前层还没有区域。点「+」创建大陆、国家、城市、街区、地标或自然地理。')
    : h('div', { className: 'wl-region-tree' }, regionRows.map(({ r, depth, kids, pins, collapsed }) => h('div', { key: r.id, className: cls('wl-tree-row', selected && selected.kind === 'region' && selected.id === r.id && 'is-active') },
      h('div', { className: 'wl-tree-lead', style: { paddingLeft: depth * 12 } },
        kids ? h('button', { type: 'button', className: 'wl-tree-caret', title: collapsed ? '展开子区域' : '折叠子区域', 'aria-expanded': !collapsed, onClick: (e) => { e.stopPropagation(); toggleRegionCollapse(r.id) } }, h(Icon, { name: collapsed ? 'chevronRight' : 'chevronDown', size: 11 })) : h('span', { className: 'wl-tree-caret-spacer' }),
        h('button', { type: 'button', className: 'wl-tree-main', onClick: () => focusRegion(r.id), title: `${r.name} · ${r.kind === 'nature' ? (T.natureTypes[r.natureType] || '自然地理') : T.regionKinds[r.kind]}${r.notes ? ` · ${r.notes}` : ''}` },
          h(IconTile, { world, iconId: resolveIcon(world, 'region', r), size: 20, accent: regionColor(r) }),
          h('span', { className: 'wl-tree-name' }, r.name),
          activeLayerId === 'all' && regionLayerId(r) !== T.defaultLayerId ? h('span', { className: 'wl-layer-mini', title: layerName(world, regionLayerId(r)) }, layerName(world, regionLayerId(r)).slice(0, 2)) : null),
        pins ? h('span', { className: 'wl-tree-count' }, pins) : null,
        editAct('编辑区域', () => openModal('region', { item: r })))))), [
      h('span', { key: 'cn', className: 'wl-side-layer-hint' }, activeLayer ? layerName(world, activeLayer.id) : '全部'),
      plusAct('新增区域', () => openModal('region', { preset: { layerId: activeLayerId !== 'all' ? activeLayerId : (selectedRegion ? selectedRegion.layerId : T.defaultLayerId), parentId: selectedRegionId } })),
    ], 'map'))

  sections.push(sec('routes', '道路与连接', visibleRoutes.length, visibleRoutes.length === 0
    ? h('div', { className: 'wl-side-empty' }, '当前层没有道路。点「+」连接两个区域并写下通行条件，例如「只有退潮后的第七夜才能通过」。跨层连接会在本层显示「门」标记，并在「全部层级」显示完整连线。')
    : h('div', { className: 'wl-col', style: { gap: 3 } }, visibleRoutes.map((rt) => {
      const meta = T.routeKinds[rt.kind] || T.routeKinds.other
      const aR = regionOf(world, rt.fromRegionId); const bR = regionOf(world, rt.toRegionId)
      const cross = aR && bR && regionLayerId(aR) !== regionLayerId(bR)
      const hereR = cross && activeLayerId !== 'all' ? (regionLayerId(aR) === activeLayerId ? aR : bR) : null
      const otherR = hereR ? (hereR.id === (aR && aR.id) ? bR : aR) : null
      const subText = hereR && otherR
        ? `本层门：${hereR.name} · 通往 ${otherR.name}（${layerName(world, regionLayerId(otherR))}）${rt.condition ? ' · 有通行条件' : ''}`
        : `${regionLabel(world, rt.fromRegionId)} ↔ ${regionLabel(world, rt.toRegionId)}${cross ? ' · 跨层门（两端有门图标）' : ''}${rt.condition ? ' · 有通行条件' : ''}`
      return h('div', { key: rt.id, className: cls('wl-side-row', selected && selected.kind === 'route' && selected.id === rt.id && 'is-active') },
        h('button', { type: 'button', className: 'wl-side-row-main', onClick: () => pick('route', rt.id), title: rt.condition || rt.notes || rt.name },
          h(IconTile, { world, iconId: resolveIcon(world, 'route', rt), size: 20, accent: rt.color || meta.color }),
          h('span', { className: 'wl-side-row-name' }, rt.name),
          h('span', { className: 'wl-side-row-sub' }, subText)),
        editAct('编辑道路', () => openModal('route', { item: rt })))
    })), plusAct('新增道路 / 连接', () => openModal('route', { preset: { fromRegionId: selectedRegionId || '' } })), 'route'))

  sections.push(sec('insp', '本层灵感', inspList.length, inspList.length === 0
    ? h('div', { className: 'wl-side-empty' }, '当前层没有符合筛选的灵感。点「+」记录一条；它会同时出现在灵感库与锚定台。')
    : h('div', { className: 'wl-col', style: { gap: 2 } }, inspList.map((i) => {
      const meta = typeMetaFor(i.type, world)
      const picked = pickedIds.includes(i.id); const pidx = picked ? pickedIds.indexOf(i.id) : -1
      const isActive = selected && selected.kind === 'inspiration' && selected.id === i.id
      return h('div', { key: i.id, className: cls('wl-side-row', 'wl-insp-side-row', isActive && 'is-active') },
        h('button', { type: 'button', className: 'wl-row-act wl-anchor-act', title: i.anchor ? '取消主灵感' : '设为主灵感（锚定台同步）', 'aria-pressed': !!i.anchor, onClick: async (e) => { e.stopPropagation(); try { const res = await api('inspiration.save', { worldId: world.id, item: { id: i.id, anchor: !i.anchor } }); applyResult(res); toast(!i.anchor ? `「${i.title}」已设为主灵感` : `已取消「${i.title}」的主灵感`, 'success') } catch (err) { toast(err.message, 'error') } } }, h(Icon, { name: 'star', size: 12, fill: !!i.anchor })),
        h('button', { type: 'button', className: 'wl-side-row-main', onClick: () => { if (multiSelect) togglePick(i.id); else pick('inspiration', i.id) }, title: `${i.title} · ${i.type}${i.anchor ? ' · 主灵感' : ''}` },
          h(IconTile, { world, iconId: resolveIcon(world, 'inspiration', i), size: 20, accent: meta.color }),
          h('span', { className: 'wl-side-row-name' }, i.title),
          h('span', { className: 'wl-side-row-sub' }, `${i.type}${i.regionId ? ` · ${regionLabel(world, i.regionId)}` : ''}`)),
        picked ? h('span', { className: 'wl-picked-index' }, pidx + 1) : null,
        editAct('编辑灵感', () => openModal('inspiration', { item: i })))
    })), plusAct('记录灵感', () => openModal('inspiration', { preset: { regionId: selectedRegionId, layerId: activeLayerId !== 'all' ? activeLayerId : '' } })), 'inbox'))

  /* ---------- stage search (local to stage, works across all layers and kinds) ---------- */
  const sq = stageQuery.trim().toLowerCase()
  const openSearchResult = (item) => {
    setStageQuery('')
    if (item.type === 'character') pick('character', item.id)
    else if (item.type === 'region') focusRegion(item.id)
    else if (item.type === 'inspiration') pick('inspiration', item.id)
    else if (item.type === 'chapter') selectChapter(item.id)
    else if (item.type === 'event') openEventAt(item.id)
    else if (item.type === 'lore') pick('lore', item.id)
    else if (item.type === 'route') pick('route', item.id)
    else if (item.type === 'layer') setActiveLayer(item.id)
  }
  const stageSearchView = (() => {
    if (!sq) return null
    const hit = (...parts) => parts.flat(Infinity).filter(Boolean).join(' ').toLowerCase().includes(sq)
    const mk = (type, id, label, meta, iconId) => ({ type, id, label: label || '未命名', meta: meta || '', iconId })
    const groups = []
    const chars = Object.values(stateAt.characters).filter((c) => hit(c.name, c.alias, c.title, c.faction, c.tags, regionLabel(world, c.regionId))).map((c) => mk('character', c.id, c.name, `${!c.born ? '尚未出生' : (T.life[c.lifeStatus] || c.lifeStatus || '')}${c.regionId ? ` · ${regionLabel(world, c.regionId)}` : ''}`, resolveAccessory(world, c) || 'character'))
    if (chars.length) groups.push({ type: 'character', label: '人物', items: chars })
    const regions = (world.regions || []).filter((r) => hit(r.name, r.notes, r.kind === 'nature' ? (T.natureTypes[r.natureType] || '') : (T.regionKinds[r.kind] || ''), regionLabel(world, r.parentId))).map((r) => mk('region', r.id, r.name, `${r.kind === 'nature' ? (T.natureTypes[r.natureType] || '自然地理') : (T.regionKinds[r.kind] || '区域')} · ${layerName(world, regionLayerId(r))}${r.parentId ? ` · 属于 ${regionLabel(world, r.parentId)}` : ''}`, resolveIcon(world, 'region', r)))
    if (regions.length) groups.push({ type: 'region', label: '区域', items: regions })
    const insps = (world.inspirations || []).filter((i) => hit(i.title, i.text, i.processedText, i.type, i.tags, regionLabel(world, i.regionId))).map((i) => mk('inspiration', i.id, i.title, `${i.type}${i.regionId ? ` · ${regionLabel(world, i.regionId)}` : ''}${i.anchor ? ' · 主灵感' : ''}`, resolveIcon(world, 'inspiration', i)))
    if (insps.length) groups.push({ type: 'inspiration', label: '灵感', items: insps })
    const chs = (world.chapters || []).filter((c) => hit(c.title, c.summary, c.content, c.time && c.time.label, c.time && c.time.note, regionLabel(world, c.regionId), (world.characters || []).filter((x) => (c.characterIds || []).includes(x.id)).map((x) => x.name))).map((c) => mk('chapter', c.id, c.title, `${(seriesOf(world, c.seriesId) || {}).title || ''}${c.time && c.time.label ? ` · ${c.time.label}` : ''} · ${regionLabel(world, c.regionId)}`, resolveIcon(world, 'chapter', c)))
    if (chs.length) groups.push({ type: 'chapter', label: '章节', items: chs })
    const evs = sortEventsChronologically((world.events || []).filter((e) => hit(e.title, e.summary, e.at, regionLabel(world, e.regionId), (world.characters || []).filter((x) => (e.participantIds || []).includes(x.id)).map((x) => x.name))))
    if (evs.length) groups.push({ type: 'event', label: '事件', items: evs.map((e) => mk('event', e.id, e.title, `${e.at} ${worldTimeUnit}${e.regionId ? ` · ${regionLabel(world, e.regionId)}` : ''}`, resolveIcon(world, 'event', e))) })
    const loreItems = (world.lore || []).filter((l) => hit(l.title, l.content, l.category, regionLabel(world, l.regionId))).map((l) => mk('lore', l.id, l.title, `${l.category}${l.regionId ? ` · ${regionLabel(world, l.regionId)}` : ''}${l.mapVisible ? ' · 地图钉点' : ''}`, resolveIcon(world, 'lore', l)))
    if (loreItems.length) groups.push({ type: 'lore', label: '世界设定', items: loreItems })
    const routeItems = (world.routes || []).filter((rt) => hit(rt.name, rt.condition, rt.notes, (T.routeKinds[rt.kind] || {}).label, regionLabel(world, rt.fromRegionId), regionLabel(world, rt.toRegionId))).map((rt) => mk('route', rt.id, rt.name, `${regionLabel(world, rt.fromRegionId)} ↔ ${regionLabel(world, rt.toRegionId)}${rt.condition ? ' · 有通行条件' : ''}`, resolveIcon(world, 'route', rt)))
    if (routeItems.length) groups.push({ type: 'route', label: '道路 / 门', items: routeItems })
    const layerItems = (world.layers || []).filter((l) => hit(l.name, l.notes, (T.layerKinds[l.kind] || {}).label, regionLabel(world, l.scopeRegionId))).map((l) => mk('layer', l.id, l.name, `${(T.layerKinds[l.kind] || {}).label || l.kind}${l.scopeRegionId ? ` · 属于 ${regionLabel(world, l.scopeRegionId)}` : ''}`, resolveIcon(world, 'layer', l)))
    if (layerItems.length) groups.push({ type: 'layer', label: '空间层级', items: layerItems })
    const total = groups.reduce((n, g) => n + g.items.length, 0)
    return h('div', { key: 'stage-search-results', className: 'wl-stage-search-results' },
      h('div', { className: 'wl-stage-search-head' }, h(Icon, { name: 'search', size: 13 }), h('b', null, `检索「${stageQuery.trim()}」`), h('span', { className: 'wl-side-count' }, `${total} 条`)),
      total === 0 ? h('div', { className: 'wl-side-empty small' }, '没有找到匹配内容。可以换一个关键词，或检查名称/备注里有没有写这个词。') :
        groups.map((g) => h('div', { key: g.type, className: 'wl-stage-search-group' },
          h('div', { className: 'wl-stage-search-group-title' }, h('span', null, g.label), h('span', { className: 'wl-side-count' }, g.items.length)),
          h('div', { className: 'wl-stage-search-items' }, g.items.slice(0, 7).map((it) => h('button', {
            key: `${g.type}:${it.id}`, type: 'button', className: 'wl-stage-search-item', title: `${it.label}${it.meta ? ` · ${it.meta}` : ''}`,
            onClick: () => openSearchResult(it),
          }, h(IconTile, { world, iconId: it.iconId, size: 22 }), h('span', { className: 'wl-stage-search-name' }, it.label), h('span', { className: 'wl-stage-search-meta' }, it.meta))),
          g.items.length > 7 ? h('div', { className: 'wl-tiny wl-dim' }, `仅显示前 7 条，共 ${g.items.length} 条`) : null))),
      h('div', { className: 'wl-tiny wl-dim', style: { lineHeight: 1.55 } }, '检索范围包含人物、区域、灵感、章节正文、事件、世界设定、道路和空间层级；范围不受当前层级标签限制。点击结果会自动切层并聚焦。'))
  })()

  /* ---------- focused region panel (shown first in the sidebar) ---------- */
  const focusedRegion = regionFocusId ? regionOf(world, regionFocusId) : null
  const focusPanel = focusedRegion ? (() => {
    const subtree = subtreeIds(world.regions, focusedRegion.id)
    const inSub = (id) => id && subtree.has(id)
    const focusInps = (world.inspirations || []).filter((i) => inSub(i.regionId))
    const focusChars = Object.values(stateAt.characters).filter((c) => c.born && inSub(c.regionId))
    const focusEvents = sortEventsChronologically((world.events || []).filter((e) => inSub(e.regionId)))
    const focusChapters = (world.chapters || []).filter((c) => inSub(c.regionId))
    const focusLore = (world.lore || []).filter((l) => inSub(l.regionId))
    const focusRoutes = (world.routes || []).filter((rt) => inSub(rt.fromRegionId) || inSub(rt.toRegionId))
    const focusKids = (world.regions || []).filter((r) => r.parentId === focusedRegion.id)
    const focusItem = (key, iconId, label, meta, onClick, title) => h('button', {
      key, type: 'button', className: 'wl-focus-item', title: title || `${label}${meta ? ` · ${meta}` : ''}`, onClick,
    }, h(IconTile, { world, iconId, size: 20 }), h('span', { className: 'wl-focus-item-label' }, label), meta ? h('span', { className: 'wl-focus-item-meta' }, meta) : null)
    const focusGroup = (key, title, items, emptyText) => h('div', { className: 'wl-focus-group', key },
      h('div', { className: 'wl-focus-group-head' }, h('span', { className: 'wl-focus-group-title' }, title), h('span', { className: 'wl-side-count' }, items.length)),
      items.length === 0 ? h('div', { className: 'wl-focus-empty' }, emptyText) : h('div', { className: 'wl-focus-items' }, items))
    const focusKind = focusedRegion.kind === 'nature' ? (T.natureTypes[focusedRegion.natureType] || '自然地理') : (T.regionKinds[focusedRegion.kind] || '区域')
    return h('div', { key: 'focus-panel', className: 'wl-focus-panel' },
      h('div', { className: 'wl-focus-head' },
        h(IconTile, { world, iconId: resolveIcon(world, 'region', focusedRegion), size: 36 }),
        h('div', { className: 'wl-focus-title' }, h('span', { className: 'wl-focus-kicker' }, h(Icon, { name: 'target', size: 12 }), '聚焦区域'), h('b', null, focusedRegion.name), h('span', { className: 'wl-tiny wl-dim' }, `${focusKind} · ${layerName(world, regionLayerId(focusedRegion))}${focusedRegion.parentId ? ` · 属于 ${regionLabel(world, focusedRegion.parentId)}` : ''}`)),
        h('button', { type: 'button', className: 'wl-row-act', title: '退出聚焦（保留当前选择）', 'aria-label': '退出聚焦', onClick: () => setRegionFocusId(null) }, h(Icon, { name: 'close', size: 13 }))),
      focusedRegion.notes ? h('div', { className: 'wl-focus-note' }, focusedRegion.notes) : null,
      h('div', { className: 'wl-focus-summary' }, `此区域及子区域的关联内容：${focusInps.length} 灵感 · ${focusChars.length} 人物 · ${focusEvents.length} 事件 · ${focusChapters.length} 章节 · ${focusLore.length} 设定 · ${focusRoutes.length} 道路`),
      focusGroup('inspirations', '灵感', focusInps.map((i) => focusItem(`insp-${i.id}`, resolveIcon(world, 'inspiration', i), i.title, i.type, () => pick('inspiration', i.id))), '此区域暂时没有关联灵感。'),
      focusGroup('characters', '人物', focusChars.map((c) => focusItem(`char-${c.id}`, resolveAccessory(world, c) || 'character', c.name, !c.born ? '尚未出生' : (T.life[c.lifeStatus] || c.lifeStatus || ''), () => pick('character', c.id))), '此刻没有人物在此区域。'),
      focusGroup('events', '事件', focusEvents.map((e) => focusItem(`evt-${e.id}`, resolveIcon(world, 'event', e), e.title, `${e.at} ${worldTimeUnit}`, () => openEventAt(e.id))), '此区域还没有关联事件。'),
      focusGroup('chapters', '章节', focusChapters.map((ch) => focusItem(`ch-${ch.id}`, resolveIcon(world, 'chapter', ch), ch.title, ch.time && ch.time.label ? excerpt(ch.time.label, 14) : '', () => selectChapter(ch.id))), '此区域还没有关联章节。'),
      focusGroup('lore', '世界设定', focusLore.map((l) => focusItem(`lore-${l.id}`, resolveIcon(world, 'lore', l), l.title, l.category, () => pick('lore', l.id))), '此区域还没有世界设定。'),
      focusGroup('routes', '道路 / 门', focusRoutes.map((rt) => focusItem(`rt-${rt.id}`, resolveIcon(world, 'route', rt), rt.name, `${regionLabel(world, rt.fromRegionId)} ↔ ${regionLabel(world, rt.toRegionId)}`, () => pick('route', rt.id), rt.condition ? `${rt.name} · ${rt.condition}` : undefined)), '此区域没有道路或跨层入口。'),
      focusKids.length ? focusGroup('kids', '子区域（可继续聚焦）', focusKids.map((r) => focusItem(`kid-${r.id}`, resolveIcon(world, 'region', r), r.name, r.kind === 'nature' ? (T.natureTypes[r.natureType] || '自然地理') : (T.regionKinds[r.kind] || ''), () => focusRegion(r.id))), '') : null,
      h('div', { className: 'wl-focus-tip' }, '以上只聚合「本区域 + 子区域」的内容；点击任一项可直接选中/跳转。聚焦只改变视图与边栏优先级，不改变章节/事件的顺序。'))
  })() : null

  const stageSearchBox = h('div', { className: 'wl-stage-search-box' },
    h('div', { className: 'wl-searchbox', style: { flex: 1, minWidth: 0 } }, h(Icon, { name: 'search', size: 13 }), h('input', { value: stageQuery, placeholder: '检索舞台：人物 / 区域 / 设定 / 章节 / 事件 / 灵感 / 道路…', 'aria-label': '检索舞台内容', onChange: (e) => setStageQuery(e.target.value) }),
      stageQuery ? h('button', { type: 'button', className: 'wl-row-act', title: '清空检索', 'aria-label': '清空舞台检索', onClick: () => setStageQuery('') }, h(Icon, { name: 'close', size: 12 })) : null))

  const sidebarBody = sq ? stageSearchView : (focusPanel ? h(React.Fragment, null, focusPanel, ...sections) : sections)
  const sidebar = h('div', { className: 'wl-stage-side wl-stage-side-rich' },
    h('div', { className: 'wl-side-quick' },
      h(Btn, { size: 'xs', variant: 'soft', icon: 'plus', onClick: () => openModal('inspiration', { preset: { ...presetSpatial } }) }, '灵感'),
      h(Btn, { size: 'xs', icon: 'plus', onClick: () => openModal('lore', { preset: { ...presetSpatial, mapVisible: true, category: '植物' } }) }, '设定'),
      h(Btn, { size: 'xs', icon: 'plus', onClick: () => openModal('region', { preset: { layerId: activeLayerId !== 'all' ? activeLayerId : (selectedRegion ? selectedRegion.layerId : T.defaultLayerId), parentId: selectedRegionId } }) }, '区域'),
      h(Btn, { size: 'xs', icon: 'plus', onClick: () => openModal('route', { preset: { fromRegionId: selectedRegionId || '' } }) }, '道路')),
    stageSearchBox, sidebarBody)

  const legend = h('div', { className: 'wl-map-legend wl-map-legend-v2' },
    h('span', { className: 'wl-legend-item' }, h('span', { className: 'wl-legend-diamond' }), '章节（金圈=影响世界）'),
    h('span', { className: 'wl-legend-item' }, h('span', { className: 'wl-legend-diamond', style: { background: 'var(--wl-accent)', width: 8, height: 8 } }), '呼吸/高亮=正在发生'),
    h('span', { className: 'wl-legend-item' }, h('span', { className: 'wl-legend-lore' }), '设定钉点'),
    h('span', { className: 'wl-legend-item' }, h('span', { className: 'wl-legend-route' }), '道路/连接'),
    h('span', { className: 'wl-legend-item' }, h('span', { className: 'wl-legend-gate' }), '跨层门 / 入口（两端各有门图标）'),
    h('span', { className: 'wl-legend-item' }, ['人物', '地点', '概念', '规则'].map((tp) => h('span', { key: tp, title: tp, style: { display: 'inline-block', width: 8, height: 8, borderRadius: '50%', background: T.types[tp].color, marginRight: 2 } })), '灵感按类型着色'),
    h('span', { className: 'wl-legend-item wl-dim' }, '滚轮缩放 · 拖空白平移 · 放大显示名称'))

  const layerTabs = h('div', { className: 'wl-layer-tabs', role: 'tablist', 'aria-label': '空间层级切换' },
    [{ id: 'all', name: '全部层级', color: '#8796a8', hint: '跨层总览：显示所有区域、钉点与跨层道路' }, ...(world.layers || [])].map((l) => h('button', {
      key: l.id, type: 'button', role: 'tab', 'aria-selected': activeLayerId === l.id, title: l.notes || l.hint || `${l.name} · ${(T.layerKinds[l.kind] || {}).label || ''}`,
      className: cls('wl-layer-tab', activeLayerId === l.id && 'is-active'), onClick: () => setActiveLayer(l.id),
    }, h('span', { className: 'wl-layer-tab-dot', style: { background: l.color } }), l.name, activeLayerId === l.id && l.id !== 'all' && l.scopeRegionId ? h('span', { className: 'wl-layer-tab-scope' }, `· ${regionLabel(world, l.scopeRegionId)}`) : null)))

  const mapEmpty = world.regions.length === 0 && world.inspirations.length === 0 && world.lore.length === 0
  const stageHint = stageMode === 'people' ? '选中人物后拖动时间轴，查看此刻的状态与关系网。' : layoutEdit ? '布局编辑：点击选择地点，重叠时按层级挑选，再拖动绿色十字手柄；时间轴切到「按事件」时可拖动事件卡片调整编年顺序；排好后点「完成布局」退出。' : multiSelect ? '多选模式：点地图或边栏里的灵感加入/移出素材（徽标是顺序），再用「AI 共创」。' : focusedRegion ? `聚焦「${focusedRegion.name}」：边栏已优先显示此区域的关联灵感、人物、事件、章节、世界设定与道路/门；点聚焦卡右上角 × 退出聚焦。` : '点地图上的章节看关联高亮；边栏可直接按人物选择（舞台信息侧栏的「人物」分组）、检索舞台内容、折叠/展开每个分类；单层视图也会显示地标名称和跨层门。'
  const peopleTimeLabel = eventsMode ? formatTimeNumber(stateT,worldTimeUnit) : seriesTl ? `${formatTimeNumber(t, seriesTl.unit)}（系列时间；人物状态按世界时间 ${formatTimeNumber(stateT, worldTimeUnit)}）` : formatTimeNumber(t, worldTimeUnit)
  const stateHint = eventsMode
    ? (activeBucketObj
      ? ''
      : '事件时间线：这条时间轴还没有事件；新增事件后可按事件 1、2、3… 编年排序。')
    : seriesTl
    ? `系列时间轴：单位「${seriesTl.unit}」，独立于世界纪年${seriesTl.fuzzyCount ? `；${seriesTl.fuzzyCount} 章为模糊顺延` : ''}${activeChapterPoint && activeChapterPoint.chapter && activeChapterPoint.chapter.worldAt !== null && activeChapterPoint.chapter.worldAt !== undefined ? `；当前章对应世界纪年 ${formatTimeNumber(Number(activeChapterPoint.chapter.worldAt), worldTimeUnit)}，人物/区域状态据此推演` : `；当前章未设世界纪年锚点，人物/区域状态按世界时间 ${formatTimeNumber(stateT, worldTimeUnit)} 推演`}`
    : '世界时间轴：章节/事件的「已发生 / 正在发生 / 尚未发生」与人物、关系、区域状态由本地状态机实时推演。'

  return h('div', { className: 'wl-stage-wrap',ref:stageRef },
    h('div', { className: 'wl-stage-bar' },
      returnChapterId && chapterOf(world,returnChapterId) ? h(Btn,{size:'sm',icon:'arrowLeft',onClick:()=>openInWorkshop('chapter',returnChapterId)},'返回当前章节') : null,
      h(Segmented, { value: stageMode, onChange: setStageMode, options: [{ value: 'map', label: '地图', icon: 'map' }, { value: 'people', label: '人物', icon: 'people' }] }),
      pin&&h(Btn,{size:'sm',onClick:()=>app.openLibrary(pin.id,true)},'返回灵感库'),
      pin&&selectedInsp&&!isActiveAt(selectedInsp,stateT)&&h(Btn,{size:'sm',onClick:()=>{changeTimelineTarget(null);setGranularity('years');setT(selectedInsp.time.from??selectedInsp.time.to)}},'跳到登场时间'),
      stageMode==='map'&&h('button',{className:'wl-btn wl-btn-ghost wl-btn-sm loom-rail-switch',onClick:()=>HideSide(!hideSide)},hideSide?'展开边栏':'收起边栏'),
      h('button',{className:'wl-btn wl-btn-ghost wl-btn-sm',title:stageHint,'aria-label':'舞台操作说明',onClick:()=>toast(stageHint,'info')},'？'),
      h('div', { className: 'wl-toolbar-spacer' }),
      stageMode === 'people' ? h('button', { type: 'button', className: 'wl-btn wl-btn-ghost wl-btn-sm wl-mobile-filters', onClick: () => setMobileOpen(!mobileOpen) }, h(Icon, { name: 'people', size: 13 }), '人物列表') : null,
      stageMode === 'map' ? h('button', { type: 'button', className: 'wl-btn wl-btn-ghost wl-btn-sm wl-mobile-filters', onClick: () => setMobileOpen(!mobileOpen) }, h(Icon, { name: 'layers', size: 13 }), '信息与图层') : null,
      stageMode === 'map' ? h(Btn, { size: 'sm', icon: multiSelect ? 'check' : 'layers', variant: multiSelect ? 'soft' : 'ghost', onClick: () => setMultiSelect(!multiSelect), title: '多选灵感，作为 AI 共创素材' }, multiSelect ? '多选中' : '多选灵感') : null,
      pickedIds.length ? h(Chip, { color: '#7b6bd6' }, `已多选 ${pickedIds.length} 条`) : null,
      stageMode === 'map' ? h(Btn, { size: 'sm', icon: layoutEdit ? 'check' : 'drag', variant: layoutEdit ? 'soft' : 'ghost', onClick: () => {Tool(layoutEdit?'pan':'select');setLayoutEdit(!layoutEdit);chooseAt(null)}, title: '布局编辑：选中地点后拖动手柄；时间轴按事件时可拖动事件调整顺序' }, layoutEdit ? '完成布局' : '布局编辑') : null,
      h(Btn, { size: 'sm', variant: 'soft', icon: 'sparkles', onClick: () => openModal('ai', { mode: 'story', inspirationIds: selectedInspIds }) }, pickedIds.length ? `用所选 ${pickedIds.length} 条 AI 共创` : 'AI 共创'),
      pickedIds.length ? h(Btn, { size: 'sm', variant: 'ghost', icon: 'close', onClick: () => { setPickedIds([]); setMultiSelect(false) } }, '清空多选') : null,
      selected ? h(Btn, { size: 'sm', variant: 'ghost', icon: 'close', onClick: clearSelection }, '清除选择') : null),
    h('div', { className: cls('wl-stage',hideSide&&'loom-stage-wide', mobileOpen && 'is-mobile-open') },
      !hideSide&&sidebar,
      stageMode === 'map' ? h('div', { className: 'wl-stage-canvas' },
        h('div', { className: 'wl-map-bg' }),
        h(MapCanvas, {
          tool,chooseAt,pin,view, setView, world, regionsEff, allRegions: world.regions, activeLayerId, stateAt, layers, layoutEdit, selected,
          highlightInsp, focusCharIds, focusChapterIds, focusRegionIds, chapterStatusMap, time: eventsMode ? stateT : t, seriesMode,
          onPick: pick, onClearSelection: clearSelection, onMoveRegion: moveRegion, multiSelect, pickedIds, onTogglePick: togglePick,
        }),
        layerTabs,
        compass&&h('svg',{className:'loom-north',viewBox:'-64 -80 128 146','aria-label':'指南针',role:'img'},
          h('circle',{r:46,fill:'none',stroke:'currentColor',strokeWidth:2}),
          h('circle',{r:34,fill:'none',stroke:'currentColor',strokeDasharray:'3 5'}),
          h('path',{d:'M0 -56L8 -8L56 0L8 8L0 56L-8 8L-56 0L-8 -8Z',fill:'currentColor'}),
          h('path',{d:'M0 -56L8 -8L0 0L-8 -8Z',fill:'#af7131'}),
          h('circle',{r:4,fill:'#fff'}),h('text',{y:-60,textAnchor:'middle',fontSize:21,fill:'currentColor'},'N')),
        overlap&&h('div',{className:'loom-pick-list',role:'group','aria-label':'选择重叠地点',style:{'--px':overlap.x+'px','--py':overlap.y+'px'}},
          h('div',{className:'wl-row'},h('b',null,'选择地点 · '+overlap.items.length),h(IconBtn,{icon:'close',label:'关闭地点列表',onClick:()=>chooseAt(null)})),
          overlap.items.map(r=>h('button',{key:r.id,onClick:()=>{chooseAt(null);pick('region',r.id)}},h('strong',null,r.name),h('small',null,[layerName(world,regionLayerId(r)),regionOf(world,r.parentId)?.name].filter(Boolean).join(' / '))))),

        legend,
        mapEmpty ? h('div', { className: 'wl-map-empty' }, h(EmptyState, { icon: 'map', title: '地图还是一张白纸', desc: '先添加一块大陆、一个国家或一座城市，再把灵感、设定钉点、章节放进去。所有内容都会同步到灵感库、锚定台与故事工坊。', action: [h(Btn, { key: 'a', variant: 'primary', icon: 'plus', onClick: () => openModal('region', { preset: { layerId: activeLayerId !== 'all' ? activeLayerId : T.defaultLayerId } }) }, '新增区域'), h(Btn, { key: 'b', icon: 'plus', onClick: () => openModal('inspiration', { preset: { layerId: activeLayerId !== 'all' ? activeLayerId : '' } }) }, '记录灵感')] })) : null,
        h('div',{className:'loom-map-tools'},
          h('button',{'aria-pressed':tool==='select',onClick:()=>Tool('select'),title:'点选地点，重叠时从列表选择'},'选择'),
          h('button',{'aria-pressed':tool==='pan',onClick:()=>Tool('pan'),title:'拖动地图，不改变地点坐标'},'平移'),
          layoutEdit&&tool==='select'&&h('small',null,selected?.kind==='region'?'拖动绿色十字移动所选地点':'先点选要移动的地点')),
        h('div', { className: 'wl-map-controls' },
          h(IconBtn,{icon:'compass',label:compass?'隐藏指南针':'显示指南针',active:compass,onClick:()=>{Compass(!compass);savePrefs({mapCompass:!compass})}}),
          h(IconBtn, { icon: 'zoomIn', label: '放大 (+ / =)', onClick: () => zoomBy(1.25) }),
          h(IconBtn, { icon: 'zoomOut', label: '缩小 (-)', onClick: () => zoomBy(0.8) }),
          h(IconBtn, { icon: 'refresh', label: '重置视图 (0)', onClick: () => setView({ k: 1, x: 0, y: 0 }) }),
          h(IconBtn,{icon:'fit',label:expanded?'退出全屏':'全屏地图',active:expanded,onClick:toggleFull})),
        h(StageDetail, { selected, stateAt, t: stateT, world, chapterStatusMap, onPick: pick, onClose: clearSelection, focusRegion, setStageMode, openModal })) :
        h(PeopleView, { stateAt, t: stateT, selectedCharId: selected && selected.kind === 'character' ? selected.id : null, onSelectChar: (id) => pick('character', id), openModal, timeLabel: peopleTimeLabel })),
    h(TimelineBarV3, {
      world, selectedSeriesId, t, setT, onTargetChange: changeTimelineTarget, onPickChapter: selectChapter, stateHint,
      granularity, onGranularityChange: changeGranularity, scopeEventBuckets, eventBucket: activeBucketObj ? activeBucketObj.bucket : eventBucket,
      onEventBucketChange: changeEventBucket, eventCursor, onEventCursorChange: (k) => setEventCursor(clamp(Number(k) || 0, 0, activeBucketObj ? activeBucketObj.count : 0)),
      onEditEvent: (id) => { const ev = (world.events || []).find((e) => e.id === id); if (ev) openModal('event', { item: ev }) },
      onReorderEvents: reorderTimelineEvents, editMode: layoutEdit,
    })
  )
}

function layerActiveKey(id) { return id }

/* ------------------------------------------------------------------ */
/* Spatial editors                                                     */
/* ------------------------------------------------------------------ */

const DEFAULT_REGION_SIZE = { continent: [520, 330], country: [260, 180], province: [180, 120], city: [140, 95], district: [80, 55], street: [45, 28], landmark: [36, 26], floor: [70, 46], nature: [110, 75] }

function LayerModal({ item, onClose }) {
  const { world, applyResult, toast, confirm } = useApp()
  const [draft, setDraft] = useState(() => {
    const base = item || { name: '', kind: 'underground', color: (T.layerKinds.underground || {}).color, scopeRegionId: null, notes: '' }
    return { id: base.id, builtin: !!base.builtin, name: base.name || '', kind: base.kind || 'underground', color: base.color || '#8796a8', scopeRegionId: base.scopeRegionId || null, notes: base.notes || '', icon: base.icon || '' }
  })
  const dirty = useDirtyBaseline(draft)
  const [saving, setSaving] = useState(false)
  const set = (k, v) => setDraft((d) => ({ ...d, [k]: v }))
  const changeKind = (kind) => { setDraft((d) => ({ ...d, kind, color: !d.id || d.color === (T.layerKinds[d.kind] || {}).color ? (T.layerKinds[kind] || {}).color : d.color, name: !d.id && !d.name ? (kind === 'underground' ? '地下世界' : kind === 'sky' ? '天空 / 浮空城' : kind === 'interior' ? '室内 / 楼层' : '新层级') : d.name })) }
  const save = async () => {
    if (!draft.name.trim()) { toast('给这个空间层级起个名字，比如「潮眼之下」「浮空城」「潮汐灯塔 · 室内四层」。', 'error'); return }
    setSaving(true)
    try {
      const payload = { ...(draft.id ? { id: draft.id } : {}), name: draft.name.trim(), kind: draft.kind, color: draft.color, scopeRegionId: draft.scopeRegionId || null, notes: draft.notes, icon: draft.icon || '' }
      const res = await api('layer.save', { worldId: world.id, item: payload })
      applyResult(res); onClose(); toast(draft.id ? '空间层级已更新' : `已新增层级「${payload.name}」；顶部层级条与边栏都能切换到它`, 'success')
    } catch (err) { toast(err.message, 'error'); setSaving(false) }
  }
  const remove = () => confirm({
    title: `删除空间层级「${draft.name}」？`, message: '这一层里的区域、设定钉点会移到上层（通常是地表）；区域本身不会删除。', danger: true, confirmLabel: '删除层级',
    onConfirm: async () => { try { const res = await api('layer.delete', { worldId: world.id, id: draft.id }); applyResult(res); onClose(); toast('空间层级已删除，原有区域已移到上一层', 'success') } catch (err) { toast(err.message, 'error') } },
  })
  const regionOptions = world.regions.map((r) => ({ id: r.id, label: `${'　'.repeat(regionDepth(world.regions, r))}${r.name}` }))
  return h(Modal, {
    title: draft.id ? '编辑空间层级' : '新增空间层级', subtitle: '用层级表达立体世界：地下、浮空城、某栋屋子的四层（含地下室）、某片区域的地底世界。一个层级可以只属于某个区域（室内/楼层）。', icon: 'layers', size: 'md', onClose, dirty,
    footer: [
      draft.id && !draft.builtin ? h(Btn, { key: 'del', variant: 'danger', icon: 'trash', onClick: remove, disabled: saving }, '删除层级') : h('span', { key: 'sp', className: 'wl-foot-note' }, draft.builtin ? '默认「地表」层级不能删除，但可以改名称与说明。' : ''),
      h(Btn, { key: 'cancel', variant: 'ghost', onClick: onClose, disabled: saving }, '取消'),
      h(Btn, { key: 'save', variant: 'primary', icon: 'check', onClick: save, disabled: saving }, saving ? '保存中…' : (draft.id ? '保存层级' : '创建层级')),
    ],
  },
    h('div', { className: 'wl-form-grid' },
      h(Field, { label: '层级名称', required: true, className: 'wl-span-2' }, h('input', { className: 'wl-input', value: draft.name, placeholder: '如：潮眼之下 / 浮空盐城 / 潮汐灯塔 · 四层', onChange: (e) => set('name', e.target.value) })),
      h(Field, { label: '层级类型', hint: '地表/地下/天空做跨区域的世界层级；室内/楼层适合一栋屋子的分层。' },
        h('select', { className: 'wl-select', value: draft.kind, disabled: draft.builtin, onChange: (e) => changeKind(e.target.value) }, T.layerKindList.map((k) => h('option', { key: k, value: k, label: T.layerKinds[k].label })))),
      h(Field, { label: '属于哪个区域（可选）', hint: '选择后，这一层只在该区域内部显示；例如「潮汐灯塔」下的地下室与 1–3 层。' },
        h('select', { className: 'wl-select', value: draft.scopeRegionId || '', onChange: (e) => set('scopeRegionId', e.target.value || null) },
          h('option', { value: '', label: '不限定（世界级层级）' }), regionOptions.map((o) => h('option', { key: o.id, value: o.id, label: o.label })))),
      h(Field, { label: '层级图标', hint: '显示在边栏与地图层级条上；不选则按层级自动关联。' }, h(IconPickerField, { world, value: draft.icon || '', onChange: (v) => set('icon', v), autoId: autoIconFor(world, 'layer', { kind: draft.kind, name: draft.name }), groups: ['layer', 'region', 'world', 'content'] })),
      h(Field, { label: '颜色', className: 'wl-span-2' }, h('div', { className: 'wl-row', style: { gap: 8 } },
        h('input', { type: 'color', value: /^#[0-9a-fA-F]{6}$/.test(draft.color) ? draft.color : '#8796a8', onChange: (e) => set('color', e.target.value), style: { width: 38, height: 32, padding: 0, border: '1px solid var(--wl-border)', borderRadius: 8, background: 'transparent', cursor: 'pointer' } }),
        h('span', { className: 'wl-chip', style: { '--chip-color': draft.color } }, h('span', { className: 'wl-chip-dot' }), T.layerKinds[draft.kind].label))),
      h(Field, { label: '说明', className: 'wl-span-2' }, h('textarea', { className: 'wl-textarea wl-textarea-sm', rows: 3, value: draft.notes, placeholder: '这一层怎么到达？和时间流速、重力、光线或记忆规则有关吗？', onChange: (e) => set('notes', e.target.value) })))
  )
}

function RouteModal({ item, preset, onClose }) {
  const { world, applyResult, toast, confirm } = useApp()
  const [draft, setDraft] = useState(() => {
    const base = item || { name: '', fromRegionId: (preset && preset.fromRegionId) || '', toRegionId: (preset && preset.toRegionId) || '', kind: 'road', condition: '', notes: '', color: '' }
    return { id: base.id, name: base.name || '', fromRegionId: base.fromRegionId || '', toRegionId: base.toRegionId || '', kind: base.kind || 'road', condition: base.condition || '', notes: base.notes || '', color: base.color || '', icon: base.icon || '' }
  })
  const dirty = useDirtyBaseline(draft)
  const [saving, setSaving] = useState(false)
  const set = (k, v) => setDraft((d) => ({ ...d, [k]: v }))
  const save = async () => {
    if (!draft.fromRegionId || !draft.toRegionId) { toast('道路必须连接两个区域。', 'error'); return }
    if (draft.fromRegionId === draft.toRegionId) { toast('道路不能连接同一个区域；要表达内部结构，用空间层级或子区域。', 'error'); return }
    setSaving(true)
    try {
      const payload = { ...(draft.id ? { id: draft.id } : {}), name: draft.name.trim() || '未命名道路', fromRegionId: draft.fromRegionId, toRegionId: draft.toRegionId, kind: draft.kind, condition: draft.condition, notes: draft.notes, color: draft.color, icon: draft.icon || '' }
      const res = await api('route.save', { worldId: world.id, item: payload }); applyResult(res); onClose(); toast(draft.id ? '道路已更新' : '道路已画到地图上', 'success')
    } catch (err) { toast(err.message, 'error'); setSaving(false) }
  }
  const remove = () => confirm({ title: `删除「${draft.name || '这条道路'}」？`, message: '两端区域不会删除，只移除这条连接。', danger: true, confirmLabel: '删除道路', onConfirm: async () => { try { const res = await api('route.delete', { worldId: world.id, id: draft.id }); applyResult(res); onClose(); toast('道路已删除', 'success') } catch (err) { toast(err.message, 'error') } } })
  const regionOptions = world.regions.map((r) => ({ id: r.id, label: `${r.name}${r.layerId && r.layerId !== T.defaultLayerId ? `（${layerName(world, r.layerId)}）` : ''}` }))
  const previewPath = (() => {
    const a = regionOf(world, draft.fromRegionId); const b = regionOf(world, draft.toRegionId); if (!a || !b) return ''
    const dx = b.x - a.x; const dy = b.y - a.y; const len = Math.hypot(dx, dy) || 1; const bend = clamp(len * 0.14, 22, 58)
    const mx = (a.x + b.x) / 2 - dy / len * bend; const my = (a.y + b.y) / 2 + dx / len * bend
    return `M ${a.x} ${a.y} Q ${mx} ${my} ${b.x} ${b.y}`
  })()
  const fromR = regionOf(world, draft.fromRegionId); const toR = regionOf(world, draft.toRegionId)
  const routePreview = previewPath ? h('div', { className: 'wl-span-2 wl-route-preview' },
    h('div', { className: 'wl-form-section-title' }, '路线预览'),
    h('svg', { viewBox: '0 0 1600 1000', className: 'wl-route-preview-svg' },
      h('rect', { width: 1600, height: 1000, fill: 'var(--wl-surface2)' }),
      h('path', { d: previewPath, fill: 'none', stroke: draft.color || T.routeKinds[draft.kind].color, strokeWidth: 9, strokeLinecap: 'round', strokeDasharray: draft.kind === 'air' || draft.kind === 'tunnel' ? '18 14' : undefined }),
      fromR ? h('circle', { cx: fromR.x, cy: fromR.y, r: 16, fill: '#8b7a63' }) : null,
      toR ? h('circle', { cx: toR.x, cy: toR.y, r: 16, fill: '#3d9a8b' }) : null)) : null
  return h(Modal, {
    title: draft.id ? '编辑道路 / 连接' : '新增道路 / 连接', subtitle: '连接两个区域，并写下谁能走、什么时候才能走。跨层级的连接会在「全部层级」里显示。', icon: 'route', size: 'lg', onClose, dirty,
    footer: [
      draft.id ? h(Btn, { key: 'del', variant: 'danger', icon: 'trash', onClick: remove, disabled: saving }, '删除') : null,
      h('span', { key: 'note', className: 'wl-foot-note' }, '通行条件会写进地图标签提示、设定集和 AI 上下文。'),
      h(Btn, { key: 'cancel', variant: 'ghost', onClick: onClose, disabled: saving }, '取消'),
      h(Btn, { key: 'save', variant: 'primary', icon: 'check', onClick: save, disabled: saving }, saving ? '保存中…' : (draft.id ? '保存道路' : '创建道路')),
    ],
  },
    h('div', { className: 'wl-form-grid' },
      h(Field, { label: '道路 / 连接名称', required: true, className: 'wl-span-2' }, h('input', { className: 'wl-input', value: draft.name, placeholder: '如：灯塔地宫入口 / 退潮时的盐路 / 盐柱天梯', onChange: (e) => set('name', e.target.value) })),
      h(Field, { label: '道路图标', className: 'wl-span-2' }, h(IconPickerField, { world, value: draft.icon || '', onChange: (v) => set('icon', v), autoId: autoIconFor(world, 'route', { kind: draft.kind, name: draft.name }), groups: ['route', 'content', 'world'] })),
      h(Field, { label: '从', required: true }, h('select', { className: 'wl-select', value: draft.fromRegionId, onChange: (e) => set('fromRegionId', e.target.value) }, h('option', { value: '', label: '选择起点区域' }), regionOptions.map((o) => h('option', { key: o.id, value: o.id, label: o.label })))),
      h(Field, { label: '到', required: true }, h('select', { className: 'wl-select', value: draft.toRegionId, onChange: (e) => set('toRegionId', e.target.value) }, h('option', { value: '', label: '选择终点区域' }), regionOptions.filter((o) => o.id !== draft.fromRegionId).map((o) => h('option', { key: o.id, value: o.id, label: o.label })))),
      h(Field, { label: '类型' }, h('div', { className: 'wl-type-pills' }, T.routeKindList.map((k) => h(Chip, { key: k, color: T.routeKinds[k].color, active: draft.kind === k, onClick: () => { set('kind', k); if (!draft.color) set('color', T.routeKinds[k].color) } }, T.routeKinds[k].label)))),
      h(Field, { label: '颜色' }, h('div', { className: 'wl-row', style: { gap: 8 } }, h('input', { type: 'color', value: /^#[0-9a-fA-F]{6}$/.test(draft.color) ? draft.color : T.routeKinds[draft.kind].color, onChange: (e) => set('color', e.target.value), style: { width: 38, height: 32, padding: 0, border: '1px solid var(--wl-border)', borderRadius: 8, background: 'transparent', cursor: 'pointer' } }), h('span', { className: 'wl-muted wl-small' }, '不选则跟随类型颜色'))),
      h(Field, { label: '通行条件 / 例外', required: false, className: 'wl-span-2', hint: '这是「只有特定道路才能联通」的关键：例如「只有退潮后的第七夜，持灯人才能推开塔基铁门」。' }, h('textarea', { className: 'wl-textarea wl-textarea-sm', rows: 2, value: draft.condition, placeholder: '写清什么时候能走、谁能走、要付出什么代价；没有限制就留空。', onChange: (e) => set('condition', e.target.value) })),
      h(Field, { label: '备注', className: 'wl-span-2' }, h('textarea', { className: 'wl-textarea wl-textarea-sm', rows: 2, value: draft.notes, placeholder: '路上的地标、危险、时间流速异常等。', onChange: (e) => set('notes', e.target.value) })),
      routePreview
  ))
}

function RegionModal({ item, preset, onClose }) {
  const { world, applyResult, toast, confirm } = useApp()
  const parentPreset = preset && preset.parentId ? regionOf(world, preset.parentId) : null
  const [draft, setDraft] = useState(() => {
    const kind = (item && item.kind) || (preset && preset.kind) || 'city'
    const [rx, ry] = DEFAULT_REGION_SIZE[kind] || DEFAULT_REGION_SIZE.city
    return {
      id: item && item.id ? item.id : undefined, name: (item && item.name) || '', kind,
      natureType: (item && item.natureType) || 'forest', parentId: item ? (item.parentId || null) : ((preset && preset.parentId) || null),
      layerId: (item && item.layerId) || (preset && preset.layerId) || (parentPreset && parentPreset.layerId) || T.defaultLayerId,
      overlay: item ? !!item.overlay : kind === 'nature', x: item ? item.x : ((preset && preset.x) ?? (parentPreset ? clamp(parentPreset.x + 50, 40, 1560) : 800)),
      y: item ? item.y : ((preset && preset.y) ?? (parentPreset ? clamp(parentPreset.y + 40, 40, 960) : 500)),
      rx: item ? item.rx : rx, ry: item ? item.ry : ry, color: (item && item.color) || '', notes: (item && item.notes) || '', icon: (item && item.icon) || '',
    }
  })
  const dirty = useDirtyBaseline(draft)
  const [saving, setSaving] = useState(false)
  const set = (k, v) => setDraft((d) => ({ ...d, [k]: v }))
  const changeKind = (kind) => setDraft((d) => { const [rx, ry] = DEFAULT_REGION_SIZE[kind] || DEFAULT_REGION_SIZE.city; return { ...d, kind, overlay: kind === 'nature' ? true : false, rx: d.id ? d.rx : rx, ry: d.id ? d.ry : ry, natureType: kind === 'nature' ? (d.natureType || 'forest') : d.natureType } })
  const parentOptions = useMemo(() => {
    const exclude = draft.id ? subtreeIds(world.regions, draft.id) : new Set()
    return world.regions.filter((r) => !exclude.has(r.id)).map((r) => ({ id: r.id, label: `${'　'.repeat(regionDepth(world.regions, r))}${r.name}（${r.kind === 'nature' ? (T.natureTypes[r.natureType] || '自然地理') : T.regionKinds[r.kind]}${r.layerId && r.layerId !== T.defaultLayerId ? ` · ${layerName(world, r.layerId)}` : ''}）` }))
  }, [world.regions, draft.id])
  const save = async () => {
    if (!draft.name.trim()) { toast('给这片区域起个名字。', 'error'); return }
    setSaving(true)
    try {
      const payload = { ...(draft.id ? { id: draft.id } : {}), name: draft.name.trim(), kind: draft.kind, natureType: draft.natureType, parentId: draft.parentId || null, layerId: draft.layerId || T.defaultLayerId, overlay: draft.kind === 'nature' ? !!draft.overlay : false, x: Number(draft.x), y: Number(draft.y), rx: Number(draft.rx), ry: Number(draft.ry), color: draft.color.trim(), notes: draft.notes, icon: draft.icon || '' }
      const res = await api('region.save', { worldId: world.id, item: payload }); applyResult(res); onClose(); toast(draft.id ? '区域已更新' : '新区域已放到地图上', 'success')
    } catch (err) { toast(err.message, 'error'); setSaving(false) }
  }
  const remove = () => confirm({
    title: '删除这个区域？', message: `「${draft.name}」会被删除；它的子区域会改挂到上一级，归在它下面的灵感、章节、人物与设定会移到上一级（或变成未归属），道路连接也会被移除。`, danger: true, confirmLabel: '删除区域',
    onConfirm: async () => { try { const res = await api('region.delete', { worldId: world.id, id: draft.id }); applyResult(res); onClose(); toast('区域已删除', 'success') } catch (err) { toast(err.message, 'error') } },
  })
  return h(Modal, {
    title: draft.id ? '编辑区域' : '新增区域', subtitle: '区域属于某个空间层级；楼层/房间可用来画一栋屋子的四层，而地下世界、浮空城可以用独立层级 + 区域表达。', icon: 'map', size: 'lg', onClose, dirty,
    footer: [
      draft.id ? h(Btn, { key: 'del', variant: 'danger', icon: 'trash', onClick: remove, disabled: saving }, '删除') : null,
      h('span', { key: 'note', className: 'wl-foot-note' }, '位置、大小都是地图 1600×1000 坐标里的数值，也可以回地图用「布局编辑」拖动。'),
      h(Btn, { key: 'cancel', variant: 'ghost', onClick: onClose, disabled: saving }, '取消'),
      h(Btn, { key: 'save', variant: 'primary', icon: 'check', onClick: save, disabled: saving }, saving ? '保存中…' : (draft.id ? '保存修改' : '创建区域')),
    ],
  },
    h('div', { className: 'wl-form-grid' },
      h(Field, { label: '区域名称', required: true, className: 'wl-span-2' }, h('input', { className: 'wl-input', value: draft.name, placeholder: '如：盐汐港 / 回澜街 / 忘川林 / 沉灯地宫 1 层', onChange: (e) => set('name', e.target.value) })),
      h(Field, { label: '类型' }, h('select', { className: 'wl-select', value: draft.kind, onChange: (e) => changeKind(e.target.value) }, T.regionOrder.map((k) => h('option', { key: k, value: k, label: T.regionKinds[k] })))),
      h(Field, { label: '所在空间层级', hint: '地下世界选「地下」层，浮空城选「天空」层；室内楼层选「室内/楼层」层或具体层级。' },
        h('select', { className: 'wl-select', value: draft.layerId, onChange: (e) => set('layerId', e.target.value) }, (world.layers || []).map((l) => h('option', { key: l.id, value: l.id, label: `${l.name}（${(T.layerKinds[l.kind] || {}).label || l.kind}）` })))),
      draft.kind === 'nature' ? h(Field, { label: '自然地理类型' }, h('select', { className: 'wl-select', value: draft.natureType, onChange: (e) => set('natureType', e.target.value) }, Object.entries(T.natureTypes).map(([k, v]) => h('option', { key: k, value: k, label: v })))) : h(Field, { label: '上级区域', hint: '例如：城市属于国家，街道属于区' }, h('select', { className: 'wl-select', value: draft.parentId || '', onChange: (e) => set('parentId', e.target.value || null) }, h('option', { value: '', label: '无（顶级）' }), parentOptions.map((o) => h('option', { key: o.id, value: o.id, label: o.label })))),
      draft.kind === 'nature' ? h(Field, { label: '上级区域（可选）', hint: '可以挂在某个国家/大陆下，也可以不挂' }, h('select', { className: 'wl-select', value: draft.parentId || '', onChange: (e) => set('parentId', e.target.value || null) }, h('option', { value: '', label: '无（独立自然区域）' }), parentOptions.map((o) => h('option', { key: o.id, value: o.id, label: o.label })))) : null,
      h(Field, { label: '备注' }, h('input', { className: 'wl-input', value: draft.notes, placeholder: '一句话说明它的气质或叙事作用', onChange: (e) => set('notes', e.target.value) })),
      draft.kind === 'nature' ? h('div', { className: 'wl-span-2' }, h(Toggle, { checked: !!draft.overlay, onChange: (v) => set('overlay', v), label: '作为叠层绘制', hint: '开启后以虚线半透明叠层显示，不遮挡行政区；关闭后与普通区域一样绘制。' })) : null),
    h(Field, { label: '区域图标', className: 'wl-span-2', hint: '自动按区域类型/自然类型关联（如城市、森林、海洋）；手动选择会覆盖。显示在边栏区域树、地图标签和详情卡上。' }, h(IconPickerField, { world, value: draft.icon || '', onChange: (v) => set('icon', v), autoId: autoIconFor(world, 'region', { kind: draft.kind, natureType: draft.natureType, name: draft.name }), groups: ['region', 'nature', 'world', 'content'] })),
    h('div', { className: 'wl-form-section' },
      h('div', { className: 'wl-form-section-title' }, '地图布局'),
      h('div', { className: 'wl-form-grid cols-3' },
        h(Field, { label: '中心 X（0–1600）' }, h('input', { className: 'wl-input', type: 'number', value: draft.x, onChange: (e) => set('x', e.target.value) })),
        h(Field, { label: '中心 Y（0–1000）' }, h('input', { className: 'wl-input', type: 'number', value: draft.y, onChange: (e) => set('y', e.target.value) })),
        h(Field, { label: '颜色' }, h('div', { className: 'wl-row', style: { gap: 5 } },
          h('input', { type: 'color', value: /^#[0-9a-fA-F]{6}$/.test(draft.color) ? draft.color : '#3d9a8b', onChange: (e) => set('color', e.target.value), style: { width: 36, height: 32, padding: 0, border: '1px solid var(--wl-border)', borderRadius: 8, background: 'transparent', cursor: 'pointer' } }),
          h('div', { className: 'wl-row', style: { gap: 4 } }, T.regionPalette.map((c) => h('button', { key: c, type: 'button', title: c, onClick: () => set('color', c), style: { width: 18, height: 18, borderRadius: '50%', background: c, border: draft.color === c ? '2px solid var(--wl-text)' : '2px solid transparent', cursor: 'pointer', padding: 0 } }))))),
        h(Field, { label: '横向半径 rx（12–700）' }, h('input', { className: 'wl-input', type: 'number', value: draft.rx, onChange: (e) => set('rx', e.target.value) })),
        h(Field, { label: '纵向半径 ry（10–600）' }, h('input', { className: 'wl-input', type: 'number', value: draft.ry, onChange: (e) => set('ry', e.target.value) }))),
      h('p', { className: 'wl-small wl-muted', style: { margin: '10px 0 0', lineHeight: 1.6 } }, '提示：轮廓由区域名称生成；想要更精细的排布，保存后回到地图点「布局编辑」直接拖动，或在上面调整中心与半径。'))
  )
}

/* ------------------------------------------------------------------ */
/* Relationship editors                                                */
/* ------------------------------------------------------------------ */

function RelationModal({ relation, fromId, onClose }) {
  const { world, applyResult, toast, confirm } = useApp()
  const [draft, setDraft] = useState(() => ({ id: relation && relation.id ? relation.id : undefined, from: (relation && relation.from) || fromId || (world.characters[0] && world.characters[0].id) || '', to: (relation && relation.to) || '', kind: (relation && relation.kind) || 'ally', label: (relation && relation.label) || '', notes: (relation && relation.notes) || '' }))
  const [saving, setSaving] = useState(false)
  const dirty = useDirtyBaseline(draft)
  const set = (k, v) => setDraft((d) => ({ ...d, [k]: v }))
  const save = async () => {
    if (!draft.from || !draft.to) { toast('选择关系两端的角色。', 'error'); return }
    if (draft.from === draft.to) { toast('角色不能和自己建立关系。', 'error'); return }
    setSaving(true)
    try { const res = await api('relation.save', { worldId: world.id, item: { ...(draft.id ? { id: draft.id } : {}), from: draft.from, to: draft.to, kind: draft.kind, label: draft.label, notes: draft.notes } }); applyResult(res); onClose(); toast(draft.id ? '关系已更新' : '关系已建立', 'success') } catch (err) { toast(err.message, 'error'); setSaving(false) }
  }
  return h(Modal, {
    title: draft.id ? '编辑人物关系' : '添加人物关系', icon: 'link', size: 'sm', onClose, dirty,
    footer: [h(Btn, { key: 'c', variant: 'ghost', onClick: onClose, disabled: saving }, '取消'), h(Btn, { key: 's', variant: 'primary', icon: 'check', onClick: save, disabled: saving }, saving ? '保存中…' : '保存关系')],
  },
    h('div', { className: 'wl-col', style: { gap: 12 } },
      h('div', { className: 'wl-form-grid' },
        h(Field, { label: '角色 A' }, h('select', { className: 'wl-select', value: draft.from, onChange: (e) => set('from', e.target.value) }, world.characters.map((c) => h('option', { key: c.id, value: c.id, label: c.name })))),
        h(Field, { label: '角色 B' }, h('select', { className: 'wl-select', value: draft.to, onChange: (e) => set('to', e.target.value) }, h('option', { value: '', label: '选择角色' }), world.characters.filter((c) => c.id !== draft.from).map((c) => h('option', { key: c.id, value: c.id, label: c.name }))))),
      h(Field, { label: '关系类型' }, h('div', { className: 'wl-type-pills' }, T.relationList.map((k) => h(Chip, { key: k, color: T.relationKinds[k].color, active: draft.kind === k, onClick: () => { set('kind', k); if (!draft.label || Object.values(T.relationKinds).some((x) => x.label === draft.label)) set('label', T.relationKinds[k].label) } }, T.relationKinds[k].label)))),
      h(Field, { label: '关系说明', hint: '会显示在关系网的连线上，越短越清楚。' }, h('input', { className: 'wl-input', value: draft.label, placeholder: '如：旧友 / 互相责怪 / 记忆交易', onChange: (e) => set('label', e.target.value) })),
      h(Field, { label: '备注（可选）' }, h('textarea', { className: 'wl-textarea wl-textarea-sm', rows: 2, value: draft.notes, onChange: (e) => set('notes', e.target.value) })),
      draft.id ? h('div', null, h(Btn, { size: 'sm', variant: 'danger', icon: 'trash', onClick: () => { confirm({ title: '删除这条关系？', danger: true, confirmLabel: '删除关系', onConfirm: async () => { try { const res = await api('relation.delete', { worldId: world.id, id: draft.id }); applyResult(res); onClose(); toast('关系已删除', 'success') } catch (err) { toast(err.message, 'error') } } }) } }, '删除这条关系')) : null)
  )
}

function RelationsModal({ charId, onClose }) {
  const { world, openModal, applyResult, toast, confirm } = useApp()
  const c = charOf(world, charId)
  const list = world.relations.filter((r) => r.from === charId || r.to === charId)
  const name = (id) => (charOf(world, id) || {}).name || '?'
  const remove = (r) => confirm({ title: '删除这条关系？', message: `${name(r.from)} — ${r.label || (T.relationKinds[r.kind] || {}).label} — ${name(r.to)}`, danger: true, confirmLabel: '删除', onConfirm: async () => { try { const res = await api('relation.delete', { worldId: world.id, id: r.id }); applyResult(res); toast('关系已删除', 'success') } catch (err) { toast(err.message, 'error') } } })
  return h(Modal, {
    title: `管理关系 · ${c ? c.name : ''}`, subtitle: '这里只列出基础关系；章节事件在时间轴里建立的关系不会被删除。', icon: 'link', size: 'md', onClose,
    footer: [h(Btn, { key: 'add', variant: 'primary', icon: 'plus', onClick: () => openModal('relation', { fromId: charId }) }, '添加关系'), h(Btn, { key: 'close', variant: 'ghost', onClick: onClose }, '完成')],
  },
    list.length === 0 ? h(EmptyState, { icon: 'link', title: '还没有基础关系', desc: '点「添加关系」把人物连起来。', compact: true }) :
      h('div', { className: 'wl-col', style: { gap: 6 } }, list.map((r) => {
        const other = r.from === charId ? r.to : r.from; const kind = T.relationKinds[r.kind] || T.relationKinds.other
        return h('div', { key: r.id, className: 'wl-row', style: { justifyContent: 'space-between', border: '1px solid var(--wl-border)', borderRadius: 9, padding: '7px 9px' } },
          h('div', { className: 'wl-row', style: { gap: 7 } },
            h('span', { className: 'wl-chip', style: { '--chip-color': kind.color } }, h('span', { className: 'wl-chip-dot' }), kind.label),
            h('span', { className: 'wl-small' }, h('b', null, name(r.from)), ' ↔ ', h('b', null, name(r.to)), r.label ? h('span', { className: 'wl-muted' }, ` · ${r.label}`) : null)),
          h('div', { className: 'wl-row', style: { gap: 2 } }, h(IconBtn, { icon: 'edit', label: '编辑关系', onClick: () => openModal('relation', { relation: r }) }), h(IconBtn, { icon: 'trash', label: '删除关系', onClick: () => remove(r) })))
      }))
  )
}
