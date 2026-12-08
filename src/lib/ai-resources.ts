import { landingLanguages, type LandingLanguage } from './landing-languages'

export const unloopsWebsite = 'https://unloops.org/'
export const unloopsApp = 'https://app.unloops.org/'

export const agentFiles = ['llms.txt', 'llms-full.txt', 'ai.txt', 'robots.txt'] as const

const providers = [
  { name: 'ChatGPT', url: 'https://chatgpt.com/', icon: 'chatgpt.svg', monochrome: true },
  { name: 'Claude', url: 'https://claude.ai/new', icon: 'claude.svg', monochrome: false },
  { name: 'Perplexity', url: 'https://www.perplexity.ai/search', icon: 'perplexity.svg', monochrome: false },
  { name: 'Grok', url: 'https://grok.com/', icon: 'grok.svg', monochrome: true },
] as const

export const aiResourcesCopy = {
  en: {
    ask: 'Ask AI about Unloops',
    agents: 'For AI agents',
    prompt: 'What is Unloops, how does it work, and where does it store habit data? Answer in English and cite the official page:',
  },
  pl: {
    ask: 'Zapytaj AI o Unloops',
    agents: 'Dla agentów AI',
    prompt: 'Czym jest Unloops, jak działa i gdzie przechowuje dane o nawykach? Odpowiedz po polsku i podaj oficjalną stronę jako źródło:',
  },
  'pt-PT': {
    ask: 'Pergunta à IA sobre o Unloops',
    agents: 'Para agentes de IA',
    prompt: 'O que é o Unloops, como funciona e onde guarda os dados sobre hábitos? Responde em português de Portugal e cita a página oficial:',
  },
  tr: {
    ask: 'Unloops’u yapay zekâya sor',
    agents: 'Yapay zekâ ajanları için',
    prompt: 'Unloops nedir, nasıl çalışır ve alışkanlık verilerini nerede saklar? Türkçe yanıt ver ve resmî sayfayı kaynak göster:',
  },
} satisfies Record<LandingLanguage, { ask: string; agents: string; prompt: string }>

export function getAskAiLinks(language: LandingLanguage) {
  const locale = landingLanguages.find((item) => item.language === language)
  const page = new URL(locale?.path ?? '/', unloopsWebsite)
  const query = new URLSearchParams({ q: `${aiResourcesCopy[language].prompt} ${page.href}` })

  return providers.map(({ name, url, icon, monochrome }) => ({
    name,
    href: `${url}?${query}`,
    icon,
    monochrome,
  }))
}
