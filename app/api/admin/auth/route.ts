import { NextRequest, NextResponse } from 'next/server'
import { verifyAdminToken, getAdminCookieOptions } from '@/lib/admin'

/**
 * POST /api/admin/auth
 * Authenticate admin user with token
 * Body: { token: string }
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { token } = body

    if (!token) {
      return NextResponse.json(
        { error: 'Token required' },
        { status: 400 }
      )
    }

    // Verify token
    if (!verifyAdminToken(token)) {
      return NextResponse.json(
        { error: 'Invalid token' },
        { status: 401 }
      )
    }

    // Create response with admin session cookie
    const response = NextResponse.json({ success: true, message: 'Admin authenticated' })
    
    const { name, options } = getAdminCookieOptions()
    response.cookies.set(name, 'authenticated', options)

    return response
  } catch (error) {
    console.error('[v0] Admin auth error:', error)
    return NextResponse.json(
      { error: 'Authentication failed' },
      { status: 500 }
    )
  }
}

/**
 * GET /api/admin/auth/check
 * Check if current request has valid admin session
 */
export async function GET(request: NextRequest) {
  const { name: cookieName } = getAdminCookieOptions()
  const adminSession = request.cookies.get(cookieName)

  if (adminSession?.value === 'authenticated') {
    return NextResponse.json({ authenticated: true })
  }

  return NextResponse.json({ authenticated: false }, { status: 401 })
}
