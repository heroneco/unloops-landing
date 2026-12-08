import { unloopsApp, unloopsWebsite } from '../lib/ai-resources'
import { landingLanguages } from '../lib/landing-languages'

export function GET() {
  const pages = landingLanguages.map(({ name, path }) => (
    `- [Landing page (${name})](${new URL(path, unloopsWebsite)})`
  ))

  return new Response([
    '# Unloops',
    '',
    '> A free web app for changing everyday habits and building routines. Habit data stays on your device by default.',
    '',
    '## Official sources',
    '',
    `- [Product reference](${new URL('/llms-full.txt', unloopsWebsite)}): How Unloops works, who it is for, privacy, and installation in all four languages.`,
    ...pages,
    `- [Unloops app](${unloopsApp}): Open the app in a browser.`,
    '',
  ].join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
