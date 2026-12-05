import type { Metadata } from 'next'
import Link from 'next/link'
import { PrivacyArticle } from '@components/PrivacyArticle'
import { PRIVACY_NOTICES } from '@constants/privacyNotice'

export const metadata: Metadata = {
  title: 'Privacy notice | Online Voice Recorder',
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
