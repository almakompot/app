export interface UserProfile {
  id: string
  name: string
  email: string
  settings: UserSettings
}

export interface UserSettings {
  notificationsEnabled: boolean
}

export interface Notification {
  id: string
  message: string
  createdAt: string
  read: boolean
}
