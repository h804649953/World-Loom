/* Anchor desk: high concept, ranking, conflict analysis, reconciliation, triage and health check. */

function HighConceptCard() {
  const [full,setFull]=useState(false)
  const { world, analysis, openModal } = useApp()
  const hc = world.highConcept || {}
  const missing = !hc.statement || !hc.normal || !hc.twist || !hc.theme || !hc.stance || !hc.advice
  return h('div', { className: 'wl-hc-card'+(full?' v-full':'') },
    h('div', { className: 'wl-hc-top' },
      h('div', { className: 'wl-hc-label' }, h(Icon, { name: 'compass', size: 13 }), '高概念 · High Concept'),
      h(Btn, { size: 'sm', variant: 'soft', icon: 'edit', onClick: () => openModal('worldSettings', {}) }, '编辑高概念与造核')),
    h('div', { className: cls('wl-hc-quote', !hc.statement && 'is-empty') }, hc.statement || '还没有写高概念。先用一句话说清：这个世界的「常规认知 → 反差」是什么？'),
    hc.statement?.length>65?h(Btn,{size:'sm',onClick:()=>setFull(v=>!v)},full?'收起':'展开全文'):null,
    (hc.normal || hc.twist) ? h('div', { className: 'wl-hc-contrast' },
      h('div', { className: 'wl-hc-contrast-box' }, h('b', null, '常规认知'), hc.normal || '—'),
      h('span', { className: 'wl-hc-contrast-arrow' }, '→'),
      h('div', { className: 'wl-hc-contrast-box' }, h('b', null, '反差设定'), hc.twist || '—')) : null,
    h('div', { className: 'wl-hc-meta' },
      h(Chip, { color: '#8a6fd1' }, h('b', null, '主题 '), hc.theme || '未填'),
      h(Chip, { color: '#3d9a8b', title: hc.stance }, h('b', null, '观点 '), excerpt(hc.stance || '未填', 34)),
      h(Chip, { color: '#c2903f', title: hc.advice }, h('b', null, '建议 '), excerpt(hc.advice || '未填', 34)),
      hc.exceptions && hc.exceptions.length ? h(Chip, { color: '#d97757', title: hc.exceptions.join('\n') }, `已声明 ${hc.exceptions.length} 条例外/张力`) : null,
      missing && !hc.statement ? h('span', { className: 'wl-tiny wl-muted' }, '提示：填好高概念后，分级、违背检测和 AI 生成都会更准确。') : null))
}

const ANCHOR_DISPOSITIONS = {
  foreshadow: { action: '标记为伏笔', state: '保留为伏笔' },
  perspective: { action: '标记为角色认知差异', state: '保留为角色认知差异' },
  deferred: { action: '暂时搁置', state: '已暂时搁置' },
}

function ConflictCard({ conflict, analysis }) {
  const { world, openModal, applyResult, toast, openInWorkshop } = useApp()
  const [busy, setBusy] = useState(false)
  const a = world.inspirations.find(i => i.id === conflict.aId)
  const b = conflict.bId ? world.inspirations.find(i => i.id === conflict.bId) : null
  const ids = new Set([a?.id, b?.id].filter(Boolean))
  const explicitlyNamesInspiration = rec => (rec.linkedInspirationIds || []).some(id => ids.has(id))
  const chapters = (world.chapters || []).filter(explicitlyNamesInspiration)
  const characters = (world.characters || []).filter(explicitlyNamesInspiration)
  const lore = (world.lore || []).filter(explicitlyNamesInspiration)
  const disposition = ANCHOR_DISPOSITIONS[conflict.disposition]
  const handled = conflict.resolved || conflict.ignored || !!disposition
  const firstLabel = a?.title || '原灵感已移除'
  const secondLabel = b?.title || '高概念'
  const firstEvidence = conflict.evidence?.a || (a ? (a.text || rawText(a)) : '')
  const secondEvidence = conflict.evidence?.b || (b ? (b.text || rawText(b)) : world.highConcept?.statement) || ''
  const prior=(world.conflictDispositions||[]).find(x=>x.key===conflict.key)
  const [authorNote,setAuthorNote]=useState(prior?.note||'')
  const saveDisposition = async value => {
    if (busy) return
    setBusy(true)
    try {
      const result = await api('conflict.disposition', { worldId: world.id, conflictKey: conflict.key, disposition: value, note:authorNote.trim() })
      applyResult(result)
      toast(value ? '已记录作者判断，原文与设定未改动' : '已恢复为待判断', 'success')
    } catch (error) { toast(error.message, 'error') }
    finally { setBusy(false) }
  }
  const unignore = async () => {
    try { applyResult(await api('conflict.ignore', { worldId: world.id, conflictKey: conflict.key, ignored: false })); toast('已恢复为待判断', 'info') }
    catch (err) { toast(err.message, 'error') }
  }
  const openSource = rec => rec ? openModal('inspiration', { item: rec }) : openModal('worldSettings', {})
  const excerptLine = (label,text,show) => h('blockquote', { style:{margin:'0',padding:'8px 12px',borderLeft:'2px solid var(--wl-line,#dad9ce)',overflowWrap:'anywhere'} },
    h('button',{className:'wl-btn wl-btn-ghost wl-btn-xs',style:{height:'auto',padding:0,fontWeight:650,whiteSpace:'normal',textAlign:'left'},type:'button',onClick:show},label),
    h('div',{style:{marginTop:4,whiteSpace:'pre-line'}}, text ? excerpt(text, 300) : '当前没有可引用的原句。'))
  const relatedChapters = h('section',{'aria-label':'受影响章节',style:{marginTop:10}},
    h('strong',null,'受影响章节'),
    chapters.length ? h('div',{className:'wl-row',style:{flexWrap:'wrap',gap:5,marginTop:4}},
      chapters.map(ch => h(Btn,{key:ch.id,size:'xs',variant:'soft',onClick:() => openInWorkshop('chapter',ch.id)},ch.title || '未命名章节')))
      : h('p',{className:'wl-small wl-muted',style:{margin:'4px 0'}},'尚无章节直接引用这两条证据。'));
  return h('article', { className: cls('wl-conflict-card', handled && 'is-resolved') },
    h('div',{className:'wl-conflict-head'},
      h('strong',null,firstLabel + ' / ' + secondLabel),
      disposition ? h('span',{className:'wl-badge',role:'status'},disposition.state)
        : conflict.resolved ? h('span',{className:'wl-badge'},'已圆设定')
        : conflict.ignored ? h('span',{className:'wl-badge'},'旧版：已忽略') : null),
    prior?.note?h('p',{className:'paper-author-note'},(disposition?'作者备注 · ':'证据有变，上次备注 · ')+prior.note):null,
    h('p',{className:'wl-conflict-reason'},conflict.reason || '这两处内容可能互相矛盾，请按原文判断。'),
    h('div',{style:{display:'grid',gridTemplateColumns:'repeat(auto-fit, minmax(min(100%, 220px), 1fr))',gap:10}},
      excerptLine(firstLabel,firstEvidence,() => openSource(a)),
      excerptLine(secondLabel,secondEvidence,() => openSource(b))),
    relatedChapters,
    characters.length || lore.length ? h('details',{style:{marginTop:9}},
      h('summary',null,'其他明确引用（' + (characters.length + lore.length) + '）'),
      h('div',{className:'wl-row',style:{flexWrap:'wrap',marginTop:6}},
        characters.map(rec => h(Btn,{key:rec.id,size:'xs',onClick:() => openModal('character',{item:rec})},rec.name)),
        lore.map(rec => h(Btn,{key:rec.id,size:'xs',onClick:() => openInWorkshop('lore',rec.id)},rec.title)))) : null,
    h('div',{className:'wl-conflict-actions',style:{flexWrap:'wrap',gap:6,marginTop:10}},
      !handled ? h(React.Fragment,null,
        h(Btn,{size:'sm',variant:'primary',onClick:() => openModal('reconcile',{conflictKey:conflict.key})},'修正设定'),
        h('details',{className:'wl-anchor-dispositions'},
          h('summary',null,'有意保留 / 搁置'),
          h('textarea',{className:'wl-input',rows:2,maxLength:2000,placeholder:'作者备注（随下方选择一起保存）',value:authorNote,onChange:e=>setAuthorNote(e.target.value)}),
          h('div',{className:'wl-anchor-disposition-actions'},Object.entries(ANCHOR_DISPOSITIONS).map(([value,meta]) => h(Btn,{key:value,size:'sm',disabled:busy,onClick:() => saveDisposition(value)},meta.action)))),
        h(Btn,{size:'sm',variant:'ghost',onClick:() => openModal('ai',{mode:'reconcile',conflictKey:conflict.key,inspirationIds:[...ids]})},'邀请 AI 讨论')) : null,
      disposition ? h(Btn,{size:'sm',variant:'ghost',disabled:busy,onClick:() => saveDisposition(null)},'恢复为待判断') : null,
      conflict.ignored && !disposition ? h(Btn,{size:'sm',variant:'ghost',onClick:unignore},'恢复为待判断') : null,
      conflict.resolved ? h(Btn,{size:'sm',variant:'soft',onClick:() => openSource(b || a)},'查看相关素材') : null),
    h('details',{className:'wl-small wl-muted',style:{marginTop:9}},
      h('summary',null,'判断依据与严重程度'),
      h('p',null, (conflict.source === 'explicit' ? '来自显式标记' : conflict.source === 'flag' ? '来自手动标记' : '来自本地线索匹配') + '；严重程度：' + (T.severities[conflict.severity || 'medium'] || '中等') + '。提示是线索，不代表作者写错。')))
}

