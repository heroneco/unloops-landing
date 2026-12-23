import assert from 'node:assert/strict'
import test from 'node:test'
import fs from 'node:fs/promises'
import path from 'node:path'
import { createHash } from 'node:crypto'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../public/unloops-preview/', import.meta.url))

test('real app artifact includes every hashed client asset and no backend or service worker', async () => {
  const metadata = JSON.parse(await fs.readFile(path.join(root, 'build-info.json'), 'utf8'))
  assert.equal(metadata.sourceCommit, 'cb77843d2fb64083483c0a62d640a0349036306e')
  assert.equal(metadata.mode, 'isolated-landing-preview')
  assert.equal(metadata.backendIncluded, false)
  assert.equal(metadata.sourceStylesUnchanged, true)
  assert(metadata.files.length > 20)
  for (const asset of ['images/acorn.svg', 'official-logo-short-light.svg']) {
    assert(metadata.files.some(file => file.path === asset), asset)
  }
  const forbidden = /(^|\/)(sw\.js|manifest\.webmanifest|server|\.env[^/]*)(\/|$)/
  await Promise.all(metadata.files.map(async file => {
    const target = path.resolve(root, file.path)
    const relative = path.relative(root, target)
    assert(relative && !relative.startsWith('..') && !path.isAbsolute(relative))
    assert(!forbidden.test(file.path), file.path)
    const bytes = await fs.readFile(target)
    assert.equal(bytes.length, file.bytes, file.path)
    assert.equal(createHash('sha256').update(bytes).digest('hex'), file.sha256, file.path)
  }))
  const html = await fs.readFile(path.join(root, 'index.html'), 'utf8')
  assert(html.includes('const previewBuild = true'))
  assert(html.includes("connect-src 'none'"))
  assert(html.includes("worker-src 'none'"))
  assert(!html.includes('rel="manifest"'))
  assert(!/(?:src|href)="\/(?:assets|images|icons)\//.test(html))
  const firstScript = html.indexOf('<script')
  const bootstrap = html.indexOf('const previewBuild = true')
  const secondScript = html.indexOf('<script', firstScript + 7)
  assert(firstScript < bootstrap && bootstrap < secondScript, 'Isolation runs before app hydration')
})

test('embedded habit artwork keeps its relative icon keys', async () => {
  const metadata = JSON.parse(await fs.readFile(path.join(root, 'build-info.json'), 'utf8'))
  const chunks = metadata.files.filter(file => file.path.endsWith('.js'))
  const scripts = await Promise.all(chunks.map(file => fs.readFile(path.join(root, file.path), 'utf8')))
  const artwork = scripts.find(script => script.includes('../../assets/habits/icons/'))
  assert.ok(artwork, 'Missing bundled habit icons')
  assert.ok(!artwork.includes('unloops-preview/icons/${'), 'Internal icon keys must match the bundled artwork')
})
