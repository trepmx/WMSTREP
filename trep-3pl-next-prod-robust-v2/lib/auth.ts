
import jwt from 'jsonwebtoken'
import { cookies } from 'next/headers'
import type { Role } from '@/domain/types'

const SECRET = process.env.JWT_SECRET || 'dev_secret'

export function signJWT(payload: { id: string; role: Role; name: string }) {
  return jwt.sign(payload, SECRET, { expiresIn: '7d' })
}

export function verifyJWT(token: string): { id: string; role: Role; name: string } | null {
  try { return jwt.verify(token, SECRET) as any } catch { return null }
}

export function getUserFromCookie(): { id: string; role: Role; name: string } | null {
  const c = cookies().get('auth')?.value
  if (!c) return null
  return verifyJWT(c) 
}
