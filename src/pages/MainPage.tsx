import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStatsStore } from '../stores/useStatsStore'
import { useNotesStore } from '../stores/useNotesStore'
import { NoteInput } from '../features/notes/NoteInput'
import { MultiLineChart } from '../features/stats/MultiLineChart'
import * as statsApi from '../api/stats'

interface ChartPoint {
  date: string
  mood: number | null
  stressLevel: number | null
  energy: number | null
}

export function MainPage() {
  const { fetchOverview } = useStatsStore()
  const { notes, fetchNotes } = useNotesStore()
  const [chartData, setChartData] = useState<ChartPoint[]>([])
  const navigate = useNavigate()

  useEffect(() => {
    fetchOverview()
    fetchNotes()

    // Fetch all 3 timelines and merge into one dataset
    const days = 30
    const from = new Date(Date.now() - days * 86400000).toISOString().split('T')[0]
    const to = new Date().toISOString().split('T')[0]

    Promise.all([
      statsApi.getTimeline('mood', from, to),
      statsApi.getTimeline('stressLevel', from, to),
      statsApi.getTimeline('energy', from, to),
    ]).then(([moodTl, stressTl, energyTl]) => {
      const dateMap = new Map<string, ChartPoint>()
      for (const p of moodTl.points) {
        const existing = dateMap.get(p.date) || { date: p.date, mood: null, stressLevel: null, energy: null }
        existing.mood = p.value
        dateMap.set(p.date, existing)
      }
      for (const p of stressTl.points) {
        const existing = dateMap.get(p.date) || { date: p.date, mood: null, stressLevel: null, energy: null }
        existing.stressLevel = p.value
        dateMap.set(p.date, existing)
      }
      for (const p of energyTl.points) {
        const existing = dateMap.get(p.date) || { date: p.date, mood: null, stressLevel: null, energy: null }
        existing.energy = p.value
        dateMap.set(p.date, existing)
      }
      setChartData(Array.from(dateMap.values()).sort((a, b) => a.date.localeCompare(b.date)))
    })
  }, [fetchOverview, fetchNotes])

  const recentNotes = notes.slice(0, 3)

  return (
    <div className="flex flex-col h-full">
      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto hide-scrollbar px-4 space-y-4">
        {/* Greeting + Previous Suggestion side by side */}
        <div className="flex gap-4 items-start">
          <div className="flex-1 pt-2">
            <p className="text-xs text-[var(--color-primary-light)]">Good morning</p>
            <h2 className="text-2xl font-bold text-[var(--color-text)]">John Doe</h2>
          </div>
          <div className="bg-white rounded-2xl p-4 w-[180px] shrink-0">
            <p className="text-sm font-medium text-[var(--color-primary-light)]">Previous Suggestion</p>
            {recentNotes[0]?.analysis?.summary && (
              <p className="text-[10px] text-[var(--color-primary-muted)] mt-1 line-clamp-3">
                {recentNotes[0].analysis.summary}
              </p>
            )}
          </div>
        </div>

        {/* Trend Chart */}
        <div className="bg-white rounded-2xl p-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-[var(--color-primary-light)]">Trend</h3>
            <button onClick={() => navigate('/details')} className="text-[var(--color-primary)]">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="7" y1="17" x2="17" y2="7"/>
                <polyline points="7 7 17 7 17 17"/>
              </svg>
            </button>
          </div>
          {chartData.length > 0 ? (
            <MultiLineChart data={chartData} />
          ) : (
            <p className="text-xs text-[var(--color-primary-muted)] py-4 text-center">No trend data yet</p>
          )}
        </div>

        {/* History Section */}
        <div className="bg-white rounded-2xl p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-medium text-[var(--color-primary-light)]">History</h3>
            <button onClick={() => navigate('/logs')} className="text-[var(--color-primary)]">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="7" y1="17" x2="17" y2="7"/>
                <polyline points="7 7 17 7 17 17"/>
              </svg>
            </button>
          </div>
          {/* Table header */}
          <div className="grid grid-cols-3 text-[10px] font-medium text-[var(--color-primary-muted)] mb-2 px-1">
            <span>Symptoms</span>
            <span>Severity</span>
            <span>Suggestions</span>
          </div>
          {/* Table rows */}
          <div className="space-y-0">
            {recentNotes.length > 0 ? recentNotes.map((note, i) => (
              <div key={note.id}>
                <div className="grid grid-cols-3 text-[11px] text-[var(--color-primary)] py-1.5 px-1">
                  <span>{note.analysis.symptoms?.[0] || note.analysis.title}</span>
                  <span className="capitalize">{note.analysis.severity || 'N/A'}</span>
                  <span className="truncate">{note.analysis.summary?.split('.')[0] || 'N/A'}</span>
                </div>
                {i < recentNotes.length - 1 && (
                  <div className="border-b border-[var(--color-border)]" />
                )}
              </div>
            )) : (
              <p className="text-xs text-[var(--color-primary-muted)] py-2 px-1">No entries yet</p>
            )}
          </div>
        </div>
      </div>

      {/* Voice/Text Input Area — pinned at bottom */}
      <div className="shrink-0 rounded-t-[40px] bg-[var(--color-primary)]">
        <NoteInput />
      </div>
    </div>
  )
}

