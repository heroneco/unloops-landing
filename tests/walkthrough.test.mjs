import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const folders = ['', 'light', 'pl/light', 'pl/dark', 'pt/light', 'pt/dark', 'tr/light', 'tr/dark']

for (const flow of ['break-a-habit', 'take-a-pause', 'log-a-slip', 'build-a-habit']) {
  test(`${flow} has distinct, full-size phone screenshots for every language and theme`, async () => {
    const seen = new Set()
    for (const folder of folders) {
      const file = new URL(`../public/videos/${folder ? folder + '/' : ''}${flow}.webp`, import.meta.url)
      const image = await readFile(file)
      assert.equal(image.toString('ascii', 8, 16), 'WEBPVP8L', file.pathname)
      const dimensions = image.readUInt32LE(21)
      assert.equal((dimensions & 0x3fff) + 1, 800, file.pathname)
      assert.equal(((dimensions >>> 14) & 0x3fff) + 1, 1422, file.pathname)
      const hash = createHash('sha256').update(image).digest('hex')
      assert(!seen.has(hash), `Duplicate screenshot at ${file.pathname}`)
      seen.add(hash)
    }
  })
}
