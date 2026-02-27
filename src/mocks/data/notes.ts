import type { Note } from '../../types/note'

export const mockNotes: Note[] = [
  {
    id: '1',
    createdAt: new Date(Date.now() - 2 * 3600000).toISOString(),
    transcript:
      'I woke up with a headache this morning and feel pretty tired. My throat is a bit sore too. I think I might be coming down with something.',
    inputType: 'voice',
    analysis: {
      category: 'illness',
      severity: 'medium',
      symptoms: ['headache', 'fatigue', 'sore throat'],
      scores: { stress: 6, mood: 4, alertness: 3, energy: 3 },
      summary:
        'User is experiencing early signs of a possible cold or flu with headache, fatigue, and sore throat. Recommend rest and hydration.',
      title: 'Early Cold Symptoms',
    },
  },
  {
    id: '2',
    createdAt: new Date(Date.now() - 26 * 3600000).toISOString(),
    transcript:
      'Had a great workout at the gym today. Feeling energized and in a good mood. No complaints.',
    inputType: 'text',
    analysis: {
      category: 'info',
      severity: null,
      symptoms: [],
      scores: { stress: 2, mood: 9, alertness: 8, energy: 9 },
      summary:
        'User is feeling well after exercise. Positive mood and high energy levels reported.',
      title: 'Post-Workout Check-in',
    },
  },
  {
    id: '3',
    createdAt: new Date(Date.now() - 50 * 3600000).toISOString(),
    transcript:
      'I twisted my ankle while running yesterday. It is swollen and hurts when I put weight on it. I can still walk but it is uncomfortable.',
    inputType: 'voice',
    analysis: {
      category: 'injury',
      severity: 'medium',
      symptoms: ['ankle swelling', 'pain on weight bearing', 'limited mobility'],
      scores: { stress: 5, mood: 5, alertness: 7, energy: 5 },
      summary:
        'User reports a twisted ankle with swelling and pain. Likely a mild sprain. RICE protocol recommended. Consult a doctor if pain persists.',
      title: 'Twisted Ankle — Mild Sprain',
    },
  },
  {
    id: '4',
    createdAt: new Date(Date.now() - 74 * 3600000).toISOString(),
    transcript:
      'Feeling a bit stressed about work deadlines. Having trouble sleeping the last couple of nights. Otherwise physically fine.',
    inputType: 'text',
    analysis: {
      category: 'info',
      severity: null,
      symptoms: ['insomnia', 'work stress'],
      scores: { stress: 8, mood: 4, alertness: 4, energy: 4 },
      summary:
        'User reports elevated stress from work deadlines affecting sleep quality. No physical symptoms. Consider relaxation techniques before bed.',
      title: 'Work Stress & Sleep Issues',
    },
  },
  {
    id: '5',
    createdAt: new Date(Date.now() - 120 * 3600000).toISOString(),
    transcript:
      'Feeling much better today. The cold symptoms have mostly cleared up. Just a slight runny nose remaining.',
    inputType: 'voice',
    analysis: {
      category: 'illness',
      severity: 'low',
      symptoms: ['mild runny nose'],
      scores: { stress: 2, mood: 7, alertness: 7, energy: 7 },
      summary:
        'User is recovering well from a previous cold. Only residual mild runny nose remains. Overall positive recovery trajectory.',
      title: 'Cold Recovery — Almost Clear',
    },
  },
]
