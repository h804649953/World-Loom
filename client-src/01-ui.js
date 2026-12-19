/* Reusable controls for the plugin's pages. All colors come from theme tokens. */

function Btn({ variant = 'default', size = 'md', icon, iconRight, children, className = '', type = 'button', ...rest }) {
  return h('button', { type, className: cls('wl-btn', `wl-btn-${variant}`, `wl-btn-${size}`, !children && 'wl-btn-icononly', className), ...rest },
    icon ? h(Icon, { name: icon, size: size === 'sm' ? 14 : size === 'xs' ? 12 : 16 }) : null,
    children ? h('span', { className: 'wl-btn-label' }, children) : null,
    iconRight ? h(Icon, { name: iconRight, size: 14 }) : null)
}

function IconBtn({ icon, label, active, size = 16, className = '', ...rest }) {
  return h('button', { type: 'button', className: cls('wl-iconbtn', active && 'is-active', className), title: label, 'aria-label': label, ...rest }, h(Icon, { name: icon, size }))
}

function Chip({ color, children, active, onClick, dim, title, className = '', style }) {
  const Comp = onClick ? 'button' : 'span'
  const props = { className: cls('wl-chip', active && 'is-active', dim && 'is-dim', onClick && 'is-clickable', className), title, style: { ...(color ? { '--chip-color': color } : {}), ...(style || {}) } }
  if (onClick) props.type = 'button'; if (onClick) props.onClick = onClick; if (onClick) props['aria-pressed'] = !!active
  return h(Comp, props, color ? h('span', { className: 'wl-chip-dot' }) : null, h('span', { className: 'wl-chip-text' }, children))
}

function Toggle({ checked, onChange, label, hint, disabled, small }) {
  const flip = () => { if (!disabled) onChange(!checked) }
  return h('div', { className: cls('wl-toggle-row', disabled && 'is-disabled', small && 'is-small') },
    h('button', {
      type: 'button', role: 'switch', 'aria-checked': !!checked, disabled,
      className: cls('wl-toggle', checked && 'is-on'),
      onClick: flip,
    }, h('span', { className: 'wl-toggle-knob' })),
    (label || hint) ? h('span', { className: 'wl-toggle-copy', onClick: flip },
      label ? h('span', { className: 'wl-toggle-label' }, label) : null,
      hint ? h('span', { className: 'wl-toggle-hint' }, hint) : null) : null)
}

function Field({ label, hint, required, children, className = '', error }) {
  return h('label', { className: cls('wl-field', className) },
    label ? h('span', { className: 'wl-field-label' }, label, required ? h('span', { className: 'wl-req' }, ' *') : null) : null,
    children,
    hint ? h('span', { className: 'wl-field-hint' }, hint) : null,
    error ? h('span', { className: 'wl-field-error' }, error) : null)
}

const WL_MODAL_STACK = []

function useDirtyBaseline(value) {
  const baseline = useRef(undefined)
  if (baseline.current === undefined) baseline.current = JSON.stringify(value)
  return baseline.current !== JSON.stringify(value)
}

function Modal({ title, subtitle, icon, onClose, children, footer, size = 'md', bodyClass = '', dirty = false }) {
  const app = useApp()
  const ref = useRef(null)
  const idRef = useRef(Symbol('wl-modal'))
  const closeRef = useRef(null)
  const attemptClose = () => {
    if (dirty && app && app.confirm) {
      app.confirm({
        title: '放弃未保存的修改？', message: '这个窗口里还有没保存的内容，关闭后会丢失。', danger: true, confirmLabel: '放弃修改', cancelLabel: '继续编辑',
        onConfirm: () => { if (onClose) onClose() },
      })
    } else if (onClose) onClose()
  }
  closeRef.current = attemptClose
  useEffect(() => {
    const id = idRef.current
    WL_MODAL_STACK.push(id)
    return () => {
      const idx = WL_MODAL_STACK.lastIndexOf(id)
      if (idx >= 0) WL_MODAL_STACK.splice(idx, 1)
    }
  }, [])
  useEffect(() => {
    const prev = document.activeElement
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      // Only the topmost modal reacts, so Esc in a confirm dialog never closes
      // the editor sitting underneath it.
      if (WL_MODAL_STACK[WL_MODAL_STACK.length - 1] !== idRef.current) return
      e.stopPropagation(); e.preventDefault()
      if (closeRef.current) closeRef.current()
    }
    document.addEventListener('keydown', onKey, true)
    const t = setTimeout(() => {
      const el = ref.current
      if (!el) return
      const focusable = el.querySelector('input:not([type=hidden]), textarea, select, button:not(.wl-modal-close)')
      if (focusable) { try { focusable.focus({ preventScroll: true }) } catch {} }
    }, 30)
    return () => { clearTimeout(t); document.removeEventListener('keydown', onKey, true); if (prev && prev.focus) { try { prev.focus() } catch {} } }
  }, [])
  return h('div', { className: 'wl-modal-backdrop', onMouseDown: (e) => { if (e.target === e.currentTarget && closeRef.current) closeRef.current() } },
    h('div', { className: cls('wl-modal', `wl-modal-${size}`), role: 'dialog', 'aria-modal': 'true', ref, 'aria-label': title },
      h('div', { className: 'wl-modal-head' },
        icon ? h('span', { className: 'wl-modal-icon' }, h(Icon, { name: icon, size: 18 })) : null,
        h('div', { className: 'wl-modal-titles' },
          h('h3', { className: 'wl-modal-title' }, title),
          subtitle ? h('p', { className: 'wl-modal-sub' }, subtitle) : null),
        h('button', { type: 'button', className: 'wl-iconbtn wl-modal-close', 'aria-label': '关闭', title: '关闭 (Esc)', onClick: () => closeRef.current && closeRef.current() }, h(Icon, { name: 'close', size: 18 }))),
      h('div', { className: cls('wl-modal-body', bodyClass) }, children),
      footer ? h('div', { className: 'wl-modal-foot' }, footer) : null))
}

