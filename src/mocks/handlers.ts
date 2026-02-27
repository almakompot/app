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
      energyLevel: randomScore(),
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
          'Based on your recent entries, your mood has been improving. Keep it up!',
        createdAt: new Date(Date.now() - 86400000).toISOString(),
        read: true,
      },
    ])
  }),

  // ──── Doctor endpoints ────

  http.get('/api/Doctor/patients', async () => {
    return HttpResponse.json([
      { id: 'patient_123', name: 'Alex Johnson', lastActivity: new Date(Date.now() - 2 * 3600000).toISOString() },
      { id: 'patient_456', name: 'Maria Garcia', lastActivity: new Date(Date.now() - 24 * 3600000).toISOString() },
      { id: 'patient_789', name: 'Sam Williams', lastActivity: new Date(Date.now() - 72 * 3600000).toISOString() },
    ])
  }),

  http.get('/api/Doctor/patient/:patientId/history', async () => {
    return HttpResponse.json({
      diaryLogs: entries,
      doctorNotes: [
        {
          id: 'dn1',
          patientId: 'patient_123',
          doctorId: 'doctor_999',
          rawText: 'Patient reports recurring headaches and fatigue over the past week.',
          soapSubjective: 'Patient reports recurring headaches and general fatigue over the past 5 days. Sleep quality has been poor. No nausea or visual disturbances.',
          soapObjective: 'Vitals stable. BP 120/80, HR 72. No neurological deficits observed.',
          soapAssessment: 'Tension-type headache, likely stress-related with sleep disturbance as contributing factor.',
          soapPlan: '1. Recommend improved sleep hygiene\n2. OTC ibuprofen for acute episodes\n3. Follow up in 2 weeks if symptoms persist\n4. Consider referral to neurology if no improvement',
          patientFriendlyExplanation: 'Your headaches seem to be caused by stress and poor sleep. Try to maintain a regular sleep schedule and take ibuprofen when needed. We\'ll check in again in two weeks.',
          createdAt: new Date(Date.now() - 48 * 3600000).toISOString(),
        },
      ],
    })
  }),

  http.post('/api/Doctor/note', async ({ request }) => {
    await delay(1500)

    let text = ''
    const contentType = request.headers.get('content-type') || ''

    if (contentType.includes('multipart')) {
      const formData = await request.formData()
      text = (formData.get('RawText') as string) || 'Voice dictation transcription of clinical notes.'
    } else {
      const body = (await request.json()) as { RawText?: string }
      text = body.RawText || ''
    }

    return HttpResponse.json({
      id: `dn_${Date.now()}`,
      patientId: 'patient_123',
      doctorId: 'doctor_999',
      rawText: text,
      soapSubjective: `Patient reports: ${text.slice(0, 120)}`,
      soapObjective: 'Vitals within normal limits. No acute distress noted.',
      soapAssessment: 'Condition stable. Monitoring required.',
      soapPlan: '1. Continue current treatment plan\n2. Schedule follow-up in 1 week\n3. Patient to log symptoms daily',
      patientFriendlyExplanation: 'Everything looks stable. Please keep tracking your symptoms daily and we\'ll review again next week.',
      createdAt: new Date().toISOString(),
    })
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
