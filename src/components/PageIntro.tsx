import { SITE_NAME } from '@constants/site'

export function PageIntro() {
  return (
    <header className="max-w-md text-center">
      <h1 className="text-2xl font-semibold text-gray-900">{SITE_NAME}</h1>
      <p className="mt-2 text-sm text-gray-600">
        Record your voice in the browser and download it as an MP3. Free, with no sign-up.
      </p>
    </header>
  )
}