const WL_ANCHOR_STYLE = [
  '.wl-anchor-workspace{display:grid;gap:12px;container:loom-anchor / inline-size;--wa-paper:var(--wl-panel,#fffdf6);--wa-soft:color-mix(in srgb,var(--wa-paper) 93%,#768c75);--wa-accent:color-mix(in srgb,var(--wa-paper) 81%,#80a387)}',
  '.wl-anchor-desk{background:var(--wa-paper);border:1px solid var(--wl-line,#dedcd2);border-radius:14px;overflow:clip}',
  '.wl-anchor-toolbar{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:11px 16px;border-bottom:1px solid var(--wl-line,#dedcd2);flex-wrap:wrap}',
  '.wl-anchor-switch{display:flex;gap:6px;align-items:center}.wl-anchor-switch [aria-pressed=true]{background:var(--wa-accent);font-weight:650;border-color:color-mix(in srgb,var(--wl-line,#dedcd2),#769a81 32%)}',
  '.wl-anchor-search{display:flex;align-items:center;gap:7px;color:var(--wl-muted);width:min(100%,314px)}.wl-anchor-search .wl-input{width:100%}',
  '.wl-anchor-grid{display:grid;grid-template-columns:minmax(190px,29%) minmax(0,1fr);min-height:340px}.wl-anchor-queue{padding:16px 11px;background:var(--wa-soft);border-inline-end:1px solid var(--wl-line,#dedcd2)}',
  '.wl-anchor-queue-head{padding:0 5px 9px;display:flex;justify-content:space-between;gap:7px;align-items:baseline}.wl-anchor-queue-head h3{font-size:13px;margin:0}.wl-anchor-queue-head small{color:var(--wl-muted)}',
  '.wl-anchor-queue ul{margin:0;padding:0;list-style:none;display:grid;gap:4px;max-height:clamp(250px,62vh,680px);overflow:auto;scrollbar-gutter:stable}',
  '.wl-anchor-queue button{border:1px solid transparent;background:transparent;color:inherit;border-radius:8px;width:100%;text-align:start;padding:9px 8px;display:grid;gap:2px;cursor:pointer;overflow-wrap:anywhere}',
  '.wl-anchor-queue button:hover,.wl-anchor-queue button[aria-pressed=true]{background:var(--wa-accent);border-color:color-mix(in srgb,var(--wl-line,#dedcd2),#769a81 25%)}.wl-anchor-queue button span,.wl-anchor-queue button small{color:var(--wl-muted);font-size:12px}',
  '.wl-anchor-reading{padding:17px clamp(12px,3vw,30px);min-width:0}.wl-anchor-reading .wl-conflict-card{margin:0;padding:0;background:transparent;border:0;opacity:1;box-shadow:none}.wl-anchor-reading .wl-conflict-head{font-size:clamp(16px,2vw,22px);margin-bottom:7px}',
  '.wl-anchor-reading blockquote{background:var(--wa-soft);border-radius:4px 8px 8px 4px;line-height:1.6}.wl-anchor-reading .wl-conflict-reason{margin-bottom:12px}',
  '.wl-anchor-dispositions{align-self:center}.wl-anchor-dispositions summary{list-style-position:inside;border:1px solid var(--wl-line,#dedcd2);padding:5px 8px;border-radius:7px;cursor:pointer}.wl-anchor-disposition-actions{display:flex;flex-wrap:wrap;gap:5px;padding:6px 0}',
  '@container loom-anchor (max-width:680px){.wl-anchor-grid{grid-template-columns:1fr}.wl-anchor-queue{border-inline-end:0;border-bottom:1px solid var(--wl-line,#dedcd2)}.wl-anchor-queue ul{max-height:155px}.wl-anchor-reading{padding:13px}.wl-anchor-toolbar{padding:10px}}'
].join('')
function AnchorTab() {
  const { world, analysis, applyResult, toast, openModal } = useApp()
  const [tierFilter, setTierFilter] = useState('all')
  const [query, setQuery] = useState('')
  const memory=loomLibraryState(world.id)
  const [conflictShelf, setConflictShelf] = useState(memory.conflictShelf||'pending')
  const [focusKey, setFocusKey] = useState(memory.focusKey||'')
  const [conflictQuery, setConflictQuery] = useState(memory.conflictQuery||'')
  useEffect(()=>{Object.assign(memory,{conflictShelf,focusKey,conflictQuery})},[conflictShelf,focusKey,conflictQuery])
  const ranking = analysis?.ranking || {}
  const tierOrder = { core: 0, pillar: 1, support: 2, accent: 3 }
  const list = useMemo(() => {
    const q = query.trim().toLowerCase()
    return world.inspirations.filter(i =>
      (tierFilter === 'all' || ranking[i.id]?.tier === tierFilter) &&
      (!q || [i.title, i.text, ...(i.tags || [])].filter(Boolean).join(' ').toLowerCase().includes(q)))
      .sort((a,b) => tierOrder[ranking[a.id]?.tier || 'accent'] - tierOrder[ranking[b.id]?.tier || 'accent'] ||
        (b.anchor ? 1 : 0) - (a.anchor ? 1 : 0) || (ranking[b.id]?.score || 0) - (ranking[a.id]?.score || 0))
  }, [world.inspirations, ranking, tierFilter, query])
  const all = analysis?.conflicts || []
  const pending = all.filter(c => !c.resolved && !c.ignored && !c.disposition)
  const handled = all.filter(c => c.resolved || c.ignored || c.disposition)
  const pool = conflictShelf === 'handled' ? handled : pending
  const visible = useMemo(() => {
    const words = conflictQuery.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean)
    if (!words.length) return pool
    const inspirations = new Map(world.inspirations.map(i => [i.id,i]))
    return pool.filter(c => {
      const a=inspirations.get(c.aId), b=inspirations.get(c.bId)
      const chapters=(world.chapters || []).filter(ch => (ch.linkedInspirationIds || []).some(id => id===a?.id || id===b?.id))
      const text=[a?.title,b?.title,c.reason,c.evidence?.a,c.evidence?.b,...chapters.map(ch=>ch.title)].filter(Boolean).join(' ').toLocaleLowerCase()
      return words.every(word => text.includes(word))
    })
  }, [pool, world.inspirations, world.chapters, conflictQuery])
  const toggleAnchor = async insp => {
    try {
      applyResult(await api('inspiration.save', { worldId:world.id,item:{id:insp.id,anchor:!insp.anchor} }))
      toast(insp.anchor ? '已取消锚定' : '已设为主灵感', 'success')
    } catch (err) { toast(err.message, 'error') }
  }
  const selected = visible.find(c => c.key === focusKey) || visible[0]
  const selectedState = conflictShelf === 'handled' ? '已处理记录' : '待判断的矛盾'
  const findTitle = id => id ? world.inspirations.find(i=>i.id===id)?.title || '已移除的素材' : '高概念'
  return h('div',{className:'wl-anchor-workspace'},
    h('style',null, WL_ANCHOR_STYLE),
    h('section',{className:'wl-anchor-desk','aria-label':'矛盾处理台'},
      h('header',{className:'wl-anchor-toolbar'},
        h('div',{className:'wl-anchor-switch',role:'group','aria-label':'矛盾状态'},
          h(Btn,{size:'sm','aria-pressed':conflictShelf==='pending',onClick:()=>{setFocusKey('');setConflictShelf('pending')}},'待判断 · '+pending.length),
          h(Btn,{size:'sm','aria-pressed':conflictShelf==='handled',onClick:()=>{setFocusKey('');setConflictShelf('handled')}},'已处理 · '+handled.length)),
        h('div',{className:'wl-anchor-search'},h(Icon,{name:'search',size:15}),
          h('input',{type:'search',className:'wl-input',value:conflictQuery,onChange:e=>{setFocusKey('');setConflictQuery(e.target.value)},'aria-label':'搜索矛盾与章节',placeholder:'搜证据、素材或章节'}))),
      h('div',{className:'wl-anchor-grid'},
        h('aside',{className:'wl-anchor-queue','aria-label':'矛盾列表'},
          h('div',{className:'wl-anchor-queue-head'},h('h3',null,selectedState),h('small',{role:'status'},visible.length+' 条')),
          h('ul',null,visible.map(c=>{
            const first=findTitle(c.aId), second=findTitle(c.bId)
            const state=ANCHOR_DISPOSITIONS[c.disposition]?.state || (c.resolved?'已修正':c.ignored?'旧版已忽略':'待判断')
            return h('li',{key:c.key},h('button',{type:'button','aria-pressed':selected?.key===c.key,onClick:()=>setFocusKey(c.key)},
              h('strong',null,first),h('span',null,'与 '+second),conflictShelf==='handled'?h('small',null,state):null))
          }))),
        h('div',{className:'wl-anchor-reading',role:'region','aria-label':'所选矛盾的原文与处理'},
          selected ? h(ConflictCard,{key:selected.key,conflict:selected,analysis})
            : h(EmptyState,{icon:'check',title:conflictQuery.trim()?'没有匹配的矛盾':conflictShelf==='handled'?'还没有处理记录':'没有待判断的矛盾',desc:conflictQuery.trim()?'可换一个章节名或原文关键词。':conflictShelf==='handled'?'伏笔、认知差异和已修正的记录会留在这里。':'有新的疑点时，会在这里列出原文。',compact:true})))),
    h('details',{className:'wl-card'},
      h('summary',null,'灵感分级、评分和算法说明'),
      h('p',{className:'wl-small wl-muted'},'分级使用锚点、项目中的引用与一致性等本地线索；不是对作品好坏的评分。'),
      h('div',{className:'wl-row',style:{flexWrap:'wrap',gap:6,marginBottom:8}},
        h('input',{value:query,onChange:e=>setQuery(e.target.value),placeholder:'搜索分级列表','aria-label':'搜索分级列表'}),
        h('select',{value:tierFilter,onChange:e=>setTierFilter(e.target.value),'aria-label':'按分级筛选'},
          h('option',{value:'all'},'全部分级'),T.tierList.map(t => h('option',{key:t,value:t},T.tiers[t].label)))),
      list.map(insp => {
        const rank = ranking[insp.id] || {tier:'accent',score:0,reasons:[]}
        return h('div',{key:insp.id,className:'wl-rank-row'},
          h('button',{type:'button',className:cls('wl-star-btn',insp.anchor && 'is-on'),onClick:() => toggleAnchor(insp),'aria-pressed':!!insp.anchor,'aria-label':'主灵感：' + insp.title},h(Icon,{name:'star',size:15,fill:insp.anchor})),
          h('div',{className:'wl-rank-main'},
            h(Btn,{size:'xs',variant:'ghost',onClick:() => openModal('inspiration',{item:insp})},insp.title),
            h('div',{className:'wl-small wl-muted'},(rank.reasons || []).join(' · '))),
          h('span',{className:'wl-small'},(T.tiers[rank.tier]?.label || '点缀') + ' · ' + rank.score))
      })))
}


