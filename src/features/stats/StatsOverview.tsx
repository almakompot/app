import { useEffect } from 'react'
import { useStatsStore } from '../../stores/useStatsStore'

const trendEmoji: Record<string, string> = {
  improving: '+',
  stable: '~',
  declining: '-',
}

export function StatsOverview() {
  const { overview, error, fetchOverview } = useStatsStore()

  useEffect(() => {
    fetchOverview()
  }, [fetchOverview])

  const cards = overview
    ? [
        { label: 'Total Logs', value: String(overview.totalNotes), color: 'var(--color-primary)' },
        { label: 'Avg Mood', value: overview.avgScores.mood?.toFixed(1) ?? '--', color: 'var(--color-success)' },
        { label: 'Avg Energy', value: overview.avgScores.energy?.toFixed(1) ?? '--', color: 'var(--color-info)' },
        { label: 'Trend', value: trendEmoji[overview.recentTrend] ?? '--', color: 'var(--color-text-secondary)' },
      ]
    : [
        { label: 'Total Logs', value: '--', color: 'var(--color-primary)' },
        { label: 'Avg Mood', value: '--', color: 'var(--color-success)' },
        { label: 'Avg Energy', value: '--', color: 'var(--color-info)' },
        { label: 'Trend', value: '--', color: 'var(--color-text-secondary)' },
      ]

  return (
    <section className="bg-[var(--color-bg)] rounded-xl p-4">
      <h3 className="text-sm font-medium text-[var(--color-text-secondary)] mb-3">
        Statistics Overview
      </h3>
      {error && (
        <div className="rounded-lg bg-red-50 p-3 text-sm text-[var(--color-danger)] mb-3">
          {error}
        </div>
      )}
      <div className="grid grid-cols-2 gap-3">
        {cards.map((card) => (
          <div key={card.label} className="bg-[var(--color-surface)] rounded-lg p-3 shadow-sm">
            <p className="text-xs text-[var(--color-text-secondary)]">{card.label}</p>
            <p className="text-2xl font-bold" style={{ color: card.color }}>
              {card.value}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
