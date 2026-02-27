import { useEffect, useState } from 'react'
import { useStatsStore } from '../stores/useStatsStore'
import { HealthChart } from '../features/stats/HealthChart'

const metrics = [
  { key: 'mood', label: 'Mood', color: '#10b981' },
  { key: 'energy', label: 'Energy', color: '#f59e0b' },
  { key: 'stress', label: 'Stress', color: '#ef4444' },
  { key: 'alertness', label: 'Alertness', color: '#3b82f6' },
]

const ranges = [
  { key: '7', label: '7D' },
  { key: '30', label: '30D' },
  { key: 'all', label: 'All' },
]

export function DetailsPage() {
  const [selectedMetric, setSelectedMetric] = useState('mood')
  const [selectedRange, setSelectedRange] = useState('30')
  const { overview, timeline, loading, error, fetchOverview, fetchTimeline } = useStatsStore()

  useEffect(() => {
    fetchOverview()
  }, [fetchOverview])

  useEffect(() => {
    const days = selectedRange === 'all' ? 365 : parseInt(selectedRange)
    const from = new Date(Date.now() - days * 86400000).toISOString().split('T')[0]
    const to = new Date().toISOString().split('T')[0]
    fetchTimeline(selectedMetric, from, to)
  }, [selectedMetric, selectedRange, fetchTimeline])

  return (
    <div className="p-4 space-y-5">
      <div>
        <h2 className="text-xl font-semibold">Health Details</h2>
        <p className="text-sm text-[var(--color-text-secondary)]">
          Visualize your health trends over time.
        </p>
      </div>

      {/* Metric selector */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {metrics.map((m) => (
          <button
            key={m.key}
            onClick={() => setSelectedMetric(m.key)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
              selectedMetric === m.key
                ? 'text-white'
                : 'bg-gray-100 text-[var(--color-text-secondary)]'
            }`}
            style={
              selectedMetric === m.key
                ? { backgroundColor: m.color }
                : undefined
            }
          >
            {m.label}
          </button>
        ))}
      </div>

      {/* Range selector */}
      <div className="flex gap-1 bg-gray-100 rounded-lg p-1 w-fit">
        {ranges.map((r) => (
          <button
            key={r.key}
            onClick={() => setSelectedRange(r.key)}
            className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
              selectedRange === r.key
                ? 'bg-white shadow-sm'
                : 'text-[var(--color-text-secondary)]'
            }`}
          >
            {r.label}
          </button>
        ))}
      </div>

      {error && (
        <div className="rounded-lg bg-red-50 p-3 text-sm text-[var(--color-danger)]">
          {error}
        </div>
      )}

      {/* Chart */}
      <div className="bg-[var(--color-surface)] rounded-xl p-3 border border-[var(--color-border)]">
        <h3 className="text-sm font-medium mb-2 capitalize">{selectedMetric} over time</h3>
        {loading ? (
          <div className="h-48 flex items-center justify-center">
            <p className="text-sm text-[var(--color-text-secondary)]">Loading chart...</p>
          </div>
        ) : timeline && timeline.points.length > 0 ? (
          <HealthChart data={timeline.points} metric={selectedMetric} />
        ) : (
          <div className="h-48 flex items-center justify-center">
            <p className="text-sm text-[var(--color-text-secondary)]">No data available yet.</p>
          </div>
        )}
      </div>

      {/* Category distribution */}
      {overview && (
        <div className="bg-[var(--color-surface)] rounded-xl p-4 border border-[var(--color-border)]">
          <h3 className="text-sm font-medium mb-3">Category Distribution</h3>
          <div className="space-y-2">
            {Object.entries(overview.categoryDistribution).map(([cat, count]) => {
              const total = overview.totalNotes || 1
              const pct = Math.round((count / total) * 100)
              const colors: Record<string, string> = {
                info: '#3b82f6',
                injury: '#f97316',
                illness: '#ef4444',
              }
              return (
                <div key={cat}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="capitalize">{cat}</span>
                    <span className="text-[var(--color-text-secondary)]">
                      {count} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: colors[cat] || '#94a3b8',
                      }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Score summary */}
      {overview && (
        <div className="grid grid-cols-2 gap-3">
          {metrics.map((m) => {
            const val = overview.avgScores[m.key as keyof typeof overview.avgScores]
            return (
              <div
                key={m.key}
                className="bg-[var(--color-surface)] rounded-xl p-3 border border-[var(--color-border)]"
              >
                <p className="text-xs text-[var(--color-text-secondary)]">Avg {m.label}</p>
                <div className="flex items-end gap-1">
                  <span className="text-2xl font-bold" style={{ color: m.color }}>
                    {val?.toFixed(1) ?? '--'}
                  </span>
                  <span className="text-xs text-[var(--color-text-secondary)] mb-1">/10</span>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
