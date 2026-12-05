import type { Metadata } from 'next'
import Link from 'next/link'
import { PrivacyArticle } from '@components/PrivacyArticle'
import { PRIVACY_NOTICE_PATH, PRIVACY_NOTICES } from '@constants/privacyNotice'
import { SITE_NAME } from '@constants/site'

const PAGE_TITLE = `Privacy notice | ${SITE_NAME}`
const PAGE_DESCRIPTION =
  'Privacy notice in English and Portuguese: recordings stay in your browser, Google Analytics loads only with consent, and you can use your LGPD rights.'
// A page-level openGraph object drops the image inherited from app/opengraph-image.png, so it is declared again.
const SOCIAL_IMAGE = {
  url: '/opengraph-image.png',
  width: 1200,
  height: 630,
  alt: 'Online Voice Recorder: record in your browser and download as MP3',
}

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: PRIVACY_NOTICE_PATH },
  openGraph: {
    type: 'website',
    url: PRIVACY_NOTICE_PATH,
    siteName: SITE_NAME,
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [SOCIAL_IMAGE],
  },
  twitter: { card: 'summary_large_image', title: PAGE_TITLE, description: PAGE_DESCRIPTION, images: [SOCIAL_IMAGE] },
}

export default function PrivacyPage() {
  return (
    <main className="flex-1 w-full max-w-2xl mx-auto flex flex-col gap-10 bg-white px-6 py-10 text-sm leading-6 text-gray-800">
      <header className="flex flex-col gap-3">
        <h1 className="text-2xl font-semibold text-gray-900">Privacy notice</h1>
        <nav aria-label="Language" className="flex gap-4">
          <a href="#english" className="underline">
            English
          </a>
          <a href="#portugues" lang="pt-BR" className="underline">
            Português
          </a>
        </nav>
        <Link href="/" className="w-fit underline">
          Back to the recorder
        </Link>
      </header>
      {PRIVACY_NOTICES.map(notice => (
        <PrivacyArticle key={notice.id} notice={notice} />
      ))}
    </main>
  )
}
