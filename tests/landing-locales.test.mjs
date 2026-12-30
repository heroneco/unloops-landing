import assert from 'node:assert/strict'
import test from 'node:test'
import { landingCopy, audienceAccessCopy, collaborationCopy } from '../src/lib/landing-copy.ts'
import { appLink } from '../src/lib/landing-languages.ts'
import { eveningStory } from '../src/lib/evening-story.ts'
import { previewCopy } from '../src/lib/preview-copy.ts'

for (const [locale, copy] of Object.entries(landingCopy)) {
  test(`${locale} covers both demo entry points and all four steps`, () => {
    const labels = ['secondary', 'demo', 'closeDemo', 'notice', 'previous', 'next', 'resources', 'previewCaption', 'enlarge', 'closeScreenshot']
    for (const key of labels) assert.ok(copy.hero[key].trim(), key)
    assert.notEqual(copy.hero.demo, copy.hero.cta)
    assert.equal(copy.hero.cta, previewCopy[locale].open)
    assert.equal(appLink(locale), 'https://app.unloops.org/?lang=' + locale)
    assert.equal(copy.loop.flows.length, 4)
    for (const step of copy.loop.flows) {
      assert.ok(step.title.trim() && step.summary.trim() && step.description.trim())
      assert.notEqual(step.description, step.summary)
    }
    assert.equal(new Set(copy.loop.flows.map(step => step.title)).size, 4)
    const collaboration = collaborationCopy[locale]
    assert.ok(collaboration.invitation.trim())
    assert.ok(collaboration.roles.length)
    assert.ok(collaboration.openSource.trim() && collaboration.rolesTitle.trim())
    assert.match(collaboration.contact, /LinkedIn/)
    assert.ok(previewCopy[locale].restart)
  })

  test(`${locale} credits both creators once so their names can be linked`, () => {
    assert.equal(copy.footer.makerCredit.split('Martyna').length, 2)
    assert.equal(copy.footer.illustrationCredit.split('Eylem').length, 2)
  })

  test(`${locale} has all three evening scenes and a support note`, () => {
    const { heading, scenes } = eveningStory[locale]
    assert.ok(heading.trim() && copy.nav.story.trim())
    assert.equal(scenes.length, 3)
    for (const scene of scenes) assert.ok(scene.thought.trim() && scene.action.trim())
    const { title, description } = audienceAccessCopy[locale]
    assert.ok(title.trim() && description.trim())
  })

  test(`${locale} distinguishes the two mobile comparison tabs`, () => {
    const { unloopsTab, traditionalTab, unloopsOutcome, traditionalOutcome } = copy.comparison
    assert.ok(copy.comparison.intro.trim())
    assert.equal(unloopsTab, 'Unloops')
    assert.equal(copy.comparison.unloops.length, copy.comparison.traditional.length)
    const headings = [unloopsTab, traditionalTab, unloopsOutcome, traditionalOutcome]
    assert.ok(headings.every(text => text.trim()))
    assert.equal(new Set(headings.map(text => text.trim())).size, headings.length)
  })
}
