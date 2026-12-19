import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const srcDir = path.join(root, 'client-src')
// V6 uses native layered Stage. Keep the retired scene sources out of the runtime bundle.
const retiredScene = new Set(['06a-terrain-placement.js','06b-scenes.js'])
const files = fs.readdirSync(srcDir).filter((f) => f.endsWith('.js') && !retiredScene.has(f)).sort()
const parts = files.map((f) => `/* ---- ${f} ---- */\n${fs.readFileSync(path.join(srcDir, f), 'utf8')}`)
const banner = `/* 织境 World Loom — browser half. Built from client-src/*.js by scripts/build-client.mjs. Do not edit client.js directly. */
window.__ModuleLoader__.load({
  id: '@local/world-loom',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const { useState, useEffect, useRef, useMemo, useCallback } = React;
`
// Inline the MIT-licensed pixel icon set (assets/icons) so the browser bundle is offline and self-contained.
const iconDir = path.join(root, 'assets', 'icons')
let iconCode = ''
if (fs.existsSync(path.join(iconDir, 'manifest.json'))) {
  const manifest = JSON.parse(fs.readFileSync(path.join(iconDir, 'manifest.json'), 'utf8'))
  const rules = fs.existsSync(path.join(iconDir, 'auto-rules.json')) ? JSON.parse(fs.readFileSync(path.join(iconDir, 'auto-rules.json'), 'utf8')) : null
  const metas = []
  const svgs = {}
  for (const item of manifest.icons || []) {
    const file = path.join(iconDir, item.file || `${item.id}.svg`)
    if (!fs.existsSync(file)) continue
    const svg = fs.readFileSync(file, 'utf8')
    metas.push({ id: item.id, name: item.name || item.id, keywords: item.keywords || [], groups: item.groups || [], accent: item.accent || '#8a95a8' })
    svgs[item.id] = svg
  }
  iconCode = `\n    const WL_ICON_META = ${JSON.stringify(metas)};\n    const WL_ICON_SVGS = ${JSON.stringify(svgs)};\n    const WL_ICON_RULES = ${JSON.stringify(rules)};\n`
}
const footer = `
  },
});
`
const out = banner + iconCode + parts.join('\n') + footer
fs.writeFileSync(path.join(root, 'client.js'), out, 'utf8')
console.log(`Built client.js (${out.length} bytes) from ${files.length} source files: ${files.join(', ')}`)
