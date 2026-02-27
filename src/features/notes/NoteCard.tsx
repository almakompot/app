import type { Note, Category } from '../../types/note'
import { formatRelative } from '../../utils/formatDate'

const categoryStyles: Record<Category, { bg: string; text: string; label: string }> = {
  info: { bg: 'bg-blue-100', text: 'text-blue-700', label: 'Info' },
  injury: { bg: 'bg-orange-100', text: 'text-orange-700', label: 'Injury' },
  illness: { bg: 'bg-red-100', text: 'text-red-700', label: 'Illness' },
}

interface Props {
  note: Note
  onClick: () => void
}

export function NoteCard({ note, onClick }: Props) {
  const cat = categoryStyles[note.analysis.category]

  return (
    <button
      onClick={onClick}
      className="w-full text-left bg-[var(--color-surface)] rounded-xl p-4 shadow-sm border border-[var(--color-border)] active:scale-[0.98] transition-transform"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-semibold truncate">{note.analysis.title}</h3>
          <p className="text-xs text-[var(--color-text-secondary)] mt-0.5 line-clamp-2">
            {note.analysis.summary}
          </p>
        </div>
        <span className="text-xs text-[var(--color-text-secondary)] whitespace-nowrap">
          {formatRelative(note.createdAt)}
        </span>
      </div>

      <div className="flex items-center gap-2 mt-2">
        <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${cat.bg} ${cat.text}`}>
          {cat.label}
        </span>
        {note.analysis.severity && (
          <span className="text-xs text-[var(--color-text-secondary)] capitalize">
            {note.analysis.severity}
          </span>
        )}
        {note.inputType === 'voice' && (
          <span className="text-xs text-[var(--color-text-secondary)]">
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="inline -mt-0.5">
              <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
              <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
            </svg>
          </span>
        )}
      </div>
    </button>
  )
}
