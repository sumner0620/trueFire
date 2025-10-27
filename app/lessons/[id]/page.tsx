'use client'
import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'

import type { Lesson } from '../../lib/mock'
import { formatDuration } from '../../lib/mock'

export default function LessonDetail() {
  const params = useParams<{ id: string }>()
  const router = useRouter()
  const [current, setCurrent] = useState<Lesson | null>(null)
  const [playlist, setPlaylist] = useState<Lesson[]>([])

  useEffect(() => {
    async function load() {
      const origin = window.location.origin
      const [listRes, oneRes] = await Promise.all([
        fetch(`${origin}/api/lessons`, { cache: 'no-store' }),
        fetch(`${origin}/api/lessons/${params.id}`, { cache: 'no-store' })
      ])
      const listJson = await listRes.json()
      const oneJson = await oneRes.json()
      setPlaylist(listJson.lessons)
      setCurrent(oneJson.lesson || listJson.lessons[0])
    }
    load()
  }, [params.id])

  return (
    <div className="min-h-screen grid lg:grid-cols-[260px_1fr]">
      <aside className="hidden lg:block bg-slate-900 text-white p-4 space-y-2">
        <div className="font-semibold mb-2">Navigation</div>
        <ul className="space-y-1 text-sm text-white/80">
          <li>Home</li>
          <li className="text-white">Lessons</li>
          <li>Video Exchanges</li>
          <li>Study Materials</li>
        </ul>
      </aside>
      <main>
        <div className="border-b bg-white">
          <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
            <Link href="/lessons" className="text-sm text-brand">← Lessons</Link>
            <button className="border rounded px-3 py-1 text-sm">Submit Video</button>
          </div>
        </div>
        <div className="max-w-6xl mx-auto p-4 grid lg:grid-cols-[1fr_340px] gap-6">
          <section>
            <h1 className="text-2xl font-semibold">{current?.title ?? 'Loading...'}</h1>
            <video controls className="w-full mt-4 rounded-lg bg-black" src="/videos/sample.mp4" />
            <div className="mt-4 border rounded-lg overflow-hidden">
              <div className="p-3 text-sm font-medium bg-neutral-50">Lesson Components</div>
              <ul>
                {[1,2,3,4].map((n)=> (
                  <li key={n} className="p-3 border-t flex items-center gap-3">
                    <span className="w-6 text-xs text-neutral-500">{n}</span>
                    <div className="flex-1">
                      <div className="text-sm">Part {n}</div>
                      <div className="h-2 bg-neutral-200 rounded mt-2 overflow-hidden">
                        <div className="h-full bg-brand" style={{ width: `${Math.round((current?.progress ?? 0)*100)}%` }} />
                      </div>
                    </div>
                    <span className="text-xs text-neutral-500">{current ? formatDuration(current.durationSec) : '...'}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
          <aside>
            <div className="border rounded-lg p-3">
              <div className="font-medium">Playlist</div>
              <div className="mt-2 space-y-2 max-h-[420px] overflow-y-auto">
                {playlist.map(item => (
                  <div key={item.id} className="flex gap-3 p-2 border rounded cursor-pointer" onClick={()=>router.push(`/lessons/${item.id}`)}>
                    <img src={item.thumbnail} className="w-20 h-12 object-cover rounded" />
                    <div className="text-xs">
                      <div className="font-medium line-clamp-2">{item.title}</div>
                      <div className="text-neutral-500">{formatDuration(item.durationSec)}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  )
}

