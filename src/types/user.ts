export interface UserProfile {
  id: string
  name: string
  email: string
  settings: UserSettings
}

export interface UserSettings {
  notificationsEnabled: boolean
}

/** Backend returns ClinicalNote objects for patient notifications */
export interface Notification {
  id: string
  patientId: string
  doctorId: string
  patientFriendlyExplanation: string
  isReadByPatient: boolean
  createdAt: string
}
