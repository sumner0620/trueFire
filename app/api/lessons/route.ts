import { NextResponse } from 'next/server'
import { listLessons } from '@/app/lib/mock'

export async function GET() {
  return NextResponse.json({ lessons: listLessons() })
}

