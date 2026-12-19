import { createDefaultInspiration, createEmptyState, createEmptyWorld, nowIso, surfaceLayer } from './factories.js'

const T = '2026-01-01T00:00:00.000Z'

export function createSampleWorld() {
  const w = createEmptyWorld({ title: '盐潮纪', subtitle: '盐汐港纪事 · 示例世界', isSample: true })
  w.id = 'world-sample-salt-tide'
  w.createdAt = T
  w.updatedAt = T
  w.time = { unit: '年', min: 0, max: 60, now: 22 }
  w.map = { seed: 4721, style: 'isles' }
  w.highConcept = {
    statement: '一座靠吞噬记忆维持灯火的海港城：潮水每晚退去时带走居民的一段过去，整座城靠这些被带走的记忆点亮。',
    normal: '海港靠渔业与贸易运转，夜晚的灯火是寻常的城市基础设施。',
    twist: '每一盏灯里都烧着某个人的一段记忆，城市越亮，居民忘掉的东西越多。',
    theme: '记忆与身份',
    stance: '一座城若以遗忘为续存代价，它守住的究竟是生活，还是生活空出来的壳。',
    advice: '真正的家园不是被完整保存的地方，而是有人愿意替你记住的地方。',
    exceptions: [],
  }
  w.method = {
    purpose: '长篇小说 / 互动叙事',
    what: '一座靠吞噬记忆维持灯火的海港城',
    why: '每盏灯都烧着某个人的过去，日常与诡异并存；读者会想沿着海岸数完九座灯塔。',
    potential: '每一段被遗忘的记忆都能长出一条支线：守灯人、记忆贩子、归潮者，以及被抹去的第九座灯塔。',
    strangenessMethod: '虚构世界',
    weirdness: '每晚退潮后，居民会忘记一件与自己有关的事，而港口灯火随之更亮。',
    whatIf: '如果一座城市必须靠遗忘才能继续存在，会怎样？',
    coreLocation: '盐汐港',
    boundary: '三面环山、一面临回声海；城区沿九座灯塔连成的弧线向内收缩——灯亮到哪里，城就延伸到哪里。',
    landmarks: '潮汐灯塔（第九座已熄）、盐仓码头、回澜街旧钟楼',
    infrastructure: '潮汐水道与九条灯渠：涨潮时海水推动灯渠里的记忆盐晶，退潮时把居民失落的记忆带回灯塔地库。',
    factions: '守灯人（点灯派 / 封灯派）、盐仓码头船帮、雾汐国档案馆、岑岚联邦记忆商队',
    mainConflict: '点灯派要维持灯火，封灯派要熄灭全部灯塔；档案馆想公开每一次遗忘的真相，商队则靠买卖记忆获利。',
    removeTest: '移除沈潮生后，盐汐港的灯火与记忆交易仍然运转，档案馆和记忆商队都能独立长出故事。',
    flora: '盐蒿：潮气重时会发出像人哼唱的调子；灯芯苔：只长在灯塔背光面与地宫石壁，夜里发微光。',
    fauna: '衔灯鸥：以灯芯苔为食，误吞人的记忆时会吐出旧物；潮眼鳗：只生活在回声海深处。',
    language: '盐汐港的问候语是「今夜记得什么？」；守灯人之间用灯语记录不可写下的名字。',
    culture: '',
    act1: '盐汐港原本只是一座普通渔港，第九座灯塔在一场大雾中熄灭，没人记得原因。',
    act2: '潮汐契约被重新发现，八座灯塔靠居民的记忆重新点亮；城市空前繁荣，遗忘却成为日常代价，点灯派与封灯派由此分裂。',
    act3: '沈潮生提出停灯，盐汐港必须决定：继续用遗忘换灯火，还是学会自己记住。',
    beats: [
      '大雾之夜，第九座灯塔熄灭，第一位守灯人发现潮水能带走记忆。',
      '盐汐港靠记忆重新点亮八座灯塔，商队与档案馆随之而来。',
      '「无灯之夜」后灯火恢复，盐汐港成为澜洲最亮的港城。',
      '守灯人扩建九条灯渠，把整座城押在记忆贸易上。',
      '封灯派纵火焚烧灯塔地库，大量记忆条目遗失。',
      '阿蘅从潮眼归来，沈潮生重新记起妹妹的名字。',
      '停灯决议提交议会，九座灯塔同时熄灭或长明。',
    ],
    noExpand: '不扩展到澜洲之外的大陆：盐汐港的故事核心是「记忆与灯火」的交换，一旦离开潮汐契约的范围，故事就会变成普通的航海冒险。',
  }

  w.layers = [
    surfaceLayer(),
    { id: 'layer-under', name: '潮眼之下', kind: 'underground', color: '#6b5bd6', scopeRegionId: null, notes: '盐汐港的地下与潮眼深处。只有退潮后的第七夜，灯塔地宫的铁门才会打开。', builtin: false },
  ]
  w.regions = [
    { id: 'reg-lanzhou', name: '澜洲', kind: 'continent', parentId: null, layerId: 'layer-surface', overlay: false, x: 800, y: 520, rx: 560, ry: 350, color: '#6f8299', notes: '故事发生的已知大陆。', createdAt: T, updatedAt: T },
    { id: 'reg-wuxi', name: '雾汐国', kind: 'country', parentId: 'reg-lanzhou', layerId: 'layer-surface', overlay: false, x: 710, y: 495, rx: 365, ry: 255, color: '#3d9a8b', notes: '以潮汐契约立国的海港国家。', createdAt: T, updatedAt: T },
    { id: 'reg-cenlan', name: '岑岚联邦', kind: 'country', parentId: 'reg-lanzhou', layerId: 'layer-surface', overlay: false, x: 1185, y: 470, rx: 165, ry: 140, color: '#8a6fd1', notes: '内陆商邦，记忆商队的来处。', createdAt: T, updatedAt: T },
    { id: 'reg-yanxi', name: '盐汐港', kind: 'city', parentId: 'reg-wuxi', layerId: 'layer-surface', overlay: false, x: 725, y: 540, rx: 178, ry: 118, color: '#5b83c9', notes: '核心地点：灯亮到哪儿，城就延伸到哪儿。', createdAt: T, updatedAt: T },
    { id: 'reg-dengxin', name: '灯芯区', kind: 'district', parentId: 'reg-yanxi', layerId: 'layer-surface', overlay: false, x: 668, y: 522, rx: 78, ry: 52, color: '#c56d8e', notes: '屋顶铺着盐晶的旧街区。', createdAt: T, updatedAt: T },
    { id: 'reg-huilan', name: '回澜街', kind: 'street', parentId: 'reg-dengxin', layerId: 'layer-surface', overlay: false, x: 645, y: 530, rx: 46, ry: 27, color: '#c56d8e', notes: '旧钟楼与档案馆所在的长街。', createdAt: T, updatedAt: T },
    { id: 'reg-wudeng', name: '无灯巷', kind: 'street', parentId: 'reg-dengxin', layerId: 'layer-surface', overlay: false, x: 715, y: 558, rx: 34, ry: 21, color: '#6f8299', notes: '唯一一条没有路灯的巷子。', createdAt: T, updatedAt: T },
    { id: 'reg-lighthouse', name: '潮汐灯塔', kind: 'landmark', parentId: 'reg-yanxi', layerId: 'layer-surface', overlay: false, x: 862, y: 492, rx: 34, ry: 24, color: '#c2903f', notes: '九座灯塔中仅存的主塔；塔基有通往地宫的铁门。', createdAt: T, updatedAt: T },
    { id: 'reg-dock', name: '盐仓码头', kind: 'landmark', parentId: 'reg-yanxi', layerId: 'layer-surface', overlay: false, x: 748, y: 610, rx: 42, ry: 24, color: '#b96a52', notes: '船帮与记忆黑市的地盘。', createdAt: T, updatedAt: T },
    { id: 'reg-wangchuan', name: '忘川林', kind: 'nature', natureType: 'forest', parentId: 'reg-wuxi', layerId: 'layer-surface', overlay: true, x: 505, y: 420, rx: 125, ry: 82, color: '#6a9b55', notes: '林子记着人们丢下的东西。', createdAt: T, updatedAt: T },
    { id: 'reg-echo-sea', name: '回声海', kind: 'nature', natureType: 'sea', parentId: 'reg-lanzhou', layerId: 'layer-surface', overlay: true, x: 1015, y: 670, rx: 235, ry: 110, color: '#5b83c9', notes: '海中央有潮眼。', createdAt: T, updatedAt: T },
    { id: 'reg-dust-hill', name: '蒙尘丘', kind: 'nature', natureType: 'desert', parentId: 'reg-lanzhou', layerId: 'layer-surface', overlay: true, x: 490, y: 670, rx: 135, ry: 82, color: '#c2903f', notes: '盐粒与雪看起来一模一样的地方。', createdAt: T, updatedAt: T },
    { id: 'reg-undercroft', name: '沉灯地宫', kind: 'floor', parentId: 'reg-lighthouse', layerId: 'layer-under', overlay: false, x: 820, y: 520, rx: 240, ry: 150, color: '#6b5bd6', notes: '潮汐灯塔地下的旧地库，存着九条灯渠的记忆条目与被封存的第九盏灯。', createdAt: T, updatedAt: T },
  ]
  w.routes = [
    {
      id: 'route-1', name: '灯塔地宫入口', fromRegionId: 'reg-lighthouse', toRegionId: 'reg-undercroft', kind: 'tunnel',
      condition: '只有退潮后的第七夜，持灯人才能推开塔基铁门。', notes: '连接地表与「潮眼之下」；涨潮时通道被海水封死。', color: '#7b6bd6', createdAt: T, updatedAt: T,
    },
  ]

  w.characters = [
    { id: 'char-shen', name: '沈潮生', alias: '潮生', title: '守灯人', faction: '守灯人·点灯派', alignment: '中立善良', regionId: 'reg-dengxin', birth: 0, lifeStatus: 'alive', tags: ['守灯人', '记得太多的人'], notes: '每晚替全城记录失忆名录的人。他记得阿蘅，尽管全城都忘了她。', linkedInspirationIds: ['insp-08'], createdAt: T, updatedAt: T },
    { id: 'char-lu', name: '陆晚汐', alias: '晚汐', title: '档案馆抄录员', faction: '雾汐国档案馆', alignment: '守序中立', regionId: 'reg-huilan', birth: 4, lifeStatus: 'alive', tags: ['旧友', '档案员'], notes: '相信所有被删掉的名字都该留下副本。', linkedInspirationIds: [], createdAt: T, updatedAt: T },
    { id: 'char-bai', name: '白砚', alias: '白摆渡', title: '摆渡人', faction: '盐仓码头船帮', alignment: '混乱善良', regionId: 'reg-dock', birth: 6, lifeStatus: 'alive', tags: ['摆渡人', '搭档'], notes: '在盐仓码头摆渡，也替人把记忆偷运出城。', linkedInspirationIds: [], createdAt: T, updatedAt: T },
    { id: 'char-qi', name: '祁雾', alias: '祁老板', title: '记忆贩子', faction: '岑岚联邦商队', alignment: '中立邪恶', regionId: 'reg-cenlan', birth: 5, lifeStatus: 'alive', tags: ['记忆贩子', '外来者'], notes: '收购别人不要的记忆，再卖给出得起价的人。', linkedInspirationIds: ['insp-09', 'insp-13'], createdAt: T, updatedAt: T },
    { id: 'char-heng', name: '阿蘅', alias: '蘅', title: '守灯学徒', faction: '守灯人·点灯派', alignment: '中立善良', regionId: 'reg-dengxin', birth: 8, lifeStatus: 'alive', tags: ['学徒', '沈潮生的妹妹'], notes: '盐潮历二十年冬坠入潮眼，八年后被潮水原样吐回。', linkedInspirationIds: [], createdAt: T, updatedAt: T },
  ]
  w.relations = [
    { id: 'rel-1', from: 'char-shen', to: 'char-lu', kind: 'ally', label: '旧友', notes: '一起在回澜街长大。' },
    { id: 'rel-2', from: 'char-shen', to: 'char-heng', kind: 'family', label: '兄妹', notes: '全城只有沈潮生还记得阿蘅的名字。' },
    { id: 'rel-3', from: 'char-shen', to: 'char-bai', kind: 'ally', label: '搭档', notes: '一个守灯，一个摆渡。' },
    { id: 'rel-4', from: 'char-bai', to: 'char-heng', kind: 'mentor', label: '看潮师父', notes: '教过阿蘅辨认回声海的暗流。' },
    { id: 'rel-5', from: 'char-shen', to: 'char-qi', kind: 'other', label: '旧识', notes: '沈潮生曾向祁雾买回一段记忆，后来后悔了。' },
  ]

  w.lore = [
    {
      id: 'lore-1', title: '潮汐契约', category: '规则', regionId: 'reg-yanxi', layerId: '', mapVisible: false, linkedInspirationIds: ['insp-01', 'insp-02'],
      content: '盐汐港的灯火由被潮水带走的记忆点燃：记忆越重，灯火越亮。每个居民每晚只会失去一件「与自己有关」的事，且不会察觉自己失去了什么。被写进失忆名录的名字，会在第二天清晨被全城遗忘。',
      time: { from: 0, to: null }, reconcileNotes: [], createdAt: T, updatedAt: T,
    },
    {
      id: 'lore-2', title: '守灯人', category: '势力', regionId: 'reg-lighthouse', layerId: '', mapVisible: true, linkedInspirationIds: ['insp-08', 'insp-15', 'insp-16'],
      content: '负责维护灯塔与登记失忆名录的古老行会。内部长期分裂为两派：点灯派相信灯火是城市的命脉，主张继续扩大灯渠；封灯派认为靠遗忘维持的城市不配被称为家乡，主张熄灭九座灯塔。',
      time: { from: 0, to: null }, reconcileNotes: [], createdAt: T, updatedAt: T,
    },
    {
      id: 'lore-3', title: '潮眼', category: '规则', regionId: 'reg-echo-sea', layerId: '', mapVisible: true, linkedInspirationIds: ['insp-04', 'insp-05'],
      content: '回声海中央的漩涡。老水手说它只进不出，但档案馆的残卷记载：每隔若干年，潮眼会把它吞下的一样东西原样吐回岸边，只是那东西上会多出一层盐。',
      time: { from: 0, to: null }, reconcileNotes: [], createdAt: T, updatedAt: T,
    },
    {
      id: 'lore-4', title: '灯芯苔', category: '植物', regionId: 'reg-undercroft', layerId: 'layer-under', mapVisible: true, linkedInspirationIds: ['insp-06', 'insp-14'],
      content: '只长在潮汐灯塔背光面与沉灯地宫石壁上的苔藓，夜里发出微光。衔灯鸥以它为食；误吞人的记忆时，会把旧物连同苔丝一起吐出来。离开地宫石壁三天就会枯死。',
      time: { from: 0, to: null }, reconcileNotes: [], createdAt: T, updatedAt: T,
    },
    {
      id: 'lore-5', title: '潮眼鳗', category: '动物', regionId: 'reg-echo-sea', layerId: '', mapVisible: true, linkedInspirationIds: ['insp-04', 'insp-05'],
      content: '只生活在回声海深处的盲眼鳗鱼，能穿过潮眼而不被吞下。盐汐港人相信它们替潮眼记账：被吞下的东西若到了该归还的时候，会先有一群潮眼鳗游到岸边。',
      time: { from: 0, to: null }, reconcileNotes: [], createdAt: T, updatedAt: T,
    },
  ]

  w.series = [
    {
      id: 'ser-salt', title: '盐潮纪', kind: 'main', povCharacterId: 'char-shen',
      description: '盐汐港的记忆与灯火：从无灯之夜到停灯决议。同一系列里可以切换 POV，章节时间各自独立。',
      color: '#3b6ea5', order: 0, affectsWorld: true,
      timeline: { unit: '年', gap: 1, start: 20, note: '按盐潮历纪年。长跨度按年（20 年→28 年）；同一年内发生的多件事用事件序列（事件 1、2、3…）排序，不把“三天三夜”折算成小数年份。' },
      continuityNotes: [], createdAt: T, updatedAt: T,
    },
  ]
  w.chapters = [
    {
      id: 'chp-night', seriesId: 'ser-salt', order: 0, title: '无灯之夜',
      summary: '潮水停了三天三夜，盐汐港第一次发现：没有遗忘，人会被自己的过去压垮。',
      content: '潮水在退到一半时停住了。\n\n盐潮历二十年冬，盐汐港的灯塔第一次没能等到退潮。记忆盐晶不再被海水带走，而是堵在每个人自己的脑子里。没有潮水替他们遗忘，人们开始被两件、三件、十件旧事同时压住。第一天，回澜街的灯灭了；第二天，灯芯区的屋顶不再反光；第三天，连码头上的咸风都安静下来。\n\n守灯人沈潮生发现，不是灯没有燃料，而是整座城的记忆都无处可去。他让妹妹阿蘅留在灯芯区，自己登上潮汐灯塔检查灯渠。可第三夜，阿蘅还是偷偷跟了上来——她替哥哥值了最后一班岗。\n\n塔顶失火时，沈潮生正在底层记录失忆名录。他听见头顶传来一声很轻的碎裂声，像盐晶落进水里。阿蘅坠入回声海，被潮眼吞没。全城都乱了，白砚指责沈潮生把妹妹带上了塔，沈潮生则怪白砚没有拦住她。\n\n第四天凌晨，潮水复涨。八座灯塔重新亮起，盐汐港恢复了供灯。失忆名录上多出一个被划掉的名字——除了沈潮生，没有人记得阿蘅是谁。',
      povCharacterId: 'char-shen', regionId: 'reg-yanxi', layerId: '',
      linkedInspirationIds: ['insp-03', 'insp-01', 'insp-02', 'insp-06', 'insp-08'],
      characterIds: ['char-shen', 'char-lu', 'char-bai', 'char-heng'],
      time: { label: '盐潮历二十年冬 · 三天三夜', from: 20, to: 20, reliability: 'approx', note: '年表只记「20 年」；三天三夜内的先后顺序由本章事件 1–4 的序列表示，可在舞台「事件」或故事工坊「事件时间线」拖动调整。' },
      worldAt: 20, continuityNotes: [], createdAt: T, updatedAt: T,
    },
    {
      id: 'chp-echo', seriesId: 'ser-salt', order: 1, title: '回声集',
      summary: '八年后，忘川林的潮声带回阿蘅；沈潮生把停灯决议放上守灯人的长桌。',
      content: '八年后，忘川林边缘的盐蒿在夜里一起响了起来，像有人在潮声里哼歌。\n\n陆晚汐带着档案馆的旧租约走进林子时，沈潮生已经在那里了。他循着潮声而来，遇见从岑岚联邦来的记忆贩子祁雾。祁雾手里有一份失忆名录的副本——上面有阿蘅的名字，却没有被划掉。\n\n陆晚汐用一份旧租约换来了祁雾的线索：潮眼会在某一天，把吞下的东西原样吐回岸边。她没告诉沈潮生，自己偷偷在租约背面留了副本。\n\n那年深秋，潮眼把阿蘅吐回了回澜街的浅滩。她身上结着一层盐，不记得自己死过，只记得哥哥答应过要来接她。\n\n沈潮生把一份停灯决议放上守灯人的长桌。议会没有表决，只把决议录进了档案。但盐汐港第一次有人开始问：如果灯不再烧记忆，我们能不能学会自己记住？',
      povCharacterId: 'char-lu', regionId: 'reg-wangchuan', layerId: '',
      linkedInspirationIds: ['insp-04', 'insp-09', 'insp-11', 'insp-12', 'insp-13', 'insp-10'],
      characterIds: ['char-shen', 'char-lu', 'char-qi', 'char-heng'],
      time: { label: '八年后 · 盐潮历二十八年', from: 28, to: 28, reliability: 'approx', note: '年表只记「28 年」；忘川林潮声、交易、归潮与停灯决议的顺序由本章事件 1–4 表示。' },
      worldAt: 28, continuityNotes: [], createdAt: T, updatedAt: T,
    },
  ]

  w.events = [
    {
      id: 'evt-1', seriesId: 'ser-salt', chapterId: 'chp-night', title: '潮水停涨，灯火开始熄灭', at: 20, seq: 0, end: null, regionId: 'reg-yanxi',
      participantIds: ['char-shen', 'char-lu', 'char-bai', 'char-heng'], summary: '潮水在退到一半时停住，盐汐港进入灯火管制。',
      effects: [{ type: 'region', regionId: 'reg-yanxi', control: '灯火管制', note: '无灯之夜开始，街灯逐盏熄灭。' }], createdAt: T, updatedAt: T,
    },
    {
      id: 'evt-2', seriesId: 'ser-salt', chapterId: 'chp-night', title: '阿蘅替兄守塔', at: 20, seq: 1, end: null, regionId: 'reg-lighthouse',
      participantIds: ['char-heng'], summary: '阿蘅独自爬上潮汐灯塔顶层，替沈潮生值夜。',
      effects: [{ type: 'move', characterId: 'char-heng', regionId: 'reg-lighthouse' }, { type: 'tag', characterId: 'char-heng', add: ['代守人'], remove: [] }], createdAt: T, updatedAt: T,
    },
    {
      id: 'evt-3', seriesId: 'ser-salt', chapterId: 'chp-night', title: '沉灯事故：阿蘅坠入潮眼', at: 20, seq: 2, end: null, regionId: 'reg-lighthouse',
      participantIds: ['char-shen', 'char-heng'], summary: '灯塔顶层失火，阿蘅坠入回声海。沈潮生与白砚互相责怪。',
      effects: [
        { type: 'life', characterId: 'char-heng', status: 'dead' },
        { type: 'tag', characterId: 'char-heng', add: ['坠潮者'], remove: ['代守人'] },
        { type: 'relation', from: 'char-shen', to: 'char-bai', kind: 'rival', label: '互相责怪' },
      ], createdAt: T, updatedAt: T,
    },
    {
      id: 'evt-4', seriesId: 'ser-salt', chapterId: 'chp-night', title: '潮水复涨，灯火恢复', at: 20, seq: 3, end: null, regionId: 'reg-yanxi',
      participantIds: ['char-shen', 'char-lu'], summary: '潮水重新退去，盐汐港恢复供灯，全城忘记了阿蘅。',
      effects: [{ type: 'region', regionId: 'reg-yanxi', control: '恢复供灯', note: '八座灯塔重新亮起，失忆名录多出一个被划掉的名字。' }], createdAt: T, updatedAt: T,
    },
    {
      id: 'evt-5', seriesId: 'ser-salt', chapterId: 'chp-echo', title: '忘川林响起会说话的潮声', at: 28, seq: 0, end: null, regionId: 'reg-wangchuan',
      participantIds: ['char-shen', 'char-lu'], summary: '忘川林边缘的盐蒿在夜里一起发出像人哼唱的调子。',
      effects: [], createdAt: T, updatedAt: T,
    },
    {
      id: 'evt-6', seriesId: 'ser-salt', chapterId: 'chp-echo', title: '陆晚汐与祁雾交易旧档案', at: 28, seq: 1, end: null, regionId: 'reg-wangchuan',
      participantIds: ['char-lu', 'char-qi'], summary: '陆晚汐用档案馆的一份旧租约，换来阿蘅名字没有被划掉的线索。',
      effects: [{ type: 'relation', from: 'char-lu', to: 'char-qi', kind: 'other', label: '记忆交易' }], createdAt: T, updatedAt: T,
    },
    {
      id: 'evt-7', seriesId: 'ser-salt', chapterId: 'chp-echo', title: '潮眼把阿蘅还回岸边', at: 28, seq: 2, end: null, regionId: 'reg-echo-sea',
      participantIds: ['char-shen', 'char-heng'], summary: '阿蘅被潮眼吐回回澜街浅滩，身上结着一层盐，不记得自己死过。',
      effects: [
        { type: 'life', characterId: 'char-heng', status: 'alive' },
        { type: 'move', characterId: 'char-heng', regionId: 'reg-huilan' },
        { type: 'tag', characterId: 'char-heng', add: ['归潮者'], remove: ['坠潮者'] },
      ], createdAt: T, updatedAt: T,
    },
    {
      id: 'evt-8', seriesId: 'ser-salt', chapterId: 'chp-echo', title: '沈潮生提出停灯决议', at: 28, seq: 3, end: null, regionId: 'reg-lighthouse',
      participantIds: ['char-shen', 'char-lu', 'char-bai'], summary: '沈潮生把停灯决议放上守灯人的长桌；议会没有表决，只把它录进了档案。',
      effects: [{ type: 'region', regionId: 'reg-lighthouse', control: '停灯决议', note: '议会未表决，仅录入档案。' }], createdAt: T, updatedAt: T,
    },
  ]

  const mk = (id, patch) => {
    const base = createDefaultInspiration()
    return { ...base, id, createdAt: T, updatedAt: T, ...patch, source: { ...base.source, ...(patch.source || {}) }, time: { ...base.time, ...(patch.time || {}) }, camouflage: { ...base.camouflage, ...(patch.camouflage || {}) } }
  }
  w.inspirations = [
    mk('insp-01', {
      title: '退潮后忘记一件事', type: '概念', scope: 'world', status: 'canon', anchor: true, regionId: 'reg-yanxi', time: { from: 0 },
      text: '海水每晚退去时，会从每个人身上带走一件小事：一个名字、一句歌谣，或者母亲的脸。第二天他们照常出海，只是不知道少了什么。',
      tags: ['记忆', '潮汐', '遗忘'], links: [{ targetId: 'insp-02', kind: 'support' }],
    }),
    mk('insp-02', {
      title: '靠记忆点亮的街灯', type: '概念', scope: 'world', status: 'canon', anchor: true, regionId: 'reg-huilan', time: { from: 0 },
      text: '盐汐港的街灯不烧鲸油，也不烧煤气。它们烧的是被潮水带走、又被捞回来的记忆。有人失忆，灯就会亮。',
      tags: ['记忆', '灯火'], links: [{ targetId: 'insp-03', kind: 'support' }],
    }),
    mk('insp-03', {
      title: '无灯之夜：潮水不再退去', type: '事件', scope: 'story', status: 'canon', anchor: true, regionId: 'reg-yanxi', time: { from: 20.0, to: 20.03 },
      text: '某一年冬天，潮水停了三天三夜。灯一盏接一盏地灭，人们第一次发现，没有潮水带走记忆，整座城就会被人自己的过去压垮。',
      tags: ['无灯之夜', '停潮'], links: [{ targetId: 'insp-06', kind: 'support' }],
    }),
    mk('insp-04', {
      title: '潮眼会归还吞下的东西', type: '概念', scope: 'world', status: 'inbox', regionId: 'reg-echo-sea', time: { from: 28.3 },
      text: '回声海中央的潮眼并非只进不出。隔了足够长的年月，它会把它吞下的人原样吐回岸边，只是那人身上会多出一层盐。',
      tags: ['潮眼', '归还', '盐'], links: [{ targetId: 'insp-05', kind: 'conflict' }],
    }),
    mk('insp-05', {
      title: '潮眼只进不出', type: '概念', scope: 'world', status: 'inbox', regionId: 'reg-echo-sea',
      text: '老水手都说潮眼是海的胃，没有回头路。掉进去的人、船、甚至名字，都永远留在下面。',
      tags: ['潮眼', '老水手'],
    }),
    mk('insp-06', {
      title: '盐汐港的九座灯塔', type: '地点', scope: 'world', status: 'inbox', regionId: 'reg-lighthouse',
      text: '盐汐港沿海岸线排开九座灯塔，每一座都对应一段被城市集体遗忘的历史。第九座灯塔早已熄灭，没人记得它为什么被建起来。',
      tags: ['灯塔', '第九座灯塔'],
    }),
    mk('insp-07', {
      title: '灯芯区：白昼沉睡的街区', type: '地点', scope: 'world', status: 'canon', regionId: 'reg-dengxin', time: { from: 0 },
      text: '灯芯区的居民白天几乎不出门。他们的屋顶铺着薄薄的盐晶，入夜后会把灯光折回街道，像一片倒悬的星空。',
      tags: ['灯芯区', '盐晶'], links: [{ targetId: 'insp-02', kind: 'support' }],
    }),
    mk('insp-08', {
      title: '守灯人：替全城记住的人', type: '人物', scope: 'world', status: 'canon', regionId: 'reg-lighthouse', time: { from: 0 },
      text: '守灯人不点自己的灯。他们负责在每天退潮后，把居民丢下的记忆写成条目，锁进灯塔最底层的铁柜。久而久之，守灯人成了全城最富有也最孤独的人。',
      tags: ['守灯人', '失忆名录'], links: [{ targetId: 'insp-01', kind: 'support' }],
    }),
    mk('insp-09', {
      title: '岑岚来的记忆贩子', type: '人物', scope: 'auto', status: 'inbox', regionId: 'reg-dock', time: { from: 28.0 },
      text: '一个总在码头打听旧事的异乡人。他收购别人不要的记忆，再卖给出得起价的人——比如一位想再听一次亡妻声音的船长。',
      tags: ['记忆贩子', '商队'], source: { kind: 'original', ref: '' },
    }),
    mk('insp-10', {
      title: '会唱歌的盐蒿', type: '氛围', scope: 'world', status: 'inbox', regionId: 'reg-wangchuan',
      text: '忘川林边缘长着一种灰白色盐蒿，潮气重时，叶片相互摩擦会发出像人哼唱的调子。采盐人相信，那是林子记着的东西在打拍子。',
      tags: ['盐蒿', '忘川林'],
    }),
    mk('insp-11', {
      title: '雨夜里的纸船', type: '情节', scope: 'auto', status: 'inbox', regionId: 'reg-huilan', time: { from: 28.0, to: 28.5 },
      text: '一个孩子在暴雨夜把写满名字的纸船放进回澜街的积水里，纸船没有顺流而下，而是逆着水往灯塔方向漂。',
      tags: ['纸船', '名字'],
    }),
    mk('insp-12', {
      title: '灯塔停灯的决议', type: '事件', scope: 'auto', status: 'inbox', regionId: 'reg-lighthouse', time: { from: 28.5 },
      text: '沈潮生在盐潮历二十八年提出：盐汐港应当逐步停灯，让人们重新学会自己记住。议会没有表决，只把决议录进了档案。',
      tags: ['停灯', '议会'], links: [{ targetId: 'insp-08', kind: 'support' }],
    }),
    mk('insp-13', {
      title: '想留住女儿声音的母亲', type: '人物', scope: 'auto', status: 'inbox', regionId: 'reg-huilan', time: { from: 28.0 },
      text: '她把女儿留下的最后一支摇篮曲卖给记忆贩子，换来的钱只够买回半段旋律。她说，至少副歌还在。',
      tags: ['母亲', '摇篮曲'], links: [{ targetId: 'insp-09', kind: 'support' }],
    }),
    mk('insp-14', {
      title: '白盐与雪', type: '氛围', scope: 'world', status: 'inbox', regionId: 'reg-dust-hill', time: { from: 0 },
      text: '在蒙尘丘，盐粒和雪看起来一模一样。只有舔一下才知道：雪是淡的，盐会把一段往事突然拉回舌尖。',
      tags: ['蒙尘丘', '盐', '雪'],
    }),
    mk('insp-15', {
      title: '封灯派', type: '组织', scope: 'world', status: 'inbox', regionId: 'reg-lighthouse', time: { from: 0 },
      text: '守灯人中的激进派，主张让九座灯塔全部熄灭。他们认为，一座靠遗忘维持的城市不配被称为家乡。',
      tags: ['封灯派', '守灯人'], links: [{ targetId: 'insp-16', kind: 'conflict' }],
    }),
    mk('insp-16', {
      title: '点灯派', type: '组织', scope: 'world', status: 'inbox', regionId: 'reg-lighthouse', time: { from: 0 },
      text: '守灯人中的主流派系，坚信只要还有灯亮着，盐汐港就没有真正沉没。他们拒绝讨论停灯，甚至不愿记录反对者的名字。',
      tags: ['点灯派', '守灯人'],
    }),
    mk('insp-17', {
      title: '不会遗忘的灯塔', type: '概念', scope: 'world', status: 'inbox', regionId: 'reg-lighthouse', alignment: 'violate',
      text: '也许灯塔根本不需要燃料。它只是记得。它把每一个经过的人都完整地留下来，从不索取，也不遗忘。',
      tags: ['灯塔', '不遗忘'],
    }),
  ]

  w.resolutions = []
  w.ignored = []
  w.styleRefs = []
  return w
}

export function createInitialState() {
  const state = createEmptyState()
  const sample = createSampleWorld()
  state.worlds = [sample]
  state.activeWorldId = sample.id
  state.meta.updatedAt = nowIso()
  return state
}
