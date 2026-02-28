import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useNotesStore } from '../stores/useNotesStore'
import { NoteCard } from '../features/notes/NoteCard'
import { NoteDetailPopup } from '../features/notes/NoteDetailPopup'
import type { Note } from '../types/note'

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

export function LogsPage() {
  const { notes, loading, error, fetchNotes } = useNotesStore()
  const [selectedNote, setSelectedNote] = useState<Note | null>(null)
  const navigate = useNavigate()

  useEffect(() => {
    fetchNotes()
  }, [fetchNotes])

  // Build weekly chart data from notes
  const weeklyData = DAYS.map((day, i) => {
    const count = notes.filter((n) => {
      const d = new Date(n.createdAt)
      return d.getDay() === (i + 1) % 7
    }).length
    return { day, count }
  })
  const maxCount = Math.max(...weeklyData.map((d) => d.count), 1)

  // Date range for header
  const now = new Date()
  const weekAgo = new Date(Date.now() - 7 * 86400000)
  const dateLabel = `${weekAgo.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${now.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`

  return (
    <div className="px-4 pb-4 space-y-4">
      {/* Header */}
      <div className="flex items-center gap-3 pt-2">
        <button onClick={() => navigate(-1)} className="text-[var(--color-text)]">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </button>
        <h2 className="flex-1 text-center text-lg font-semibold text-[var(--color-primary)]">Logs</h2>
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

      {/* Weekly bar chart */}
      <div className="bg-white rounded-2xl p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-medium text-[var(--color-primary)]">Weekly Logs</h3>
          <span className="text-xs text-[var(--color-primary-light)]">{dateLabel}</span>
        </div>
        {loading ? (
          <div className="h-40 flex items-center justify-center">
            <p className="text-sm text-[var(--color-primary-muted)]">Loading...</p>
          </div>
        ) : (
          <div className="flex items-end justify-between gap-2 h-40">
            {weeklyData.map((d) => (
              <div key={d.day} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-[10px] text-[var(--color-primary-muted)]">{d.count || ''}</span>
                <div className="w-full flex justify-center">
                  <div
                    className="w-5 rounded-t bg-[var(--color-primary)] transition-all"
                    style={{ height: d.count > 0 ? `${(d.count / maxCount) * 100}px` : '4px', opacity: d.count > 0 ? 1 : 0.2 }}
                  />
                </div>
                <span className="text-[10px] text-[var(--color-primary-muted)]">{d.day}</span>
              </div>
            ))}
          </div>
        )}
      </div>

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
