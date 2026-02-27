import { apiFetch } from './client'
import type { StatsOverview, Timeline } from '../types/stats'

export async function getStatsOverview(): Promise<StatsOverview> {
  return apiFetch<StatsOverview>('/stats/overview')
}

export async function getTimeline(
  metric: string,
  from?: string,
  to?: string,
): Promise<Timeline> {
  const params = new URLSearchParams({ metric })
  if (from) params.set('from', from)
  if (to) params.set('to', to)
  return apiFetch<Timeline>(`/stats/timeline?${params}`)
}
