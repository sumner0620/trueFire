'use client'
import Link from 'next/link'
import { useMemo, useState } from 'react'
import type { Lesson } from '../../lib/mock'
import { formatDuration } from '../../lib/mock'

export default function LessonsClient({ initial }: { initial: Lesson[] }) {
  const [view, setView] = useState<'list' | 'grid'>('list')
  const [q, setQ] = useState('')
  const lessons = initial

  const filtered = useMemo(() => {
    const term = q.toLowerCase()
    return lessons.filter(l => l.title.toLowerCase().includes(term))
  }, [q, lessons])

  return (
    <>
      <div className="mb-4 flex items-center gap-3">
        <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search" className="border rounded-lg px-3 py-2 w-56" />
        <button onClick={()=>setView(view==='list'?'grid':'list')} className="border rounded-lg px-3 py-2">{view==='list'?'List':'Grid'}</button>
      </div>
      {view==='list' ? (
        <div className="space-y-3">
          {filtered.map(l => (
            <Link key={l.id} href={`/lessons/${l.id}`} className="flex items-center gap-4 p-3 border rounded-xl hover:bg-neutral-50">
              <img src={l.thumbnail} className="w-28 h-16 rounded object-cover" alt="" />
              <div className="flex-1 min-w-0">
                <div className="font-medium truncate">{l.title}</div>
                <div className="text-xs text-neutral-500">{formatDuration(l.durationSec)} • {l.level}</div>
                <div className="h-2 bg-neutral-200 rounded mt-2 overflow-hidden">
                  <div className="h-full bg-brand" style={{ width: `${Math.round(l.progress*100)}%` }} />
                </div>
              </div>
              <div className="text-xs text-neutral-500">{Math.round(l.progress*100)}%</div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(l => (
            <Link key={l.id} href={`/lessons/${l.id}`} className="border rounded-xl overflow-hidden hover:shadow">
              <img src={l.thumbnail} className="w-full h-36 object-cover" alt="" />
              <div className="p-3">
                <div className="text-sm font-medium line-clamp-2 min-h-[2.5rem]">{l.title}</div>
                <div className="text-xs text-neutral-500 mt-1">{formatDuration(l.durationSec)} • {l.level}</div>
                <div className="h-2 bg-neutral-200 rounded mt-2 overflow-hidden">
                  <div className="h-full bg-brand" style={{ width: `${Math.round(l.progress*100)}%` }} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </>
  )
}

