import { describe, it, expect } from 'vitest'
import { generateLessons, formatDuration } from '@/utils/mock'

describe('mock utils', () => {
  it('generates the requested number of lessons', () => {
    const lessons = generateLessons(5)
    expect(lessons).toHaveLength(5)
    expect(lessons[0]).toHaveProperty('title')
  })

  it('formats duration as m:ss', () => {
    expect(formatDuration(0)).toBe('0:00')
    expect(formatDuration(75)).toBe('1:15')
  })
})

