
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import jwt from 'jsonwebtoken'

const SECRET = process.env.JWT_SECRET || 'dev_secret'

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl
  const protectedPaths = ['/admin','/worker','/client']
  const needsAuth = protectedPaths.some(p => pathname.startsWith(p))
  if (!needsAuth) return NextResponse.next()

  const token = req.cookies.get('auth')?.value
  if (!token) return NextResponse.redirect(new URL('/login', req.url))

  try {
    const data = jwt.verify(token, SECRET) as any
    const role = String(data.role || '')
    if (pathname.startsWith('/admin') && role !== 'Admin') return NextResponse.redirect(new URL('/login', req.url))
    if (pathname.startsWith('/worker') && role !== 'Worker') return NextResponse.redirect(new URL('/login', req.url))
    if (pathname.startsWith('/client') && role !== 'Client') return NextResponse.redirect(new URL('/login', req.url))
    return NextResponse.next()
  } catch {
    return NextResponse.redirect(new URL('/login', req.url))
  }
}

export const config = { matcher: ['/admin/:path*','/worker/:path*','/client/:path*'] }