function ConfirmModal({ config, onClose }) {
  if (!config) return null
  return h(Modal, {
    title: config.title || '请确认', subtitle: config.message, icon: config.danger ? 'alert' : 'info', size: 'sm', onClose,
    footer: [
      h(Btn, { key: 'cancel', variant: 'ghost', onClick: onClose }, config.cancelLabel || '取消'),
      h(Btn, { key: 'ok', variant: config.danger ? 'danger' : 'primary', onClick: () => { onClose(); config.onConfirm && config.onConfirm() } }, config.confirmLabel || '确认'),
    ],
  })
}

function ChoiceModal({ title, message, icon, options = [], onClose }) {
  return h(Modal, {
    title: title || '请选择', subtitle: message, icon: icon || 'info', size: 'sm', onClose,
    footer: options.map((o, i) => h(Btn, { key: o.key || i, variant: o.variant || 'ghost', onClick: () => { onClose(); if (o.onClick) o.onClick() } }, o.label)),
  })
}

function Tabs({ tabs, value, onChange, className = '' }) {
  return h('div', { className: cls('wl-tabs', className), role: 'tablist' },
    tabs.map((tab) => h('button', {
      key: tab.id, type: 'button', role: 'tab', 'aria-selected': value === tab.id,
      className: cls('wl-tab', value === tab.id && 'is-active'), onClick: () => onChange(tab.id),
    }, tab.icon ? h(Icon, { name: tab.icon, size: 14 }) : null, h('span', null, tab.label), tab.count !== undefined ? h('span', { className: 'wl-tab-count' }, tab.count) : null)))
}

function Segmented({ options, value, onChange, size = 'md' }) {
  return h('div', { className: cls('wl-segmented', `wl-segmented-${size}`), role: 'group' },
    options.map((o) => h('button', {
      key: o.value, type: 'button', className: cls('wl-seg', value === o.value && 'is-active'),
      onClick: () => onChange(o.value), title: o.title || undefined, 'aria-pressed': value === o.value,
    }, o.icon ? h(Icon, { name: o.icon, size: 13 }) : null, o.label)))
}

function EmptyState({ icon = 'sparkles', title, desc, action, compact }) {
  return h('div', { className: cls('wl-empty', compact && 'is-compact') },
    h('div', { className: 'wl-empty-icon' }, h(Icon, { name: icon, size: compact ? 20 : 26 })),
    h('div', { className: 'wl-empty-title' }, title),
    desc ? h('div', { className: 'wl-empty-desc' }, desc) : null,
    action ? h('div', { className: 'wl-empty-action' }, action) : null)
}

