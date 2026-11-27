export const PREVIEW_CHANNEL = 'unloops:landing-preview'
export const PREVIEW_VERSION = 1

export type PreviewLanguage = 'en' | 'pl' | 'pt-PT' | 'tr'
export type PreviewTheme = 'light' | 'dark'

export function isPreviewLanguage(value: unknown): value is PreviewLanguage {
  return typeof value === 'string' && ['en', 'pl', 'pt-PT', 'tr'].includes(value)
}

export function isPreviewTheme(value: unknown): value is PreviewTheme {
  return value === 'light' || value === 'dark'
}

export interface PreviewMessage {
  channel: typeof PREVIEW_CHANNEL
  version: typeof PREVIEW_VERSION
  session: string
  type: 'ready' | 'limit-reached'
  reason?: 'habit-save' | 'navigation'
  language?: PreviewLanguage
}

export function acceptsPreviewMessage(
  event: { origin: string, source: unknown, data: unknown },
  expected: { origin: string, source: unknown, session: string },
): event is typeof event & { data: PreviewMessage } {
  if (event.origin !== expected.origin || !expected.source || event.source !== expected.source) return false
  if (!event.data || typeof event.data !== 'object') return false
  const message = event.data as Record<string, unknown>
  if (message.channel !== PREVIEW_CHANNEL || message.version !== PREVIEW_VERSION || message.session !== expected.session) return false
  if (message.language !== undefined && !isPreviewLanguage(message.language)) return false
  return message.type === 'ready' || (message.type === 'limit-reached' && typeof message.reason === 'string' && ['habit-save', 'navigation'].includes(message.reason))
}

export function previewUrl(base: string, parentOrigin: string, session: string, language: PreviewLanguage = 'en', theme: PreviewTheme = 'dark'): URL {
  const url = new URL(base)
  const parent = new URL(parentOrigin)
  if (![url, parent].every(value => ['http:', 'https:'].includes(value.protocol) && !value.username && !value.password)) throw new Error('Invalid preview origin')
  url.searchParams.set('landingPreview', '1')
  url.searchParams.set('previewParent', parent.origin)
  url.searchParams.set('previewSession', session)
  url.searchParams.set('previewLanguage', isPreviewLanguage(language) ? language : 'en')
  url.searchParams.set('previewTheme', isPreviewTheme(theme) ? theme : 'dark')
  return url
}
