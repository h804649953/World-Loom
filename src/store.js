import fs from 'node:fs'
import path from 'node:path'
import { randomUUID } from 'node:crypto'
import { SCHEMA_VERSION } from './constants.js'
import { nowIso, uid } from './factories.js'
import { migrateState } from './migrate.js'
import { createInitialState } from './sample.js'

const MAX_UNDO = 60
const MAX_SAVES = 60

function refreshRestoredRevisions(next, prior) {
  const worlds = new Map(prior.worlds.map((world) => [world.id, world]))
  const newer = (...times) => new Date(Math.max(Date.now(), ...times.map((time) => (Date.parse(time) || 0) + 1))).toISOString()
  for (const world of next.worlds) {
    const before = worlds.get(world.id)
    world.updatedAt = newer(world.updatedAt, before?.updatedAt)
    const chapters = new Map((before?.chapters || []).map((chapter) => [chapter.id, chapter]))
    for (const chapter of world.chapters || []) {
      const previous = chapters.get(chapter.id)
      if (!previous || previous.updatedAt !== chapter.updatedAt) chapter.updatedAt = newer(chapter.updatedAt, previous?.updatedAt)
    }
    if (world.stageScene && world.stageScene.revision !== before?.stageScene?.revision) world.stageScene.revision = randomUUID()
  }
  return next
}

export class WorldStore {
  constructor(dataDir) {
    this.dataDir = dataDir
    this.file = path.join(dataDir, 'worlds.json')
    this.historyFile = path.join(dataDir, 'history.json')
    this.assetDir = path.join(dataDir, 'assets')

    this.lockFile = path.join(dataDir, '.world-loom-write.lock')
    fs.mkdirSync(this.assetDir, { recursive: true })
    // Never rewrite existing files simply because a second window opens.
    this.withWriteLock(() => {
      this.state = this.load()
      this.undoStack = []
      this.redoStack = []
      this.saves = []
      this.loadHistory()
      if (!this.writeBlockReason) {
        if (!fs.existsSync(this.file) || this.migratedFrom) this.persist()
        if (!fs.existsSync(this.historyFile)) this.persistHistory()
      }
      this.diskRevision = this.readDiskRevision()
    })
  }

  withWriteLock(action) {
    let fd
    try { fd = fs.openSync(this.lockFile, 'wx') }
    catch (error) {
      if (error.code === 'EEXIST') throw new Error('存档写入锁仍在：请等待正在保存的窗口，或退出全部织境窗口后确认是否为遗留锁。')
      throw error
    }
    try { return action() }
    finally { fs.closeSync(fd); fs.unlinkSync(this.lockFile) }
  }

  readDiskRevision() {
    return [this.file, this.historyFile].map((f) => {
      try {
        const info = fs.statSync(f, { bigint: true })
        return [info.ino, info.size, info.mtimeNs, info.ctimeNs].join(':')
      } catch (error) {
        if (error.code === 'ENOENT') return 'missing'
        throw error
      }
    }).join('|')
  }

  load() {
    try {
      if (!fs.existsSync(this.file)) return createInitialState()
      const raw = fs.readFileSync(this.file, 'utf8')
      const data = JSON.parse(raw)
      if (!data || !Array.isArray(data.worlds)) throw new Error('invalid shape')
      if (!data.meta) data.meta = { app: 'world-loom', createdAt: nowIso(), updatedAt: nowIso() }
      const oldVersion = Number(data.schemaVersion) || 1
      if (oldVersion > SCHEMA_VERSION || data.worlds.some((w) => Number(w.schemaVersion) > SCHEMA_VERSION)) throw new Error('newer schema')
      if (oldVersion < SCHEMA_VERSION || data.worlds.some((w) => w.schemaVersion !== SCHEMA_VERSION || Array.isArray(w.stories))) {
        fs.copyFileSync(this.file, `${this.file}.v${oldVersion}-backup-${randomUUID()}`, fs.constants.COPYFILE_EXCL)
        this.migratedFrom = true
      }
      const migrated = migrateState(data)
      if (migrated && migrated !== data) this.migratedFrom = true
      const out = migrated || data
      if (!out.activeWorldId || !out.worlds.some((w) => w.id === out.activeWorldId)) out.activeWorldId = out.worlds[0]?.id || null
      out.schemaVersion = SCHEMA_VERSION
      return out

    } catch (err) {
      this.writeBlockReason = '作品文件无法读取；原件未改动。请先备份并恢复有效作品，再重新打开织境。'
      return { schemaVersion: SCHEMA_VERSION, meta: {}, worlds: [], activeWorldId: null }
    }
  }

