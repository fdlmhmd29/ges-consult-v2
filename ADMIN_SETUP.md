# Protected Admin Access - Setup Guide

## Overview

The `/studio` (Sanity Studio) route is now protected behind admin authentication. Only users with a valid admin token can access the CMS.

## Setup Instructions

### 1. Set Environment Variable

Add the following to your `.env.local` file:

```bash
# Generate a secure random token - at least 32 characters
ADMIN_TOKEN=your_super_secure_random_token_here_minimum_32_chars
```

**Generate a secure token** (in Node.js or bash):
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Or use an online generator like: https://www.random.org/strings/

### 2. Access Admin Panel

1. Visit `http://localhost:3000/admin/login` (or your domain)
2. Enter the `ADMIN_TOKEN` from your `.env.local` file
3. Click "Access Studio"
4. You'll be redirected to `/studio` and authenticated

### 3. Architecture

**Protection layers:**

- **Proxy** (`proxy.ts`): Intercepts `/studio` requests and checks for valid admin session cookie
- **Authentication API** (`/api/admin/auth`): Validates token and sets secure HTTP-only cookie
- **Login Page** (`/admin/login`): User-friendly login interface
- **Admin Utilities** (`lib/admin.ts`): Helper functions for token verification and cookie management

**Flow:**

```
User visits /studio
    ↓
Proxy checks admin_session cookie
    ↓
No valid cookie? → Redirect to /admin/login
    ↓
User enters token → POST /api/admin/auth
    ↓
Token verified? → Set admin_session cookie
    ↓
Redirect to /studio → Access granted ✓
```

### 4. Security Features

✅ **HTTP-Only Cookies** - Token stored securely in HTTP-only cookie (cannot be accessed by JavaScript)
✅ **Secure Flag** - Cookie only sent over HTTPS in production
✅ **SameSite Policy** - Protection against CSRF attacks
✅ **Path Scoped** - Cookie only valid for `/studio` path
✅ **7-day Expiration** - Sessions automatically expire after 7 days
✅ **Environment Variable** - Token never hardcoded in source

### 5. Logout

To logout and clear admin session, make a POST request:

```javascript
await fetch('/api/admin/logout', { method: 'POST' })
```

Or manually delete the `admin_session` cookie from your browser.

### 6. Deployment

**For production (Vercel/Railway/etc):**

1. Add `ADMIN_TOKEN` to your hosting platform's environment variables
2. Make sure it's in the production environment
3. Test login at `https://yourdomain.com/admin/login`

**Example for Vercel:**
- Go to Project Settings → Environment Variables
- Add `ADMIN_TOKEN` with your secure token
- Redeploy

### 7. Troubleshooting

**"Invalid token" error:**
- ✓ Check that `ADMIN_TOKEN` is set in `.env.local`
- ✓ Verify no extra spaces in the token
- ✓ Token is case-sensitive

**Stuck on login page:**
- ✓ Clear browser cookies and cache
- ✓ Check browser console for errors
- ✓ Verify the token matches exactly

**Token expires constantly:**
- ✓ Check that cookies are enabled in your browser
- ✓ Verify `NODE_ENV` is set correctly (`development` or `production`)

### 8. Alternative: Using Sanity's Built-in Auth

If you want more advanced features, consider using Sanity's built-in OIDC authentication instead:

```typescript
// In sanity.config.ts
import { defineConfig } from 'sanity'
import { authConfig } from 'sanity/auth'

export const config = defineConfig({
  // ... other config
  auth: {
    redirectOnSingle: true,
    loginMethod: 'dual',
  },
})
```

See: https://www.sanity.io/docs/studio-access-control

### 9. Multi-Admin Support

To support multiple admins with different tokens:

1. Store tokens in a comma-separated list: `ADMIN_TOKENS=token1,token2,token3`
2. Update `verifyAdminToken()` in `lib/admin.ts`:

```typescript
export function verifyAdminToken(token: string | undefined): boolean {
  if (!token) return false
  
  const adminTokens = process.env.ADMIN_TOKENS?.split(',') || []
  return adminTokens.some(t => t.trim() === token)
}
```

## Files Changed

- `proxy.ts` - Added `/studio` route protection
- `lib/admin.ts` - Admin utility functions (NEW)
- `app/api/admin/auth/route.ts` - Authentication endpoint (NEW)
- `app/api/admin/logout/route.ts` - Logout endpoint (NEW)
- `app/admin/login/page.tsx` - Login page (NEW)

## Testing Checklist

- [ ] Set `ADMIN_TOKEN` in `.env.local`
- [ ] Start dev server: `npm run dev`
- [ ] Visit `http://localhost:3000/studio` → Should redirect to login
- [ ] Visit `http://localhost:3000/admin/login` → Login page loads
- [ ] Enter wrong token → Shows error
- [ ] Enter correct token → Redirected to studio
- [ ] Navigate between studio and other pages
- [ ] Clear cookies and try again
- [ ] Test on production deployment
