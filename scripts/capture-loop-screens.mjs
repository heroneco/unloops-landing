import fs from 'node:fs/promises'
import path from 'node:path'
import http from 'node:http'
import { spawn } from 'node:child_process'
import { createHash, randomUUID } from 'node:crypto'
import { createRequire } from 'node:module'
import { fileURLToPath, pathToFileURL } from 'node:url'

const workspace = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const sourceCommit = 'df5b0b4973e01aaa9cbf4c536ed6504a1c3c0794'
const stage = path.join(workspace, `.astro/unloops-capture-${sourceCommit.slice(0, 8)}`)
const destination = path.resolve(process.env.UNLOOPS_CAPTURE_DESTINATION || path.join(workspace, 'public/screenshots/loop'))
const patch = path.join(workspace, 'integrations/unloops-preview/preview-mode.patch')
const viewport = { width: 390, height: 780 }
const languages = ['en', 'pl', 'pt-PT', 'tr']
const themes = ['light', 'dark']
const areaNames = { en: 'Phone & scrolling', pl: 'Telefon i ekran', 'pt-PT': 'Telemóvel e scroll', tr: 'Telefon ve ekran' }
const sha = bytes => createHash('sha256').update(bytes).digest('hex')

function insideWorkspace(target) {
  const relative = path.relative(workspace, target)
  if (!relative || relative.startsWith('..') || path.isAbsolute(relative)) throw new Error(`Unsafe capture path: ${target}`)
}
insideWorkspace(stage)
insideWorkspace(destination)

function options() {
  const result = { source: '', reuse: false, only: '', browser: '', dependencies: path.join(workspace, '.astro/unloops-embed-source/node_modules') }
  for (let index = 2, argument = process.argv[index]; index < process.argv.length; argument = process.argv[++index]) {
    if (argument === '--reuse-build') result.reuse = true
    else if (argument === '--source') result.source = path.resolve(process.argv[++index] || '')
    else if (argument === '--dependencies') result.dependencies = path.resolve(process.argv[++index] || '')
    else if (argument === '--browser') result.browser = path.resolve(process.argv[++index] || '')
    else if (argument === '--only') result.only = process.argv[++index] || ''
    else throw new Error(`Unknown argument: ${argument}`)
  }
  if (!result.source) throw new Error('Usage: node scripts/capture-loop-screens.mjs --source "C:/path/to/Unloops" [--reuse-build] [--only en/light]')
  if (result.only && !languages.some(language => themes.some(theme => result.only === `${language}/${theme}`))) throw new Error('Invalid --only language/theme')
  return result
}

function run(command, args, { cwd = workspace, env = process.env, capture = false, log } = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, { cwd, env, shell: false, windowsHide: true, stdio: ['ignore', 'pipe', 'pipe'] })
    let output = ''
    child.stdout.on('data', bytes => { output += bytes.toString() })
    child.stderr.on('data', bytes => { output += bytes.toString() })
    child.once('error', reject)
    child.once('close', async (code, signal) => {
      if (log) await fs.writeFile(log, output)
      if (code !== 0) reject(new Error(`${path.basename(command)} failed (${signal || code})\n${output.slice(-2500)}`))
      else resolve(capture ? output.trim() : undefined)
    })
  })
}

function replaceOnce(text, from, to) {
  const start = text.indexOf(from)
  if (start < 0 || text.indexOf(from, start + from.length) !== -1) throw new Error(`Pinned capture source did not match: ${from.slice(0, 100)}`)
  return text.slice(0, start) + to + text.slice(start + from.length)
}