function TriageTab() {
  const { world, analysis, applyResult, toast, openModal } = useApp()
  const ranking = analysis ? analysis.ranking : {}
  const [showStories, setShowStories] = useState(false)
  const scopes = ['story', 'world', 'both']
  const counts = { story: 0, world: 0, both: 0 }
  for (const insp of world.inspirations) {
    const sc = insp.scope && insp.scope !== 'auto' ? insp.scope : ((ranking[insp.id] && ranking[insp.id].autoScope) || 'world')
    counts[sc] = (counts[sc] || 0) + 1
  }
  const setScope = async (insp, scope) => {
    try {
      const res = await api('inspiration.save', { worldId: world.id, item: { id: insp.id, scope } })
      applyResult(res)
    } catch (err) { toast(err.message, 'error') }
  }
  const toggleWorld = async (series, affectsWorld) => {
    try {
      const res = await api('series.save', { worldId: world.id, item: { id: series.id, affectsWorld } })
      applyResult(res); toast(affectsWorld ? `系列《${series.title}》现在同时属于故事世界，并写入世界史` : `系列《${series.title}》只作为故事存在（章节事件仍会推动角色与区域状态）`, 'success')
    } catch (err) { toast(err.message, 'error') }
  }
  return h('div', { className: 'wl-stack', style: { gap: 16 } },
    h('div', { className: 'wl-card' },
      h(SectionHead, { title: '灵感分流：故事，还是故事世界？', sub: '故事 = 发生在某地的一个事件；故事世界 = 孕育无数故事的容器。自动判断会参考类型与引用关系，你可以逐条改。' }),
      h('div', { className: 'wl-triage-summary' },
        h(Chip, { color: T.scopes.story.color }, `故事 ${counts.story}`),
        h(Chip, { color: T.scopes.world.color }, `故事世界 ${counts.world}`),
        h(Chip, { color: T.scopes.both.color }, `两者皆是 ${counts.both}`)),
      world.inspirations.length === 0 ? h(InlineEmpty, null, '还没有灵感可以分流。') :
        h('div', null, world.inspirations.map((insp) => {
          const r = ranking[insp.id]
          const auto = (r && r.autoScope) || 'world'
          const effective = insp.scope && insp.scope !== 'auto' ? insp.scope : auto
          return h('div', { key: insp.id, className: 'wl-triage-row' },
            h('span', { className: 'wl-type-badge', style: { '--type-color': (T.types[insp.type] || T.types['概念']).color, width: 24, height: 24, fontSize: 11 } }, (T.types[insp.type] || T.types['概念']).short),
            h('button', { type: 'button', className: 'wl-triage-title wl-btn wl-btn-ghost wl-btn-xs', style: { height: 'auto', padding: 0, justifyContent: 'flex-start' }, onClick: () => openModal('inspiration', { item: insp }) }, insp.title),
            insp.scope === 'auto' || !insp.scope ? h('span', { className: 'wl-tiny wl-dim' }, `自动 → ${T.scopes[auto].label}`) : null,
            h(Segmented, { size: 'sm', value: effective, onChange: (v) => setScope(insp, v), options: scopes.map((s) => ({ value: s, label: T.scopes[s].label })) }),
            insp.scope === 'auto' || !insp.scope ? h(Btn, { size: 'xs', variant: 'ghost', title: '把自动判断固定下来', onClick: () => setScope(insp, auto) }, '采用判断') : h(Btn, { size: 'xs', variant: 'ghost', onClick: () => setScope(insp, 'auto') }, '恢复自动'))
        }))),
    h('div', { className: 'wl-card' },
      h(SectionHead, { title: '重要到影响世界的系列', sub: '所有章节事件（无论是否影响世界）都会参与本地时间轴与角色、区域状态推演；当一个系列重要到改变世界规则、版图或集体记忆时，打开「影响世界」，它才会同时属于故事世界并被写入世界史。', actions: h(Btn, { size: 'sm', icon: 'plus', onClick: () => openModal('series', {}) }, '新建系列') }),
      (world.series || []).length === 0 ? h(InlineEmpty, null, '还没有系列。去「故事工坊」新建一个系列，再用灵感让 AI 起稿。') :
        h('div', { className: 'wl-stack' }, (world.series || []).slice().sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0)).map((s) => {
          const chs = world.chapters.filter((c) => c.seriesId === s.id)
          const linked = new Set(chs.flatMap((c) => c.linkedInspirationIds || []))
          const pov = charOf(world, s.povCharacterId)
          return h('div', { key: s.id, className: 'wl-triage-row' },
          h('div', { className: 'wl-grow' },
            h('div', { className: 'wl-triage-title' }, `系列《${s.title}》`, s.affectsWorld ? h(Chip, { color: T.scopes.both.color, style: { marginLeft: 6 } }, '故事 + 世界史') : null, h('span', { className: 'wl-badge', style: { marginLeft: 6 } }, (T.seriesKinds[s.kind] || {}).label || s.kind)),
            h('div', { className: 'wl-tiny wl-muted', style: { marginTop: 2 } }, `${chs.length} 章 · 时间轴单位 ${(s.timeline && s.timeline.unit) || '年'}${pov ? ` · 主 POV ${pov.name}` : ''} · 关联 ${linked.size} 条灵感`)),
          h(Toggle, { checked: !!s.affectsWorld, onChange: (v) => toggleWorld(s, v), label: '影响世界', small: true }),
          h(Btn, { size: 'xs', variant: 'ghost', icon: 'edit', onClick: () => openModal('series', { item: s }) }, '编辑系列'))
        })))
  )
}

