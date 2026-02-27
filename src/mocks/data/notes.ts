import type { BackendDiaryEntry } from '../../types/note'

export const mockDiaryEntries: BackendDiaryEntry[] = [
  {
    id: '65f1a001',
    patientId: 'patient_123',
    rawText:
      'I woke up with a headache this morning and feel pretty tired. My throat is a bit sore too. I think I might be coming down with something.',
    moodScore: 4,
    stressLevel: 7,
    energyLevel: 3,
    aiPatientFeedback:
      'It sounds like you may be coming down with something. Make sure to rest, stay hydrated, and monitor your symptoms. If they worsen, consider seeing a doctor.',
    createdAt: new Date(Date.now() - 2 * 3600000).toISOString(),
  },
  {
    id: '65f1a002',
    patientId: 'patient_123',
    rawText:
      'Had a great workout at the gym today. Feeling energized and in a good mood. No complaints.',
    moodScore: 9,
    stressLevel: 2,
    energyLevel: 9,
    aiPatientFeedback:
      'Glad to hear you are having a good day! Exercise is a great way to boost your mood and energy levels. Keep it up!',
    createdAt: new Date(Date.now() - 26 * 3600000).toISOString(),
  },
  {
    id: '65f1a003',
    patientId: 'patient_123',
    rawText:
      'I twisted my ankle while running yesterday. It is swollen and hurts when I put weight on it. I can still walk but it is uncomfortable.',
    moodScore: 5,
    stressLevel: 6,
    energyLevel: 4,
    aiPatientFeedback:
      'Sorry to hear about your ankle. Try the RICE method: Rest, Ice, Compression, Elevation. If swelling or pain persists for more than 48 hours, please consult a doctor.',
    createdAt: new Date(Date.now() - 50 * 3600000).toISOString(),
  },
  {
    id: '65f1a004',
    patientId: 'patient_123',
    rawText:
      'Feeling a bit stressed about work deadlines. Having trouble sleeping the last couple of nights. Otherwise physically fine.',
    moodScore: 4,
    stressLevel: 8,
    energyLevel: 5,
    aiPatientFeedback:
      'Work stress can really affect your sleep quality. Consider trying relaxation techniques before bed, such as deep breathing or a short meditation. If sleep issues persist, it may be worth discussing with your doctor.',
    createdAt: new Date(Date.now() - 74 * 3600000).toISOString(),
  },
  {
    id: '65f1a005',
    patientId: 'patient_123',
    rawText:
      'Feeling much better today. The cold symptoms have mostly cleared up. Just a slight runny nose remaining.',
    moodScore: 7,
    stressLevel: 3,
    energyLevel: 6,
    aiPatientFeedback:
      'Great to hear you are recovering well! Keep resting and staying hydrated. The last symptoms should clear up soon.',
    createdAt: new Date(Date.now() - 120 * 3600000).toISOString(),
  },
]
