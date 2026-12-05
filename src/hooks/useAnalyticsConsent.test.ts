import { act, renderHook } from '@testing-library/react'
import { useAnalyticsConsent } from '@hooks/useAnalyticsConsent'
import { readStoredConsent, storeConsent, subscribeToConsent } from '@services/analyticsConsentStorage'
import { allowGoogleAnalytics, blockGoogleAnalytics } from '@services/googleAnalytics'

jest.mock('@services/analyticsConsentStorage', () => ({
  readStoredConsent: jest.fn(),
  storeConsent: jest.fn(),
  subscribeToConsent: jest.fn(),
}))
jest.mock('@services/googleAnalytics', () => ({
  allowGoogleAnalytics: jest.fn(),
  blockGoogleAnalytics: jest.fn(),
}))
jest.mock('@services/logger', () => ({ logger: { info: jest.fn(), warn: jest.fn(), error: jest.fn() } }))

describe('useAnalyticsConsent', () => {
  afterEach(() => {
    jest.resetAllMocks()
  })

  it('should be undecided and keep analytics blocked when nothing is stored', () => {
    jest.mocked(subscribeToConsent).mockReturnValue(() => undefined)

    const { result } = renderHook(() => useAnalyticsConsent())

    expect(result.current.status).toBe('undecided')
    expect(blockGoogleAnalytics).toHaveBeenCalled()
    expect(allowGoogleAnalytics).not.toHaveBeenCalled()
  })

  it('should allow analytics when consent was previously granted', () => {
    jest.mocked(subscribeToConsent).mockReturnValue(() => undefined)
    jest.mocked(readStoredConsent).mockReturnValue('granted')

    const { result } = renderHook(() => useAnalyticsConsent())

    expect(result.current.status).toBe('granted')
    expect(allowGoogleAnalytics).toHaveBeenCalled()
    expect(blockGoogleAnalytics).not.toHaveBeenCalled()
  })

  it('should store a new choice and block analytics when consent is withdrawn', () => {
    let storedConsent: 'granted' | 'denied' = 'granted'
    let notify: () => void = () => undefined
    jest.mocked(subscribeToConsent).mockImplementation(listener => {
      notify = listener
      return () => undefined
    })
    jest.mocked(readStoredConsent).mockImplementation(() => storedConsent)
    jest.mocked(storeConsent).mockImplementation(consent => {
      storedConsent = consent
      notify()
    })
    const { result } = renderHook(() => useAnalyticsConsent())

    act(() => result.current.chooseConsent('denied'))

    expect(storeConsent).toHaveBeenCalledWith('denied')
    expect(result.current.status).toBe('denied')
    expect(blockGoogleAnalytics).toHaveBeenCalled()
  })

  it('should apply the choice to the current visit when it cannot be saved', () => {
    jest.mocked(subscribeToConsent).mockReturnValue(() => undefined)
    jest.mocked(storeConsent).mockImplementation(() => {
      throw new Error('storage blocked')
    })
    const { result } = renderHook(() => useAnalyticsConsent())

    act(() => result.current.chooseConsent('granted'))

    expect(result.current.status).toBe('granted')
  })

  it('should stay undecided when the stored choice cannot be read', () => {
    jest.mocked(subscribeToConsent).mockReturnValue(() => undefined)
    jest.mocked(readStoredConsent).mockImplementation(() => {
      throw new Error('storage blocked')
    })

    const { result } = renderHook(() => useAnalyticsConsent())

    expect(result.current.status).toBe('undecided')
  })
})
