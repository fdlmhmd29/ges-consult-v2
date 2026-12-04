'use client'

import * as React from 'react'
import { createPortal } from 'react-dom'
import { useTranslations, useLocale } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { type Locale } from '@/i18n/config'
import { cn } from '@/lib/utils'
import { SiteLogo } from '@/components/shared/site-logo'
import { serviceOfferings } from '@/lib/services-data'
import {
  Menu,
  X,
  Search,
  ChevronDown,
  ChevronUp,
  ChevronRight,
  FileText,
  ClipboardCheck,
  TreePine,
  Building2,
  Droplets,
  Factory,
} from 'lucide-react'

// ─── Data ────────────────────────────────────────────────────────────────────

const iconMap = {
  'file-text': FileText,
  'clipboard-check': ClipboardCheck,
  'tree-pine': TreePine,
  building: Building2,
  droplets: Droplets,
  factory: Factory,
  leaf: FileText,
}

const serviceItems = serviceOfferings.map((service) => ({
  slug: service.slug,
  icon: iconMap[service.icon],
  label: service.label,
  desc: service.navDescription,
}))

const aboutSubItems = [
  { href: '/tentang-kami', key: 'companyProfile', label: { id: 'Profil Perusahaan', en: 'Company Profile', zh: '公司简介', ko: '회사 프로필', ja: '会社プロフィール' } },
  { href: '/tentang-kami#visi-misi', key: 'visionMission', label: { id: 'Visi & Misi', en: 'Vision & Mission', zh: '愿景与使命', ko: '비전 및 미션', ja: 'ビジョン・ミッション' } },
  { href: '/tentang-kami#struktur', key: 'structure', label: { id: 'Struktur Organisasi', en: 'Org. Structure', zh: '组织结构', ko: '조직 구조', ja: '組織構造' } },
  { href: '/tenaga-ahli', key: 'team', label: { id: 'Tenaga Ahli', en: 'Expert Team', zh: '专家团队', ko: '전문가 팀', ja: '専門家チーム' } },
  { href: '/legalitas', key: 'legality', label: { id: 'Legalitas', en: 'Legality', zh: '合法性', ko: '합법성', ja: '合法性' } },
]

// ─── Component ───────────────────────────────────────────────────────────────

