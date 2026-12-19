/* Pixel icon system built on the bundled MIT-licensed icon set (assets/icons), plus world-level custom icons. */

function sanitizeIconSvgClient(svg) {
  return String(svg || '')
    .replace(/<\s*(script|foreignObject|iframe|object|embed)[\s\S]*?<\s*\/\s*\1\s*>/gi, '')
    .replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/javascript:/gi, '')
}

function customIconsOf(world) {
  return (world && Array.isArray(world.customIcons) ? world.customIcons : []).map((c, i) => ({
    id: c.id || `custom-${i}`, name: c.name || '自定义图标', keywords: Array.isArray(c.keywords) ? c.keywords : (c.keywords ? String(c.keywords).split(/[,，、\s]+/).filter(Boolean) : []),
    groups: Array.isArray(c.groups) ? c.groups : (c.group ? [c.group] : ['content']), accent: c.accent || '#8a95a8',
    svg: c.svg ? sanitizeIconSvgClient(c.svg) : '', dataUrl: c.dataUrl || '', custom: true,
  }))
}
function builtinIconCatalog() {
  return (WL_ICON_META || []).map((m) => ({ ...m, svg: WL_ICON_SVGS ? WL_ICON_SVGS[m.id] : '', custom: false }))
}
function iconCatalog(world) { return [...builtinIconCatalog(), ...customIconsOf(world)] }
function findIconEntry(world, id) {
  if (!id) return null
  if (WL_ICON_SVGS && WL_ICON_SVGS[id]) {
    const meta = (WL_ICON_META || []).find((m) => m.id === id) || { id, name: id, accent: '#8a95a8', keywords: [], groups: [] }
    return { ...meta, svg: WL_ICON_SVGS[id], custom: false }
  }
  return customIconsOf(world).find((c) => c.id === id) || null
}
function autoIconFor(world, kind, item = {}) {
  const rules = WL_ICON_RULES || {}; const cat = rules.categoryIcons || {}
  let id = null
  if (kind === 'inspiration') id = cat.inspirationType && cat.inspirationType[item.type]
  else if (kind === 'lore') id = cat.loreCategory && cat.loreCategory[item.category]
  else if (kind === 'region') id = item.kind === 'nature' ? (cat.natureType && cat.natureType[item.natureType]) : (cat.regionKind && cat.regionKind[item.kind])
  else if (kind === 'layer') id = cat.layerKind && cat.layerKind[item.kind]
  else if (kind === 'route') id = cat.routeKind && cat.routeKind[item.kind]
  else if (kind === 'event') id = 'event'
  else if (kind === 'chapter') id = 'book'
  else if (kind === 'series') id = ({ main: 'castle', pov: 'character', side: 'plot', prequel: 'history', other: 'book' })[item.kind] || 'book'
  else if (kind === 'accessory') id = 'crown'
  if (id && findIconEntry(world, id)) return id
  // Unknown category/type: scan icon names + keywords (longest match wins; custom icons included).
  const text = [item.name, item.title, item.category, item.type, item.kind, item.natureType, ...(Array.isArray(item.tags) ? item.tags : [])].filter(Boolean).join(' ').toLowerCase()
  let best = null; let bestLen = 0
  for (const icon of iconCatalog(world)) {
    for (const kw of (icon.keywords || [])) {
      const k = String(kw).toLowerCase().trim(); if (k.length < 2 || !text.includes(k)) continue
      if (k.length > bestLen) { best = icon.id; bestLen = k.length }
    }
    const name = String(icon.name || '').toLowerCase()
    if (name.length >= 2 && text.includes(name) && name.length > bestLen) { best = icon.id; bestLen = name.length }
  }
  if (best) return best
  const fb = kind === 'inspiration' ? rules.fallbacks?.inspirationType : kind === 'lore' ? rules.fallbacks?.loreCategory
    : kind === 'region' ? (item.kind === 'nature' ? rules.fallbacks?.natureType : rules.fallbacks?.regionKind)
      : kind === 'layer' ? rules.fallbacks?.layerKind : kind === 'route' ? rules.fallbacks?.routeKind : null
  if (fb && findIconEntry(world, fb)) return fb
  return { event: 'event', chapter: 'book', series: 'book' }[kind] || 'other'
}
function resolveIcon(world, kind, item) {
  if (item && item.icon && findIconEntry(world, item.icon)) return item.icon
  return autoIconFor(world, kind, item || {})
}
function resolveAccessory(world, c) {
  if (!c) return ''
  if (c.accessory === '__none') return ''
  if (c.accessory && findIconEntry(world, c.accessory)) return c.accessory
  const rules = WL_ICON_RULES?.characterAccessory?.rules || []
  const fields = [c.title, c.faction, Array.isArray(c.tags) ? c.tags.join(' ') : c.tags, c.name].map((x) => String(x || '').toLowerCase())
  for (const field of fields) {
    if (!field) continue
    for (const rule of rules) {
      for (const kw of rule.keywords || []) if (field.includes(String(kw).toLowerCase())) return rule.accessory
    }
    for (const icon of customIconsOf(world)) {
      if (!(icon.groups || []).includes('accessory')) continue
      for (const kw of icon.keywords || []) if (String(kw) && field.includes(String(kw).toLowerCase())) return icon.id
    }
  }
  return ''
}


