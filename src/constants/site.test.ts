import { SITE_DESCRIPTION } from './site'

const MIN_DESCRIPTION_LENGTH = 120
const MAX_DESCRIPTION_LENGTH = 160

describe('SITE_DESCRIPTION', () => {
  it('should use the space search results usually show', () => {
    expect(SITE_DESCRIPTION.length).toBeGreaterThanOrEqual(MIN_DESCRIPTION_LENGTH)
    expect(SITE_DESCRIPTION.length).toBeLessThanOrEqual(MAX_DESCRIPTION_LENGTH)
  })
})
