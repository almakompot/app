import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useNotesStore } from '../stores/useNotesStore'
import { NoteCard } from '../features/notes/NoteCard'
import { NoteDetailPopup } from '../features/notes/NoteDetailPopup'
import type { Note } from '../types/note'

export function LogsPage() {
  const { notes, loading, error, fetchNotes } = useNotesStore()
  const [selectedNote, setSelectedNote] = useState<Note | null>(null)
  const navigate = useNavigate()

  useEffect(() => {
    fetchNotes()
  }, [fetchNotes])

  return (
    <div className="px-4 pb-4 space-y-4">
      {/* Header */}
      <div className="flex items-center gap-3 pt-2">
        <button onClick={() => navigate(-1)} className="text-[var(--color-text)]">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </button>
        <h2 className="flex-1 text-center text-lg font-semibold text-[var(--color-primary)]">History</h2>
        <div className="w-6" />
      </div>

      {/* Date filter */}
      <div className="flex justify-center">
        <div className="bg-[var(--color-primary)] text-white text-sm rounded-full px-4 py-1.5 flex items-center gap-1">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>
          </svg>
          Date filter
        </div>
      </div>

      {error && (
        <div className="rounded-xl bg-red-50 p-3 text-sm text-[var(--color-danger)]">
          {error}
        </div>
      )}

      {/* Note cards */}
      {notes.length === 0 && !loading ? (
        <div className="bg-white rounded-2xl p-6 text-center">
          <p className="text-sm text-[var(--color-primary-muted)]">
            No logs yet. Add a note from the home screen to get started.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {notes.map((note) => (
            <NoteCard
              key={note.id}
              note={note}
              onClick={() => setSelectedNote(note)}
            />
          ))}
        </div>
      )}

      {selectedNote && (
        <NoteDetailPopup
          note={selectedNote}
          onClose={() => setSelectedNote(null)}
        />
      )}
    </div>
  )
}
