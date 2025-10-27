export type Lesson = {
  id: string
  title: string
  durationSec: number
  thumbnail: string
  progress: number
  level: 'Beginner' | 'Intermediate' | 'Advanced'
}

function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${m}:${s.toString().padStart(2, '0')}`
}

function createLessons(count = 27): Lesson[] {
  const titles = [
    'Diatonic Chords: 1st Inversion - Chord Shapes and Qualities',
    'Original: “Ol’ John Down by the River Thames”',
    'Introduction to Tablature, Counting, & Using a Metronome',
    'Scale Positions Across the Neck',
    'Improvisation Over ii-V-I Progressions'
  ]
  const levels: Lesson['level'][] = ['Beginner', 'Intermediate', 'Advanced']
  return Array.from({ length: count }).map((_, i) => ({
    id: crypto.randomUUID(),
    title: titles[i % titles.length],
    durationSec: 120 + Math.floor(Math.random() * 1200),
    thumbnail: `https://picsum.photos/seed/aw-next-${i}/320/180`,
    progress: Math.random(),
    level: levels[i % levels.length]
  }))
}

// Singleton dataset for the mock API lifetime
const LESSONS: Lesson[] = createLessons(27)

export function listLessons(): Lesson[] {
  return LESSONS
}

export function getLessonById(id: string): Lesson | undefined {
  return LESSONS.find(l => l.id === id)
}

export { formatDuration }

