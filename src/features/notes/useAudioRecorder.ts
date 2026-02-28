import { useState, useRef, useCallback, useEffect } from 'react'

// Extend Window for vendor-prefixed SpeechRecognition
const SpeechRecognition =
  (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition

interface AudioRecorderState {
  isRecording: boolean
  transcript: string | null
  duration: number
  error: string | null
  startRecording: () => void
  stopRecording: () => void
  clearRecording: () => void
}

export function useAudioRecorder(): AudioRecorderState {
  const [isRecording, setIsRecording] = useState(false)
  const [transcript, setTranscript] = useState<string | null>(null)
  const [duration, setDuration] = useState(0)
  const [error, setError] = useState<string | null>(null)

  const recognitionRef = useRef<any>(null)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const startTime = useRef(0)
  const partialRef = useRef('')

  const startRecording = useCallback(() => {
    if (!SpeechRecognition) {
      setError('Speech recognition is not supported in this browser.')
      return
    }

    setError(null)
    setTranscript(null)
    setDuration(0)
    partialRef.current = ''

    const recognition = new SpeechRecognition()
    recognition.continuous = true
    recognition.interimResults = true
    recognition.lang = 'en-US'

    recognition.onresult = (event: any) => {
      let final = ''
      let interim = ''
      for (let i = 0; i < event.results.length; i++) {
        const result = event.results[i]
        if (result.isFinal) {
          final += result[0].transcript
        } else {
          interim += result[0].transcript
        }
      }
      partialRef.current = final
      setTranscript(final + interim || null)
    }

    recognition.onerror = (event: any) => {
      if (event.error === 'no-speech') {
        setError('No speech detected. Please try again.')
      } else if (event.error === 'not-allowed') {
        setError('Microphone access denied. Please allow microphone access.')
      } else {
        setError(`Speech recognition error: ${event.error}`)
      }
      setIsRecording(false)
      if (timerRef.current) clearInterval(timerRef.current)
    }

    recognition.onend = () => {
      // Finalize transcript with whatever we collected
      if (partialRef.current) {
        setTranscript(partialRef.current)
      }
      setIsRecording(false)
      if (timerRef.current) clearInterval(timerRef.current)
    }

    recognitionRef.current = recognition
    recognition.start()
    setIsRecording(true)
    startTime.current = Date.now()

    timerRef.current = setInterval(() => {
      setDuration(Math.floor((Date.now() - startTime.current) / 1000))
    }, 1000)
  }, [])

  const stopRecording = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.stop()
    }
  }, [])

  const clearRecording = useCallback(() => {
    setTranscript(null)
    setDuration(0)
  }, [])

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
      if (recognitionRef.current) {
        try { recognitionRef.current.abort() } catch {}
      }
    }
  }, [])

  return {
    isRecording,
    transcript,
    duration,
    error,
    startRecording,
    stopRecording,
    clearRecording,
  }
}
