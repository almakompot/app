export type Category = 'info' | 'injury' | 'illness'
export type Severity = 'low' | 'medium' | 'high' | 'critical'

export interface Scores {
  mood: number | null
  stressLevel: number | null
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
  stressLevel: number | null
  energyLevel: number | null
  aiPatientFeedback: string
  createdAt: string
}

/**
 * Convert a flat backend diary entry into the frontend Note shape.
 */
export function mapBackendEntry(entry: BackendDiaryEntry): Note {
  return {
    id: entry.id,
    createdAt: entry.createdAt,
    transcript: entry.rawText,
    inputType: 'text',
    analysis: {
      category: 'info',
      severity: null,
      symptoms: [],
      scores: {
        mood: entry.moodScore,
        stressLevel: entry.stressLevel,
        energy: entry.energyLevel,
      },
      summary: entry.aiPatientFeedback,
      title: generateTitle(entry.rawText),
    },
  }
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
