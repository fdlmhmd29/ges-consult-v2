import { setRequestLocale, getTranslations } from 'next-intl/server'
import type { Metadata } from 'next'
import { LegalityContent } from './legality-content'

interface LegalityPageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({
  params,
}: LegalityPageProps): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'legality' })

  return {
    title: t('title'),
    description: t('subtitle'),
  }
}

export default async function LegalityPage({ params }: LegalityPageProps) {
  const { locale } = await params
  setRequestLocale(locale)

  return <LegalityContent />
}
