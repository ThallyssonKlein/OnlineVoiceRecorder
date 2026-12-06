import type { Metadata } from 'next'
import Link from 'next/link'
import { SITE_NAME } from '@constants/site'

export const metadata: Metadata = {
  title: `Page not found | ${SITE_NAME}`,
}

export default function NotFound() {
  return (
    <main className="flex-1 flex flex-col items-center gap-4 bg-white px-6 py-16 text-center">
      <h1 className="text-2xl font-semibold text-gray-900">Page not found</h1>
      <p className="text-sm text-gray-600">There is nothing at this address.</p>
      <Link
        href="/"
        className="flex items-center justify-center min-h-11 px-5 rounded-full bg-gray-900 hover:bg-gray-700 text-sm font-medium text-white transition-colors"
      >
        Back to the recorder
      </Link>
    </main>
  )
}
