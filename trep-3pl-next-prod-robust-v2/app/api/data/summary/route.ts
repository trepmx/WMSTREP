
import { NextResponse } from 'next/server'
import { Repo } from '@/domain/repo.memory'
export async function GET() {
  const s = await Repo.getSummary()
  return NextResponse.json(s)
}
