import sitemap from './sitemap'

describe('sitemap', () => {
  it('should list the home page as the only URL', () => {
    expect(sitemap()).toEqual([{ url: 'https://online-voice-recorder.app/' }])
  })
})