async function prepare(config) {
  const markerPath = path.join(stage, '.capture-source.json')
  if (config.reuse) {
    const marker = JSON.parse(await fs.readFile(markerPath, 'utf8'))
    if (marker.sourceCommit !== sourceCommit || marker.mode !== 'isolated-memory-capture') throw new Error('Capture build provenance mismatch')
    await fs.access(path.join(stage, '.output/server/index.mjs'))
    return marker
  }
  try {
    await fs.access(stage)
    throw new Error('Capture staging already exists. Use --reuse-build to recapture, or choose a fresh workspace before rebuilding')
  } catch (error) {
    if (error.code !== 'ENOENT') throw error
  }
  const source = await fs.realpath(config.source)
  const gitSource = ['-c', `safe.directory=${source.split(path.sep).join('/')}`, '-C', source]
  const commit = await run('git', [...gitSource, 'rev-parse', '--verify', `${sourceCommit}^{commit}`], { capture: true })
  if (commit !== sourceCommit) throw new Error('Pinned deployed commit is missing')
  await fs.mkdir(stage, { recursive: true })
  const archive = `${stage}.tar`
  await run('git', [...gitSource, 'archive', '--format=tar', `--output=${archive}`, sourceCommit])
  await run('tar', ['-xf', archive, '-C', stage])
  await fs.unlink(archive)
  await run('git', ['init', '--quiet'], { cwd: stage })
  await run('git', ['apply', '--check', patch], { cwd: stage })
  await run('git', ['apply', patch], { cwd: stage })

  // Capture-only behavior changes. Existing React screens, CSS, typography,
  // domain commands, and their actual UI controls remain the deployed source.
  // Every domain command writes only to the bootstrap's private memory store.
  const runtimePath = path.join(stage, 'src/lib/memoryPreviewRuntime.ts')
  let runtime = (await fs.readFile(runtimePath, 'utf8')).replaceAll('\r\n', '\n')
  const constructorStart = runtime.indexOf('  constructor() {')
  const constructorEnd = runtime.indexOf('\n\n  getSnapshot', constructorStart)
  if (constructorStart < 0 || constructorEnd < 0) throw new Error('Capture repository constructor not found')
  runtime = runtime.slice(0, constructorStart) + '  constructor() {\n    this.commands = this.source.commands\n  }' + runtime.slice(constructorEnd)
  await fs.writeFile(runtimePath, runtime)
  const bootstrapPath = path.join(stage, 'src/lib/landingPreview.ts')
  let bootstrap = (await fs.readFile(bootstrapPath, 'utf8')).replaceAll('\r\n', '\n')
  bootstrap = replaceOnce(bootstrap,
    'return ["/", "/onboarding", "/habits", "/habits/new", "/habits/new/choose", "/habits/new/manual"].includes(pathname);',
    'return ["/", "/onboarding", "/habits", "/habits/new", "/habits/new/choose", "/habits/new/manual"].includes(pathname) || /^\\/habits\\/[^/]+(?:\\/(?:settings|urge|reflect|start))?$/.test(pathname);')
  const guardStart = bootstrap.indexOf('export function guardPreviewHabitSave')
  if (guardStart < 0) throw new Error('Capture save guard not found')
  bootstrap = bootstrap.slice(0, guardStart) + 'export function guardPreviewHabitSave<Args extends unknown[]>(action: (...args: Args) => Promise<boolean>) {\n  return (...args: Args): Promise<boolean> => action(...args)\n}\n'
  await fs.writeFile(bootstrapPath, bootstrap)

  const configPath = path.join(stage, 'vite.config.ts')
  let viteConfig = (await fs.readFile(configPath, 'utf8')).replaceAll('\r\n', '\n')
  viteConfig = replaceOnce(viteConfig, 'const PWA_BUILD_DIR = "node_modules/.vite-pwa";', 'const PWA_BUILD_DIR = ".cache/capture-pwa";')
  viteConfig = replaceOnce(viteConfig, 'export default defineConfig({\n  plugins: [', 'export default defineConfig({\n  vite: { cacheDir: ".cache/vite", base: "/" },\n  plugins: [')
  await fs.writeFile(configPath, viteConfig)
  const dependencyRoot = await fs.realpath(config.dependencies)
  await fs.symlink(dependencyRoot, path.join(stage, 'node_modules'), process.platform === 'win32' ? 'junction' : 'dir')
  await fs.mkdir(path.join(stage, '.cache'), { recursive: true })
  const originalStyles = await run('git', [...gitSource, 'show', `${sourceCommit}:src/styles.css`], { capture: true })
  const capturedStyles = await fs.readFile(path.join(stage, 'src/styles.css'), 'utf8')
  if (originalStyles.trim() !== capturedStyles.replaceAll('\r\n', '\n').trim()) throw new Error('Original app styles changed')
  const marker = {
    mode: 'isolated-memory-capture', sourceCommit,
    previewPatchSha256: sha(await fs.readFile(patch)),
    sourceStylesSha256: sha(capturedStyles),
    captureRuntimeFiles: ['src/lib/memoryPreviewRuntime.ts', 'src/lib/landingPreview.ts'],
  }
  await fs.writeFile(markerPath, JSON.stringify(marker, null, 2) + '\n')
  console.log('Building original Unloops UI in isolated capture staging')
  await run(process.execPath, [path.join(stage, 'node_modules/vite/bin/vite.js'), 'build', '--configLoader', 'native'], {
    cwd: stage,
    env: { ...process.env, VITE_LANDING_PREVIEW_BUILD: '1', UNLOOPS_DEPLOY_TARGET: 'node' },
    log: path.join(stage, '.cache/build-capture.log'),
  })
  return marker
}