function HealthTab() {
  const { world, analysis, openModal, refresh } = useApp()
  if (!analysis || !analysis.health) return h(LoadingBlock, { label: '正在做世界观体检…' })
  const health = analysis.health
  const pct = Math.round((health.passed / health.total) * 100)
  return h('div', { className: 'wl-stack', style: { gap: 16 } },
    h('div', { className: 'wl-card' },
      h(SectionHead, {
        title: '世界观体检', sub: '按 ArtPhoton《如何做一个游戏世界观》的十一歩方法逐项自检；每项都能回到具体字段或数据。体检表是选填的，不填也不影响灵感、地图与状态机。',
        actions: [h(Btn, { key: 'form', size: 'sm', icon: 'edit', onClick: () => openModal('healthForm', {}) }, '填写 / 修改体检表'), h(Btn, { key: 'hc', size: 'sm', variant: 'ghost', icon: 'compass', onClick: () => openModal('worldSettings', {}) }, '高概念与造核')],
      }),
      h('div', { className: 'wl-row', style: { margin: '4px 0 12px', gap: 12 } },
        h('div', { style: { fontSize: 28, fontWeight: 750, lineHeight: 1 } }, `${health.passed}`, ),
        h('div', { className: 'wl-grow' },
          h('div', { className: 'wl-row', style: { justifyContent: 'space-between', fontSize: 12, marginBottom: 5 } }, h('span', { className: 'wl-muted' }, `通过 ${health.passed} / ${health.total} 项`), h('span', { className: 'wl-muted' }, `${pct}%`)),
          h('div', { className: 'wl-scorebar', style: { height: 7, '--tier-color': pct >= 80 ? 'var(--wl-success)' : pct >= 50 ? 'var(--wl-warn)' : 'var(--wl-danger)' } }, h('span', { style: { width: `${Math.max(3, pct)}%` } })))),
      h('div', { className: 'wl-row', style: { gap: 6 } },
        h(Chip, { color: '#e0a13a' }, `主灵感 ${health.tips.anchors}`),
        h(Chip, { color: health.tips.activeConflicts ? '#d97757' : '#3d9a8b' }, `待处理冲突 ${health.tips.activeConflicts}`),
        h(Chip, { color: '#5e93c9' }, `未分流 ${health.tips.unclassified}`),
        h(Chip, { color: '#8796a8' }, `草稿箱 ${health.tips.drafts}`),
        h(Chip, { color: '#7b6bd6' }, `未放置区域 ${health.tips.unplaced}`))),
    h('div', { className: 'wl-health-grid' }, health.items.map((item) => h('div', { key: item.id, className: cls('wl-health-item', item.pass && 'is-pass') },
      h('span', { className: 'wl-health-mark' }, h(Icon, { name: item.pass ? 'check' : 'close', size: 13 })),
      h('div', { className: 'wl-health-copy' },
        h('div', { className: 'wl-health-label' }, item.label, h('span', { className: 'wl-tiny wl-dim', style: { fontWeight: 400, marginLeft: 6 } }, item.skill)),
        h('div', { className: 'wl-health-detail' }, item.detail)))))
  )
}

