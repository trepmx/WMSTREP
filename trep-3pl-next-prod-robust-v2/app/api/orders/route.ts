
import { NextResponse } from 'next/server'
import { Repo } from '@/domain/repo.memory'
import { Audit } from '@/domain/audit.memory'
export async function GET() {
  return NextResponse.json(await Repo.listOrders())
}
export async function PATCH(req: Request) {
  const { id, status, actor = 'system' } = await req.json()
  const updated = await Repo.setOrderStatus(id, status)
  if (!updated) return NextResponse.json({ ok:false }, { status: 404 })
  Audit.add(actor, 'order.status.patch', { id, status })
  return NextResponse.json(updated)
}
