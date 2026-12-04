# PT Greenfield Environment Solution - Website Setup Guide

## Overview
Website for PT Greenfield Environment Solution with multi-language support (Indonesian, English, Chinese, Korean, Japanese), light/dark theme switching, Sanity CMS integration, and Resend email notifications.

## Tech Stack
- **Framework**: Next.js 16 with TypeScript
- **Styling**: Tailwind CSS v4
- **i18n**: next-intl for multi-language support
- **CMS**: Sanity for content management
- **Email**: Resend for contact form notifications
- **Theme**: next-themes for light/dark mode

## Environment Variables

Create a `.env.local` file with the following variables:

```env
# Sanity CMS Configuration
NEXT_PUBLIC_SANITY_PROJECT_ID=your_sanity_project_id
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_TOKEN=your_sanity_api_token

# Resend Email Service
RESEND_API_KEY=your_resend_api_key
NEXT_PUBLIC_CONTACT_EMAIL=your-email@greenfield.com

# Site Configuration
NEXT_PUBLIC_WHATSAPP_NUMBER=62812345678
NEXT_PUBLIC_SITE_URL=https://greenfield.com
```

## Project Structure

```
├── app/
│   ├── [locale]/              # Locale-based routing
│   │   ├── layout.tsx         # Locale layout with i18n
│   │   ├── page.tsx           # Homepage
│   │   ├── tentang-kami/      # About page
│   │   ├── layanan/           # Services page + details
│   │   ├── portofolio/        # Portfolio page + details
│   │   ├── tenaga-ahli/       # Team page
│   │   ├── legalitas/         # Legality/Certifications
│   │   └── kontak-kami/       # Contact page
│   ├── api/
│   │   └── contact/           # Resend contact form API
│   ├── globals.css            # Global styles + design tokens
│   ├── page.tsx               # Root redirect to /id
│   ├── sitemap.ts             # SEO sitemap
│   └── robots.ts              # SEO robots
├── components/
│   ├── layout/
│   │   ├── header.tsx         # Navigation header
│   │   ├── footer.tsx         # Footer
│   │   ├── theme-toggle.tsx   # Dark/Light theme button
│   │   ├── language-switcher.tsx  # Language selector
│   │   └── mobile-nav.tsx     # Mobile navigation
│   ├── sections/
│   │   ├── hero-section.tsx
│   │   ├── stats-section.tsx
│   │   ├── services-section.tsx
│   │   ├── portfolio-section.tsx
│   │   └── cta-section.tsx
│   └── shared/
│       └── whatsapp-button.tsx
├── i18n/
│   ├── config.ts              # i18n configuration
│   ├── routing.ts             # Locale routing setup
│   ├── request.ts             # i18n server utilities
│   └── navigation.ts          # Navigation helper
├── lib/
│   ├── sanity.ts              # Sanity client
│   ├── queries.ts             # Sanity GROQ queries
│   └── types.ts               # TypeScript types
├── messages/
│   ├── id.json                # Indonesian translations
│   ├── en.json                # English translations
│   ├── zh.json                # Chinese translations
│   ├── ko.json                # Korean translations
│   └── ja.json                # Japanese translations
└── proxy.ts                   # i18n proxy
```

## Supported Languages

- **ID** - Bahasa Indonesia
- **EN** - English
- **ZH** - 中文 (Chinese Simplified)
- **KO** - 한국어 (Korean)
- **JA** - 日本語 (Japanese)

## Color Tokens (Design System)

The website uses CSS variables for theming:

**Light Mode**
- `--background`: #FFFFFF
- `--foreground`: #000000
- `--primary`: #059669 (Green)
- `--primary-foreground`: #FFFFFF
- `--secondary`: #F3F4F6
- `--muted`: #6B7280

**Dark Mode**
- `--background`: #0F172A (Navy)
- `--foreground`: #FFFFFF
- `--primary`: #10B981 (Bright Green)
- `--primary-foreground`: #0F172A
- `--secondary`: #1E293B
- `--muted`: #94A3B8

## Setting Up Sanity CMS

1. Create a Sanity project at https://sanity.io
2. Install Sanity CLI: `npm install -g @sanity/cli`
3. Initialize schema (provided in `sanity/` folder if created)
4. Deploy to production
5. Add your Project ID and API token to `.env.local`

### Sanity Document Types

The CMS requires these document types:

- **siteConfig** - Global site settings
- **homepage** - Homepage content
- **aboutPage** - About page content
- **service** - Individual services with localization
- **project** - Portfolio projects with localization
- **teamMember** - Team member profiles
- **legality** - Certifications and compliance docs

## Setting Up Resend

1. Create account at https://resend.com
2. Get your API key
3. Add verified domain or sender email
4. Add `RESEND_API_KEY` to `.env.local`
5. Set `NEXT_PUBLIC_CONTACT_EMAIL` to your receiving email

## Running the Project

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local

# Run development server
npm run dev

# Build for production
npm run build
npm start
```

## Navigation Structure

**Header Navigation:**
- Logo (links to home)
- Tentang Kami (About)
- Layanan (Services) - dropdown
- Portofolio (Portfolio) - dropdown
- Tenaga Ahli (Team)
- Legalitas (Legality)
- Kontak Kami (Contact)
- Language Switcher
- Theme Toggle

**Footer:**
- Quick links
- Contact information
- Social media
- Copyright info

## Contact Form Integration

The contact form (`/kontak-kami`) includes:
- Name, Email, Phone, Company
- Service type dropdown
- Message textarea
- Automatic validation

**On submission:**
1. Server action sends notification email to configured email
2. Auto-reply sent to user in their selected language
3. Success message displayed on form

## SEO Features

- Multi-language sitemap.xml
- robots.txt configuration
- Meta tags and descriptions
- Open Graph support
- Canonical URLs
- Language alternates

## Theme System

**Components Used:**
- `next-themes` for theme management
- CSS variables in `globals.css`
- `ThemeProvider` in layout

**Theme Toggle:**
- Located in header
- Persists user preference in localStorage
- System preference detection available

## Multi-Language System

**How it works:**
- URL-based routing: `/id`, `/en`, `/zh`, `/ko`, `/ja`
- Message files in `messages/` folder
- `next-intl` for server and client translation
- Language switcher in header

**Adding new content:**
- Add translation keys to all message files
- Use `useTranslations()` hook in components
- Use `t('key')` to access translations

## Performance Optimization

- Static generation where possible
- Image optimization via Next.js
- CSS variables for efficient theming
- Lightweight icon system
- Mobile-first responsive design

## Deployment

Recommended deployment on Vercel:

```bash
git push origin main
```

Vercel automatically:
- Detects Next.js project
- Installs dependencies
- Builds and deploys
- Sets environment variables (via dashboard)
- Enables preview deployments

## Support & Next Steps

1. **Sanity Schema Setup** - Create document types matching `lib/types.ts`
2. **Content Creation** - Add initial content in Sanity Studio
3. **Email Configuration** - Verify Resend sender domain
4. **Custom Branding** - Update logo, colors, and copy as needed
5. **Analytics** - Integrate Google Analytics or similar

For questions, refer to:
- https://nextjs.org/docs
- https://next-intl.dev
- https://www.sanity.io/docs
- https://resend.com/docs