function AnalyzePage() {
  const app = useApp()
  const cache=loomLibraryState(app.world.id)
  const [tab,setTab]=useState(cache.anchorTab||'anchor')
  const unused=useMemo(()=>{
    const w=app.world,links=[...w.chapters,...w.lore,...w.characters]
    const used=new Set(links.flatMap(x=>x.linkedInspirationIds||[]))
    return w.inspirations.filter(i=>!used.has(i.id)).map(i=>{
      const related=w.chapters.filter(c=>i.regionId&&c.regionId===i.regionId)
      const term=(i.tags||[]).find(t=>w.highConcept?.statement?.includes(t))
      return {i,related,term}
    }).sort((a,b)=>Number(!!b.term)-Number(!!a.term)||b.related.length-a.related.length)
  },[app.world])
  const area=useRef()
  React.useLayoutEffect(()=>{
    const main=area.current?.closest('.wl-main')
    if(!main)return
    main.scrollTop=cache.anchorTop||0
    const remember=()=>cache.anchorTop=main.scrollTop
    main.addEventListener('scroll',remember)
    return()=>main.removeEventListener('scroll',remember)
  },[!!app.analysis])
  if (!app.analysis) return h('div', { className: 'wl-page' }, h(LoadingBlock, { label: '正在分析灵感之间的关系…' }))
  const conflicts = (app.analysis.conflicts || []).filter(c => !c.resolved && !c.ignored && !c.disposition)
  return h('div', { className: 'wl-page loom-anchor',ref:area },
    h('div', { className: 'wl-page-head' },
      h('div', null,
        h('h2', { className: 'wl-page-title' }, '锚定台'),
        h('p', { className: 'wl-page-desc' }, '对照证据和章节，判断哪些差异要修正，哪些要留给故事。'))),
    h(HighConceptCard),h(Tabs, { tabs: [
      { id:'anchor', label:'矛盾与证据', icon:'anchor', count:conflicts.length || undefined },
      { id:'triage', label:'素材归类', icon:'shuffle' },
      {id:'unused',label:'尚未引用',count:unused.length},
      { id:'health', label:'世界设定体检', icon:'check' },
    ], value:tab,onChange:v=>{cache.anchorTab=v;setTab(v)} }),
    tab==='unused'?h('div',{className:'loom-unused'},unused.length?unused.map(({i,related,term})=>h('article',{key:i.id},
      h('strong',null,i.title),h('p',null,rawText(i).slice(0,120)),h('small',null,term?'呼应高概念 · '+term:related.length?'与章节同地点 · '+regionLabel(app.world,i.regionId):'尚无直接关联'),
      h('div',{className:'wl-row'},h(Btn,{size:'sm',onClick:()=>app.openLibrary(i.id)},'查看灵感'),
       i.regionId&&h(Btn,{size:'sm',onClick:()=>app.openMapRecord('inspiration',i.id)},'查看地点'),
       related[0]&&h(Btn,{size:'sm',onClick:()=>app.openInWorkshop('chapter',related[0].id)},'读《'+related[0].title+'》')))):'现有灵感都已有引用。'):
    tab === 'anchor' ? h(AnchorTab) : tab === 'triage' ? h(TriageTab) : h(HealthTab))
}

/* ----------------------------- World settings modal ---------------------------- */

function WorldSettingsModal({ onClose }) {
  const { world, applyResult, toast } = useApp()
  const hc = world.highConcept || {}
  const [draft, setDraft] = useState({
    title: world.title || '', subtitle: world.subtitle || '',
    time: { unit: world.time.unit || '年', min: world.time.min ?? 0, max: world.time.max ?? 100, now: world.time.now ?? 0 },
    highConcept: { statement: hc.statement || '', normal: hc.normal || '', twist: hc.twist || '', theme: hc.theme || '', stance: hc.stance || '', advice: hc.advice || '', exceptions: (hc.exceptions || []).join('\n') },
  })
  const dirty = useDirtyBaseline(draft)
  const [saving, setSaving] = useState(false)
  const set = (k, v) => setDraft((d) => ({ ...d, [k]: v }))
  const setHc = (k, v) => setDraft((d) => ({ ...d, highConcept: { ...d.highConcept, [k]: v } }))
  const setTime = (k, v) => setDraft((d) => ({ ...d, time: { ...d.time, [k]: v } }))
  const save = async () => {
    if (!draft.title.trim()) { toast('世界需要一个标题。', 'error'); return }
    const t = draft.time; let min = Number(t.min); let max = Number(t.max); if (!Number.isFinite(min)) min = 0; if (!Number.isFinite(max) || max <= min) max = min + 1; let now = Number(t.now); if (!Number.isFinite(now)) now = min; now = clamp(now, min, max)
    setSaving(true)
    try {
      const res = await api('world.update', {
        worldId: world.id,
        patch: {
          title: draft.title.trim(), subtitle: draft.subtitle.trim(),
          time: { unit: draft.time.unit.trim() || '年', min, max, now },
          highConcept: { ...draft.highConcept, exceptions: draft.highConcept.exceptions.split(/\r?\n/).map((s) => s.trim()).filter(Boolean) },
        },
      })
      applyResult(res); onClose(); toast('高概念与世界设置已保存，分析已刷新', 'success')
    } catch (err) { toast(err.message, 'error'); setSaving(false) }
  }
  return h(Modal, {
    title: '高概念、造核与时间轴', subtitle: '高概念是这个世界的「记忆抓手」，也是唯一扩展许可；造核是你真正想说的那句话。这里也管理时间轴单位与范围。', icon: 'compass', size: 'lg', onClose, dirty,
    footer: [h(Btn, { key: 'c', variant: 'ghost', onClick: onClose }, '取消'), h(Btn, { key: 's', variant: 'primary', icon: 'check', onClick: save, disabled: saving }, saving ? '保存中…' : '保存')],
  },
    h('div', { className: 'wl-form-section' },
      h('div', { className: 'wl-form-grid' },
        h(Field, { label: '世界名称', required: true }, h('input', { className: 'wl-input', value: draft.title, onChange: (e) => set('title', e.target.value) })),
        h(Field, { label: '副标题 / 一句话气质' }, h('input', { className: 'wl-input', value: draft.subtitle, placeholder: '如：盐汐港纪事', onChange: (e) => set('subtitle', e.target.value) })),
        h(Field, { label: '时间轴单位' }, h('input', { className: 'wl-input', value: draft.time.unit, placeholder: '年 / 纪 / 潮历', onChange: (e) => setTime('unit', e.target.value) })),
        h('div', { className: 'wl-form-grid cols-3', style: { gridColumn: 'span 1' } },
          h(Field, { label: '起点' }, h('input', { className: 'wl-input', type: 'number', value: draft.time.min, onChange: (e) => setTime('min', e.target.value) })),
          h(Field, { label: '终点' }, h('input', { className: 'wl-input', type: 'number', value: draft.time.max, onChange: (e) => setTime('max', e.target.value) })),
          h(Field, { label: '默认时间点' }, h('input', { className: 'wl-input', type: 'number', value: draft.time.now, onChange: (e) => setTime('now', e.target.value) }))))),
    h('div', { className: 'wl-form-section' },
      h('div', { className: 'wl-form-section-title' }, '高概念 High Concept'),
      h('div', { className: 'wl-form-grid cols-1' },
        h(Field, { label: '一句话高概念', hint: '一句话说完，最好能听出「常规认知 → 反差」的落差。' },
          h('textarea', { className: 'wl-textarea', rows: 2, value: draft.highConcept.statement, placeholder: '例如：一座靠吞噬记忆维持灯火的海港城。', onChange: (e) => setHc('statement', e.target.value) })),
        h('div', { className: 'wl-form-grid' },
          h(Field, { label: '常规认知' }, h('input', { className: 'wl-input', value: draft.highConcept.normal, placeholder: '大家以为理所当然的样子', onChange: (e) => setHc('normal', e.target.value) })),
          h(Field, { label: '反差设定' }, h('input', { className: 'wl-input', value: draft.highConcept.twist, placeholder: '把这个理所当然翻过来的那一面', onChange: (e) => setHc('twist', e.target.value) }))),
        h(Field, { label: '已声明的例外 / 张力', hint: '每行一条。圆场方案里「设为局部例外 / 修订高概念」会写到这里。' },
          h('textarea', { className: 'wl-textarea wl-textarea-sm', rows: 2, value: draft.highConcept.exceptions, placeholder: '没有可以不填', onChange: (e) => setHc('exceptions', e.target.value) })))),
    h('div', { className: 'wl-form-section' },
      h('div', { className: 'wl-form-section-title' }, '造核 soap box'),
      h('div', { className: 'wl-form-grid' },
        h(Field, { label: '主题', hint: '讨论的范畴：爱、成长、记忆、权力……' }, h('input', { className: 'wl-input', value: draft.highConcept.theme, placeholder: '如：记忆与身份', onChange: (e) => setHc('theme', e.target.value) })),
        h(Field, { label: '观点', hint: '在这个主题下，你明确的立场是什么？' }, h('input', { className: 'wl-input', value: draft.highConcept.stance, onChange: (e) => setHc('stance', e.target.value) })),
        h(Field, { label: '建议', hint: '希望读者带走什么？', className: 'wl-span-2' }, h('textarea', { className: 'wl-textarea wl-textarea-sm', rows: 2, value: draft.highConcept.advice, onChange: (e) => setHc('advice', e.target.value) }))))
  )
}

