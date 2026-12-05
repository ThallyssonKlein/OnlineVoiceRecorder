import type { Metadata } from 'next'
import { HowItWorks } from '@components/HowItWorks'
import { PageIntro } from '@components/PageIntro'
import { StructuredData } from '@components/StructuredData'
import { VoiceRecorder } from '@components/VoiceRecorder'
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE } from '@constants/site'

// Page-level on purpose: in the root layout the canonical URL would also apply to the 404 page.
export const metadata: Metadata = {
  alternates: { canonical: '/' },
  openGraph: { type: 'website', url: '/', siteName: SITE_NAME, title: SITE_TITLE, description: SITE_DESCRIPTION },
  twitter: { card: 'summary_large_image', title: SITE_TITLE, description: SITE_DESCRIPTION },
}

export default function Home() {
  // Anchored to the top: centering would move the recorder when the consent banner loads below.
  return (
    <main className="flex-1 flex flex-col items-center gap-10 bg-white px-6 py-8">
      <PageIntro />
      <VoiceRecorder />
      <HowItWorks />
      <StructuredData />
    </main>
  )
}
