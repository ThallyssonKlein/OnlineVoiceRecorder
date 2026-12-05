import { DownloadIcon } from '@components/icons/DownloadIcon'

interface RecordingPlayerProps {
  audioUrl: string
  isDownloading: boolean
  errorMessage: string | undefined
  onDownload: () => void
}

export function RecordingPlayer({ audioUrl, isDownloading, errorMessage, onDownload }: RecordingPlayerProps) {
  return (
    <div className="w-full flex flex-col gap-2 mt-1">
      <audio controls src={audioUrl} className="w-full" preload="auto" data-testid="recording-audio" />
      {/* The player only appears after a user action; downloading is the safe default for a repeated Enter. */}
      <button
        type="button"
        autoFocus
        onClick={onDownload}
        disabled={isDownloading}
        className="flex items-center justify-center gap-1.5 self-center min-h-11 px-5 rounded-full border border-transparent bg-gray-900 hover:bg-gray-700 text-sm font-medium text-white transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {isDownloading ? 'Converting…' : <DownloadLabel />}
      </button>
      {errorMessage && (
        <p role="alert" className="text-xs text-red-600 text-center">
          {errorMessage}
        </p>
      )}
    </div>
  )
}

function DownloadLabel() {
  return (
    <>
      <DownloadIcon />
      Download MP3
    </>
  )
}
