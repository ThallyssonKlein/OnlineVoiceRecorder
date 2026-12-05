import { allowGoogleAnalytics, blockGoogleAnalytics, GA_MEASUREMENT_ID } from '@services/googleAnalytics'

const DISABLE_FLAG = `ga-disable-${GA_MEASUREMENT_ID}`

describe('googleAnalytics', () => {
  afterEach(() => {
    jest.restoreAllMocks()
  })

  it('should clear the opt-out flag when analytics is allowed', () => {
    Reflect.set(window, DISABLE_FLAG, true)

    allowGoogleAnalytics()

    expect(Reflect.get(window, DISABLE_FLAG)).toBe(false)
  })

  it('should set the opt-out flag when analytics is blocked', () => {
    jest.spyOn(Document.prototype, 'cookie', 'get').mockReturnValue('')

    blockGoogleAnalytics()

    expect(Reflect.get(window, DISABLE_FLAG)).toBe(true)
  })

  it('should expire only the Google Analytics cookies when analytics is blocked', () => {
    jest.spyOn(Document.prototype, 'cookie', 'get').mockReturnValue('_ga=1; theme=dark; _ga_ABC=2; _gallery=3')
    const writeCookie = jest.spyOn(Document.prototype, 'cookie', 'set').mockImplementation(() => undefined)

    blockGoogleAnalytics()

    const writtenCookies = writeCookie.mock.calls.map(([cookie]) => cookie)
    expect(writtenCookies).toContain('_ga=; Max-Age=0; Path=/')
    expect(writtenCookies).toContain('_ga_ABC=; Max-Age=0; Path=/; Domain=.localhost')
    expect(writtenCookies.some(cookie => /^(theme|_gallery)=/.test(cookie))).toBe(false)
  })
})
