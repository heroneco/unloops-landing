import fs from 'node:fs/promises'
import path from 'node:path'
import { spawn } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { createHash } from 'node:crypto'

const workspace = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const app = path.resolve(process.argv[2] || path.join(workspace, '.astro/unloops-embed-source'))
const output = path.join(app, '.output/public')
const destination = path.join(workspace, 'public/unloops-preview')
const base = '/unloops-preview'
const sourceCommit = 'cb77843d2fb64083483c0a62d640a0349036306e'
const csp = "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'none'; worker-src 'none'; frame-src 'none'; object-src 'none'; form-action 'none'; base-uri 'self'"

function withinWorkspace(value) {
  const relative = path.relative(workspace, value)
  if (!relative || relative.startsWith('..') || path.isAbsolute(relative)) throw new Error(`Unsafe preview path: ${value}`)
}
withinWorkspace(app)
withinWorkspace(destination)
await fs.mkdir(path.join(workspace, '.astro'), { recursive: true })
const staging = await fs.mkdtemp(path.join(workspace, '.astro/unloops-preview-package-'))
withinWorkspace(staging)

// Only the existing app's SSR entry is used to render the initial document.
// No server bundle, backend route, environment file, or service worker is published.
const server = spawn(process.execPath, ['.output/server/index.mjs'], {
  cwd: app,
  env: {
    ...process.env,
    HOST: '127.0.0.1',
    NITRO_HOST: '127.0.0.1',
    PORT: '0',
    NITRO_PORT: '0',
    NITRO_SSL_CERT: '',
    NITRO_SSL_KEY: '',
    TEST: '',
  },
  windowsHide: true,
  stdio: ['ignore', 'pipe', 'pipe'],
})
let serverLog = ''
let serverError
server.on('error', error => serverError = error)
server.stdout.on('data', data => serverLog += data)
server.stderr.on('data', data => serverLog += data)

function waitForServerStart() {
  return new Promise((resolve, reject) => {
    let startupOutput = ''
    const finish = (error, origin) => {
      clearTimeout(deadline)
      server.stdout.off('data', onOutput)
      server.off('error', onError)
      server.off('exit', onExit)
      if (error) reject(error)
      else resolve(origin)
    }
    const onError = error => finish(new Error(`App SSR process could not start: ${error.message}`))
    const onExit = (code, signal) => finish(new Error(`App SSR process exited before listening (${signal || code}): ${serverLog.slice(-1200)}`))
    const onOutput = data => {
      startupOutput = (startupOutput + data).slice(-6000)
      const match = startupOutput.match(/Listening on:\s+(http:\/\/127\.0\.0\.1:(\d+)\/)/)
      if (!match) return
      const port = Number(match[2])
      if (!Number.isInteger(port) || port < 1 || port > 65535) return
      finish(null, new URL(match[1]).origin)
    }
    const deadline = setTimeout(() => finish(new Error(`App SSR process did not announce its listening address: ${serverLog.slice(-1200)}`)), 15000)
    server.stdout.on('data', onOutput)
    server.once('error', onError)
    server.once('exit', onExit)
  })
}

let html
let oldFiles = []
try {
  // Port zero lets this child bind its own ephemeral socket. Do not fetch until
  // this exact process has announced the address of its listening server.
  const serverOrigin = await waitForServerStart()
  for (let attempt = 0; attempt < 75; attempt++) {
    if (serverError || server.exitCode !== null || server.signalCode !== null) break
    try {
      const response = await fetch(`${serverOrigin}/habits?type=bad`, { signal: AbortSignal.timeout(1500) })
      if (!response.ok) throw new Error(`SSR returned ${response.status}`)
      html = await response.text()
      if (serverError || server.exitCode !== null || server.signalCode !== null) throw new Error('App SSR process stopped during rendering')
      break
    } catch {
      await new Promise(resolve => setTimeout(resolve, 200))
    }
  }
  if (!html || serverError || server.exitCode !== null || server.signalCode !== null) throw new Error(`App SSR entry did not become ready: ${serverError?.message || serverLog.slice(-1200)}`)
} finally {
  server.kill()
}
if (!html.includes('const previewBuild = true')) throw new Error('Refusing to package a normal app build without preview isolation')

