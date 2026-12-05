import Link from 'next/link'
import { PRIVACY_NOTICE_PATH } from '@constants/privacyNotice'

// Opens in a new tab: navigating away would unmount the recorder and discard an unsaved recording.
export function PrivacyLink() {
  return (
    <Link
      href={PRIVACY_NOTICE_PATH}
      target="_blank"
      className="self-center px-3 py-1 text-xs text-gray-600 underline hover:text-gray-900"
    >
      Privacy notice (opens in a new tab)
    </Link>
  )
}
