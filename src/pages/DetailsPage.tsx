import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStatsStore } from '../stores/useStatsStore'

const metrics = [
  { key: 'mood', label: 'Sleep', color: 'var(--color-danger)', bgColor: '#eed9d9' },
  { key: 'stressLevel', label: 'Stress', color: 'var(--color-warning)', bgColor: '#eeead9' },
  { key: 'energy', label: 'Energy', color: 'var(--color-primary)', bgColor: 'var(--color-primary-muted)' },
]

export function DetailsPage() {
  const [selectedRange, setSelectedRange] = useState('30')
  const navigate = useNavigate()
  const { overview, loading, error, fetchOverview, fetchTimeline } = useStatsStore()

  useEffect(() => {
    fetchOverview()
  }, [fetchOverview])

  useEffect(() => {
    const days = selectedRange === 'all' ? 365 : parseInt(selectedRange)
    const from = new Date(Date.now() - days * 86400000).toISOString().split('T')[0]
    const to = new Date().toISOString().split('T')[0]
    fetchTimeline('mood', from, to)
  }, [selectedRange, fetchTimeline])

  const fromDate = new Date(Date.now() - parseInt(selectedRange === 'all' ? '365' : selectedRange) * 86400000)
  const toDate = new Date()
  const dateLabel = `${fromDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${toDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`

  return (
    <div className="px-4 pb-4 space-y-4">
      {/* Header with back button */}
      <div className="flex items-center gap-3 pt-2">
        <button onClick={() => navigate(-1)} className="text-[var(--color-text)]">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </button>
        <h2 className="flex-1 text-center text-lg font-semibold text-[var(--color-primary)]">Visual Summaries</h2>
        <div className="w-6" />
      </div>

      {/* Date filter */}
      <div className="flex justify-center">
        <select
          value={selectedRange}
          onChange={(e) => setSelectedRange(e.target.value)}
          className="bg-[var(--color-primary)] text-white text-sm rounded-full px-4 py-1.5 appearance-none cursor-pointer"
        >
          <option value="7">Last 7 days</option>
          <option value="30">Last 30 days</option>
          <option value="all">All time</option>
        </select>
      </div>

      {error && (
        <div className="rounded-xl bg-red-50 p-3 text-sm text-[var(--color-danger)]">
          {error}
        </div>
      )}

      {/* Trend bars */}
      <div className="bg-white rounded-2xl p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-medium text-[var(--color-primary)]">Trend</h3>
          <span className="text-xs text-[var(--color-primary-light)]">{dateLabel}</span>
        </div>
        {loading ? (
          <div className="h-32 flex items-center justify-center">
            <p className="text-sm text-[var(--color-primary-muted)]">Loading...</p>
          </div>
        ) : (
          <div className="space-y-3">
            {metrics.map((m) => {
              const val = overview?.avgScores[m.key as keyof typeof overview.avgScores]
              const pct = val ? Math.round((val / 10) * 100) : 30
              return (
                <div key={m.key}>
                  <p className="text-[11px] text-[var(--color-primary)] mb-1">{m.label}</p>
                  <div className="h-3 rounded-full overflow-hidden" style={{ backgroundColor: m.bgColor }}>
                    <div
                      className="h-full rounded-full transition-all"
                      style={{ width: `${pct}%`, backgroundColor: m.color }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* Category distribution */}
      {overview && (
        <div className="bg-white rounded-2xl p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-[var(--color-primary)]">Category Distribution</h3>
            <span className="text-xs text-[var(--color-primary-light)]">{dateLabel}</span>
          </div>
          <div className="space-y-3">
            {Object.entries(overview.categoryDistribution).map(([cat, count]) => {
              const total = overview.totalNotes || 1
              const pct = Math.round((count / total) * 100)
              return (
                <div key={cat}>
                  <p className="text-[11px] text-[var(--color-primary)] mb-1 capitalize">{cat}</p>
                  <div className="h-3 rounded-full overflow-hidden bg-[var(--color-primary-muted)]">
                    <div
                      className="h-full rounded-full transition-all bg-[var(--color-primary)]"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
