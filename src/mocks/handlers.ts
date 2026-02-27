import { http, HttpResponse, delay } from 'msw'
import { mockNotes } from './data/notes'
import { mockStatsOverview, generateTimelineData } from './data/stats'
import type { Note } from '../types/note'

let notes = [...mockNotes]
let nextId = notes.length + 1

export const handlers = [
  // Notes
  http.get('/api/notes', async ({ request }) => {
    const url = new URL(request.url)
    const page = parseInt(url.searchParams.get('page') || '1')
    const limit = parseInt(url.searchParams.get('limit') || '20')
    const category = url.searchParams.get('category')

    let filtered = notes
    if (category) {
      filtered = notes.filter((n) => n.analysis.category === category)
    }

    const start = (page - 1) * limit
    const items = filtered.slice(start, start + limit)

    return HttpResponse.json({ items, total: filtered.length })
  }),

  http.get('/api/notes/:id', async ({ params }) => {
    const note = notes.find((n) => n.id === params.id)
    if (!note) return new HttpResponse(null, { status: 404 })
    return HttpResponse.json(note)
  }),

  http.post('/api/notes', async ({ request }) => {
    await delay(1000) // simulate AI processing

    let text = ''
    const contentType = request.headers.get('content-type') || ''

    if (contentType.includes('application/json')) {
      const body = (await request.json()) as { text?: string }
      text = body.text || ''
    } else {
      const formData = await request.formData()
      text = (formData.get('text') as string) || 'Voice note transcription: Feeling okay today, just a bit tired.'
    }

    const newNote: Note = {
      id: String(nextId++),
      createdAt: new Date().toISOString(),
      transcript: text,
      inputType: contentType.includes('multipart') ? 'voice' : 'text',
      analysis: {
        category: 'info',
        severity: null,
        symptoms: extractSymptoms(text),
        scores: {
          stress: randomScore(),
          mood: randomScore(),
          alertness: randomScore(),
          energy: randomScore(),
        },
        summary: `AI analysis of the health note: ${text.slice(0, 100)}...`,
        title: generateTitle(text),
      },
    }

    notes = [newNote, ...notes]
    return HttpResponse.json(newNote, { status: 201 })
  }),

  // Stats
  http.get('/api/stats/overview', async () => {
    return HttpResponse.json({
      ...mockStatsOverview,
      totalNotes: notes.length,
    })
  }),

  http.get('/api/stats/timeline', async ({ request }) => {
    const url = new URL(request.url)
    const metric = url.searchParams.get('metric') || 'mood'
    const from = url.searchParams.get('from') || undefined
    const to = url.searchParams.get('to') || undefined
    return HttpResponse.json(generateTimelineData(metric, from, to))
  }),

  // User
  http.get('/api/user/profile', async () => {
    return HttpResponse.json({
      id: 'user-1',
      name: 'Alex',
      email: 'alex@example.com',
      settings: { notificationsEnabled: true },
    })
  }),

  http.patch('/api/user/settings', async ({ request }) => {
    const body = await request.json()
    return HttpResponse.json(body)
  }),

  // Notifications
  http.get('/api/notifications', async () => {
    return HttpResponse.json({
      items: [
        { id: 'n1', message: 'Your last note was analyzed successfully', createdAt: new Date(Date.now() - 300000).toISOString(), read: false },
        { id: 'n2', message: 'Weekly health summary is ready', createdAt: new Date(Date.now() - 3600000).toISOString(), read: false },
        { id: 'n3', message: 'Your mood trend is improving!', createdAt: new Date(Date.now() - 86400000).toISOString(), read: true },
      ],
      unreadCount: 2,
    })
  }),

  http.patch('/api/notifications/:id/read', async () => {
    return new HttpResponse(null, { status: 204 })
  }),
]

function randomScore(): number {
  return Math.floor(Math.random() * 7) + 3 // 3-9
}

function extractSymptoms(text: string): string[] {
  const symptomKeywords = ['headache', 'tired', 'fatigue', 'sore', 'pain', 'nausea', 'cough', 'fever', 'dizzy', 'stressed']
  return symptomKeywords.filter((s) => text.toLowerCase().includes(s))
}

function generateTitle(text: string): string {
  const lower = text.toLowerCase()
  if (lower.includes('headache') || lower.includes('sore')) return 'Symptom Report'
  if (lower.includes('workout') || lower.includes('exercise')) return 'Post-Exercise Update'
  if (lower.includes('stress') || lower.includes('anxious')) return 'Stress Check-in'
  if (lower.includes('tired') || lower.includes('fatigue')) return 'Fatigue Report'
  return 'Health Check-in'
}
