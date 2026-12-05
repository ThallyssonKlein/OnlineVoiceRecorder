import robots from './robots'

describe('robots', () => {
  it('should allow every crawler and point to the sitemap', () => {
    expect(robots()).toEqual({
      rules: { userAgent: '*', allow: '/' },
      sitemap: 'https://online-voice-recorder.app/sitemap.xml',
    })
  })
})
