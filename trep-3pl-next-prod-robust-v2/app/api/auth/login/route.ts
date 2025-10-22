
import { NextResponse } from 'next/server'
import { signJWT } from '@/lib/auth'

const users = [
  { id:'1', role:'Admin',  username:'admin',   password:'admin123',  name:'Alice Admin' },
  { id:'2', role:'Worker', username:'bob',     password:'password123', name:'Bob Worker' },
  { id:'3', role:'Client', username:'charlie', password:'password123', name:'Charlie Client' },
] as const

export async function POST(req: Request) {
  const { mode, username, password } = await req.json()
  const u = users.find(x => x.role.toLowerCase()===String(mode).toLowerCase() && x.username===username && x.password===password)
  if (!u) return NextResponse.json({ ok:false }, { status: 401 })
  const token = signJWT({ id: u.id, role: u.role as any, name: u.name })
  const res = NextResponse.json({ ok:true, role: u.role })
  res.cookies.set('auth', token, { httpOnly: true, sameSite: 'lax', secure: true, path: '/' })
  return res
}