function TagInput({ value = [], onChange, placeholder = '输入后按回车添加' }) {
  const [text, setText] = useState('')
  const add = () => {
    const t = text.trim().replace(/[,，]/g, '')
    if (!t) return
    if (!value.includes(t)) onChange([...value, t])
    setText('')
  }
  return h('div', { className: 'wl-taginput' },
    value.map((tag, i) => h('span', { key: `${tag}-${i}`, className: 'wl-tag' }, tag, h('button', { type: 'button', 'aria-label': `移除 ${tag}`, onClick: () => onChange(value.filter((x, ix) => ix !== i)) }, h(Icon, { name: 'close', size: 10 })))),
    h('input', {
      className: 'wl-taginput-input', value: text, placeholder: value.length ? '继续添加…' : placeholder,
      onChange: (e) => setText(e.target.value),
      onKeyDown: (e) => {
        if (e.key === 'Enter' || e.key === ',' || e.key === '，') { e.preventDefault(); e.stopPropagation(); add() }
        else if (e.key === 'Backspace' && !text && value.length) { onChange(value.slice(0, -1)) }
      },
      onBlur: add,
    }))
}

function CheckList({ options, value = [], onChange, searchable = true, height = 200, emptyText = '暂无可选项', single = false }) {
  const [q, setQ] = useState('')
  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase()
    if (!query) return options
    return options.filter((o) => `${o.label} ${o.desc || ''} ${(o.keywords || []).join(' ')}`.toLowerCase().includes(query))
  }, [options, q])
  const toggle = (id) => {
    if (single) { onChange([id]); return }
    onChange(value.includes(id) ? value.filter((x) => x !== id) : [...value, id])
  }
  return h('div', { className: 'wl-checklist' },
    searchable && options.length > 5 ? h('div', { className: 'wl-checklist-search' },
      h(Icon, { name: 'search', size: 13 }),
      h('input', { className: 'wl-input wl-input-sm', placeholder: '筛选…', value: q, onChange: (e) => setQ(e.target.value) })) : null,
    h('div', { className: 'wl-checklist-list', style: { maxHeight: height } },
      filtered.length ? filtered.map((o) => h('button', {
        key: o.id, type: 'button', className: cls('wl-checklist-item', value.includes(o.id) && 'is-checked'),
        onClick: () => toggle(o.id), 'aria-pressed': value.includes(o.id),
      },
        h('span', { className: 'wl-checkbox' }, value.includes(o.id) ? h(Icon, { name: 'check', size: 11 }) : null),
        o.color ? h('span', { className: 'wl-dot', style: { background: o.color } }) : null,
        h('span', { className: 'wl-checklist-label' }, o.label),
        o.badge ? h('span', { className: 'wl-checklist-badge' }, o.badge) : null,
      )) : h('div', { className: 'wl-checklist-empty' }, emptyText)),
  )
}

function CopyBtn({ text, label = '复制', size = 'sm', variant = 'ghost' }) {
  const [done, setDone] = useState(false)
  const copy = async () => {
    try { await navigator.clipboard.writeText(text || '') } catch {
      const ta = document.createElement('textarea'); ta.value = text || ''; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy') } catch {} ta.remove()
    }
    setDone(true); setTimeout(() => setDone(false), 1600)
  }
  return h(Btn, { size, variant, icon: done ? 'check' : 'link', onClick: copy }, done ? '已复制' : label)
}

function ToastStack({ toasts, onDismiss }) {
  return h('div', { className: 'wl-toasts', 'aria-live': 'polite' },
    toasts.map((t) => h('div', { key: t.id, className: cls('wl-toast', `is-${t.kind || 'info'}`) },
      h(Icon, { name: t.kind === 'error' ? 'alert' : t.kind === 'success' ? 'check' : 'info', size: 15 }),
      h('span', { className: 'wl-toast-text' }, t.message),
      h('button', { type: 'button', className: 'wl-toast-close', 'aria-label': '关闭提示', onClick: () => onDismiss(t.id) }, h(Icon, { name: 'close', size: 13 })))))
}

function InlineEmpty({ children }) {
  return h('div', { className: 'wl-inline-empty' }, children)
}

function Stat({ label, value, color, hint }) {
  return h('div', { className: 'wl-stat' },
    h('div', { className: 'wl-stat-value', style: color ? { color } : undefined }, value),
    h('div', { className: 'wl-stat-label' }, label),
    hint ? h('div', { className: 'wl-stat-hint' }, hint) : null)
}

function SectionHead({ title, sub, actions, icon }) {
  return h('div', { className: 'wl-section-head' },
    h('div', { className: 'wl-section-titles' },
      h('h3', { className: 'wl-section-title' }, icon ? h(Icon, { name: icon, size: 15 }) : null, title),
      sub ? h('p', { className: 'wl-section-sub' }, sub) : null),
    actions ? h('div', { className: 'wl-section-actions' }, actions) : null)
}

function LoadingBlock({ label = '加载中…' }) {
  return h('div', { className: 'wl-loading' }, h('span', { className: 'wl-spinner' }), h('span', null, label))
}
