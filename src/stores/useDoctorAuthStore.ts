import { create } from 'zustand'

interface DoctorAuthState {
  isAuthenticated: boolean
  doctorId: string | null
  doctorName: string | null
  login: (username: string, password: string) => boolean
  logout: () => void
}

const authDisabled = import.meta.env.VITE_DOCTOR_AUTH_DISABLED === 'true'

export const useDoctorAuthStore = create<DoctorAuthState>((set) => ({
  isAuthenticated: authDisabled,
  doctorId: authDisabled ? 'doctor_999' : null,
  doctorName: authDisabled ? 'Dr. Chuck Norris' : null,

  login: (username, password) => {
    if (username === 'Chuck Norris' && password === 'chucknorris') {
      set({
        isAuthenticated: true,
        doctorId: 'doctor_999',
        doctorName: 'Dr. Chuck Norris',
      })
      return true
    }
    return false
  },

  logout: () => {
    set({
      isAuthenticated: false,
      doctorId: null,
      doctorName: null,
    })
  },
}))
