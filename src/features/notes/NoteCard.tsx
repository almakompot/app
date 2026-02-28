import type { Note, Category } from '../../types/note'

const categoryLabels: Record<Category, string> = {
  info: 'Info',
  injury: 'Injury',
  illness: 'Illness',
}

interface Props {
  note: Note
  onClick: () => void
}

export function NoteCard({ note, onClick }: Props) {
  return (
    <button
      onClick={onClick}
      className="w-full text-left bg-white rounded-2xl p-4 active:scale-[0.98] transition-transform"
    >
      {/* Trend warning */}
      {note.trendWarning && (
        <div className="flex items-center gap-1.5 mb-2 px-2 py-1 rounded-lg bg-amber-50 text-amber-700 text-[11px] font-medium">
          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/>
            <line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
          </svg>
          {note.trendWarning}
        </div>
      )}

      {/* Title + summary on left, mini table on right */}
      <div className="flex gap-3">
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-semibold text-[var(--color-primary)]">{note.analysis.title}</h3>
          <p className="text-xs text-[var(--color-text-secondary)] mt-1 line-clamp-2">
            {note.analysis.summary}
          </p>
        </div>

        <table className="shrink-0 text-[11px] text-gray-500 border-separate border-spacing-0">
          <tbody>
            <tr>
              <td className="pr-2 py-0.5 font-medium text-gray-400">Type</td>
              <td className="py-0.5 capitalize">{categoryLabels[note.analysis.category]}</td>
            </tr>
            <tr>
              <td className="pr-2 py-0.5 font-medium text-gray-400">Severity</td>
              <td className="py-0.5 capitalize">{note.analysis.severity ?? '—'}</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Symptom chips */}
      {note.analysis.symptoms.length > 0 && (
        <div className="flex items-center gap-1.5 mt-3 flex-wrap">
          {note.analysis.symptoms.slice(0, 3).map((s) => (
            <span key={s} className="inline-flex px-2 py-0.5 rounded-full text-[10px] bg-gray-100 text-gray-600 capitalize">
              {s}
            </span>
          ))}
          {note.analysis.symptoms.length > 3 && (
            <span className="text-[10px] text-gray-400">
              +{note.analysis.symptoms.length - 3}
            </span>
          )}
        </div>
      )}
    </button>
  )
}
