
import { NextResponse } from 'next/server'
import { Repo } from '@/domain/repo.memory'
import { Audit } from '@/domain/audit.memory'
export async function GET() {
  return NextResponse.json(await Repo.listInventory())
}
export async function PUT(req: Request) {
  const body = await req.json()
  const item = await Repo.upsertInventory(body)
  Audit.add('system', 'inventory.upsert', item)
  return NextResponse.json(item)
}
