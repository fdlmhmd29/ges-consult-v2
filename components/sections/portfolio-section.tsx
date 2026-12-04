'use client'

import { useTranslations, useLocale } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { useProjects } from '@/lib/use-sanity-data'
import { urlFor } from '@/lib/sanity'
import { Carousel } from '@/components/shared/carousel'
import { ArrowRight, MapPin, Building2 } from 'lucide-react'
import Image from 'next/image'

// Fallback dummy data when Sanity is empty
const fallbackProjects = [
  {
    slug: 'pembangkit-listrik-tenaga-surya',
    title: 'Pembangkit Listrik Tenaga Surya',
    client: 'PT Solar Energy Indonesia',
    location: 'Jawa Barat',
    year: 2024,
    category: 'Energi Terbarukan',
    image: null,
  },
  {
    slug: 'kawasan-industri-hijau',
    title: 'Kawasan Industri Hijau',
    client: 'PT Industrial Estate',
    location: 'Kalimantan Timur',
    year: 2024,
    category: 'Kawasan Industri',
    image: null,
  },
  {
    slug: 'pengelolaan-limbah-b3',
    title: 'Pengelolaan Limbah B3',
    client: 'PT Chemical Manufacturing',
    location: 'Banten',
    year: 2023,
    category: 'Pengelolaan Limbah',
    image: null,
  },
  {
    slug: 'reklamasi-tambang',
    title: 'Reklamasi Tambang Batubara',
    client: 'PT Mining Corporation',
    location: 'Kalimantan Selatan',
    year: 2023,
    category: 'Pertambangan',
    image: null,
  },
]

export function PortfolioSection() {
  const t = useTranslations('home.portfolio')
  const locale = useLocale()
  const { projects: sanityProjects, isLoading } = useProjects(locale)
  
  // Use Sanity data if available, otherwise use fallback
  const projects = sanityProjects && sanityProjects.length > 0 
    ? sanityProjects.slice(0, 4) 
    : fallbackProjects

  if (isLoading) {
    return (
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Skeleton className="h-10 w-64 mx-auto mb-4" />
            <Skeleton className="h-6 w-96 mx-auto" />
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {[...Array(4)].map((_, i) => (
              <Card key={i}>
                <Skeleton className="aspect-video w-full" />
                <CardContent className="p-6">
                  <Skeleton className="h-6 w-48 mb-3" />
                  <Skeleton className="h-4 w-32 mb-2" />
                  <Skeleton className="h-4 w-24" />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-10 lg:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-6 lg:mb-12">
          <h2 className="text-2xl lg:text-4xl font-bold mb-2 lg:mb-4">{t('title')}</h2>
          <p className="text-muted-foreground text-sm lg:text-lg">{t('subtitle')}</p>
        </div>

        {/* Projects — Carousel on mobile/tablet, Grid on desktop (lg+) */}
        <div className="mb-6 lg:mb-12">
          {/* Mobile/Tablet Carousel (hidden on lg+) */}
          <div className="lg:hidden">
            <Carousel showArrows={true} showDots={true}>
              {projects.map((project) => (
                <Link key={project.slug} href={`/portofolio/${project.slug}`} className="flex-shrink-0 w-full max-w-xs sm:max-w-sm">
                  <Card className="h-full overflow-hidden hover:shadow-lg transition-shadow group">
                    <div className="aspect-[16/9] bg-gradient-to-br from-primary/20 to-primary/5 relative overflow-hidden">
                      {project.image ? (
                        <Image
                          src={urlFor(project.image).width(400).height(225).url()}
                          alt={project.title}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <Building2 className="h-12 w-12 text-primary/30" />
                        </div>
                      )}
                      <div className="absolute top-2 left-2">
                        <Badge variant="secondary" className="text-xs">{project.category}</Badge>
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <h3 className="text-base font-semibold mb-2 group-hover:text-primary transition-colors line-clamp-2">
                        {project.title}
                      </h3>
                      <div className="flex flex-col gap-2 text-xs text-muted-foreground mb-3">
                        <div className="flex items-center gap-1">
                          <Building2 className="h-3 w-3 shrink-0" />
                          <span className="truncate">{project.client}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="h-3 w-3 shrink-0" />
                          <span>{project.location}</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">{project.year}</span>
                        <span className="flex items-center text-xs font-medium text-primary">
                          Detail
                          <ArrowRight className="ml-1 h-3 w-3 group-hover:translate-x-1 transition-transform" />
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </Carousel>
          </div>

          {/* Desktop Grid (visible only on lg+) */}
          <div className="hidden lg:grid grid-cols-2 gap-6">
            {projects.map((project) => (
              <Link key={project.slug} href={`/portofolio/${project.slug}`}>
                <Card className="h-full overflow-hidden hover:shadow-lg transition-shadow group">
                  <div className="aspect-video bg-gradient-to-br from-primary/20 to-primary/5 relative overflow-hidden">
                    {project.image ? (
                      <Image
                        src={urlFor(project.image).width(600).height(340).url()}
                        alt={project.title}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Building2 className="h-16 w-16 text-primary/30" />
                      </div>
                    )}
                    <div className="absolute top-3 left-3">
                      <Badge variant="secondary">{project.category}</Badge>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-3 group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                      <div className="flex items-center gap-1.5">
                        <Building2 className="h-4 w-4 shrink-0" />
                        <span>{project.client}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin className="h-4 w-4 shrink-0" />
                        <span>{project.location}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">{project.year}</span>
                      <span className="flex items-center text-sm font-medium text-primary">
                        Detail
                        <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        {/* View all button */}
        <div className="text-center">
          <Button variant="outline" size="default" asChild>
            <Link href="/portofolio">
              {t('viewAll')}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
