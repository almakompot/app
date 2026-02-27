import { apiFetch } from './client'
import type { BackendDiaryEntry } from '../types/note'
import { mapBackendEntry } from '../types/note'
import type { StatsOverview, Timeline } from '../types/stats'
import { PATIENT_ID } from '../config'

export async function getStatsOverview(): Promise<StatsOverview> {
  const entries = await apiFetch<BackendDiaryEntry[]>(
    `/Patient/${PATIENT_ID}/diary`,
  )
  const notes = entries.map(mapBackendEntry)
  const total = notes.length

  const avg = (vals: (number | null)[]) => {
    const nums = vals.filter((v): v is number => v !== null)
    return nums.length ? Math.round((nums.reduce((a, b) => a + b, 0) / nums.length) * 10) / 10 : null
  }

  const categoryDistribution = { info: 0, injury: 0, illness: 0 }
  for (const n of notes) {
    categoryDistribution[n.analysis.category]++
  }

  const scores = notes.map((n) => n.analysis.scores)

  return {
    totalNotes: total,
    avgScores: {
      stress: avg(scores.map((s) => s.stress)),
      mood: avg(scores.map((s) => s.mood)),
      alertness: avg(scores.map((s) => s.alertness)),
      energy: avg(scores.map((s) => s.energy)),
    },
    categoryDistribution,
    recentTrend: 'stable',
  }
}

export async function getTimeline(
  metric: string,
  from?: string,
  to?: string,
): Promise<Timeline> {
  const entries = await apiFetch<BackendDiaryEntry[]>(
    `/Patient/${PATIENT_ID}/diary`,
  )
  const notes = entries.map(mapBackendEntry)

  const fromDate = from ? new Date(from) : new Date(0)
  const toDate = to ? new Date(to) : new Date()

  const points = notes
    .filter((n) => {
      const d = new Date(n.createdAt)
      return d >= fromDate && d <= toDate
    })
    .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())
    .map((n) => ({
      date: n.createdAt.split('T')[0],
      value: n.analysis.scores[metric as keyof typeof n.analysis.scores] ?? 5,
    }))

  return { points }
}
