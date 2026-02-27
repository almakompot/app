import { apiFetch, apiPost } from './client'
import type { DoctorPatient, PatientHistory, DoctorNote } from '../types/doctor'
import { convertBlobToWav } from '../utils/audioConvert'

export async function getPatients(): Promise<DoctorPatient[]> {
  return apiFetch<DoctorPatient[]>('/Doctor/patients')
}

export async function getPatientHistory(
  patientId: string,
): Promise<PatientHistory> {
  return apiFetch<PatientHistory>(`/Doctor/patient/${patientId}/history`)
}

export async function submitDoctorNote(data: {
  patientId: string
  doctorId: string
  text?: string
  audio?: Blob
}): Promise<DoctorNote> {
  const formData = new FormData()
  formData.append('PatientId', data.patientId)
  formData.append('DoctorId', data.doctorId)
  if (data.audio) {
    const wavBlob = await convertBlobToWav(data.audio)
    formData.append('AudioFile', wavBlob, 'recording.wav')
  }
  if (data.text) {
    formData.append('RawText', data.text)
  }
  return apiPost<DoctorNote>('/Doctor/note', formData)
}
