import { setRequestLocale, getTranslations } from 'next-intl/server'
import type { Metadata } from 'next'
import { AboutContent } from './about-content'

interface AboutPageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({
  params,
}: AboutPageProps): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'about' })

  return {
    title: t('title'),
    description: t('subtitle'),
  }
}

export default async function AboutPage({ params }: AboutPageProps) {
  const { locale } = await params
  setRequestLocale(locale)

  return <AboutContent />
}