function IconTile({ world, iconId, size = 26, accent, title, className }) {
  const entry = findIconEntry(world, iconId)
  const color = accent || (entry && entry.accent) || '#8a95a8'
  return h('span', { className: cls('wl-icon-tile', className), style: { width: size, height: size, '--tile-accent': color }, title: title || (entry && entry.name) || undefined, 'aria-hidden': true },
    entry ? (entry.dataUrl ? h('img', { src: entry.dataUrl, alt: '', draggable: false, className: 'wl-icon-tile-img' }) : h('span', { className: 'wl-px-icon', style: { width: Math.max(10, size - 8), height: Math.max(10, size - 8), color }, dangerouslySetInnerHTML: { __html: entry.svg || '' } })) : null)
}

function AccessoryBadge({ world, character, size = 15 }) {
  const id = resolveAccessory(world, character)
  if (!id) return null
  return h('span', { className: 'wl-avatar-acc', title: `配饰：${(findIconEntry(world, id) || {}).name || id}` }, h(IconTile, { world, iconId: id, size }))
}

function IconPickerField({ world, value, onChange, autoId, groups, allowAuto = true, allowNone = false, label = '图标', hint }) {
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const wanted = groups && groups.length ? groups : null
  const catalog = iconCatalog(world).filter((ic) => !wanted || (ic.groups || []).some((g) => wanted.includes(g)) || (wanted.includes('content') && (ic.groups || []).includes('content')))
  const needle = q.trim().toLowerCase()
  const shown = needle ? catalog.filter((ic) => [ic.name, ic.id, ...(ic.keywords || [])].join(' ').toLowerCase().includes(needle)) : catalog
  const none = value === '__none'
  const currentId = none ? '' : (value && findIconEntry(world, value) ? value : autoId)
  const current = findIconEntry(world, currentId)
  return h('div', { className: 'wl-icon-field' },
    h('div', { className: 'wl-icon-field-row' },
      h(IconTile, { world, iconId: currentId, size: 36 }),
      h('div', { className: 'wl-icon-field-copy' }, h('b', null, none ? '不佩戴配饰' : (current ? current.name : '未选图标')), h('span', { className: 'wl-tiny wl-dim' }, none ? '手动关闭：即使自动规则命中也不显示配饰' : (value ? '手动图标（覆盖自动关联）' : (autoId ? `自动关联：${(findIconEntry(world, autoId) || {}).name || autoId}` : '未设置自动图标')))),
      h('div', { className: 'wl-row', style: { gap: 4, flexWrap: 'wrap' } },
        allowAuto ? h(Btn, { size: 'xs', variant: value ? 'ghost' : 'soft', onClick: () => { onChange(''); setOpen(false) } }, value === '__none' ? '恢复自动' : '跟随分类') : null,
        allowNone && value !== '__none' ? h(Btn, { size: 'xs', variant: 'ghost', onClick: () => { onChange('__none'); setOpen(false) } }, '不佩戴') : null,
        h(Btn, { size: 'xs', variant: 'soft', icon: 'image', onClick: () => setOpen(!open) }, open ? '收起' : '选图标'))),
    open ? h('div', { className: 'wl-icon-picker' },
      h('input', { className: 'wl-input wl-input-sm', value: q, placeholder: '搜索图标名称或关键词，例如：植物 / 火焰 / 学者…', 'aria-label': '搜索图标', onChange: (e) => setQ(e.target.value) }),
      h('div', { className: 'wl-icon-grid' },
        shown.length === 0 ? h('div', { className: 'wl-tiny wl-dim', style: { padding: 8 } }, '没有匹配的图标。到项目菜单 →「图标库 / 生成同风格图标」导入或生成新图标。') :
          shown.slice(0, 240).map((ic) => h('button', {
            key: ic.id, type: 'button', title: `${ic.name}${ic.custom ? '（自定义）' : ''}\n${(ic.keywords || []).slice(0, 6).join(' / ')}`,
            className: cls('wl-icon-opt', currentId === ic.id && 'is-active'),
            onClick: () => { onChange(ic.id); setOpen(false); setQ('') },
          }, h(IconTile, { world, iconId: ic.id, size: 34 }), h('span', { className: 'wl-icon-opt-name' }, ic.name)))),
      h('div', { className: 'wl-tiny wl-dim', style: { lineHeight: 1.55, marginTop: 4 } }, `共 ${catalog.length} 个可选图标（内置 ${builtinIconCatalog().length} + 自定义 ${customIconsOf(world).length}）。更多图标：项目菜单 →「图标库 / 生成同风格图标」。`)) : null,
    hint ? h('div', { className: 'wl-tiny wl-dim', style: { lineHeight: 1.55, marginTop: 4 } }, hint) : null)
}

/* Map-friendly tile rendered inside an SVG <foreignObject>; pointerEvents none so the parent SVG shape handles clicks. */
function SvgIconTile({ world, iconId, x = -11, y = -11, size = 22, accent }) {
  return h('foreignObject', { x, y, width: size, height: size, style: { pointerEvents: 'none', overflow: 'visible' } },
    h('div', { xmlns: 'http://www.w3.org/1999/xhtml', style: { width: size, height: size } }, h(IconTile, { world, iconId, size, accent })))
}
