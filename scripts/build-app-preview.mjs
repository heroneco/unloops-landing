import fs from 'node:fs/promises'
import path from 'node:path'
import { spawn } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const workspace = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const sourceCommit = '8ce0853cfc929e8bca47f3c9f97010b729b3abf2'
const patch = path.join(workspace, 'integrations/unloops-preview/preview-mode.patch')
const packageScript = path.join(workspace, 'scripts/package-app-preview.mjs')

function withinWorkspace(value) {
  const relative = path.relative(workspace, value)
  if (!relative || relative.startsWith('..') || path.isAbsolute(relative)) {
    throw new Error(`Unsafe preview build path: ${value}`)
  }
}

function run(command, args, { cwd = workspace, env = process.env, capture = false } = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, {
      cwd,
      env,
      windowsHide: true,
      shell: false,
      stdio: ['ignore', capture ? 'pipe' : 'inherit', 'inherit'],
    })
    let output = ''
    if (capture) child.stdout.on('data', chunk => output += chunk)
    child.once('error', reject)
    child.once('close', (code, signal) => {
      if (code === 0) resolve(output.trim())
      else reject(new Error(`${path.basename(command)} exited with ${signal || code}`))
    })
  })
}

async function npmCliPath() {
  const nodeDirectory = path.dirname(process.execPath)
  const candidates = [
    process.env.npm_execpath,
    path.join(nodeDirectory, 'node_modules/npm/bin/npm-cli.js'),
    path.resolve(nodeDirectory, '../lib/node_modules/npm/bin/npm-cli.js'),
    path.resolve(nodeDirectory, '../share/nodejs/npm/bin/npm-cli.js'),
  ]
  for (const entry of (process.env.PATH || '').split(path.delimiter)) {
    if (!entry) continue
    candidates.push(path.join(entry, 'node_modules/npm/bin/npm-cli.js'))
    if (process.platform !== 'win32') {
      try {
        candidates.push(await fs.realpath(path.join(entry, 'npm')))
      } catch {}
    }
  }
  for (const candidate of candidates) {
    if (!candidate || path.basename(candidate) !== 'npm-cli.js') continue
    try {
      if ((await fs.stat(candidate)).isFile()) return candidate
    } catch {}
  }
  throw new Error('Could not locate npm-cli.js. Run this helper through npm or install npm beside Node.')
}

async function checkArchiveTree(directory) {
  for (const entry of await fs.readdir(directory, { withFileTypes: true })) {
    const target = path.join(directory, entry.name)
    if (entry.isSymbolicLink()) throw new Error(`Preview source contains a symbolic link: ${target}`)
    if (entry.isDirectory()) await checkArchiveTree(target)
  }
}

function replaceOnce(text, from, to) {
  const start = text.indexOf(from)
  if (start < 0 || text.indexOf(from, start + from.length) !== -1) {
    throw new Error('The pinned Vite configuration no longer matches the expected build-only cache adjustment')
  }
  return text.slice(0, start) + to + text.slice(start + from.length)
}

async function configureBuildCaches(staging) {
  const configPath = path.join(staging, 'vite.config.ts')
  let config = (await fs.readFile(configPath, 'utf8')).replaceAll('\r\n', '\n')
  config = replaceOnce(
    config,
    'const PWA_BUILD_DIR = "node_modules/.vite-pwa";',
    'const PWA_BUILD_DIR = process.env.VITE_LANDING_PREVIEW_BUILD === "1" ? ".cache/landing-preview-pwa" : "node_modules/.vite-pwa";',
  )
  config = replaceOnce(
    config,
    'export default defineConfig({\n  plugins: [',
    'export default defineConfig({\n  vite: { cacheDir: ".cache/vite", base: "/" },\n  plugins: [',
  )
  await fs.writeFile(configPath, config)
}

