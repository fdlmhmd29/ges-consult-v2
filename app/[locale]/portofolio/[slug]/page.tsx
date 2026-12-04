import { setRequestLocale } from 'next-intl/server'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PortfolioDetailContent } from './portfolio-detail-content'
import { sanityClient, getLocalizedField } from '@/lib/sanity'

interface PortfolioDetailPageProps {
  params: Promise<{ locale: string; slug: string }>
}

async function getProject(slug: string) {
  try {
    return await sanityClient.fetch(
      `*[_type == "project" && slug.current == $slug][0] {
        _id,
        title,
        "slug": slug.current,
        description,
        client,
        location,
        year,
        category,
        serviceType,
        outcomes,
        image
      }`,
      { slug },
      { cache: 'no-store' }
    )
  } catch {
    return null
  }
}

export async function generateMetadata({
  params,
}: PortfolioDetailPageProps): Promise<Metadata> {
  const { locale, slug } = await params
  const project = await getProject(slug)

  if (!project) return { title: 'Not Found' }

  const title = getLocalizedField(project.title, locale) || project.title?.id || ''
  const description = getLocalizedField(project.description, locale) || project.description?.id || ''

  return { title, description }
}

export default async function PortfolioDetailPage({
  params,
}: PortfolioDetailPageProps) {
  const { locale, slug } = await params
  setRequestLocale(locale)

  const project = await getProject(slug)

  if (!project) {
    notFound()
  }

  return <PortfolioDetailContent slug={slug} />
}
