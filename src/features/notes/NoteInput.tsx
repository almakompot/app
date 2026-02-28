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

  const handleMicClick = () => {
    if (mode === 'voice') {
      setShowOverlay(true)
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
      {/* Teal input area at bottom of home page */}
      <div className="bg-[var(--color-primary)] rounded-t-[40px] -mx-4 px-6 pt-6 pb-4 text-center">
        <p className="text-white/80 text-lg mb-4">How are you today?</p>

        {mode === 'text' ? (
          <div className="space-y-3">
            <textarea
              className="w-full rounded-xl p-3 text-sm resize-none focus:outline-none bg-white/10 text-white placeholder-white/50 border border-white/20"
              rows={2}
              placeholder="Describe how you're feeling..."
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            <button
              onClick={handleSubmit}
              disabled={creating || !text.trim()}
              className="w-full py-2.5 rounded-xl bg-white text-[var(--color-primary)] text-sm font-medium disabled:opacity-50"
            >
              {creating ? 'Analyzing...' : 'Save Note'}
            </button>
          </div>
        ) : (
          <div className="flex items-center justify-center gap-6">
            {/* Mic button */}
            <button
              onClick={handleMicClick}
              className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
                <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
                <line x1="12" y1="19" x2="12" y2="23"/>
                <line x1="8" y1="23" x2="16" y2="23"/>
              </svg>
            </button>

            {/* Divider */}
            <div className="w-px h-12 bg-white/30" />

            {/* Plus (switch to text) */}
            <button
              onClick={() => setMode('text')}
              className="w-10 h-10 flex items-center justify-center"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="5" x2="12" y2="19"/>
                <line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
            </button>
          </div>
        )}

        {mode === 'text' && (
          <button
            onClick={() => setMode('voice')}
            className="mt-2 text-xs text-white/60 underline"
          >
            Switch to voice
          </button>
        )}

        {submitted && (
          <p className="mt-2 text-sm text-white font-medium">
            Note saved and analyzed!
          </p>
        )}
      </div>

      {/* Voice recording overlay */}
      {showOverlay && (
        <div className="fixed inset-0 z-50 flex flex-col">
          {/* Dimmed background */}
          <div className="flex-1 bg-black/40" onClick={handleCloseOverlay} />

          {/* Teal recording panel */}
          <div className="bg-[var(--color-primary)] rounded-t-[30px] px-6 pt-6 pb-8 text-white">
            {/* Close button */}
            <div className="flex justify-end mb-4">
              <button onClick={handleCloseOverlay} className="text-white/80">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"/>
                  <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>

            <p className="text-white/70 text-lg text-center mb-2">How are you today?</p>

            {/* Transcript area */}
            <div className="min-h-[60px] mb-6">
              {isRecording && (
                <div className="flex items-center gap-2 justify-center mb-2">
                  <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                  <span className="text-sm text-white/70">{formatDuration(duration)}</span>
                </div>
              )}
              {audioBlob && !isRecording && (
                <p className="text-xl font-medium text-center">
                  Recording ready ({formatDuration(duration)})
                </p>
              )}
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center gap-6">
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

              {/* Plus button */}
              <div className="w-px h-12 bg-white/30" />
              <button
                onClick={() => { handleCloseOverlay(); setMode('text') }}
                className="w-10 h-10 flex items-center justify-center"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="12" y1="5" x2="12" y2="19"/>
                  <line x1="5" y1="12" x2="19" y2="12"/>
                </svg>
              </button>
            </div>

            {micError && (
              <p className="mt-3 text-xs text-white/80 text-center">{micError}</p>
            )}
          </div>
        </div>
      )}
    </>
  )
}
