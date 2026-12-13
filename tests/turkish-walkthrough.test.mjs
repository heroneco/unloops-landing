import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

for (const flow of ['break-a-habit', 'take-a-pause', 'log-a-slip', 'build-a-habit']) {
  test(`Turkish ${flow} has distinct, full-size phone screenshots in both themes`, async () => {
    const images = await Promise.all(['light', 'dark'].map(async theme => {
      const file = new URL(`../public/videos/tr/${theme}/${flow}.webp`, import.meta.url)
      const image = await readFile(file)
      assert.equal(image.toString('ascii', 8, 16), 'WEBPVP8L')
      const dimensions = image.readUInt32LE(21)
      assert.equal((dimensions & 0x3fff) + 1, 800)
      assert.equal(((dimensions >>> 14) & 0x3fff) + 1, 1422)
      return image
    }))
    assert(!images[0].equals(images[1]))
  })
}