function sourceArgument(args) {
  let value
  for (let index = 0; index < args.length; index++) {
    const argument = args[index]
    if (argument === '--source' && !value) {
      value = args[++index]
      if (!value || value.startsWith('--')) throw new Error('--source requires the path to an actual Unloops Git checkout')
    } else if (argument.startsWith('--source=') && !value) {
      value = argument.slice('--source='.length)
      if (!value) throw new Error('--source requires the path to an actual Unloops Git checkout')
    } else {
      throw new Error(`Unknown or repeated argument: ${argument}`)
    }
  }
  if (!value) throw new Error('Usage: node scripts/build-app-preview.mjs --source "C:/path/to/Unloops"')
  return path.resolve(value)
}

async function main() {
  const args = process.argv.slice(2)
  if (args.length === 1 && ['--help', '-h'].includes(args[0])) {
    console.log('Usage: node scripts/build-app-preview.mjs --source "C:/path/to/Unloops"')
    console.log(`Archives Unloops ${sourceCommit}, applies the preview patch, installs, builds, and packages public/unloops-preview.`)
    console.log('The original checkout is read by Git. Build files and dependencies stay in a new retained .astro staging directory.')
    return
  }
  const source = await fs.realpath(sourceArgument(args))
  const npm = await npmCliPath()
  if (!(await fs.stat(patch)).isFile()) throw new Error('The tracked preview-mode.patch is missing')
  await fs.access(packageScript)
  const gitSource = ['-c', `safe.directory=${source}`, '-C', source]
  const commit = await run('git', [...gitSource, 'rev-parse', '--verify', `${sourceCommit}^{commit}`], { capture: true })
  if (commit !== sourceCommit) throw new Error(`The source checkout does not contain the pinned Unloops commit ${sourceCommit}`)

  const buildRoot = path.join(workspace, '.astro')
  await fs.mkdir(buildRoot, { recursive: true })
  withinWorkspace(await fs.realpath(buildRoot))
  const staging = await fs.mkdtemp(path.join(buildRoot, 'unloops-preview-build-'))
  withinWorkspace(await fs.realpath(staging))
  const archive = `${staging}.tar`
  withinWorkspace(archive)
  console.log(`Preview source commit: ${sourceCommit}`)
  console.log(`Retained build staging: ${staging}`)
  try {
    await run('git', [...gitSource, 'archive', '--format=tar', `--output=${archive}`, sourceCommit, '--', '.',
      ':(exclude)public/assets',
      ':(exclude)public/images/orangutan.png',
      ':(exclude)public/images/orangutan.webp',
    ])
    await run('tar', ['-xf', archive, '-C', staging])
    await fs.unlink(archive)
    await checkArchiveTree(staging)

    const relativeStage = path.relative(workspace, staging).split(path.sep).join('/')
    const gitApply = ['-c', `safe.directory=${workspace}`, 'apply', `--directory=${relativeStage}`]
    await run('git', [...gitApply, '--check', patch])
    await run('git', [...gitApply, patch])
    await checkArchiveTree(staging)
    await configureBuildCaches(staging)
    await fs.access(path.join(staging, 'package-lock.json'))

    console.log('Installing pinned app dependencies inside staging')
    await run(process.execPath, [npm, 'ci', '--no-audit', '--no-fund', '--cache', path.join(staging, '.cache/npm')], { cwd: staging })
    const buildEnvironment = {
      ...process.env,
      VITE_LANDING_PREVIEW_BUILD: '1',
      UNLOOPS_DEPLOY_TARGET: 'node',
    }
    console.log('Building the isolated app with its original root Vite base')
    await run(process.execPath, [path.join(staging, 'node_modules/vite/bin/vite.js'), 'build', '--configLoader', 'native'], {
      cwd: staging,
      env: buildEnvironment,
    })
    await run(process.execPath, [packageScript, staging], { env: buildEnvironment })
    console.log(`Preview refresh complete. Build staging retained at ${staging}`)
  } catch (error) {
    console.error(`Preview refresh failed. Build staging retained at ${staging}`)
    throw error
  }
}

main().catch(error => {
  console.error(error.message)
  process.exitCode = 1
})
