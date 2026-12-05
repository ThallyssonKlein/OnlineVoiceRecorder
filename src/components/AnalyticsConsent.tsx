'use client'

import { useState } from 'react'
import type { ReactNode } from 'react'
import { GoogleAnalytics } from '@next/third-parties/google'
import { ConsentBanner } from '@components/ConsentBanner'
import { PrivacyLink } from '@components/PrivacyLink'
import { useAnalyticsConsent } from '@hooks/useAnalyticsConsent'
import type { AnalyticsConsentChoice } from '@services/analyticsConsentStorage'
import { GA_MEASUREMENT_ID } from '@services/googleAnalytics'

export function AnalyticsConsent() {
  const { status, chooseConsent } = useAnalyticsConsent()
  const [isReopened, setIsReopened] = useState(false)
  const [hasJustChosen, setHasJustChosen] = useState(false)

  // Part of the static HTML, so crawlers and visitors without JavaScript can reach the notice.
  if (status === 'loading') {
    return (
      <ConsentFooter>
        <PrivacyLink />
      </ConsentFooter>
    )
  }

  const handleChoose = (consent: AnalyticsConsentChoice) => {
    chooseConsent(consent)
    setIsReopened(false)
    setHasJustChosen(true)
  }

  const isBannerOpen = status === 'undecided' || isReopened

  return (
    <>
      {status === 'granted' && <GoogleAnalytics gaId={GA_MEASUREMENT_ID} />}
      {isBannerOpen ? (
        <ConsentBanner shouldFocus={isReopened} onChoose={handleChoose} />
      ) : (
        <ConsentFooter>
          <button
            type="button"
            autoFocus={hasJustChosen}
            onClick={() => setIsReopened(true)}
            className="px-3 py-1 text-xs text-gray-600 underline hover:text-gray-900"
          >
            Cookie settings
          </button>
          <PrivacyLink />
        </ConsentFooter>
      )}
    </>
  )
}

function ConsentFooter({ children }: { children: ReactNode }) {
  return <footer className="flex flex-wrap justify-center gap-2 pb-3">{children}</footer>
}
