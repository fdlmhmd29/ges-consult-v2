import { setRequestLocale } from 'next-intl/server'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ServiceDetailContent } from './service-detail-content'
import { getServiceOffering, serviceOfferings } from '@/lib/services-data'

interface ServiceDetailPageProps {
  params: Promise<{ locale: string; slug: string }>
}

export async function generateMetadata({
  params,
}: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params
  const service = getServiceOffering(slug)

  if (!service) {
    return { title: 'Not Found' }
  }

  return {
    title: service.title,
    description: service.shortDescription,
  }
}

export function generateStaticParams() {
  return serviceOfferings.map((service) => ({ slug: service.slug }))
}

export default async function ServiceDetailPage({
  params,
}: ServiceDetailPageProps) {
  const { locale, slug } = await params
  setRequestLocale(locale)

  const service = getServiceOffering(slug)

  if (!service) {
    notFound()
  }

  return <ServiceDetailContent slug={slug} />
}
