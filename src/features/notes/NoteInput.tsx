import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { useAudioRecorder } from './useAudioRecorder'
import { useNotesStore } from '../../stores/useNotesStore'

const HELPER_PROMPTS = [
  'How are you feeling today?',
  'Any pain or discomfort?',
  "How's your energy level?",
  'How did you sleep last night?',
]

type OverlayState = 'closed' | 'opening' | 'open' | 'closing'

export function NoteInput() {
  const [text, setText] = useState('')
  const [mode, setMode] = useState<'voice' | 'text'>('voice')
  const [overlay, setOverlay] = useState<OverlayState>('closed')
  const [submitted, setSubmitted] = useState(false)
  const { createNote, creating, error: submitError } = useNotesStore()
  const [localError, setLocalError] = useState<string | null>(null)
  const {
    isRecording,
    transcript,
    duration,
    error: micError,
    startRecording,
    stopRecording,
    clearRecording,
  } = useAudioRecorder()

  // Track whether the balloon should be expanded (needs a frame delay for CSS transition)
  const [expanded, setExpanded] = useState(false)

  useEffect(() => {
    if (overlay === 'opening') {
      // Force a layout frame at height 0, then expand
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setExpanded(true))
      })
    } else if (overlay === 'closing') {
      setExpanded(false)
    }
  }, [overlay])

  const isOpen = overlay === 'open' || overlay === 'opening'

  const handleOpen = () => {
    setLocalError(null)
    setOverlay('opening')
    // Mark fully open after transition completes
    setTimeout(() => setOverlay('open'), 400)
  }

  const handleClose = () => {
    if (isRecording) stopRecording()
    clearRecording()
    setText('')
    setOverlay('closing')
    setTimeout(() => {
      setOverlay('closed')
      setExpanded(false)
      setMode('voice')
    }, 350)
  }

  const handleSubmit = async () => {
    if (mode === 'text' && !text.trim()) return
    if (mode === 'voice' && !transcript) return

    const result = await createNote(
      { text: mode === 'voice' ? transcript! : text.trim() },
    )

    if (result) {
      setText('')
      clearRecording()
      setOverlay('closing')
      setTimeout(() => {
        setOverlay('closed')
        setExpanded(false)
        setMode('voice')
      }, 350)
      setSubmitted(true)
      setTimeout(() => setSubmitted(false), 3000)
    }
  }

  const handleMicToggle = () => {
    setLocalError(null)
    if (isRecording) {
      stopRecording()
    } else {
      clearRecording()
      startRecording()
    }
  }

  const formatDuration = (s: number) => {
    const m = Math.floor(s / 60)
    const sec = s % 60
    return `${m}:${sec.toString().padStart(2, '0')}`
  }

  const voiceState = isRecording
    ? 'recording'
    : creating
      ? 'processing'
      : transcript
        ? 'done'
        : 'idle'

  return (
    <>
      {/* FAB — always rendered, + fades out when balloon opens */}
      <button
        onClick={handleOpen}
        className="w-14 h-14 rounded-full bg-[var(--color-primary)] text-white shadow-lg flex items-center justify-center relative z-40"
        aria-label="Add note"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24"
          fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
          className={`transition-opacity duration-150 ${isOpen ? 'opacity-0' : 'opacity-100'}`}
        >
          <line x1="12" y1="5" x2="12" y2="19"/>
          <line x1="5" y1="12" x2="19" y2="12"/>
        </svg>
      </button>

      {/* Portal: toast + overlay rendered on document.body to escape overflow-hidden */}
      {createPortal(
        <>
          {submitted && (
            <div className="fixed bottom-24 left-4 right-4 max-w-lg mx-auto bg-[var(--color-primary)] text-white text-sm text-center py-2 rounded-xl z-[60]">
              Note saved and analyzed!
            </div>
          )}

          {overlay !== 'closed' && (
            <div className="fixed inset-0 z-50">
          {/* Dimmed backdrop */}
          <div
            className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${
              expanded ? 'opacity-100' : 'opacity-0'
            }`}
            onClick={handleClose}
          />

          {/* Expanding teal balloon from bottom center */}
          <div
            className="absolute bottom-0 left-0 right-0 bg-[var(--color-primary)] rounded-t-[30px] overflow-hidden"
            style={{
              height: expanded ? '65%' : '0%',
              transition: 'height 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
            }}
          >
            {/* Inner content — fades in after balloon expands */}
            <div
              className="flex flex-col h-full px-6 pt-5 pb-8 text-white"
              style={{
                opacity: overlay === 'open' ? 1 : 0,
                transition: 'opacity 0.2s ease-in 0.15s',
              }}
            >
              {/* Top bar: spacer | mode toggle | close */}
              <div className="flex items-center justify-between mb-6">
                <div className="w-10" />

                {/* Mode toggle pill */}
                <div className="flex gap-1 bg-white/15 rounded-full p-1">
                  <button
                    onClick={() => { if (isRecording) stopRecording(); clearRecording(); setMode('voice') }}
                    className={`p-2.5 rounded-full transition-colors ${
                      mode === 'voice' ? 'bg-white/25 text-white' : 'text-white/40'
                    }`}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
                      <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
                      <line x1="12" y1="19" x2="12" y2="23"/>
                      <line x1="8" y1="23" x2="16" y2="23"/>
                    </svg>
                  </button>
                  <button
                    onClick={() => { if (isRecording) stopRecording(); clearRecording(); setMode('text') }}
                    className={`p-2.5 rounded-full transition-colors ${
                      mode === 'text' ? 'bg-white/25 text-white' : 'text-white/40'
                    }`}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>
                      <path d="m15 5 4 4"/>
                    </svg>
                  </button>
                </div>

                {/* Close */}
                <button onClick={handleClose} className="w-10 h-10 flex items-center justify-center text-white/70">
                  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18"/>
                    <line x1="6" y1="6" x2="18" y2="18"/>
                  </svg>
                </button>
              </div>

              {/* === VOICE MODE === */}
              {mode === 'voice' ? (
                <div className="flex-1 flex flex-col">
                  {/* Prompts or result */}
                  <div className="flex-1">
                    {voiceState === 'done' ? (
                      <div>
                        <p className="text-white/60 text-xs uppercase tracking-wider mb-2">Transcription</p>
                        <p className="text-white text-sm leading-relaxed">{transcript}</p>
                      </div>
                    ) : voiceState === 'recording' && transcript ? (
                      <div>
                        <p className="text-white/60 text-xs uppercase tracking-wider mb-2">Listening...</p>
                        <p className="text-white/80 text-sm leading-relaxed italic">{transcript}</p>
                      </div>
                    ) : (
                      <div>
                        <ul className="space-y-2.5">
                          {HELPER_PROMPTS.map((p) => (
                            <li key={p} className="flex items-start gap-2.5 text-white/80 text-sm">
                              <span className="w-1.5 h-1.5 rounded-full bg-white/40 mt-1.5 shrink-0" />
                              {p}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {/* Mic area */}
                  <div className="flex flex-col items-center gap-4 pb-2">
                    {voiceState === 'recording' && (
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                        <span className="text-sm text-white/70">{formatDuration(duration)}</span>
                      </div>
                    )}

                    {voiceState === 'processing' ? (
                      <div className="flex flex-col items-center gap-3">
                        <div className="relative w-20 h-20 flex items-center justify-center">
                          <div className="absolute inset-0 rounded-full border-[3px] border-white/20 border-t-white animate-spin" />
                          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
                            <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
                            <line x1="12" y1="19" x2="12" y2="23"/>
                            <line x1="8" y1="23" x2="16" y2="23"/>
                          </svg>
                        </div>
                        <span className="text-sm text-white/70">Analyzing...</span>
                      </div>
                    ) : voiceState === 'done' ? (
                      <div className="flex gap-4">
                        <button
                          onClick={() => { clearRecording(); startRecording() }}
                          className="px-5 py-2.5 rounded-full bg-white/20 text-sm"
                        >
                          Re-record
                        </button>
                        <button
                          onClick={handleSubmit}
                          disabled={creating}
                          className="px-8 py-2.5 rounded-full bg-white text-[var(--color-primary)] text-sm font-semibold disabled:opacity-50"
                        >
                          Save
                        </button>
                      </div>
                    ) : (
                      <button onClick={handleMicToggle} className="relative w-20 h-20 rounded-full flex items-center justify-center">
                        {isRecording && (
                          <>
                            <span className="absolute inset-0 rounded-full bg-white/20 animate-ping" />
                            <span className="absolute inset-1 rounded-full bg-white/10 animate-pulse" />
                          </>
                        )}
                        <div className={`relative z-10 w-16 h-16 rounded-full flex items-center justify-center transition-colors ${
                          isRecording ? 'bg-white text-[var(--color-primary)]' : 'bg-white/20 text-white'
                        }`}>
                          {isRecording ? (
                            <div className="w-6 h-6 rounded-sm bg-[var(--color-primary)]" />
                          ) : (
                            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
                              <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
                              <line x1="12" y1="19" x2="12" y2="23"/>
                              <line x1="8" y1="23" x2="16" y2="23"/>
                            </svg>
                          )}
                        </div>
                      </button>
                    )}
                  </div>

                  {(micError || localError || submitError) && (
                    <p className="text-xs text-white/80 text-center mt-2">{micError || localError || submitError}</p>
                  )}
                </div>
              ) : (
                /* === TEXT MODE === */
                <div className="flex-1 flex flex-col">

                  <textarea
                    className="w-full rounded-2xl p-4 text-sm resize-none focus:outline-none bg-white/10 text-white placeholder-white/40 border border-white/15 flex-1"
                    placeholder={HELPER_PROMPTS.join('\n')}
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    autoFocus
                  />
                  {submitError && (
                    <p className="text-xs text-white/80 text-center mt-2">{submitError}</p>
                  )}
                  <button
                    onClick={handleSubmit}
                    disabled={creating || !text.trim()}
                    className="mt-4 w-full py-3 rounded-full bg-white text-[var(--color-primary)] text-sm font-semibold disabled:opacity-50"
                  >
                    {creating ? 'Analyzing...' : 'Save Note'}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
          )}
        </>,
        document.body,
      )}
    </>
  )
}
