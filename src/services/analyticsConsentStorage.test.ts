import { readStoredConsent, storeConsent, subscribeToConsent } from '@services/analyticsConsentStorage'

describe('analyticsConsentStorage', () => {
  afterEach(() => {
    jest.restoreAllMocks()
  })

  it.each(['granted', 'denied'])('should read a stored %s choice', storedValue => {
    jest.spyOn(Storage.prototype, 'getItem').mockReturnValue(storedValue)

    expect(readStoredConsent()).toBe(storedValue)
  })

  it.each([null, 'maybe'])('should treat the stored value %s as no choice', storedValue => {
    jest.spyOn(Storage.prototype, 'getItem').mockReturnValue(storedValue)

    expect(readStoredConsent()).toBeUndefined()
  })

  it('should persist the choice and notify subscribers', () => {
    const setItem = jest.spyOn(Storage.prototype, 'setItem').mockImplementation(() => undefined)
    const listener = jest.fn()
    const unsubscribe = subscribeToConsent(listener)

    storeConsent('granted')

    expect(setItem).toHaveBeenCalledWith('analytics-consent.v1', 'granted')
    expect(listener).toHaveBeenCalledTimes(1)
    unsubscribe()
  })

  it('should notify subscribers about changes made in another tab until they unsubscribe', () => {
    const listener = jest.fn()
    const unsubscribe = subscribeToConsent(listener)

    window.dispatchEvent(new StorageEvent('storage'))
    unsubscribe()
    window.dispatchEvent(new StorageEvent('storage'))

    expect(listener).toHaveBeenCalledTimes(1)
  })

  it('should let storage failures propagate to the caller', () => {
    jest.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('quota exceeded')
    })

    expect(() => storeConsent('denied')).toThrow('quota exceeded')
  })
})
