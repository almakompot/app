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
  trendWarning: string | null
  analysis: AIAnalysis
}

/** Raw shape returned by the backend API */
export interface BackendDiaryEntry {
  id: string
  patientId: string
  audioFileUri: string | null
  rawText: string
  moodScore: number | null
  stressLevel: number | null
  energyLevel: number | null
  category: string | null
  aiPatientFeedback: string
  trendWarning: string | null
  createdAt: string
}

/**
 * Convert a flat backend diary entry into the frontend Note shape.
 */
function mapCategory(cat: string | null): Category {
  if (!cat) return 'info'
  const lower = cat.toLowerCase()
  if (lower === 'symptom' || lower === 'illness') return 'illness'
  if (lower === 'injury') return 'injury'
  return 'info'
}

function inferSeverity(entry: BackendDiaryEntry): Severity | null {
  const category = mapCategory(entry.category)
  if (category === 'info') return null

  const mood = entry.moodScore
  const stress = entry.stressLevel
  if ((mood !== null && mood <= 3) || (stress !== null && stress >= 8)) return 'high'
  if ((mood !== null && mood <= 5) || (stress !== null && stress >= 6)) return 'medium'
  return 'low'
}

const SYMPTOM_KEYWORDS = [
  'headache', 'migraine', 'nausea', 'dizziness', 'fatigue',
  'fever', 'cough', 'sore throat', 'back pain', 'joint pain',
  'insomnia', 'anxiety', 'shortness of breath', 'chest pain',
  'stomach ache', 'cramps', 'rash', 'swelling', 'bruise',
  'muscle pain', 'stiffness', 'chills', 'congestion',
] as const

function extractSymptoms(text: string): string[] {
  const lower = text.toLowerCase()
  return SYMPTOM_KEYWORDS.filter((kw) => lower.includes(kw))
}

export function mapBackendEntry(entry: BackendDiaryEntry): Note {
  return {
    id: entry.id,
    createdAt: entry.createdAt,
    transcript: entry.rawText,
    inputType: entry.audioFileUri ? 'voice' : 'text',
    trendWarning: entry.trendWarning ?? null,
    analysis: {
      category: mapCategory(entry.category),
      severity: inferSeverity(entry),
      symptoms: extractSymptoms(entry.rawText),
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
