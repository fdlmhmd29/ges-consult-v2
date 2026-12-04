import type { Metadata } from 'next'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages, setRequestLocale } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { routing } from '@/i18n/routing'
import { locales, type Locale } from '@/i18n/config'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { WhatsAppButton } from '@/components/shared/whatsapp-button'

export const metadata: Metadata = {
  title: {
    default: 'PT Greenfield Environment Solution',
    template: '%s | PT Greenfield Environment Solution',
  },
  description:
    'Konsultan lingkungan untuk pendampingan AMDAL, UKL-UPL, DELH/DPLH, RKL-RPL Rinci, RINTEK, PERTEK, dan kepatuhan lingkungan.',
  keywords: [
    'konsultan lingkungan',
    'AMDAL',
    'UKL-UPL',
    'DELH',
    'DPLH',
    'RKL-RPL Rinci',
    'PERTEK',
    'RINTEK',
    'environmental consulting',
    'Indonesia',
  ],
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

interface LocaleLayoutProps {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params

  if (!locales.includes(locale as Locale)) {
    notFound()
  }

  setRequestLocale(locale)

  const messages = await getMessages()

  return (
    <NextIntlClientProvider messages={messages}>
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <WhatsAppButton />
    </NextIntlClientProvider>
  )
}
