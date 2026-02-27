import type { BackendDiaryEntry } from './note'

export interface DoctorPatient {
  id: string
  name: string
  lastActivity: string
}

export interface DoctorNote {
  id: string
  patientId: string
  doctorId: string
  rawText: string
  soapSubjective: string
  soapObjective: string
  soapAssessment: string
  soapPlan: string
  patientFriendlyExplanation: string
  createdAt: string
}

export interface PatientHistory {
  diaryLogs: BackendDiaryEntry[]
  doctorNotes: DoctorNote[]
}
