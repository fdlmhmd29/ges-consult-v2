import { setRequestLocale, getTranslations } from 'next-intl/server'
import type { Metadata } from 'next'
import { TeamContent } from './team-content'

interface TeamPageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({
  params,
}: TeamPageProps): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'team' })

  return {
    title: t('title'),
    description: t('subtitle'),
  }
}

export default async function TeamPage({ params }: TeamPageProps) {
  const { locale } = await params
  setRequestLocale(locale)

  return <TeamContent />
}
