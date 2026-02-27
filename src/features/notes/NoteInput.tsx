import { useState } from 'react'
import { useAudioRecorder } from './useAudioRecorder'
import { useNotesStore } from '../../stores/useNotesStore'

export function NoteInput() {
  const [text, setText] = useState('')
  const [mode, setMode] = useState<'text' | 'voice'>('voice')
  const [submitted, setSubmitted] = useState(false)
  const { createNote, creating } = useNotesStore()
  const {
    isRecording,
    audioBlob,
    duration,
    error: micError,
    startRecording,
    stopRecording,
    clearRecording,
  } = useAudioRecorder()

  const handleSubmit = async () => {
    if (mode === 'text' && !text.trim()) return
    if (mode === 'voice' && !audioBlob) return

    const result = await createNote(
      mode === 'voice' ? { audio: audioBlob! } : { text: text.trim() },
    )

    if (result) {
      setText('')
      clearRecording()
      setSubmitted(true)
      setTimeout(() => setSubmitted(false), 3000)
    }
  }

  const formatDuration = (s: number) => {
    const m = Math.floor(s / 60)
    const sec = s % 60
    return `${m}:${sec.toString().padStart(2, '0')}`
  }

  return (
    <section className="bg-[var(--color-bg)] rounded-xl p-4">
      <h3 className="text-sm font-medium text-[var(--color-text-secondary)] mb-3">
        Add a Note
      </h3>

      {/* Mode toggle */}
      <div className="flex gap-1 mb-3 bg-gray-100 rounded-lg p-1">
        <button
          onClick={() => setMode('voice')}
          className={`flex-1 py-1.5 text-sm rounded-md transition-colors ${
            mode === 'voice'
              ? 'bg-white shadow-sm font-medium'
              : 'text-[var(--color-text-secondary)]'
          }`}
        >
          Voice
        </button>
        <button
          onClick={() => setMode('text')}
          className={`flex-1 py-1.5 text-sm rounded-md transition-colors ${
            mode === 'text'
              ? 'bg-white shadow-sm font-medium'
              : 'text-[var(--color-text-secondary)]'
          }`}
        >
          Text
        </button>
      </div>

      {mode === 'text' ? (
        <textarea
          className="w-full rounded-lg border border-[var(--color-border)] p-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] bg-[var(--color-surface)]"
          rows={3}
          placeholder="How are you feeling? Describe any symptoms..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      ) : (
        <div className="rounded-lg border border-[var(--color-border)] p-4 bg-[var(--color-surface)] text-center space-y-3">
          {isRecording ? (
            <>
              <div className="flex items-center justify-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[var(--color-danger)] animate-pulse" />
                <span className="text-sm font-medium">Recording...</span>
                <span className="text-sm text-[var(--color-text-secondary)]">
                  {formatDuration(duration)}
                </span>
              </div>
              <button
                onClick={stopRecording}
                className="py-2 px-6 rounded-lg bg-[var(--color-danger)] text-white text-sm font-medium"
              >
                Stop
              </button>
            </>
          ) : audioBlob ? (
            <>
              <p className="text-sm text-[var(--color-success)] font-medium">
                Recording ready ({formatDuration(duration)})
              </p>
              <button
                onClick={clearRecording}
                className="text-xs text-[var(--color-text-secondary)] underline"
              >
                Discard and re-record
              </button>
            </>
          ) : (
            <>
              <button
                onClick={startRecording}
                className="w-14 h-14 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center mx-auto"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
                  <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                  <line x1="12" y1="19" x2="12" y2="23" />
                  <line x1="8" y1="23" x2="16" y2="23" />
                </svg>
              </button>
              <p className="text-xs text-[var(--color-text-secondary)]">
                Tap to start recording
              </p>
            </>
          )}
          {micError && (
            <p className="text-xs text-[var(--color-danger)]">{micError}</p>
          )}
        </div>
      )}

      <button
        onClick={handleSubmit}
        disabled={
          creating ||
          (mode === 'text' && !text.trim()) ||
          (mode === 'voice' && !audioBlob)
        }
        className="w-full mt-3 py-2.5 rounded-lg bg-[var(--color-primary)] text-white text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {creating ? 'Analyzing...' : 'Save Note'}
      </button>

      {submitted && (
        <p className="mt-2 text-sm text-[var(--color-success)] text-center font-medium">
          Note saved and analyzed!
        </p>
      )}
    </section>
  )
}
