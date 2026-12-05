export type AnalyticsConsentChoice = 'granted' | 'denied'

// Bump the version when the purposes change, so visitors are asked again.
const STORAGE_KEY_ANALYTICS_CONSENT = 'analytics-consent.v1'
const CONSENT_CHANGE_EVENT = 'analytics-consent-change'

export function readStoredConsent(): AnalyticsConsentChoice | undefined {
  const storedValue = window.localStorage.getItem(STORAGE_KEY_ANALYTICS_CONSENT)
  if (storedValue === 'granted' || storedValue === 'denied') return storedValue

  return undefined
}

export function storeConsent(consent: AnalyticsConsentChoice): void {
  window.localStorage.setItem(STORAGE_KEY_ANALYTICS_CONSENT, consent)
  window.dispatchEvent(new Event(CONSENT_CHANGE_EVENT))
}

export function subscribeToConsent(listener: () => void): () => void {
  // 'storage' covers other tabs; the browser does not fire it in the tab that wrote the value.
  window.addEventListener('storage', listener)
  window.addEventListener(CONSENT_CHANGE_EVENT, listener)

  return () => {
    window.removeEventListener('storage', listener)
    window.removeEventListener(CONSENT_CHANGE_EVENT, listener)
  }
}
