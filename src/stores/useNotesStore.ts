import { create } from 'zustand'
import type { Note } from '../types/note'
import * as notesApi from '../api/notes'

interface NotesState {
  notes: Note[]
  total: number
  loading: boolean
  creating: boolean
  error: string | null
  fetchNotes: (page?: number, category?: string) => Promise<void>
  createNote: (data: { text?: string; audio?: Blob }) => Promise<Note | null>
}

export const useNotesStore = create<NotesState>((set) => ({
  notes: [],
  total: 0,
  loading: false,
  creating: false,
  error: null,

  fetchNotes: async (page = 1, category?: string) => {
    set({ loading: true, error: null })
    try {
      const { items, total } = await notesApi.getNotes(page, 20, category)
      set({ notes: items, total, loading: false })
    } catch (e) {
      set({ error: (e instanceof Error ? e.message : 'Something went wrong'), loading: false })
    }
  },

  createNote: async (data) => {
    set({ creating: true, error: null })
    try {
      const note = await notesApi.createNote(data)
      set((state) => ({
        notes: [note, ...state.notes],
        total: state.total + 1,
        creating: false,
      }))
      return note
    } catch (e) {
      set({ error: (e instanceof Error ? e.message : 'Something went wrong'), creating: false })
      return null
    }
  },
}))
