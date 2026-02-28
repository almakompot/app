import { useEffect, useState } from 'react'
import { useNotesStore } from '../stores/useNotesStore'
import { NoteCard } from '../features/notes/NoteCard'
import { NoteDetailPopup } from '../features/notes/NoteDetailPopup'
import type { Note } from '../types/note'

export function LogsPage() {
  const { notes, loading, error, fetchNotes } = useNotesStore()
  const [selectedNote, setSelectedNote] = useState<Note | null>(null)

  useEffect(() => {
    fetchNotes()
  }, [fetchNotes])

  return (
    <div className="px-4 pb-4 space-y-4">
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
