import { http, HttpResponse, delay } from 'msw'
import { mockDiaryEntries } from './data/notes'
import type { BackendDiaryEntry } from '../types/note'

let entries = [...mockDiaryEntries]
let nextId = entries.length + 1

export const handlers = [
  // Patient diary — GET
  http.get('/api/Patient/:patientId/diary', async () => {
    return HttpResponse.json(entries)
  }),

  // Patient diary — POST (new entry)
  http.post('/api/Patient/:patientId/diary', async ({ request }) => {
    await delay(1000) // simulate AI processing

    let text = ''
    const contentType = request.headers.get('content-type') || ''

    if (contentType.includes('multipart')) {
      const formData = await request.formData()
      text =
        (formData.get('RawText') as string) ||
        'Voice note transcription: Feeling okay today, just a bit tired.'
    } else {
      const body = (await request.json()) as { RawText?: string }
      text = body.RawText || ''
    }

    const newEntry: BackendDiaryEntry = {
      id: `65f1a${String(nextId++).padStart(3, '0')}`,
      patientId: 'patient_123',
      rawText: text,
      moodScore: randomScore(),
      stressLevel: randomScore(),
      aiPatientFeedback: `Thank you for sharing. Based on your entry, here's some feedback: ${text.slice(0, 80)}...`,
      createdAt: new Date().toISOString(),
    }

    entries = [newEntry, ...entries]
    return HttpResponse.json(newEntry, { status: 201 })
  }),

  // Patient notifications
  http.get('/api/Patient/:patientId/notifications', async () => {
    return HttpResponse.json([
      {
        id: 'n1',
        message:
          'Your doctor has reviewed your latest entry and left a note for you.',
        patientFriendlyExplanation:
          'You are doing well overall. Keep tracking your symptoms and let me know if anything changes.',
        createdAt: new Date(Date.now() - 300000).toISOString(),
        read: false,
      },
      {
        id: 'n2',
        message: 'Weekly health summary is ready',
        patientFriendlyExplanation:
          'Your mood has been improving this week. Great job keeping up with your wellness routine!',
        createdAt: new Date(Date.now() - 3600000).toISOString(),
        read: false,
      },
      {
        id: 'n3',
        message: 'Your mood trend is improving!',
        patientFriendlyExplanation:
          'Based on your recent entries, your stress levels have decreased. Keep it up!',
        createdAt: new Date(Date.now() - 86400000).toISOString(),
        read: true,
      },
    ])
  }),

  // User profile (not part of backend contract — kept for local use)
  http.get('/api/user/profile', async () => {
    return HttpResponse.json({
      id: 'patient_123',
      name: 'Alex',
      email: 'alex@example.com',
      settings: { notificationsEnabled: true },
    })
  }),

  http.patch('/api/user/settings', async ({ request }) => {
    const body = await request.json()
    return HttpResponse.json(body)
  }),
]

function randomScore(): number {
  return Math.floor(Math.random() * 7) + 3 // 3-9
}
