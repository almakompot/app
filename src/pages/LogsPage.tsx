import { useEffect, useState, useMemo } from 'react'
import { useNotesStore } from '../stores/useNotesStore'
import { NoteCard } from '../features/notes/NoteCard'
import { NoteDetailPopup } from '../features/notes/NoteDetailPopup'
import { formatDayGroup, toDayKey } from '../utils/formatDate'
import type { Note } from '../types/note'

export function LogsPage() {
  const { notes, loading, error, fetchNotes } = useNotesStore()
  const [selectedNote, setSelectedNote] = useState<Note | null>(null)

  useEffect(() => {
    fetchNotes()
  }, [fetchNotes])

  const grouped = useMemo(() => {
    const map = new Map<string, Note[]>()
    for (const note of notes) {
      const key = toDayKey(note.createdAt)
      const list = map.get(key)
      if (list) list.push(note)
      else map.set(key, [note])
    }
    return Array.from(map.entries()).map(([key, items]) => ({
      key,
      label: formatDayGroup(items[0].createdAt),
      notes: items,
    }))
  }, [notes])

  return (
    <div className="px-4 pb-4 space-y-4">
      {error && (
        <div className="rounded-xl bg-red-50 p-3 text-sm text-[var(--color-danger)]">
          {error}
        </div>
      )}

      {notes.length === 0 && !loading ? (
        <div className="bg-white rounded-2xl p-6 text-center">
          <p className="text-sm text-[var(--color-primary-muted)]">
            No logs yet. Add a note from the home screen to get started.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {grouped.map((group) => (
            <div key={group.key}>
              <h2 className="text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider mb-2 px-1">
                {group.label}
              </h2>
              <div className="space-y-3">
                {group.notes.map((note) => (
                  <NoteCard
                    key={note.id}
                    note={note}
                    onClick={() => setSelectedNote(note)}
                  />
                ))}
              </div>
            </div>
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
