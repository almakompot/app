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
      className="w-full text-left bg-white rounded-2xl p-4 active:scale-[0.98] transition-transform"
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-sm font-semibold text-[var(--color-primary)]">{note.analysis.title}</h3>
        <span className="text-xs text-[var(--color-primary-muted)] whitespace-nowrap">
          {formatRelative(note.createdAt)}
        </span>
      </div>

      <p className="text-xs text-[var(--color-text-secondary)] mt-1 line-clamp-2">
        {note.analysis.summary}
      </p>

      <div className="flex items-center gap-2 mt-3">
        <span className={`inline-flex px-2.5 py-0.5 rounded-full text-[10px] font-medium ${cat.bg} ${cat.text}`}>
          {cat.label}
        </span>
        {note.analysis.severity && (
          <span className="text-[10px] text-[var(--color-primary-muted)] capitalize">
            {note.analysis.severity}
          </span>
        )}
        {note.inputType === 'voice' && (
          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary-muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="inline">
            <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
            <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
          </svg>
        )}
      </div>
    </button>
  )
}
