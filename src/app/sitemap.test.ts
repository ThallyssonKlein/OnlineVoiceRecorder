import sitemap from './sitemap'

describe('sitemap', () => {
  it('should list the home page and the privacy notice', () => {
    expect(sitemap()).toEqual([
      { url: 'https://online-voice-recorder.app/' },
      { url: 'https://online-voice-recorder.app/privacy' },
    ])
  })
})
