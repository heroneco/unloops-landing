export const landingLanguages = [
  { language: 'en', htmlLang: 'en-US', path: '/', label: 'EN', name: 'English' },
  { language: 'pl', htmlLang: 'pl', path: '/pl/', label: 'PL', name: 'Polski' },
  { language: 'pt-PT', htmlLang: 'pt-PT', path: '/pt/', label: 'PT', name: 'Português' },
  { language: 'tr', htmlLang: 'tr', path: '/tr/', label: 'TR', name: 'Türkçe' },
] as const

export type LandingLanguage = typeof landingLanguages[number]['language']

export function appLink(language: LandingLanguage) {
  return 'https://app.unloops.org/?lang=' + language
}