async function browserExecutable(config) {
  if (config.browser) return config.browser
  const cache = process.env.PLAYWRIGHT_BROWSERS_PATH || path.join(workspace, '../AppData/Local/ms-playwright')
  const entries = (await fs.readdir(cache)).filter(name => /^chromium-\d+$/.test(name)).sort((a, b) => Number(b.split('-')[1]) - Number(a.split('-')[1]))
  for (const entry of entries) {
    const executable = path.join(cache, entry, process.platform === 'win32' ? 'chrome-win64/chrome.exe' : 'chrome-linux/chrome')
    try { await fs.access(executable) 
      return executable
    } catch {}
  }
  throw new Error('No Chromium found. Pass --browser with an installed browser executable')
}

async function startServer() {
  const child = spawn(process.execPath, ['.output/server/index.mjs'], {
    cwd: stage,
    env: { ...process.env, HOST: '127.0.0.1', NITRO_HOST: '127.0.0.1', PORT: '0', NITRO_PORT: '0', NITRO_SSL_CERT: '', NITRO_SSL_KEY: '', TEST: '' },
    windowsHide: true, stdio: ['ignore', 'pipe', 'pipe'],
  })
  let log = ''
  child.stdout.on('data', bytes => log += bytes.toString())
  child.stderr.on('data', bytes => log += bytes.toString())
  const upstream = await new Promise((resolve, reject) => {
    const deadline = setTimeout(() => reject(new Error(`Capture SSR did not start: ${log.slice(-1500)}`)), 20000)
    child.once('error', reject)
    child.once('exit', code => reject(new Error(`Capture SSR exited ${code}: ${log.slice(-1500)}`)))
    child.stdout.on('data', () => {
      const match = log.match(/Listening on:\s+(http:\/\/127\.0\.0\.1:\d+)\//)
      if (match) { clearTimeout(deadline)
        resolve(match[1])
      }
    })
  })
  const proxy = http.createServer(async (request, response) => {
    try {
      const url = new URL(request.url, `http://${request.headers.host}`)
      if (!['GET', 'HEAD'].includes(request.method) || url.pathname.startsWith('/api/')) {
        response.writeHead(403)
        response.end('Capture server accepts only local app documents and static assets')
        return
      }
      if (url.pathname === '/capture') {
        const frame = new URL('/habits?type=bad', url.origin)
        frame.searchParams.set('landingPreview', '1')
        frame.searchParams.set('previewParent', url.origin)
        frame.searchParams.set('previewSession', randomUUID())
        frame.searchParams.set('previewLanguage', url.searchParams.get('language') || 'en')
        frame.searchParams.set('previewTheme', url.searchParams.get('theme') || 'light')
        response.writeHead(200, { 'content-type': 'text/html; charset=utf-8' })
        response.end(`<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>html,body{margin:0;width:100%;height:100%;overflow:hidden}iframe{display:block;border:0;width:100%;height:100%}</style></head><body><iframe title="Original Unloops capture" src="${frame.href.replaceAll('&', '&amp;')}"></iframe><script>window.addEventListener('message',event=>{if(event.origin===location.origin&&event.source===document.querySelector('iframe').contentWindow&&event.data?.channel==='unloops:landing-preview'&&event.data.type==='ready')document.documentElement.dataset.ready='true'})</script></body></html>`)
        return
      }
      const result = await fetch(upstream + url.pathname + url.search)
      response.writeHead(result.status, { 'content-type': result.headers.get('content-type') || 'application/octet-stream', 'cache-control': 'no-store' })
      response.end(Buffer.from(await result.arrayBuffer()))
    } catch (error) { response.writeHead(500)
      response.end(error.message)
    }
  })
  await new Promise(resolve => proxy.listen(0, '127.0.0.1', resolve))
  const origin = `http://127.0.0.1:${proxy.address().port}`
  return { origin, stop: async () => { await new Promise(resolve => proxy.close(resolve))
    child.kill()
  } }
}

async function catalog(language) {
  const translations = await import(pathToFileURL(path.join(stage, `src/lib/translations/${language}.ts`)).href)
  const text = language === 'en'
    ? (await import(pathToFileURL(path.join(stage, 'src/lib/habitText.en.ts')).href)).ENGLISH_HABIT_TEXT
    : (await import(pathToFileURL(path.join(stage, `src/lib/habit-text/${language}.ts`)).href)).default
  const messages = translations.default || translations.EN_TRANSLATIONS
  return { t: key => messages[key] || key, l: key => text[key] || key }
}

async function settle(frame) {
  await frame.evaluate(async () => {
    await document.fonts.ready
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
  })
}

async function captureCombination(browser, sharp, origin, language, theme) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 2, colorScheme: theme, reducedMotion: 'reduce', locale: language })
  await context.route('**/*', route => {
    const url = new URL(route.request().url())
    return url.origin === origin && !url.pathname.startsWith('/api/') ? route.continue() : route.abort()
  })
  await context.addInitScript(() => {
    const forbidden = () => { throw new Error('Persistent browser data is disabled during screenshot capture') }
    Storage.prototype.getItem = forbidden
    Storage.prototype.setItem = forbidden
    indexedDB.open = forbidden
  })
  const page = await context.newPage()
  page.setDefaultTimeout(20000)
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  const { t, l } = await catalog(language)
  const folder = path.join(destination, language, theme)
  await fs.mkdir(folder, { recursive: true })
  const captured = []
  const save = async (name, description, elements, padding = 6) => {
    await elements.at(-1).scrollIntoViewIfNeeded()
    await settle(frame)
    const bounds = await Promise.all(elements.map(element => element.boundingBox()))
    if (bounds.some(box => !box)) throw new Error(`Missing native ${name} element bounds`)
    const left = Math.min(...bounds.map(box => box.x))
    const top = Math.min(...bounds.map(box => box.y))
    const right = Math.max(...bounds.map(box => box.x + box.width))
    const bottom = Math.max(...bounds.map(box => box.y + box.height))
    if (left < 0 || top < 0 || right > viewport.width || bottom > viewport.height) throw new Error(`Native ${name} elements are outside the viewport`)
    const inset = typeof padding === 'number' ? { top: padding, right: padding, bottom: padding, left: padding } : padding
    const x = Math.max(0, Math.floor(left - inset.left))
    const y = Math.max(0, Math.floor(top - inset.top))
    const clip = { x, y, width: Math.min(viewport.width, Math.ceil(right + inset.right)) - x, height: Math.min(viewport.height, Math.ceil(bottom + inset.bottom)) - y }
    const png = await page.screenshot({ clip, animations: 'disabled', caret: 'hide' })
    const bytes = await sharp(png).webp({ quality: 94, effort: 5 }).toBuffer()
    const image = await sharp(bytes).metadata()
    const target = path.join(folder, `${name}.webp`)
    await fs.writeFile(target, bytes)
    captured.push({ path: path.relative(destination, target).split(path.sep).join('/'), language, theme, screen: name, description, bytes: bytes.length, sha256: sha(bytes), viewport, capture: 'native-element-bounds', elementBounds: bounds, shadowPadding: padding, clip, pixelWidth: image.width, pixelHeight: image.height })
    console.log(`Captured ${language}/${theme}/${name}.webp`)
  }
  let frame
  try {
    await page.goto(`${origin}/capture?language=${encodeURIComponent(language)}&theme=${theme}`, { waitUntil: 'networkidle' })
    await page.waitForFunction(() => document.documentElement.dataset.ready === 'true')
    frame = page.frames().find(item => item !== page.mainFrame())
    await frame.waitForFunction(({ language, theme }) => document.documentElement.lang === language && document.documentElement.classList.contains('dark') === (theme === 'dark'), { language, theme })
    if (!await frame.evaluate(() => window.__UNLOOPS_LANDING_PREVIEW__?.isolated === true && !(localStorage instanceof Storage))) throw new Error('Private memory isolation was not installed')
    await frame.getByRole('link', { name: t('nav.addHabit'), exact: true }).click()
    await frame.getByRole('button', { name: new RegExp(areaNames[language].replace(/[.*+?^${}()|[\]\\]/g, '\\$&')) }).click()
    await frame.getByRole('button', { name: t('habits.quick.customize'), exact: true }).first().click()
    await frame.getByRole('heading', { name: t('habits.quick.review.title'), exact: true }).waitFor()
    const triggers = frame.getByText(t('habits.quick.review.triggers'), { exact: true }).locator('xpath=ancestor::button[1]')
    const actions = frame.getByText(t('habits.form.actions.title'), { exact: true }).locator('xpath=ancestor::button[1]')
    await save('plan', 'Actual Your triggers and Next helpful action cards', [triggers, actions], { top: 0, right: 6, bottom: 6, left: 6 })
    await frame.getByRole('button', { name: t('habits.quick.startHabit'), exact: true }).click()
    await frame.getByRole('button', { name: t('celebration.openHabit'), exact: true }).click()
    await frame.locator('a[href$="/urge"]:visible').first().click()
    await frame.getByRole('button', { name: l('Start 10-minute reset'), exact: true }).click()
    await frame.getByRole('heading', { name: l('Wait before deciding.'), exact: true }).waitFor()
    await save('pause', 'Actual ten-minute pause timer circle and breathing status', [frame.locator('[data-urge-timer]')])
    await frame.getByRole('link', { name: l('Back'), exact: true }).first().click()
    await frame.locator('a[href$="/reflect"]:visible').first().click()
    await frame.getByRole('radiogroup', { name: t('habits.guided.step1') }).getByRole('radio').first().check()
    await frame.getByRole('button', { name: t('habits.guided.next'), exact: true }).click()
    const perspectives = frame.getByRole('radiogroup', { name: t('habits.guided.step2') })
    await perspectives.getByText(t('habits.reflect.alternative'), { exact: true }).click()
    await save('reflect', 'Actual guided reflection prompt and choice of how to respond', [
      frame.getByRole('heading', { name: t('habits.guided.step2'), exact: true }),
      perspectives,
    ], 10)

    if (errors.length) throw new Error(`Application console errors: ${errors.join(' | ')}`)
    return captured
  } catch (error) {
    const debug = path.join(stage, '.cache', `capture-failure-${language}-${theme}`)
    await fs.writeFile(debug + '.txt', frame ? await frame.locator('body').innerText() : await page.locator('body').innerText())
    await page.screenshot({ path: debug + '.png' })
    throw error
  } finally { await context.close() }
}

