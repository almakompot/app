import { create } from 'zustand'
import type { DoctorPatient, PatientHistory, DoctorNote } from '../types/doctor'
import * as doctorApi from '../api/doctor'

interface DoctorState {
  patients: DoctorPatient[]
  selectedPatientId: string | null
  history: PatientHistory | null
  loading: boolean
  error: string | null
  lastNote: DoctorNote | null
  submitting: boolean
  fetchPatients: () => Promise<void>
  selectPatient: (id: string) => Promise<void>
  submitNote: (data: {
    patientId: string
    doctorId: string
    text?: string
    audio?: Blob
  }) => Promise<DoctorNote | null>
}

export const useDoctorStore = create<DoctorState>((set) => ({
  patients: [],
  selectedPatientId: null,
  history: null,
  loading: false,
  error: null,
  lastNote: null,
  submitting: false,

  fetchPatients: async () => {
    set({ loading: true, error: null })
    try {
      const patients = await doctorApi.getPatients()
      set({ patients, loading: false })
    } catch (e) {
      set({
        error: e instanceof Error ? e.message : 'Failed to fetch patients',
        loading: false,
      })
    }
  },

  selectPatient: async (id) => {
    set({ selectedPatientId: id, loading: true, error: null, lastNote: null })
    try {
      const history = await doctorApi.getPatientHistory(id)
      set({ history, loading: false })
    } catch (e) {
      set({
        error: e instanceof Error ? e.message : 'Failed to fetch history',
        loading: false,
      })
    }
  },

  submitNote: async (data) => {
    set({ submitting: true, error: null })
    try {
      const note = await doctorApi.submitDoctorNote(data)
      set((state) => ({
        submitting: false,
        lastNote: note,
        history: state.history
          ? {
              ...state.history,
              doctorNotes: [note, ...state.history.doctorNotes],
            }
          : state.history,
      }))
      return note
    } catch (e) {
      set({
        error: e instanceof Error ? e.message : 'Failed to submit note',
        submitting: false,
      })
      return null
    }
  },
}))
