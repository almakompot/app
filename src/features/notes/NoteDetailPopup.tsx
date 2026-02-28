import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import type { Note, Category } from '../../types/note'
import { formatDate, formatTime } from '../../utils/formatDate'

const categoryStyles: Record<Category, { bg: string; text: string; label: string }> = {
  info: { bg: 'bg-blue-100', text: 'text-blue-700', label: 'Info' },
  injury: { bg: 'bg-orange-100', text: 'text-orange-700', label: 'Injury' },
  illness: { bg: 'bg-red-100', text: 'text-red-700', label: 'Illness' },
}

interface Props {
  note: Note
  onClose: () => void
}

export function NoteDetailPopup({ note, onClose }: Props) {
  const cat = categoryStyles[note.analysis.category]
  const { analysis } = note

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [onClose])

  const scores = [
    { label: 'Mood', value: analysis.scores.mood, color: 'var(--color-success)' },
    { label: 'Stress Level', value: analysis.scores.stressLevel, color: 'var(--color-info)' },
    { label: 'Energy', value: analysis.scores.energy, color: 'var(--color-warning)' },
  ]

  return createPortal(
    <>
      <div className="fixed inset-0 z-40 bg-black/40" onClick={onClose} />
      <div role="dialog" aria-modal="true" className="fixed inset-x-0 bottom-0 z-50 h-[80vh] max-w-lg mx-auto bg-[var(--color-surface)] rounded-t-2xl shadow-xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--color-border)]">
          <h2 className="text-base font-semibold truncate pr-4">
            {analysis.title}
          </h2>
          <button
            onClick={onClose}
            className="shrink-0 w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 text-lg"
            aria-label="Close"
          >
            &times;
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-5">
          {/* Trend warning */}
          {note.trendWarning && (
            <div className="flex items-start gap-2 px-3 py-2.5 rounded-xl bg-amber-50 border border-amber-200">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-amber-600 shrink-0 mt-0.5">
                <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/>
                <line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
              </svg>
              <div>
                <p className="text-xs font-semibold text-amber-800">Trend Warning</p>
                <p className="text-xs text-amber-700 mt-0.5">{note.trendWarning}</p>
              </div>
            </div>
          )}

          {/* Meta */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${cat.bg} ${cat.text}`}>
              {cat.label}
            </span>
            {analysis.severity && (
              <span className={`px-2 py-0.5 rounded-full text-xs font-medium capitalize
                ${analysis.severity === 'high' || analysis.severity === 'critical'
                  ? 'bg-red-100 text-red-700'
                  : analysis.severity === 'medium'
                    ? 'bg-yellow-100 text-yellow-700'
                    : 'bg-green-100 text-green-700'
                }`}>
                {analysis.severity} severity
              </span>
            )}
            <span className="text-xs text-[var(--color-text-secondary)]">
              {formatDate(note.createdAt)} at {formatTime(note.createdAt)}
            </span>
          </div>

          {/* Summary */}
          <div>
            <h4 className="text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider mb-1">
              AI Summary
            </h4>
            <p className="text-sm leading-relaxed">{analysis.summary}</p>
          </div>

          {/* Transcript */}
          <div>
            <h4 className="text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider mb-1">
              Original {note.inputType === 'voice' ? 'Transcription' : 'Text'}
            </h4>
            <p className="text-sm leading-relaxed text-[var(--color-text-secondary)] bg-[var(--color-bg)] rounded-lg p-3">
              {note.transcript}
            </p>
          </div>

          {/* Symptoms */}
          {analysis.symptoms.length > 0 && (
            <div>
              <h4 className="text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider mb-2">
                Symptoms
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {analysis.symptoms.map((s) => (
                  <span
                    key={s}
                    className="px-2.5 py-1 rounded-full text-xs bg-gray-100 text-gray-700 capitalize"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Scores */}
          <div>
            <h4 className="text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider mb-2">
              Health Scores
            </h4>
            <div className="grid grid-cols-2 gap-3">
              {scores.map((s) => (
                <div key={s.label} className="bg-[var(--color-bg)] rounded-lg p-3">
                  <p className="text-xs text-[var(--color-text-secondary)]">{s.label}</p>
                  <div className="flex items-end gap-1">
                    <span className="text-xl font-bold" style={{ color: s.color }}>
                      {s.value ?? '--'}
                    </span>
                    <span className="text-xs text-[var(--color-text-secondary)] mb-0.5">/10</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>,
    document.body,
  )
}
