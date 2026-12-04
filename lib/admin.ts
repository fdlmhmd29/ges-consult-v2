/**
 * Admin verification utility
 * Used to verify if user has admin access to /studio
 */

/**
 * Verify admin access using environment variable token
 * Token should be set in environment variables as ADMIN_TOKEN
 */
export function verifyAdminToken(token: string | undefined): boolean {
  if (!token) return false
  
  const adminToken = process.env.ADMIN_TOKEN
  if (!adminToken) {
    console.warn('[v0] ADMIN_TOKEN environment variable not set')
    return false
  }
  
  return token === adminToken
}

/**
 * Extract token from Authorization header or query parameter
 */
export function extractToken(authHeader?: string, queryToken?: string): string | undefined {
  // Check Authorization header (Bearer token)
  if (authHeader?.startsWith('Bearer ')) {
    return authHeader.slice(7)
  }
  
  // Check query parameter
  if (queryToken) {
    return queryToken
  }
  
  return undefined
}

/**
 * Create admin session cookie options
 */
export function getAdminCookieOptions() {
  return {
    name: 'admin_session',
    options: {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax' as const, // 'lax' allows cookie to be sent on navigation
      maxAge: 7 * 24 * 60 * 60, // 7 days
      path: '/', // Root path so cookie is available everywhere
    },
  }
}
