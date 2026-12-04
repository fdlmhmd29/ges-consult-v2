'use client'

import { useLocale, useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { useProject } from '@/lib/use-sanity-data'
import { urlFor } from '@/lib/sanity'
import Image from 'next/image'
import { WhatsAppModal } from '@/components/ui/whatsapp-modal'
import {
  ArrowLeft,
  Building2,
  MapPin,
  Calendar,
  FileText,
  CheckCircle,
} from 'lucide-react'

interface PortfolioDetailContentProps {
  slug: string
}

export function PortfolioDetailContent({ slug }: PortfolioDetailContentProps) {
  const t = useTranslations('portfolio.detail')
  const locale = useLocale()
  const { project, isLoading } = useProject(slug, locale)

  if (isLoading) {
    return (
      <div className="py-12 lg:py-20">
        <div className="container mx-auto px-4">
          <Skeleton className="h-4 w-40 mb-8" />
          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            <div className="lg:col-span-2 space-y-4">
              <Skeleton className="h-6 w-32" />
              <Skeleton className="h-12 w-3/4" />
              <Skeleton className="h-20 w-full" />
            </div>
            <Skeleton className="h-56 w-full rounded-xl" />
          </div>
          <Skeleton className="aspect-video w-full rounded-2xl mb-12" />
          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            <Skeleton className="h-40 rounded-xl" />
            <Skeleton className="h-40 rounded-xl" />
          </div>
        </div>
      </div>
    )
  }

  if (!project) {
    return null
  }

  return (
    <div className="py-12 lg:py-20">
      <div className="container mx-auto px-4">
        {/* Back button */}
        <Link
          href="/portofolio"
          className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-8"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Kembali ke Portofolio
        </Link>

        {/* Header */}
        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-2">
            <div className="flex flex-wrap gap-2 mb-4">
              {project.category && <Badge>{project.category}</Badge>}
              {project.service && (
                <Badge variant="outline">{project.service}</Badge>
              )}
            </div>
            <h1 className="text-3xl lg:text-4xl font-bold mb-6">
              {project.title}
            </h1>
            {project.description && (
              <p className="text-lg text-muted-foreground">
                {project.description}
              </p>
            )}
          </div>

          {/* Project info card */}
          <Card>
            <CardContent className="p-6 space-y-4">
              {project.client && (
                <div className="flex items-start gap-3">
                  <Building2 className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <div className="text-sm text-muted-foreground">
                      {t('client')}
                    </div>
                    <div className="font-medium">{project.client}</div>
                  </div>
                </div>
              )}
              {project.location && (
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <div className="text-sm text-muted-foreground">
                      {t('location')}
                    </div>
                    <div className="font-medium">{project.location}</div>
                  </div>
                </div>
              )}
              {project.year && (
                <div className="flex items-start gap-3">
                  <Calendar className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <div className="text-sm text-muted-foreground">
                      {t('year')}
                    </div>
                    <div className="font-medium">{project.year}</div>
                  </div>
                </div>
              )}
              {project.service && (
                <div className="flex items-start gap-3">
                  <FileText className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <div className="text-sm text-muted-foreground">
                      Layanan
                    </div>
                    <div className="font-medium">{project.service}</div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Project image */}
        <div className="aspect-video bg-gradient-to-br from-primary/20 to-primary/5 rounded-2xl mb-12 overflow-hidden relative flex items-center justify-center">
          {project.image ? (
            <Image
              src={urlFor(project.image).width(1200).height(675).url()}
              alt={project.title}
              fill
              className="object-cover"
            />
          ) : (
            <Building2 className="h-24 w-24 text-primary/30" />
          )}
        </div>

        {/* Outcomes */}
        {project.outcomes && project.outcomes.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6">{t('outcomes')}</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {project.outcomes.map((outcome: string, idx: number) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-4 rounded-lg bg-muted/50"
                >
                  <CheckCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span>{outcome}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* CTA */}
        <section className="bg-primary rounded-2xl p-8 lg:p-12 text-primary-foreground text-center">
          <h2 className="text-2xl lg:text-3xl font-bold mb-4">
            Tertarik dengan proyek serupa?
          </h2>
          <p className="text-lg opacity-90 mb-6 max-w-xl mx-auto">
            Hubungi tim kami untuk mendiskusikan kebutuhan proyek Anda.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              size="lg"
              variant="secondary"
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
              asChild
            >
              <Link href="/kontak-kami">
                Hubungi Kami
              </Link>
            </Button>
            <WhatsAppModal
              triggerLabel="Chat WhatsApp"
              triggerVariant="outline"
              triggerClassName="border-primary-foreground/40 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
              defaultService={project.service || ''}
            />
          </div>
        </section>
      </div>
    </div>
  )
}