async function main() {
  const config = options()
  const marker = await prepare(config)
  const require = createRequire(path.join(stage, 'package.json'))
  const { chromium } = require('playwright-core')
  const sharp = require('sharp')
  const server = await startServer()
  const browser = await chromium.launch({ executablePath: await browserExecutable(config), headless: true })
  const files = []
  try {
    for (const language of languages) for (const theme of themes) {
      if (config.only && config.only !== `${language}/${theme}`) continue
      files.push(...await captureCombination(browser, sharp, server.origin, language, theme))
    }
    const metadata = {
      format: 1, generatedAt: new Date().toISOString(), sourceRepository: 'https://github.com/heroneco/unloop', sourceCommit,
      mode: 'genuine-app-element-screenshots', sourceStylesUnchanged: true, backendUsed: false, persistentUserDataUsed: false,
      sourceStylesSha256: marker.sourceStylesSha256,
      previewPatchSha256: marker.previewPatchSha256, captureScriptSha256: sha(await fs.readFile(fileURLToPath(import.meta.url))),
      sampleHabitTemplate: 'phone.doomscrolling', viewport, deviceScaleFactor: 2,
      sourceStage: path.relative(workspace, stage).split(path.sep).join('/'),
      captureOnlyChanges: ['Delegate actual domain commands to private memory', 'Allow actual habit detail, urge and reflection routes', 'Allow actual habit creation through existing controls'],
      screens: { plan: 'Native bounds union of Your triggers and Next helpful action cards', pause: 'Native ten-minute timer circle', reflect: 'Native guided reflection prompt and response choices' },
      files,
    }
    await fs.writeFile(path.join(destination, 'build-info.json'), JSON.stringify(metadata, null, 2) + '\n')
    console.log(`Finished ${files.length} genuine Unloops screenshots`)
  } finally { await browser.close()
    await server.stop()
  }
}

main().catch(error => { console.error(error.stack || error)
  process.exitCode = 1
})