function HealthFormModal({ onClose }) {
  const { world, applyResult, toast } = useApp()
  const [m, setM] = useState(() => ({ ...({ beats: ['', '', '', '', '', '', ''] }), ...(world.method || {}), beats: Array.from({ length: 7 }, (_, i) => (world.method && world.method.beats && world.method.beats[i]) || '') }))
  const dirty = useDirtyBaseline(m)
  const [saving, setSaving] = useState(false)
  const set = (k, v) => setM((prev) => ({ ...prev, [k]: v }))
  const setBeat = (i, v) => setM((prev) => ({ ...prev, beats: prev.beats.map((b, ix) => (ix === i ? v : b)) }))
  const save = async () => {
    setSaving(true)
    try {
      const res = await api('world.update', { worldId: world.id, patch: { method: m } })
      applyResult(res); onClose(); toast('体检表已保存，体检结果已刷新', 'success')
    } catch (err) { toast(err.message, 'error'); setSaving(false) }
  }
  const Txt = ({ k, label, hint, span, rows = 2, placeholder }) => h(Field, { label, hint, className: span ? `wl-span-${span}` : '' },
    rows > 1 ? h('textarea', { className: 'wl-textarea wl-textarea-sm', rows, value: m[k] || '', placeholder, onChange: (e) => set(k, e.target.value) }) : h('input', { className: 'wl-input', value: m[k] || '', placeholder, onChange: (e) => set(k, e.target.value) }))
  return h(Modal, {
    title: '世界观体检表', subtitle: '按照十一歩世界观方法填写；不必一次填完，体检会告诉你缺哪一项。', icon: 'check', size: 'xl', onClose, dirty,
    footer: [h(Btn, { key: 'c', variant: 'ghost', onClick: onClose }, '取消'), h(Btn, { key: 's', variant: 'primary', icon: 'check', onClick: save, disabled: saving }, saving ? '保存中…' : '保存体检表')],
  },
    h('div', { className: 'wl-form-section' },
      h('div', { className: 'wl-form-section-title' }, '1–4 · 定位、造核、陌生感'),
      h('div', { className: 'wl-form-grid' },
        Txt({ k: 'purpose', label: '用途', rows: 1, placeholder: '长篇小说 / 游戏 / 影视 / 短剧' }),
        Txt({ k: 'strangenessMethod', label: '陌生感方法', rows: 1, placeholder: '现实陌生地点 / 改时间线 / 虚构世界' }),
        Txt({ k: 'what', label: '这个世界是什么地方', rows: 2 }),
        Txt({ k: 'why', label: '为什么它有趣', rows: 2 }),
        Txt({ k: 'potential', label: '还能长出多少故事', rows: 2 }),
        Txt({ k: 'weirdness', label: '「不对劲」具体在哪', rows: 2 }),
        Txt({ k: 'whatIf', label: '「如果……会怎样」', rows: 2, span: 2 }))),
    h('div', { className: 'wl-form-section' },
      h('div', { className: 'wl-form-section-title' }, '5–6 · 地理与边界'),
      h('div', { className: 'wl-form-grid' },
        Txt({ k: 'coreLocation', label: '核心地点 Primary Location', rows: 1 }),
        Txt({ k: 'boundary', label: '边界（延伸多远、形状的象征意义）', rows: 2 }),
        Txt({ k: 'landmarks', label: '地标（服务角色）', rows: 2 }),
        Txt({ k: 'infrastructure', label: '关键基础设施（河流、桥梁、灯渠……）', rows: 2 }),
        Txt({ k: 'noExpand', label: '不再外扩的边界及理由', rows: 2, span: 2 }))),
    h('div', { className: 'wl-form-section' },
      h('div', { className: 'wl-form-section-title' }, '7 · 角色群组'),
      h('div', { className: 'wl-form-grid' },
        Txt({ k: 'factions', label: '势力构成', rows: 2, placeholder: '至少 3 股势力或组织' }),
        Txt({ k: 'mainConflict', label: '主要矛盾', rows: 2 }),
        Txt({ k: 'removeTest', label: '主角移除测试', rows: 2, span: 2, placeholder: '把主角拿走，世界还成立吗？为什么？' }))),
    h('div', { className: 'wl-form-section' },
      h('div', { className: 'wl-form-section-title' }, '8 · 世界细节'),
      h('div', { className: 'wl-form-grid' },
        Txt({ k: 'flora', label: '植物 flora', rows: 2 }), Txt({ k: 'fauna', label: '动物 fauna', rows: 2 }),
        Txt({ k: 'language', label: '语言 language', rows: 2 }), Txt({ k: 'culture', label: '文化 culture', rows: 2 }))),
    h('div', { className: 'wl-form-section' },
      h('div', { className: 'wl-form-section-title' }, '9–10 · 宏观故事与七拍'),
      h('div', { className: 'wl-form-grid' },
        Txt({ k: 'act1', label: '第一幕（高概念之前）', rows: 2 }), Txt({ k: 'act2', label: '第二幕（高概念全盛）', rows: 2 }), Txt({ k: 'act3', label: '第三幕（冲突终局）', rows: 2, span: 2 })),
      h('div', { className: 'wl-col', style: { marginTop: 10 } },
        T.beats.map((label, i) => h(Field, { key: i, label: `${i + 1}. ${label}${i === 5 ? '（须回指造核）' : ''}` },
          h('input', { className: 'wl-input', value: m.beats[i] || '', onChange: (e) => setBeat(i, e.target.value) })))))
  )
}

