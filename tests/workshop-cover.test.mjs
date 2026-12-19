
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { WorldLoomCore } from '../src/core.js'

test('workshop cover is project-local, version checked, persistent and non-destructive when detached', async (t) => {
  const systemTemp=fs.realpathSync(os.tmpdir())
  const dir=fs.mkdtempSync(path.join(systemTemp,'world-loom-cover-test-'))
  t.after(() => {
    const resolved=fs.realpathSync(dir)
    if(path.dirname(resolved)!==systemTemp || !path.basename(resolved).startsWith('world-loom-cover-test-')) throw Error('Unexpected temporary test directory')
    fs.rmSync(resolved,{recursive:true,force:true})
  })
  const core=new WorldLoomCore({dataDir:dir})
  const worldId=core.state().activeWorldId
  const update=(assetId,expectedAssetId)=>core.handle('world.cover.set',{worldId,assetId,expectedAssetId})
  const initial=core.state().worlds.find(w=>w.id===worldId).coverAssetId || ''
  const {assetId}=await core.handle('asset.upload',{name:'fixture.png',dataUrl:'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8CAwMCAO+Xnb0AAAAASUVORK5CYII='})
  await assert.rejects(update('../../test',initial),/封面标识无效/)
  await assert.rejects(update('asset-missing',initial),/不存在/)
  const applied=await update(assetId,initial)
  assert.equal(applied.coverAssetId,assetId)
  assert.equal(applied.state.worlds.find(w=>w.id===worldId).coverAssetId,assetId)
  await assert.rejects(update('',initial),/版本冲突/)
  const reopened=new WorldLoomCore({dataDir:dir})
  assert.equal(reopened.state().worlds.find(w=>w.id===worldId).coverAssetId,assetId)
  assert.equal((await update('',assetId)).coverAssetId,'')
  assert(core.resolveAsset(assetId))
  const invalid=core.sanitizeImportedWorld({...core.state().worlds.find(w=>w.id===worldId),coverAssetId:'https://example.org/a.png'})
  assert.equal(invalid.coverAssetId,'')
})
