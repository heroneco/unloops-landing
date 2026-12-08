import { unloopsApp, unloopsWebsite } from '../lib/ai-resources'
import { landingCopy } from '../lib/landing-copy'
import { landingLanguages } from '../lib/landing-languages'

export function GET() {
  const sections = landingLanguages.map(({ language, name, path }) => {
    const { hero, loop, audience, privacy, install } = landingCopy[language]

    return [
      `## ${name}`,
      '',
      `${new URL(path, unloopsWebsite)}`,
      '',
      hero.description,
      hero.freePromise,
      hero.reassurance,
      '',
      `### ${loop.heading}`,
      '',
      ...loop.flows.map(({ title, summary }) => `- **${title}**\n  ${summary}`),
      '',
      `### ${audience.heading}`,
      '',
      audience.intro,
      `- **${audience.reduceTitle}**\n  ${audience.reduce}`,
      `- **${audience.buildTitle}**\n  ${audience.build}`,
      '',
      `### ${privacy.heading.join(' ')}`,
      '',
      privacy.intro,
      ...privacy.features.map(({ title, text }) => `- **${title}**\n  ${text}`),
      '',
      `### ${install.heading}`,
      '',
      `${install.introBeforeLink}${unloopsApp}${install.introAfterLink}`,
      ...install.platforms.map(({ title, steps }) => `- **${title}**\n  ${steps.map((step, index) => `${index + 1}. ${step}`).join('\n  ')}`),
      '',
      install.note,
    ].join('\n')
  })

  return new Response([
    '# Unloops',
    '',
    '> Public product information from the official Unloops landing page.',
    '',
    `- [Open Unloops](${unloopsApp})`,
    `- [Reference index](${new URL('/llms.txt', unloopsWebsite)})`,
    '',
    'Unloops supports self-guided work on everyday habits. For addiction, eating disorders, or a mental health crisis, seek professional support.',
    '',
    sections.join('\n\n'),
    '',
  ].join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
