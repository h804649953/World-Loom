/* "Generate more same-style icons" entry: copy a generation prompt, import SVG/PNG, manage custom icons. */

const ICON_GROUP_OPTIONS = [
  { id: 'content', label: '内容小类（食物/物品/自然物…）' },
  { id: 'lore', label: '世界设定' }, { id: 'inspiration', label: '灵感' }, { id: 'region', label: '区域' },
  { id: 'layer', label: '空间层级' }, { id: 'route', label: '道路' }, { id: 'accessory', label: '人物配饰' },
  { id: 'world', label: '世界/地点' }, { id: 'event', label: '事件' },
]

const ICON_GEN_PROMPT = '像素风游戏小图标，主题：<在这里替换主题，例如 发光蘑菇 / 王冠 / 传送门>。24×24 像素网格，1:1 正方形，透明背景，2–4 种扁平高饱和色，清晰像素轮廓，主体居中，四周留 10% 边距，无文字、无渐变、无写实阴影、无外框；复古 16-bit RPG 道具图标风格，与织境内置图标统一。外框（深色圆角方块 + 渐变细边框）由织境统一添加，不要画进图标里。'

function IconLibraryModal({ onClose }) {
  const { world, applyResult, toast, confirm } = useApp()
  const custom = customIconsOf(world)
  const [name, setName] = useState('')
  const [keywords, setKeywords] = useState('')
  const [group, setGroup] = useState('content')
  const [svgText, setSvgText] = useState('')
  const [dataUrl, setDataUrl] = useState('')
  const [fileName, setFileName] = useState('')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [query, setQuery] = useState('')
  const fileRef = useRef(null)
  const reset = () => { setName(''); setKeywords(''); setGroup('content'); setSvgText(''); setDataUrl(''); setFileName(''); setError(''); if (fileRef.current) fileRef.current.value = '' }
  const onFile = async (file) => {
    if (!file) return
    setError(''); setFileName(file.name || '')
    try {
      const isSvg = file.type === 'image/svg+xml' || /\.svg$/i.test(file.name || '')
      if (isSvg) {
        if (file.size > 80000) { setError('SVG 文件太大了（建议 < 80KB，像素图标通常只有几 KB）。'); return }
        const text = await file.text()
        const clean = sanitizeIconSvgClient(text).trim()
        if (!/<svg[\s>]/i.test(clean)) { setError('这个文件看起来不是 SVG（缺少 <svg> 根元素）。'); return }
        if (clean.length > 60000) { setError('SVG 内容超过 60KB，请压缩后再导入。'); return }
        setSvgText(clean); setDataUrl('')
      } else if (/^image\/(png|jpeg|webp|gif)$/i.test(file.type)) {
        if (file.size > 3 * 1024 * 1024) { setError('图片太大了（最大 3MB）；建议先缩到 64–128px。'); return }
        const data = await new Promise((resolve, reject) => {
          const reader = new FileReader(); reader.onerror = () => reject(new Error('读取图片失败')); reader.onload = () => resolve(String(reader.result || '')); reader.readAsDataURL(file)
        })
        const img = await new Promise((resolve, reject) => { const im = new Image(); im.onload = () => resolve(im); im.onerror = () => reject(new Error('无法读取这张图片')); im.src = data })
        const size = 48; const canvas = document.createElement('canvas'); canvas.width = size; canvas.height = size
        const ctx = canvas.getContext('2d'); if (!ctx) throw new Error('浏览器不支持 canvas，无法缩放图标')
        ctx.imageSmoothingEnabled = false
        const scale = Math.min(size / img.width, size / img.height); const w = Math.max(1, Math.round(img.width * scale)); const h = Math.max(1, Math.round(img.height * scale))
        ctx.drawImage(img, Math.floor((size - w) / 2), Math.floor((size - h) / 2), w, h)
        setDataUrl(canvas.toDataURL('image/png')); setSvgText('')
      } else { setError('只支持 SVG、PNG、JPG、WebP、GIF 图片。'); setFileName('') }
    } catch (err) { setError(err.message || '读取文件失败'); setFileName('') }
  }
  const previewWorld = (svgText || dataUrl) ? { ...world, customIcons: [...(world.customIcons || []), { id: '__preview__', name: '预览', svg: svgText, dataUrl, groups: [group], keywords: [], accent: '#9bd3ff' }] } : world
  const save = async () => {
    if (saving) return
    if (!name.trim()) { setError('给图标起一个名字，方便以后搜索和自动关联。'); return }
    if (!svgText && !dataUrl) { setError('先选择一个 SVG 或 PNG/JPG 图标文件（或复制上方提示词去生成一个）。'); return }
    setSaving(true); setError('')
    try {
      const res = await api('icon.save', { worldId: world.id, item: { name: name.trim(), keywords: keywords.split(/[,，、\s]+/).map((s) => s.trim()).filter(Boolean), groups: [group], svg: svgText || undefined, dataUrl: dataUrl || undefined } })
      applyResult(res); toast(`自定义图标「${res.item.name}」已保存；现在可在各类图标选择器里搜到它`, 'success'); reset()
    } catch (err) { setError(err.message || '保存图标失败') } finally { setSaving(false) }
  }
  const remove = (ic) => confirm({
    title: `删除自定义图标「${ic.name}」？`, message: '使用这个图标的区域/设定/事件会回退到自动关联图标；内置图标不受影响。', danger: true, confirmLabel: '删除图标',
    onConfirm: async () => { try { const res = await api('icon.delete', { worldId: world.id, id: ic.id }); applyResult(res); toast('自定义图标已删除', 'success') } catch (err) { toast(err.message, 'error') } },
  })
  const shownBuiltin = builtinIconCatalog().filter((ic) => {
    const q = query.trim().toLowerCase(); if (!q) return true
    return [ic.name, ic.id, ...(ic.keywords || [])].join(' ').toLowerCase().includes(q)
  }).slice(0, 60)
  const shownCustom = custom.filter((ic) => {
    const q = query.trim().toLowerCase(); if (!q) return true
    return [ic.name, ic.id, ...(ic.keywords || [])].join(' ').toLowerCase().includes(q)
  })
  return h(Modal, {
    title: '图标库 / 生成同风格图标', subtitle: '内置图标来自 MIT 许可的 pixelarticons，外加同一栅格风格的自绘补充；外框由织境统一绘制。你可以导入自己生成的像素图标，继续扩展这套风格。', icon: 'image', size: 'xl', onClose,
    footer: [h(Btn, { key: 'close', variant: 'ghost', onClick: onClose }, '完成')],
  },
    h('div', { className: 'wl-iconlib' },
      h('div', { className: 'wl-iconlib-generate' },
        h('div', { className: 'wl-iconlib-head' }, h(Icon, { name: 'sparkles', size: 14 }), h('b', null, '入口：继续生成同风格图标'), h('span', { className: 'wl-side-count' }, `内置 ${builtinIconCatalog().length} · 自定义 ${custom.length}`)),
        h('p', { className: 'wl-tiny wl-muted', style: { lineHeight: 1.65, margin: '4px 0 7px' } }, '用任何你常用的图像生成工具按下面提示词生成 1:1 像素图标，缩到 64–128px 并保存为 PNG（或导出 SVG），然后用下面的表单导入。外框（深色圆角方块 + 渐变细边框）由织境统一加，所以图标本体只画透明背景的像素主体。多个图标可重复导入；名字和关键词会用于搜索与「按名称/分类自动关联」。'),
        h('div', { className: 'wl-iconlib-prompt' }, h('span', null, ICON_GEN_PROMPT), h(CopyBtn, { text: ICON_GEN_PROMPT, label: '复制提示词' })),
        h('div', { className: 'wl-form-grid cols-3' },
          h(Field, { label: '图标名称', required: true }, h('input', { className: 'wl-input wl-input-sm', value: name, placeholder: '例如：发光蘑菇', onChange: (e) => setName(e.target.value) })),
          h(Field, { label: '关键词（空格/逗号分隔，用于自动关联）' }, h('input', { className: 'wl-input wl-input-sm', value: keywords, placeholder: '蘑菇 菌类 发光 森林 药草', onChange: (e) => setKeywords(e.target.value) })),
          h(Field, { label: '所属分类' }, h('select', { className: 'wl-select wl-select-sm', value: group, onChange: (e) => setGroup(e.target.value) }, ICON_GROUP_OPTIONS.map((g) => h('option', { key: g.id, value: g.id }, g.label))))),
        h('div', { className: 'wl-iconlib-import' },
          h('input', { ref: fileRef, type: 'file', accept: '.svg,image/svg+xml,image/png,image/jpeg,image/webp,image/gif', style: { display: 'none' }, onChange: (e) => onFile(e.target.files && e.target.files[0]) }),
          h(Btn, { size: 'sm', icon: 'upload', onClick: () => fileRef.current && fileRef.current.click() }, '选择图标文件（SVG / PNG / JPG）'),
          (svgText || dataUrl) ? h('div', { className: 'wl-iconlib-preview' }, h(IconTile, { world: previewWorld, iconId: '__preview__', size: 44 }), h('span', { className: 'wl-tiny wl-dim' }, `${fileName || '已选择'}${svgText ? ' · SVG' : ' · 已缩到 48×48 PNG'}`), h(Btn, { size: 'xs', variant: 'ghost', onClick: reset }, '移除')) : h('span', { className: 'wl-tiny wl-dim' }, 'PNG 会自动缩到 48×48；SVG 会做安全清理。'),
          h(Btn, { size: 'sm', variant: 'primary', icon: saving ? 'refresh' : 'save', onClick: save, disabled: saving || !name.trim() || (!svgText && !dataUrl) }, saving ? '保存中…' : '导入为自定义图标')),
        error ? h('div', { className: 'wl-ai-error', role: 'alert', style: { marginTop: 6 } }, h(Icon, { name: 'alert', size: 13 }), h('span', null, error)) : null),
      custom.length ? h('div', { className: 'wl-iconlib-section' },
        h('div', { className: 'wl-iconlib-head' }, h(Icon, { name: 'image', size: 14 }), h('b', null, '我的自定义图标'), h('span', { className: 'wl-side-count' }, custom.length)),
        h('div', { className: 'wl-icon-grid' }, shownCustom.map((ic) =>
          h('div', { key: ic.id, className: 'wl-iconlib-item' },
            h(IconTile, { world, iconId: ic.id, size: 38 }),
            h('span', { className: 'wl-icon-opt-name', title: ic.name }, ic.name),
            h('button', { type: 'button', className: 'wl-row-act', title: '删除图标', onClick: () => remove(ic) }, h(Icon, { name: 'trash', size: 11 })))))) : null,
      h('div', { className: 'wl-iconlib-section' },
        h('div', { className: 'wl-iconlib-head' }, h('b', null, '内置图标一览'), h('input', { className: 'wl-input wl-input-sm wl-iconlib-search', value: query, placeholder: '搜索内置 / 自定义图标…', onChange: (e) => setQuery(e.target.value) })),
        h('div', { className: 'wl-icon-grid' }, shownBuiltin.map((ic) => h('div', { key: ic.id, className: 'wl-iconlib-item', title: `${ic.name} · ${(ic.keywords || []).join(' / ')}` }, h(IconTile, { world, iconId: ic.id, size: 34 }), h('span', { className: 'wl-icon-opt-name' }, ic.name)))),
        h('div', { className: 'wl-tiny wl-dim', style: { lineHeight: 1.55, marginTop: 6 } }, '图标来源与许可见 assets/icons/CREDITS.md（MIT 的 pixelarticons + 同栅格自绘补充）。不要使用游戏官方素材或来源不明的图标。'))
  ))
}
