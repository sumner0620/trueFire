import { NextResponse } from 'next/server'
import { getLessonById } from '@/app/lib/mock'

export async function GET(_: Request, { params }: { params: { id: string } }) {
  const lesson = getLessonById(params.id)
  if (!lesson) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  return NextResponse.json({ lesson })
}

