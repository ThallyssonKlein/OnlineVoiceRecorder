import { useEffect, useState, useSyncExternalStore } from 'react'
import { readStoredConsent, storeConsent, subscribeToConsent } from '@services/analyticsConsentStorage'
import type { AnalyticsConsentChoice } from '@services/analyticsConsentStorage'
import { allowGoogleAnalytics, blockGoogleAnalytics } from '@services/googleAnalytics'
import { logger } from '@services/logger'

export type AnalyticsConsentStatus = AnalyticsConsentChoice | 'undecided' | 'loading'

interface UseAnalyticsConsentResult {
  status: AnalyticsConsentStatus
  chooseConsent: (consent: AnalyticsConsentChoice) => void
}

export function useAnalyticsConsent(): UseAnalyticsConsentResult {
  const storedStatus = useSyncExternalStore(subscribeToConsent, getStoredStatus, getPrerenderStatus)
  const [unsavedConsent, setUnsavedConsent] = useState<AnalyticsConsentChoice | undefined>(undefined)
  const status = unsavedConsent ?? storedStatus

  useEffect(() => {
    if (status === 'loading') return
    if (status === 'granted') {
      allowGoogleAnalytics()
      return
    }

    blockGoogleAnalytics()
  }, [status])

  const chooseConsent = (consent: AnalyticsConsentChoice) => {
    try {
      storeConsent(consent)
      setUnsavedConsent(undefined)
    } catch (err: unknown) {
      logger.warn(`[useAnalyticsConsent] choice not saved, applying it to this visit only: ${String(err)}`)
      setUnsavedConsent(consent)
    }
  }

  return { status, chooseConsent }
}

let hasReportedReadFailure = false

function getStoredStatus(): AnalyticsConsentStatus {
  try {
    return readStoredConsent() ?? 'undecided'
  } catch (err: unknown) {
    // React calls this on every render, so the failure is reported only once.
    if (!hasReportedReadFailure) {
      logger.warn(`[useAnalyticsConsent] stored choice could not be read: ${String(err)}`)
      hasReportedReadFailure = true
    }

    return 'undecided'
  }
}

// The static HTML cannot know the visitor's choice.
function getPrerenderStatus(): AnalyticsConsentStatus {
  return 'loading'
}
