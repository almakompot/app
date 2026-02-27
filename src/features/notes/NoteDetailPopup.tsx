import { useEffect } from 'react'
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
    { label: 'Stress', value: analysis.scores.stress, color: 'var(--color-danger)' },
    { label: 'Mood', value: analysis.scores.mood, color: 'var(--color-success)' },
    { label: 'Alertness', value: analysis.scores.alertness, color: 'var(--color-info)' },
    { label: 'Energy', value: analysis.scores.energy, color: 'var(--color-warning)' },
  ]

  return (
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
          {/* Meta */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${cat.bg} ${cat.text}`}>
              {cat.label}
            </span>
            {analysis.severity && (
              <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-600 capitalize">
                {analysis.severity}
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
                    className="px-2.5 py-1 rounded-full text-xs bg-gray-100 text-gray-700"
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
    </>
  )
}
