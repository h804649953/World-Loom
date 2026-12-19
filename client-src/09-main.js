/* Client entry: slots registration, style injection, and a crash boundary. */

class WorldLoomBoundary extends React.Component {
  constructor(props) { super(props); this.state = { error: null } }
  static getDerivedStateFromError(error) { return { error } }
  componentDidCatch(error) { try { console.error('[world-loom] UI error:', error) } catch {} }
  render() {
    if (this.state.error) {
      return h('div', { className: 'wl-panel' },
        h('div', { className: 'wl-root' },
          h('div', { className: 'wl-page' },
            h(EmptyState, {
              icon: 'alert', title: '织境界面遇到了一个错误',
              desc: `你的数据已经保存在本地，没有丢失。可以先点「重试」；如果仍然出现，请刷新页面。错误信息：${String(this.state.error && this.state.error.message || this.state.error)}`,
              action: h(Btn, { variant: 'primary', icon: 'refresh', onClick: () => this.setState({ error: null }) }, '重试'),
            }))))
    }
    return this.props.children
  }
}

function WorldLoomPanel() {
  return h(WorldLoomBoundary, null, h(WorldLoomApp, null))
}

function WorldLoomSidebarIcon({ size = 16 }) {
  return h('svg', {
    width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
    strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true,
  },
    h('path', { d: 'M3.5 15c3.2-5.2 6 5 9.2 0s5 2.2 7.8-2' }),
    h('path', { d: 'M3.5 9.2c3.2-5.2 6 5 9.2 0s5 2.2 7.8-2', opacity: 0.45 }),
    h('circle', { cx: 12, cy: 4.8, r: 1.5, fill: 'currentColor', stroke: 'none' }),
    h('path', { d: 'M12 7.6v11.2' }),
    h('path', { d: 'M8.2 19.2h7.6' }))
}

return {
  inject: ['slots'],
  apply(ctx) {
    ctx.effect(() => {
      const tag = document.createElement('style')
      tag.dataset.plugin = 'world-loom'
      tag.dataset.pluginCss = 'world-loom/app'
      tag.textContent = WL_CSS
      document.head.appendChild(tag)
      return () => { try { tag.remove() } catch {} }
    }, 'world-loom: styles')
    ctx.slots.inject('main', () => ctx.slots.register({ name: 'main', key: 'world-loom' }, WorldLoomPanel))
    ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
      name: 'sidebar.panellist', id: 'world-loom', order: 2, label: '织境',
    }, (owner = {}) => h(WorldLoomSidebarIcon, { size: owner.size || 16 })))
  },
}
