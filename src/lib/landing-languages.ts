export const landingLanguages = [
  { language: 'en', path: '/', label: 'EN', name: 'English' },
  { language: 'pl', path: '/pl/', label: 'PL', name: 'Polski' },
  { language: 'pt-PT', path: '/pt/', label: 'PT', name: 'Português' },
  { language: 'tr', path: '/tr/', label: 'TR', name: 'Türkçe' },
] as const

export type LandingLanguage = typeof landingLanguages[number]['language']