/* ----------------------------- Reconcile modal ---------------------------- */

function ReconcileModal({ conflictKey, initialPlanId, initialNote, extraLore, aiSummary, onClose }) {
  const { world, applyResult, toast, confirm, openModal } = useApp()
  const [bundle, setBundle] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [planId, setPlanId] = useState('')
  const [checked, setChecked] = useState({})
  const [note, setNote] = useState(initialNote || '')
  const [aiExtraLore, setAiExtraLore] = useState(() => (Array.isArray(extraLore) ? extraLore : []))
  const [includeExtra, setIncludeExtra] = useState(true)
  const [aiSummaryText] = useState(aiSummary || '')
  const [pendingSwitch, setPendingSwitch] = useState(null)
  const [applying, setApplying] = useState(false)
  const [aiLoading, setAiLoading] = useState(false)
  const [promptText, setPromptText] = useState('')
  const [promptOpen, setPromptOpen] = useState(false)
  const load = useCallback(async () => {
    setLoading(true); setError('')
    try {
      const res = await api('reconcile.plan', { worldId: world.id, conflictKey, note: '' })
      setBundle(res)
      const rec = (initialPlanId && res.plans.find((p) => p.strategy === initialPlanId)) || res.plans.find((p) => p.recommended) || res.plans[0]
      setPlanId(rec ? rec.strategy : '')
      setChecked(rec ? Object.fromEntries(rec.changes.map((c) => [c.id, true])) : {})
    } catch (err) { setError(err.message) } finally { setLoading(false) }
  }, [world.id, conflictKey, initialPlanId])
  useEffect(() => { load() }, [load])

  const plan = bundle ? bundle.plans.find((p) => p.strategy === planId) : null
  const doPick = (p, clearNote) => {
    setPlanId(p.strategy); setChecked(Object.fromEntries(p.changes.map((c) => [c.id, true])))
    if (clearNote) setNote('')
  }
  const pickPlan = (p) => {
    if (!p || p.strategy === planId) return
    // 方案切换不"偷读"旧补充说明：有内容就询问保留 / 清空 / 取消。
    if (note.trim()) { setPendingSwitch(p); return }
    doPick(p, false)
  }
  const toggleChange = (id) => setChecked((c) => ({ ...c, [id]: !c[id] }))
  const conflict = bundle ? bundle.conflict : null
  const a = conflict ? world.inspirations.find((i) => i.id === conflict.aId) : null
  const b = conflict && conflict.bId ? world.inspirations.find((i) => i.id === conflict.bId) : null
  const apply = async () => {
    const ids = plan ? plan.changes.filter((c) => checked[c.id]).map((c) => c.id) : []
    if (!ids.length) { toast('至少勾选一项修改。', 'error'); return }
    setApplying(true)
    try {
      const res = await api('reconcile.apply', { worldId: world.id, conflictKey, planId, changeIds: ids, note: note.trim(), extraLore: includeExtra ? aiExtraLore : [] })
      applyResult(res); onClose(); toast(`已圆场：${res.planTitle}，共修改 ${res.changeCount} 项${(res.extraLoreTitles || []).length ? `，并写入 ${res.extraLoreTitles.length} 条附加设定` : ''}`, 'success')
    } catch (err) { toast(err.message, 'error'); setApplying(false) }
  }
  const runQuickAi = async () => {
    setAiLoading(true); setPromptText('')
    try {
      // 不把当前补充说明当作 AI 的输入方向，避免"把旧缓存重新提交一遍"。
      const res = await api('generate', { worldId: world.id, mode: 'reconcile', conflictKey })
      if (res.text) { setNote(res.text.trim()); toast('AI 圆场说法已写入「补充说明」（替换了旧内容）；你可以先改再用', 'success') }
    } catch (err) {
      if (err && /取消/.test(err.message || '')) { setAiLoading(false); return }
      toast(err.message, 'error')
      try {
        const p = await api('generate.prompt', { worldId: world.id, mode: 'reconcile', conflictKey })
        setPromptText(p.prompt || ''); setPromptOpen(true)
      } catch {}
    } finally { setAiLoading(false) }
  }
  const askAi = () => {
    if (aiLoading) return
    if (note.trim()) {
      confirm({
        title: '重新生成 AI 圆场说法？', message: '重新生成会清除当前「补充说明」里的内容，并整段替换为 AI 的新建议；方案勾选不会改变。', danger: true, confirmLabel: '清除并重新生成', cancelLabel: '保留当前内容',
        onConfirm: () => { setNote(''); runQuickAi() },
      })
      return
    }
    runQuickAi()
  }
  const goChat = () => {
    const go = () => openModal('ai', { mode: 'reconcile', conflictKey })
    if (note.trim()) {
      confirm({ title: '去和 AI 多轮讨论？', message: '当前弹窗里的「补充说明」不会自动带入 AI 对话；你可以在 AI 共创室里重新说明方向，聊完再带回一个落实方案。', confirmLabel: '去多轮讨论', cancelLabel: '留在这里', onConfirm: go })
      return
    }
    go()
  }
  const applyDisabled = applying || !plan || !plan.changes.some((c) => checked[c.id])
  const skipAI = () => setPromptOpen(false)
  const switchDialog = pendingSwitch ? h(ChoiceModal, {
    title: '切换圆场方案', message: '当前「补充说明」要怎么处理？保留会带入新方案；清空会丢弃现在框里的内容；取消则留在原方案。',
    onClose: () => setPendingSwitch(null),
    options: [
      { label: '保留说明并切换', variant: 'primary', onClick: () => doPick(pendingSwitch, false) },
      { label: '清空说明并切换', variant: 'danger', onClick: () => doPick(pendingSwitch, true) },
      { label: '取消', variant: 'ghost', onClick: () => {} },
    ],
  }) : null
  return h(React.Fragment, null, h(Modal, {
    title: '圆设定', subtitle: '把冲突接住，而不是简单删掉。先选一个方案，确认前不会写入任何改动。切换方案会询问是否保留补充说明；重新生成 AI 说法前会确认清空。', icon: 'sparkles', size: 'xl', onClose, dirty: !!note.trim(),
    footer: plan ? [
      h('span', { key: 'note', className: 'wl-foot-note' }, `将执行「${plan.label}」：勾选 ${plan.changes.filter((c) => checked[c.id]).length} / ${plan.changes.length} 项修改。`),
      h(Btn, { key: 'cancel', variant: 'ghost', onClick: onClose, disabled: applying }, '先不处理'),
      h(Btn, { key: 'apply', variant: 'primary', icon: 'check', onClick: apply, disabled: applyDisabled }, applying ? '正在应用…' : '确认执行修改'),
    ] : [h(Btn, { key: 'close', variant: 'ghost', onClick: onClose }, '关闭')],
  },
    loading ? h(LoadingBlock, { label: '正在生成圆场方案…' }) : error ? h(EmptyState, { icon: 'alert', title: '生成方案失败', desc: error, action: h(Btn, { onClick: load, icon: 'refresh' }, '重试') }) :
      !bundle || !bundle.plans || !bundle.plans.length ? h(EmptyState, { icon: 'alert', title: '这条冲突已不存在', desc: '它可能已被处理，或相关内容已改动。请关闭后刷新分析。' }) :
        h('div', { className: 'wl-col', style: { gap: 14 } },
          h('div', { className: 'wl-conflict-card', style: { gap: 6 } },
            h('div', { className: 'wl-conflict-head' },
              h('span', { className: `wl-sev-badge wl-sev-${conflict.severity}` }, `${T.severities[conflict.severity]}冲突`),
              h('span', { className: 'wl-badge' }, conflict.kind === 'highConcept' ? '灵感 × 高概念' : '灵感 × 灵感'),
              h('span', { className: 'wl-badge' }, conflict.source === 'explicit' ? '显式标记' : conflict.source === 'flag' ? '手动标记' : '关键词触发')),
            h('div', { className: 'wl-conflict-vs' }, a ? a.title : '—', h('span', { className: 'vs' }, 'VS'), b ? b.title : '高概念'),
            h('div', { className: 'wl-conflict-reason' }, conflict.reason)),
          h('div', { className: 'wl-reconcile-layout' },
            h('div', { className: 'wl-plan-tabs' }, bundle.plans.map((p) => {
              const tiers = [conflict.tierA, conflict.tierB].filter(Boolean).map((x) => T.tiers[x] ? T.tiers[x].label : x)
              return h('button', { key: p.strategy, type: 'button', className: cls('wl-plan-tab', planId === p.strategy && 'is-active'), onClick: () => pickPlan(p) },
                h('div', { className: 'wl-plan-tab-top' },
                  h('span', { className: 'wl-plan-label' }, p.label),
                  p.recommended ? h('span', { className: 'wl-chip', style: { '--chip-color': '#3d9a8b', height: 19, fontSize: 10 } }, '推荐') : null,
                  p.risk === 'high' ? h('span', { className: 'wl-chip', style: { '--chip-color': '#d97757', height: 19, fontSize: 10 } }, '改动大') : null),
                h('div', { className: 'wl-plan-meta' }, `修改 ${p.impactCount} 项 · 涉及 ${[...new Set(tiers)].join(' / ') || '—'}`),
                h('div', { className: 'wl-tiny wl-muted', style: { lineHeight: 1.5 } }, excerpt(p.title, 46)))
            })),
            plan ? h('div', { className: 'wl-plan-detail' },
              h('h4', null, plan.title),
              h('p', { className: 'wl-plan-desc' }, plan.summary),
              h('div', { className: 'wl-impact-line' }, h(Icon, { name: 'layers', size: 12 }), `预计修改 ${plan.impactCount} 项；取消勾选可以少改几处。`),
              h('div', { className: 'wl-col', style: { gap: 6 } }, plan.changes.map((c) => h('div', { key: c.id, className: cls('wl-change-row', checked[c.id] && 'is-checked'), role: 'checkbox', 'aria-checked': !!checked[c.id], tabIndex: 0, onClick: () => toggleChange(c.id), onKeyDown: (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); toggleChange(c.id) } } },
                h('span', { className: 'wl-change-check' }, checked[c.id] ? h(Icon, { name: 'check', size: 11 }) : null),
                h('div', { className: 'wl-change-main' },
                  h('div', { className: 'wl-change-title' }, c.title, c.targetLabel ? h('span', { className: 'wl-badge' }, c.targetLabel) : null),
                  h('div', { className: 'wl-change-desc' }, c.description),
                  (c.before || c.after) ? h('div', { className: 'wl-change-diff' }, c.before ? `改前：${c.before}` : null, c.before && c.after ? ' → ' : null, c.after ? `改后：${c.after}` : null) : null)))),
              h('div', { className: 'wl-plan-note' },
                h('div', { className: 'wl-row', style: { justifyContent: 'space-between' } },
                  h('span', { className: 'wl-field-label' }, '补充说明（可选，会写进调和注记与条款）'),
                  h('div', { className: 'wl-row', style: { gap: 5, flexWrap: 'wrap' } },
                    h(Btn, { size: 'xs', variant: 'soft', icon: 'sparkles', onClick: goChat, disabled: aiLoading || applying, title: '多轮对话，聊到满意后再生成落实方案；不会自动覆盖当前内容' }, '和 AI 多轮讨论'),
                    h(Btn, { size: 'xs', variant: 'soft', icon: aiLoading ? 'refresh' : 'sparkles', onClick: askAi, disabled: aiLoading || applying, title: note.trim() ? '会先确认清除当前补充说明' : '生成 220–360 字的圆场说法' }, aiLoading ? 'AI 正在想…' : '让 AI 给个圆场说法'))),
                aiSummaryText ? h('div', { className: 'wl-ai-result-box' }, h('b', null, 'AI 多轮讨论的一句话落实说明'), h('p', null, aiSummaryText)) : null,
                h('textarea', { className: 'wl-textarea wl-textarea-sm', rows: 3, value: note, placeholder: '比如：例外只在退潮的第七夜成立，并且每次只能有一个人记得……（也可以留空）', onChange: (e) => setNote(e.target.value) }),
                aiExtraLore.length ? h('div', { className: 'wl-ai-extra-list' },
                  h(Toggle, { checked: includeExtra, onChange: setIncludeExtra, label: `一并写入 AI 带来的 ${aiExtraLore.length} 条附加设定条款`, hint: '取消勾选则只执行当前方案的勾选项与补充说明，不写这些附加条款。', small: true }),
                  aiExtraLore.map((l, i) => h('div', { key: i, className: 'wl-ai-extra-lore' }, h('div', null, h('span', { className: 'wl-badge' }, l.category || '规则'), h('b', null, l.title || 'AI 补充条款')), h('p', null, excerpt(l.content || '', 180))))) : null,
                promptOpen && promptText ? h('div', { className: 'wl-col' },
                  h('div', { className: 'wl-row' }, h('span', { className: 'wl-small wl-muted' }, '模型暂时不可用；可复制提示词到对话里让助手代写：'), h(CopyBtn, { text: promptText, label: '复制提示词' })),
                  h('textarea', { className: 'wl-textarea wl-gen-prompt', readOnly: true, value: promptText, onFocus: (e) => e.target.select() })) : null),
              promptOpen && !promptText ? h('div', { className: 'wl-row' }, h(Btn, { size: 'xs', variant: 'ghost', onClick: skipAI }, '收起')) : null) : null))
  ), switchDialog)
}