  loadHistory() {
    try {
      if (!fs.existsSync(this.historyFile)) return
      const data = JSON.parse(fs.readFileSync(this.historyFile, 'utf8'))
      const validState = (value) => value && Array.isArray(value.worlds)
      if (!data || data.schemaVersion !== SCHEMA_VERSION ||
        !Array.isArray(data.undoStack) || !data.undoStack.every((entry) => entry && validState(entry.state)) ||
        !Array.isArray(data.redoStack) || !data.redoStack.every((entry) => entry && validState(entry.state)) ||
        !Array.isArray(data.saves) || !data.saves.every((entry) => entry && entry.snapshot && entry.worldId)) {
        throw new Error('invalid history shape')
      }
      this.undoStack = data.undoStack.slice(-MAX_UNDO)
      this.redoStack = data.redoStack.slice(-MAX_UNDO)
      this.saves = data.saves.slice(0, MAX_SAVES)
    } catch {
      this.writeBlockReason ||= '历史文件损坏或版本不兼容；原件未改动。请先备份并恢复有效历史，再重新打开织境。'
    }
  }

  persist() {
    fs.mkdirSync(this.dataDir, { recursive: true })
    this.state.meta = { ...(this.state.meta || {}), updatedAt: nowIso() }
    this.state.schemaVersion = SCHEMA_VERSION
    const tmp = `${this.file}.tmp-${process.pid}-${randomUUID()}`
    fs.writeFileSync(tmp, JSON.stringify(this.state, null, 2), 'utf8')
    fs.renameSync(tmp, this.file);this.stateWritten=true
  }

  persistHistory() {
    fs.mkdirSync(this.dataDir, { recursive: true })
    const data = { schemaVersion: SCHEMA_VERSION, updatedAt: nowIso(), undoStack: this.undoStack, redoStack: this.redoStack, saves: this.saves }
    const tmp = `${this.historyFile}.tmp-${process.pid}-${randomUUID()}`
    fs.writeFileSync(tmp, JSON.stringify(data), 'utf8')
    fs.renameSync(tmp, this.historyFile)
  }

  snapshot() {
    return structuredClone(this.state)
  }

  historyMeta() {
    const u = this.undoStack[this.undoStack.length - 1]
    const r = this.redoStack[this.redoStack.length - 1]
    return {
      canUndo: this.undoStack.length > 0, canRedo: this.redoStack.length > 0,
      undoLabel: u ? u.label : '', redoLabel: r ? r.label : '',
      undoCount: this.undoStack.length, redoCount: this.redoStack.length,
      saveCount: this.saves.length, undoLimit: MAX_UNDO, writeBlocked: this.writeBlockReason || null,
    }
  }


  atomic(action) {
    if (this.writeBlockReason) throw new Error(this.writeBlockReason)
    return this.withWriteLock(() => {
      if (this.readDiskRevision() !== this.diskRevision) throw new Error('版本冲突：另一个织境进程已更新本地存档。请先保留当前输入，再重开对话或应用同步。')
      const state = structuredClone(this.state)
      const undo = this.undoStack.slice()
      const redo = this.redoStack.slice()
      const saves = this.saves.slice()
      this.stateWritten = false
      try {
        const result = action()
        this.diskRevision = this.readDiskRevision()
        return result
      } catch (error) {
        this.state = state
        this.undoStack = undo
        this.redoStack = redo
        this.saves = saves
        if (this.stateWritten) {
          try {
            this.persist()
            this.diskRevision = this.readDiskRevision()
          } catch {
            this.writeBlockReason = '写入和回滚均失败。请保留编辑内容，不再保存，并检查磁盘与备份。'
            throw new Error(this.writeBlockReason)
          }
        }
        throw error
      } finally {
        this.stateWritten = false
      }
    })
  }
  mutate(...args){return this.atomic(()=>this.change(...args))}
  change(fn, { label = '修改' } = {}) {
    const before = structuredClone(this.state)
    const draft = structuredClone(this.state)
    const result = fn(draft)
    draft.meta = { ...(draft.meta || {}), updatedAt: nowIso() }
    this.state = draft
    this.persist()
    this.undoStack.push({ id: uid('undo'), at: nowIso(), label: String(label || '修改'), state: before })
    if (this.undoStack.length > MAX_UNDO) this.undoStack.splice(0, this.undoStack.length - MAX_UNDO)
    this.redoStack = []
    this.persistHistory()
    return result && typeof result === 'object' ? result : {}
  }

