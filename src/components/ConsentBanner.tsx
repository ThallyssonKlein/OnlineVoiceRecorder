'use client'

import { useEffect, useId, useRef } from 'react'
import { PrivacyLink } from '@components/PrivacyLink'
import type { AnalyticsConsentChoice } from '@services/analyticsConsentStorage'

// Both choices share one style on purpose: rejecting must be as easy as accepting.
const CHOICE_CLASS_NAME =
  'min-w-28 px-4 py-2 rounded-full border border-gray-300 bg-white hover:bg-gray-100 text-gray-800'

interface ConsentBannerProps {
  shouldFocus: boolean
  onChoose: (consent: AnalyticsConsentChoice) => void
}

export function ConsentBanner({ shouldFocus, onChoose }: ConsentBannerProps) {
  const titleId = useId()
  const bannerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (shouldFocus) bannerRef.current?.focus()
  }, [shouldFocus])

  return (
    <section
      ref={bannerRef}
      tabIndex={-1}
      aria-labelledby={titleId}
      className="flex flex-col items-center gap-3 border-t border-gray-200 bg-gray-50 px-6 py-4 text-center text-sm text-gray-700"
    >
      <h2 id={titleId} className="font-medium text-gray-900">
        Analytics cookies
      </h2>
      <p className="max-w-md">
        We use Google Analytics to understand how this site is used. It sets cookies and sends usage data to Google only
        if you accept. Your recordings stay on your device.
      </p>
      <PrivacyLink />
      <div className="flex gap-3">
        <button type="button" onClick={() => onChoose('denied')} className={CHOICE_CLASS_NAME}>
          Reject
        </button>
        <button type="button" onClick={() => onChoose('granted')} className={CHOICE_CLASS_NAME}>
          Accept
        </button>
      </div>
    </section>
  )
}