const entries = await fs.readdir(output, { withFileTypes: true })
const excluded = new Set(['sw.js', 'manifest.webmanifest', 'offline.html', 'pwa-recover.html'])
const staticDirectories = entries.filter(entry => entry.isDirectory()).map(entry => entry.name)
const staticFiles = entries.filter(entry => entry.isFile() && !excluded.has(entry.name)).map(entry => entry.name)
function namespaceAssets(text) {
  for (const delimiter of ['"', "'", '`', '(']) {
    for (const directory of staticDirectories) text = text.replaceAll(`${delimiter}/${directory}/`, `${delimiter}${base}/${directory}/`)
    // Only Vite preload paths need a prefix without a leading slash.
    // Relative strings such as icons/<id> are keys in the app's artwork map.
    text = text.replaceAll(`${delimiter}assets/`, `${delimiter}${base.slice(1)}/assets/`)
    for (const file of staticFiles) text = text.replaceAll(`${delimiter}/${file}`, `${delimiter}${base}/${file}`)
  }
  return text
}

const files = []
async function copy(directory, prefix = '') {
  for (const entry of await fs.readdir(directory, { withFileTypes: true })) {
    const relative = path.posix.join(prefix, entry.name)
    if (!prefix && excluded.has(entry.name)) continue
    const target = path.join(staging, relative)
    if (entry.isDirectory()) {
      await fs.mkdir(target, { recursive: true })
      await copy(path.join(directory, entry.name), relative)
    } else if (entry.isFile()) {
      let bytes = await fs.readFile(path.join(directory, entry.name))
      if (/\.(js|mjs|css|svg|html|json)$/.test(entry.name)) bytes = Buffer.from(namespaceAssets(bytes.toString('utf8')))
      await fs.writeFile(target, bytes)
      files.push({ path: relative, bytes: bytes.length, sha256: createHash('sha256').update(bytes).digest('hex') })
    }
  }
}
await copy(output)
html = namespaceAssets(html)
  .replace(/<link[^>]*rel="manifest"[^>]*>/g, '')
  .replace('<head>', `<head><meta http-equiv="Content-Security-Policy" content="${csp}"/><meta name="robots" content="noindex,nofollow"/>`)
await fs.writeFile(path.join(staging, 'index.html'), html)
files.push({ path: 'index.html', bytes: Buffer.byteLength(html), sha256: createHash('sha256').update(html).digest('hex') })
await fs.writeFile(path.join(staging, 'build-info.json'), JSON.stringify({
  format: 1,
  sourceRepository: 'https://github.com/heroneco/unloop',
  sourceCommit,
  mode: 'isolated-landing-preview',
  sourceStylesUnchanged: true,
  backendIncluded: false,
  files,
}, null, 2) + '\n')

try {
  const existing = await fs.lstat(destination)
  if (!existing.isDirectory() || existing.isSymbolicLink()) throw new Error('Preview destination must be an ordinary generated directory')
  const metadata = JSON.parse(await fs.readFile(path.join(destination, 'build-info.json'), 'utf8'))
  if (metadata.mode !== 'isolated-landing-preview') throw new Error('Refusing to replace an unrelated public directory')
  withinWorkspace(await fs.realpath(destination))
  oldFiles = metadata.files
} catch (error) {
  if (error.code !== 'ENOENT') throw error
}
await fs.mkdir(destination, { recursive: true })
// Copy the new hashed assets first and the entry document last. On Windows,
// a running preview server may hold a directory handle that prevents rename.
for (const file of files.filter(file => file.path !== 'index.html')) {
  const target = path.resolve(destination, file.path)
  withinWorkspace(target)
  if (path.relative(destination, target).startsWith('..')) throw new Error('Invalid generated asset path')
  await fs.mkdir(path.dirname(target), { recursive: true })
  await fs.copyFile(path.join(staging, file.path), target)
}
await fs.copyFile(path.join(staging, 'index.html'), path.join(destination, 'index.html'))
await fs.copyFile(path.join(staging, 'build-info.json'), path.join(destination, 'build-info.json'))
const currentFiles = new Set(files.map(file => file.path))
for (const file of oldFiles) {
  if (currentFiles.has(file.path)) continue
  const target = path.resolve(destination, file.path)
  withinWorkspace(target)
  if (path.relative(destination, target).startsWith('..')) throw new Error('Invalid old asset path')
  await fs.unlink(target).catch(error => { if (error.code !== 'ENOENT') throw error })
}
console.log(`Packaged real Unloops ${sourceCommit.slice(0, 12)}: ${files.length} static files, ${(files.reduce((sum, file) => sum + file.bytes, 0) / 1024 / 1024).toFixed(2)} MB`)
