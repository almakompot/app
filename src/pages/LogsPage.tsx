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
    <div className="p-4 space-y-4">
      <h2 className="text-xl font-semibold">Health Logs</h2>
      <p className="text-sm text-[var(--color-text-secondary)]">
        Your past health notes and AI analysis results.
      </p>

      {error && (
        <div className="rounded-lg bg-red-50 p-3 text-sm text-[var(--color-danger)]">
          {error}
        </div>
      )}

      {loading ? (
        <div className="py-8 text-center">
          <p className="text-sm text-[var(--color-text-secondary)]">Loading...</p>
        </div>
      ) : notes.length === 0 ? (
        <div className="bg-[var(--color-bg)] rounded-xl p-6 flex items-center justify-center">
          <p className="text-sm text-[var(--color-text-secondary)]">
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