export function MobileNav() {
  const t = useTranslations('nav')
  const locale = useLocale() as Locale

  const [open, setOpen] = React.useState(false)
  const [searchOpen, setSearchOpen] = React.useState(false)
  const [searchQuery, setSearchQuery] = React.useState('')

  // accordion state: 'layanan' | 'about' | 'layananJasa' | null
  const [expanded, setExpanded] = React.useState<string | null>(null)
  const [subExpanded, setSubExpanded] = React.useState<string | null>(null)

  const toggle = (key: string) => {
    setExpanded((prev) => (prev === key ? null : key))
    setSubExpanded(null)
  }
  const toggleSub = (key: string) => {
    setSubExpanded((prev) => (prev === key ? null : key))
  }

  const close = () => {
    setOpen(false)
    setExpanded(null)
    setSubExpanded(null)
    setSearchOpen(false)
    setSearchQuery('')
  }

  React.useEffect(() => {
    if (!open) return

    const originalHtmlOverflow = document.documentElement.style.overflow
    const originalOverflow = document.body.style.overflow
    document.documentElement.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'

    return () => {
      document.documentElement.style.overflow = originalHtmlOverflow
      document.body.style.overflow = originalOverflow
    }
  }, [open])

  const loc = locale as Locale

  return (
    <>
      {/* Hamburger trigger — visible only on mobile (< lg) */}
      <button
        onClick={() => setOpen(true)}
        className="lg:hidden flex items-center justify-center w-9 h-9 rounded-md hover:bg-accent transition-colors"
        aria-label="Open navigation menu"
      >
        <Menu className="h-5 w-5" />
      </button>

      {/* Backdrop */}
      {open &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex h-dvh flex-col overflow-hidden overscroll-contain bg-background text-foreground"
            aria-modal="true"
            role="dialog"
            aria-label="Navigation menu"
          >
            {/* ── Top bar ── */}
            <div className="flex shrink-0 items-center justify-between border-b bg-background px-4 py-3">
              {/* Logo */}
              <Link href="/" onClick={close} className="flex items-center shrink-0">
                <SiteLogo mobileClassName="h-9 w-9" />
              </Link>

              {/* Right controls */}
              <div className="flex items-center gap-1">
                {/* Search */}
                <button
                  onClick={() => setSearchOpen((v) => !v)}
                  className="flex items-center justify-center w-8 h-8 rounded-md hover:bg-accent transition-colors"
                  aria-label="Search"
                >
                  <Search className="h-4 w-4" />
                </button>

                {/* Close */}
                <button
                  onClick={close}
                  className="flex items-center justify-center w-8 h-8 rounded-md hover:bg-accent transition-colors"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* ── Search bar (conditional) ── */}
            {searchOpen && (
              <div className="shrink-0 border-b bg-background px-4 py-3">
                <input
                  autoFocus
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari layanan..."
                  className="w-full bg-muted rounded-md px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            )}

            {/* ── Nav items ── */}
            <nav className="min-h-0 flex-1 overflow-y-auto overscroll-contain bg-background">
            {/* Beranda */}
            <Link
              href="/"
              onClick={close}
              className="flex items-center px-4 py-4 text-base font-bold text-primary"
            >
              Beranda
            </Link>

            {/* Layanan — level 1 accordion */}
            <div>
              <button
                onClick={() => toggle('layanan')}
                className="flex items-center justify-between w-full px-4 py-4 text-base font-bold hover:bg-muted/50 transition-colors"
              >
                <span>{t('services')}</span>
                {expanded === 'layanan' ? (
                  <ChevronUp className="h-5 w-5" />
                ) : (
                  <ChevronDown className="h-5 w-5" />
                )}
              </button>

              {expanded === 'layanan' && (
                <div className="border-t border-b">
                  {/* Layanan Jasa — level 2 accordion */}
                  <div className="border-b">
                    <button
                      onClick={() => toggleSub('layananJasa')}
                      className={cn(
                        'flex items-center justify-between w-full px-6 py-4 text-sm transition-colors',
                        subExpanded === 'layananJasa'
                          ? 'text-primary font-semibold'
                          : 'text-foreground hover:bg-muted/40'
                      )}
                    >
                      <span>Layanan Jasa</span>
                      {subExpanded === 'layananJasa' ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                    </button>

                    {subExpanded === 'layananJasa' && (
                      <div className="px-6 pb-4 space-y-4 bg-muted/20">
                        {serviceItems.map((s) => {
                          const Icon = s.icon
                          return (
                            <Link
                              key={s.slug}
                              href={`/layanan/${s.slug}`}
                              onClick={close}
                              className="flex items-start gap-4 py-2 group"
                            >
                              <div className="flex-shrink-0 w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                                <Icon className="h-5 w-5 text-primary group-hover:text-primary-foreground" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-bold leading-tight mb-0.5">
                                  {s.label[loc] || s.label.id}
                                </p>
                                <p className="text-xs text-muted-foreground leading-snug">
                                  {s.desc[loc] || s.desc.id}
                                </p>
                                <span className="text-xs text-primary underline mt-1 inline-block">
                                  selengkapnya &rsaquo;
                                </span>
                              </div>
                            </Link>
                          )
                        })}
                      </div>
                    )}
                  </div>

                  {/* Semua Layanan */}
                  <button
                    onClick={() => toggleSub('semuaLayanan')}
                    className={cn(
                      'flex items-center justify-between w-full px-6 py-4 text-sm transition-colors',
                      subExpanded === 'semuaLayanan'
                        ? 'text-primary font-semibold'
                        : 'text-foreground hover:bg-muted/40'
                    )}
                  >
                    <span>Semua Layanan</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>

            {/* Tentang Kami — level 1 accordion */}
            <div>
              <button
                onClick={() => toggle('about')}
                className="flex items-center justify-between w-full px-4 py-4 text-base font-bold hover:bg-muted/50 transition-colors"
              >
                <span>{t('about')}</span>
                {expanded === 'about' ? (
                  <ChevronUp className="h-5 w-5" />
                ) : (
                  <ChevronDown className="h-5 w-5" />
                )}
              </button>

              {expanded === 'about' && (
                <div className="border-t border-b">
                  {aboutSubItems.map((item, i) => (
                    <Link
                      key={item.key}
                      href={item.href}
                      onClick={close}
                      className={cn(
                        'flex items-center px-6 py-3.5 text-sm hover:bg-muted/40 hover:text-primary transition-colors',
                        i < aboutSubItems.length - 1 && 'border-b border-border/50'
                      )}
                    >
                      {item.label[loc] || item.label.id}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Portofolio */}
            <Link
              href="/portofolio"
              onClick={close}
              className="flex items-center px-4 py-4 text-base font-bold hover:bg-muted/50 transition-colors"
            >
              {t('portfolio')}
            </Link>

            {/* Legalitas */}
            <Link
              href="/legalitas"
              onClick={close}
              className="flex items-center px-4 py-4 text-base font-bold hover:bg-muted/50 transition-colors"
            >
              {t('legality')}
            </Link>

            {/* Kontak */}
            <Link
              href="/kontak-kami"
              onClick={close}
              className="flex items-center px-4 py-4 text-base font-bold hover:bg-muted/50 transition-colors"
            >
              {t('contact')}
            </Link>

            {/* CTA bottom */}
            <div className="px-4 pt-4 pb-8">
              <Link
                href="/kontak-kami"
                onClick={close}
                className="flex items-center justify-center w-full py-3 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
              >
                Konsultasi Gratis
              </Link>
            </div>
            </nav>
          </div>,
          document.body
        )}
    </>
  )
}
