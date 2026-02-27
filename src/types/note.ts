export type Category = 'info' | 'injury' | 'illness'
export type Severity = 'low' | 'medium' | 'high' | 'critical'

export interface Scores {
  stress: number | null
  mood: number | null
  alertness: number | null
  energy: number | null
}

export interface AIAnalysis {
  category: Category
  severity: Severity | null
  symptoms: string[]
  scores: Scores
  summary: string
  title: string
}

export interface Note {
  id: string
  createdAt: string
  transcript: string
  inputType: 'voice' | 'text'
  analysis: AIAnalysis
}
