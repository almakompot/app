import type { StatsOverview } from '../../types/stats'

export const mockStatsOverview: StatsOverview = {
  totalNotes: 5,
  avgScores: {
    stress: 4.6,
    mood: 5.8,
    alertness: 5.8,
    energy: 5.6,
  },
  categoryDistribution: {
    info: 2,
    injury: 1,
    illness: 2,
  },
  recentTrend: 'improving',
}

export function generateTimelineData(
  metric: string,
  fromDate?: string,
  toDate?: string,
) {
  const now = new Date()
  const from = fromDate ? new Date(fromDate) : new Date(now.getTime() - 30 * 86400000)
  const to = toDate ? new Date(toDate) : now

  const points = []
  const dayMs = 86400000
  const baseValues: Record<string, number> = {
    stress: 5,
    mood: 6,
    alertness: 6,
    energy: 6,
  }
  const base = baseValues[metric] ?? 5

  for (let d = from.getTime(); d <= to.getTime(); d += dayMs) {
    const variation = Math.sin(d / dayMs / 3) * 2 + (Math.random() - 0.5) * 2
    const value = Math.max(1, Math.min(10, Math.round(base + variation)))
    points.push({
      date: new Date(d).toISOString().split('T')[0],
      value,
    })
  }

  return { points }
}
