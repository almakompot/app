import type { BackendDiaryEntry } from './note'

export interface DoctorPatient {
  id: string
  name: string
  age: number
  primaryCondition: string
  status: string
}

export interface DoctorNote {
  id: string
  patientId: string
  doctorId: string
  doctorAudioUri: string | null
  rawDictation: string
  soapSubjective: string
  soapObjective: string
  soapAssessment: string
  soapPlan: string
  patientFriendlyExplanation: string
  isReadByPatient: boolean
  createdAt: string
}

export interface PatientHistory {
  diaryLogs: BackendDiaryEntry[]
  doctorNotes: DoctorNote[]
}
