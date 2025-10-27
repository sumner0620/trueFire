
import Link from 'next/link'
import { Suspense } from 'react'
import { headers } from 'next/headers'
import LessonsClient from './parts/LessonsClient'

export default async function Lessons() {
  // Build absolute URL for server-side fetch
  const h = headers()
  const protocol = h.get('x-forwarded-proto') ?? 'http'
  const host = h.get('host') ?? 'localhost:3000'
  const baseUrl = `${protocol}://${host}`
  const res = await fetch(`${baseUrl}/api/lessons`, { cache: 'no-store' })
  const data = await res.json()
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-10 bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center gap-4">
          <div className="font-semibold">Lessons</div>
        </div>
      </header>
      <div className="max-w-6xl mx-auto px-4 py-6">
        <h1 className="text-3xl font-bold mb-6">Intermediate</h1>
        <Suspense>
          <LessonsClient initial={data.lessons} />
        </Suspense>
      </div>
    </div>
  )
}

