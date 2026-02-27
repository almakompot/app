import type { Scores } from './note'

export interface StatsOverview {
  totalNotes: number
  avgScores: Scores
  categoryDistribution: {
    info: number
    injury: number
    illness: number
  }
  recentTrend: 'improving' | 'stable' | 'declining'
}

export interface TimelinePoint {
  date: string
  value: number
}

export interface Timeline {
  points: TimelinePoint[]
}
