import assert from 'node:assert/strict'
import test from 'node:test'
import { acceptsPreviewMessage, PREVIEW_CHANNEL, PREVIEW_VERSION, previewUrl } from '../src/lib/preview-protocol.ts'

const frame = {}
const expected = { origin: 'https://unloops.vercel.app', source: frame, session: 'current-session' }
const ready = { channel: PREVIEW_CHANNEL, version: PREVIEW_VERSION, type: 'ready', session: expected.session, language: 'en' }
const event = data => ({ origin: expected.origin, source: frame, data })

test('accepts only origin, source, session and protocol-validated app messages', () => {
  assert.equal(acceptsPreviewMessage(event(ready), expected), true)
  for (const patch of [
    { origin: 'https://untrusted.example' },
    { origin: 'null' },
    { source: {} },
    { data: { ...ready, session: 'old-session' } },
    { data: { ...ready, channel: 'different' } },
    { data: { ...ready, version: 2 } },
    { data: { ...ready, type: 'unknown' } },
    { data: { ...ready, language: 'invalid' } },
    { data: { ...ready, language: ['en'] } },
    { data: { ...ready, language: new String('en') } },
    { data: null },
  ]) assert.equal(acceptsPreviewMessage({ ...event(ready), ...patch }, expected), false)
  assert.equal(acceptsPreviewMessage(event(ready), { ...expected, source: null }), false)
})

test('only explicit semantic app limits can request a lock', () => {
  for (const reason of ['habit-save', 'navigation']) {
    assert.equal(acceptsPreviewMessage(event({ ...ready, type: 'limit-reached', reason }), expected), true)
  }
  for (const reason of [undefined, 'click', 3, 'tap-count', ['habit-save'], new String('habit-save')]) {
    assert.equal(acceptsPreviewMessage(event({ ...ready, type: 'limit-reached', reason }), expected), false)
  }
})

test('restart sessions invalidate old messages and app URLs retain the actual route', () => {
  const url = previewUrl('https://unloops.vercel.app/habits?type=bad', 'https://unloops.org', 'new-session')
  assert.equal(url.origin, expected.origin)
  assert.equal(url.pathname, '/habits')
  assert.equal(url.searchParams.get('type'), 'bad')
  assert.equal(url.searchParams.get('landingPreview'), '1')
  assert.equal(url.searchParams.get('previewParent'), 'https://unloops.org')
  assert.equal(url.searchParams.get('previewSession'), 'new-session')
  assert.equal(url.searchParams.get('previewLanguage'), 'en')
  assert.equal(url.searchParams.get('previewTheme'), 'dark')
  assert.equal(acceptsPreviewMessage(event(ready), { ...expected, session: 'new-session' }), false)
  assert.equal(acceptsPreviewMessage(event({ ...ready, type: 'limit-reached', reason: 'habit-save' }), { ...expected, session: 'new-session' }), false)
  assert.throws(() => previewUrl('javascript:alert(1)', 'https://unloops.org', 'session'))
  assert.throws(() => previewUrl('https://user:password@example.com', 'https://unloops.org', 'session'))
})

test('preview URLs use only a primitive light or dark theme', () => {
  for (const theme of ['light', 'dark']) {
    const url = previewUrl('https://unloops.org/unloops-preview/index.html?type=bad&previewTheme=other', 'https://unloops.org', 'session', 'pl', theme)
    assert.equal(url.searchParams.get('previewTheme'), theme)
    assert.equal(url.searchParams.get('previewLanguage'), 'pl')
  }
  for (const theme of [undefined, null, 'system', 'invalid', ['light'], new String('dark'), {}, 1]) {
    const url = previewUrl('https://unloops.org/unloops-preview/index.html', 'https://unloops.org', 'session', 'en', theme)
    assert.equal(url.searchParams.get('previewTheme'), 'dark')
  }
})

test('preview URLs use the selected landing language with a safe primitive fallback', () => {
  for (const language of ['en', 'pl', 'pt-PT', 'tr']) {
    const url = previewUrl('https://unloops.org/unloops-preview/index.html?type=bad&previewLanguage=other', 'https://unloops.org', 'session', language)
    assert.equal(url.searchParams.get('previewLanguage'), language)
    assert.equal(url.searchParams.get('type'), 'bad')
  }
  for (const language of [undefined, null, 'pt', 'invalid', ['pl'], new String('tr'), {}, 1]) {
    const url = previewUrl('https://unloops.org/unloops-preview/index.html', 'https://unloops.org', 'session', language)
    assert.equal(url.searchParams.get('previewLanguage'), 'en')
  }
})
