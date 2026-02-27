import { apiFetch, apiPost } from './client'
import type { Note } from '../types/note'

interface NotesListResponse {
  items: Note[]
  total: number
}

export async function getNotes(
  page = 1,
  limit = 20,
  category?: string,
): Promise<NotesListResponse> {
  const params = new URLSearchParams({ page: String(page), limit: String(limit) })
  if (category) params.set('category', category)
  return apiFetch<NotesListResponse>(`/notes?${params}`)
}

export async function getNote(id: string): Promise<Note> {
  return apiFetch<Note>(`/notes/${id}`)
}

export async function createNote(data: {
  text?: string
  audio?: Blob
}): Promise<Note> {
  if (data.audio) {
    const formData = new FormData()
    formData.append('audio', data.audio, 'recording.webm')
    if (data.text) formData.append('text', data.text)
    return apiPost<Note>('/notes', formData)
  }
  return apiPost<Note>('/notes', { text: data.text })
}
