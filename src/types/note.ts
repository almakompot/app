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

/** Raw shape returned by the backend API */
export interface BackendDiaryEntry {
  id: string
  patientId: string
  rawText: string
  moodScore: number
  stressLevel: number
  aiPatientFeedback: string
  createdAt: string
}

/**
 * Convert a flat backend diary entry into the frontend Note shape.
 * alertness and energy are derived client-side (TODO: backend doesn't provide these yet).
 */
export function mapBackendEntry(entry: BackendDiaryEntry): Note {
  return {
    id: entry.id,
    createdAt: entry.createdAt,
    transcript: entry.rawText,
    inputType: 'text', // backend doesn't distinguish; default to text
    analysis: {
      category: 'info',
      severity: null,
      symptoms: [],
      scores: {
        mood: entry.moodScore,
        stress: entry.stressLevel,
        // TODO: backend doesn't return these yet — derived client-side
        alertness: deriveScore(entry.moodScore),
        energy: deriveScore(entry.moodScore),
      },
      summary: entry.aiPatientFeedback,
      title: generateTitle(entry.rawText),
    },
  }
}

/** Derive a plausible score from mood until backend provides real values */
function deriveScore(mood: number): number {
  const jitter = Math.round((Math.random() - 0.5) * 2)
  return Math.max(1, Math.min(10, mood + jitter))
}

function generateTitle(text: string): string {
  const lower = text.toLowerCase()
  if (lower.includes('headache') || lower.includes('sore')) return 'Symptom Report'
  if (lower.includes('workout') || lower.includes('exercise')) return 'Post-Exercise Update'
  if (lower.includes('stress') || lower.includes('anxious')) return 'Stress Check-in'
  if (lower.includes('tired') || lower.includes('fatigue')) return 'Fatigue Report'
  if (lower.includes('migraine')) return 'Migraine Report'
  return 'Health Check-in'
}
