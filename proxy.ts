import { NextRequest, NextResponse } from 'next/server'
import { getAdminCookieOptions } from '@/lib/admin'

const locales = ['id', 'en', 'zh', 'ko', 'ja'] as const
const defaultLocale = 'id'

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  // ────────────────────────────────────────────────────────────────────────────
  // Skip middleware for admin routes and API routes
  // ────────────────────────────────────────────────────────────────────────────
  if (pathname.startsWith('/admin') || pathname.startsWith('/api')) {
    return NextResponse.next()
  }

  // ────────────────────────────────────────────────────────────────────────────
  // Protect /studio route - require admin authentication
  // ────────────────────────────────────────────────────────────────────────────
  if (pathname.startsWith('/studio')) {
    const { name: cookieName } = getAdminCookieOptions()
    const adminSession = request.cookies.get(cookieName)

    // If not authenticated, redirect to admin login page
    if (adminSession?.value !== 'authenticated') {
      const loginUrl = new URL('/admin/login', request.url)
      loginUrl.searchParams.set('from', pathname)
      return NextResponse.redirect(loginUrl)
    }

    // Authenticated, allow access
    return NextResponse.next()
  }

  // ────────────────────────────────────────────────────────────────────────────
  // Locale handling for regular routes
  // ────────────────────────────────────────────────────────────────────────────
  // Check if the pathname already has a locale
  const pathnameHasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  )

  if (pathnameHasLocale) return NextResponse.next()

  // Redirect to default locale if no locale in pathname
  const locale = defaultLocale
  request.nextUrl.pathname = `/${locale}${pathname}`
  return NextResponse.redirect(request.nextUrl)
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder files
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
