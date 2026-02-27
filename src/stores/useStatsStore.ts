import { create } from 'zustand'
import type { StatsOverview, Timeline } from '../types/stats'
import * as statsApi from '../api/stats'

interface StatsState {
  overview: StatsOverview | null
  timeline: Timeline | null
  loading: boolean
  error: string | null
  fetchOverview: () => Promise<void>
  fetchTimeline: (metric: string, from?: string, to?: string) => Promise<void>
}

export const useStatsStore = create<StatsState>((set) => ({
  overview: null,
  timeline: null,
  loading: false,
  error: null,

  fetchOverview: async () => {
    set({ loading: true, error: null })
    try {
      const overview = await statsApi.getStatsOverview()
      set({ overview, loading: false })
    } catch (e) {
      set({ error: (e instanceof Error ? e.message : 'Something went wrong'), loading: false })
    }
  },

  fetchTimeline: async (metric, from, to) => {
    set({ loading: true, error: null })
    try {
      const timeline = await statsApi.getTimeline(metric, from, to)
      set({ timeline, loading: false })
    } catch (e) {
      set({ error: (e instanceof Error ? e.message : 'Something went wrong'), loading: false })
    }
  },
}))