  undo(){return this.atomic(()=>this.doUndo())}
  doUndo() {
    if (!this.undoStack.length) throw new Error('没有可以撤回的步骤。')
    const entry = this.undoStack.pop()
    this.redoStack.push({ id: uid('redo'), at: nowIso(), label: entry.label, state: structuredClone(this.state) })
    if (this.redoStack.length > MAX_UNDO) this.redoStack.splice(0, this.redoStack.length - MAX_UNDO)
    this.state = refreshRestoredRevisions(structuredClone(entry.state), this.state)
    this.persist()
    this.persistHistory()
    return { label: entry.label, state: this.snapshot(), history: this.historyMeta() }
  }

  redo(){return this.atomic(()=>this.doRedo())}
  doRedo() {
    if (!this.redoStack.length) throw new Error('没有可以重做的步骤。')
    const entry = this.redoStack.pop()
    this.undoStack.push({ id: uid('undo'), at: nowIso(), label: entry.label, state: structuredClone(this.state) })
    if (this.undoStack.length > MAX_UNDO) this.undoStack.splice(0, this.undoStack.length - MAX_UNDO)
    this.state = refreshRestoredRevisions(structuredClone(entry.state), this.state)
    this.persist()
    this.persistHistory()
    return { label: entry.label, state: this.snapshot(), history: this.historyMeta() }
  }

  saveMeta(s) {
    return { id: s.id, worldId: s.worldId, worldTitle: s.worldTitle, name: s.name, note: s.note, createdAt: s.createdAt }
  }

  listSaves(worldId) {
    return this.saves.filter((s) => !worldId || s.worldId === worldId).map((s) => this.saveMeta(s))
  }

  createSave(opts) { return this.atomic(() => this._createSave(opts)) }
  _createSave({ worldId, name, note = '' } = {}) {
    const world = this.state.worlds.find((w) => w.id === worldId)
    if (!world) throw new Error('找不到要存档的世界。')
    const fallback = `手动存档 · ${new Date().toLocaleString('zh-CN', { hour12: false })}`
    const entry = {
      id: uid('save'), worldId: world.id, worldTitle: world.title || '未命名世界',
      name: String(name || '').trim() || fallback, note: String(note || '').trim(),
      createdAt: nowIso(), snapshot: structuredClone(world),
    }
    this.saves.unshift(entry)
    if (this.saves.length > MAX_SAVES) this.saves.length = MAX_SAVES
    this.persistHistory()
    return { save: this.saveMeta(entry), history: this.historyMeta() }
  }

  restoreSave(opts) { return this.atomic(() => this._restoreSave(opts)) }
  _restoreSave({ saveId } = {}) {
    const entry = this.saves.find((s) => s.id === saveId)
    if (!entry) throw new Error('找不到这个本地存档。')
    const before = structuredClone(this.state)
    const draft = structuredClone(this.state)
    const restored = structuredClone(entry.snapshot)
    restored.id = entry.worldId
    restored.updatedAt = nowIso()
    const idx = draft.worlds.findIndex((w) => w.id === entry.worldId)
    if (idx >= 0) draft.worlds[idx] = restored
    else draft.worlds.push(restored)
    draft.activeWorldId = entry.worldId
    draft.meta = { ...(draft.meta || {}), updatedAt: nowIso() }
    this.undoStack.push({ id: uid('undo'), at: nowIso(), label: `回档到存档「${entry.name}」`, state: before })
    if (this.undoStack.length > MAX_UNDO) this.undoStack.splice(0, this.undoStack.length - MAX_UNDO)
    this.redoStack = []
    this.state = refreshRestoredRevisions(draft, this.state)
    this.persist()
    this.persistHistory()
    return { worldId: entry.worldId, name: entry.name, label: `回档到存档「${entry.name}」`, state: this.snapshot(), history: this.historyMeta() }
  }

  deleteSave(opts) { return this.atomic(() => this._deleteSave(opts)) }
  _deleteSave({ saveId } = {}) {
    const entry = this.saves.find((s) => s.id === saveId)
    if (!entry) throw new Error('找不到这个本地存档。')
    this.saves = this.saves.filter((s) => s.id !== saveId)
    this.persistHistory()
    return { deleted: saveId, history: this.historyMeta() }
  }
}
