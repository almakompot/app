import { apiFetch, apiPost } from './client'
import type { Note, BackendDiaryEntry } from '../types/note'
import { mapBackendEntry } from '../types/note'
import { PATIENT_ID } from '../config'
import { convertBlobToWav } from '../utils/audioConvert'

interface NotesListResponse {
  items: Note[]
  total: number
}

export async function getNotes(
  _page = 1,
  _limit = 20,
  _category?: string,
): Promise<NotesListResponse> {
  const entries = await apiFetch<BackendDiaryEntry[]>(
    `/Patient/${PATIENT_ID}/diary`,
  )
  const items = entries.map(mapBackendEntry)
  return { items, total: items.length }
}

export async function getNote(id: string): Promise<Note> {
  const entries = await apiFetch<BackendDiaryEntry[]>(
    `/Patient/${PATIENT_ID}/diary`,
  )
  const entry = entries.find((e) => e.id === id)
  if (!entry) throw new Error(`Note ${id} not found`)
  return mapBackendEntry(entry)
}

export async function createNote(data: {
  text?: string
  audio?: Blob
}): Promise<Note> {
  const formData = new FormData()
  if (data.audio) {
    const wavBlob = await convertBlobToWav(data.audio)
    formData.append('AudioFile', wavBlob, 'recording.wav')
  }
  if (data.text) {
    formData.append('RawText', data.text)
  }
  const entry = await apiPost<BackendDiaryEntry>(
    `/Patient/${PATIENT_ID}/diary`,
    formData,
  )
  if (entry.rawText?.toLowerCase().includes('speech recognition failed')) {
    throw new Error('Speech recognition failed. Please try recording again, speaking clearly.')
  }
  return mapBackendEntry(entry)
}
