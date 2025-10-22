
import { NextResponse } from 'next/server'
import { Audit } from '@/domain/audit.memory'
export async function GET() {
  return NextResponse.json(Audit.list(100))
}
