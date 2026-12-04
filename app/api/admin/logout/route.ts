import { NextRequest, NextResponse } from 'next/server'
import { getAdminCookieOptions } from '@/lib/admin'

/**
 * POST /api/admin/logout
 * Clear admin session
 */
export async function POST(request: NextRequest) {
  const response = NextResponse.json({ success: true, message: 'Logged out' })
  
  const { name: cookieName, options } = getAdminCookieOptions()
  response.cookies.set(cookieName, '', {
    ...options,
    maxAge: 0, // Immediately expire
  })

  return response
}
