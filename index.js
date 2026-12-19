import os from 'node:os'
import path from 'node:path'
import { WorldLoomCore } from './src/core.js'
import { createApiHandler, createAssetHandler } from './src/routes.js'
import { registerWorldLoomTools } from './src/tools.js'

/**
 * Host half of 织境 World Loom.
 * Owns the local JSON store, the deterministic analysis/state engine, the
 * browser API routes, and two agent tools. No model calls happen on the
 * analysis, state-machine, search, or persistence paths.
 */
export function apply(ctx, config = {}) {
  const dataDir = config?.dataDir
    ? path.resolve(String(config.dataDir))
    : path.join(process.env.DSH_HOME || path.join(os.homedir(), '.dsh'), 'world-loom')

  const core = new WorldLoomCore({
    dataDir,
    getLlm: () => ctx.get('llm') || null,
    getDefaultModel: () => {
      try { return ctx.get('agentDefaultModel')?.currentSelection?.() || null } catch { return null }
    },
  })

  ctx.inject(['tools'], (scoped) => {
    scoped.effect(() => registerWorldLoomTools(scoped, core), 'world-loom: tools')
  })

  ctx.inject(['webServer'], (scoped) => {
    scoped.effect(() => scoped.webServer.register({
      kind: 'prefix', path: '/world-loom/api', handler: createApiHandler(core),
    }), 'world-loom: browser API')
    scoped.effect(() => scoped.webServer.register({
      kind: 'prefix', path: '/world-loom/asset', handler: createAssetHandler(core),
    }), 'world-loom: image assets')
  })
}
