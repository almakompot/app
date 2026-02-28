import { useState } from 'react'
import { useAudioRecorder } from './useAudioRecorder'
import { useNotesStore } from '../../stores/useNotesStore'

export function NoteInput() {
  const [text, setText] = useState('')
  const [mode, setMode] = useState<'text' | 'voice'>('voice')
  const [submitted, setSubmitted] = useState(false)
  const [showOverlay, setShowOverlay] = useState(false)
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
      setShowOverlay(false)
      setSubmitted(true)
      setTimeout(() => setSubmitted(false), 3000)
    }
  }

  const handleOpen = () => {
    setShowOverlay(true)
    if (mode === 'voice') {
      startRecording()
    }
  }

  const handleCloseOverlay = () => {
    if (isRecording) stopRecording()
    clearRecording()
    setShowOverlay(false)
  }

  const formatDuration = (s: number) => {
    const m = Math.floor(s / 60)
    const sec = s % 60
    return `${m}:${sec.toString().padStart(2, '0')}`
  }

  return (
    <>
      {/* Floating action button */}
      <button
        onClick={handleOpen}
        className="absolute right-4 bottom-2 w-14 h-14 rounded-full bg-[var(--color-primary)] text-white shadow-lg flex items-center justify-center z-20"
        aria-label="Add note"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="12" y1="5" x2="12" y2="19"/>
          <line x1="5" y1="12" x2="19" y2="12"/>
        </svg>
      </button>

      {submitted && (
        <div className="absolute bottom-18 left-4 right-4 bg-[var(--color-primary)] text-white text-sm text-center py-2 rounded-xl z-20">
          Note saved and analyzed!
        </div>
      )}

      {/* Recording / text overlay */}
      {showOverlay && (
        <div className="fixed inset-0 z-50 flex flex-col">
          {/* Dimmed background — top ~40% */}
          <div className="h-[35%] bg-black/40" onClick={handleCloseOverlay} />

          {/* Teal recording panel — bottom ~65% */}
          <div className="flex-1 flex flex-col bg-[var(--color-primary)] rounded-t-[30px] px-6 pt-5 pb-8 text-white">
            {/* Close button */}
            <div className="flex justify-end mb-4">
              <button onClick={handleCloseOverlay} className="text-white/80">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"/>
                  <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>

            <p className="text-white/70 text-lg mb-2">How are you today?</p>

            {mode === 'text' ? (
              <div className="flex-1 flex flex-col">
                <textarea
                  className="w-full rounded-xl p-3 text-sm resize-none focus:outline-none bg-white/10 text-white placeholder-white/50 border border-white/20 flex-1"
                  placeholder="Describe how you're feeling..."
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                />
                <div className="flex gap-3 mt-4">
                  <button
                    onClick={() => setMode('voice')}
                    className="px-4 py-2 rounded-full bg-white/20 text-sm"
                  >
                    Voice
                  </button>
                  <button
                    onClick={handleSubmit}
                    disabled={creating || !text.trim()}
                    className="flex-1 py-2.5 rounded-full bg-white text-[var(--color-primary)] text-sm font-medium disabled:opacity-50"
                  >
                    {creating ? 'Analyzing...' : 'Save Note'}
                  </button>
                </div>
              </div>
            ) : (
              <>
                {/* Transcript area */}
                <div className="flex-1 mb-6">
                  {isRecording && (
                    <div className="flex items-center gap-2 mb-3">
                      <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                      <span className="text-sm text-white/70">{formatDuration(duration)}</span>
                    </div>
                  )}
                  {audioBlob && !isRecording && (
                    <p className="text-xl font-medium">
                      Recording ready ({formatDuration(duration)})
                    </p>
                  )}
                </div>

                {/* Controls — mic centered, pen at right */}
                <div className="flex items-end justify-center relative pb-2">
                  {isRecording ? (
                    <button
                      onClick={stopRecording}
                      className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center"
                    >
                      <div className="w-6 h-6 rounded bg-white" />
                    </button>
                  ) : audioBlob ? (
                    <div className="flex gap-4">
                      <button
                        onClick={() => { clearRecording(); startRecording() }}
                        className="px-4 py-2 rounded-full bg-white/20 text-sm"
                      >
                        Re-record
                      </button>
                      <button
                        onClick={handleSubmit}
                        disabled={creating}
                        className="px-6 py-2 rounded-full bg-white text-[var(--color-primary)] text-sm font-medium disabled:opacity-50"
                      >
                        {creating ? 'Analyzing...' : 'Save'}
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={startRecording}
                      className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
                        <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
                        <line x1="12" y1="19" x2="12" y2="23"/>
                        <line x1="8" y1="23" x2="16" y2="23"/>
                      </svg>
                    </button>
                  )}

                  {/* Pen button — switch to text */}
                  <button
                    onClick={() => { if (isRecording) stopRecording(); clearRecording(); setMode('text') }}
                    className="absolute right-0 bottom-2 w-10 h-10 flex items-center justify-center"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>
                      <path d="m15 5 4 4"/>
                    </svg>
                  </button>
                </div>
              </>
            )}

            {micError && (
              <p className="mt-3 text-xs text-white/80 text-center">{micError}</p>
            )}
          </div>
        </div>
      )}
    </>
  )
}
