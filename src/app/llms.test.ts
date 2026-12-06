/**
 * @jest-environment node
 */
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { SITE_DESCRIPTION, SITE_NAME, SITE_ORIGIN, SITE_URL } from '@constants/site'

function readLlmsTxt(): string {
  return readFileSync(join(process.cwd(), 'public', 'llms.txt'), 'utf8')
}

describe('llms.txt', () => {
  it('should open with the site name and the same description the pages use', () => {
    expect(readLlmsTxt().startsWith(`# ${SITE_NAME}\n\n> ${SITE_DESCRIPTION}\n`)).toBe(true)
  })

  it('should link to the recorder and the privacy notice under a section heading', () => {
    const [, ...sections] = readLlmsTxt().split(/^## /m)
    const linkedUrls = [...sections.join('').matchAll(/\]\(([^)]+)\)/g)].map(([, url]) => url)

    expect(linkedUrls).toEqual([SITE_URL, `${SITE_ORIGIN}/privacy`])
  })
})
