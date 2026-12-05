const STEPS = [
  'Press Record and allow access to your microphone.',
  'Pause or stop when you are done, then listen to the result.',
  'Download your recording as an MP3 file.',
]

export function HowItWorks() {
  return (
    <section className="max-w-md text-sm text-gray-600">
      <h2 className="text-base font-medium text-gray-900 text-center">How it works</h2>
      <ol className="mt-3 list-decimal space-y-1 pl-5">
        {STEPS.map(step => (
          <li key={step}>{step}</li>
        ))}
      </ol>
      <p className="mt-3 text-center">
        Your audio is recorded and converted to MP3 on your device. It is not uploaded to a server.
      </p>
    </section>
  )
}
