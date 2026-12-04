'use client'

import * as React from 'react'
import { useTranslations, useLocale } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { useProjects } from '@/lib/use-sanity-data'
import { urlFor } from '@/lib/sanity'
import { MapPin, Building2, Calendar, ArrowRight } from 'lucide-react'
import Image from 'next/image'

export function PortfolioContent() {
  const t = useTranslations('portfolio')
  const locale = useLocale()
  const { projects, isLoading } = useProjects(locale)
  const [activeCategory, setActiveCategory] = React.useState('Semua')

  // Build unique category list dynamically from Sanity data
  const categories = React.useMemo(() => {
    const cats = projects
      .map((p) => p.category)
      .filter(Boolean)
      .filter((v, i, arr) => arr.indexOf(v) === i)
      .sort()
    return ['Semua', ...cats]
  }, [projects])

  // Filter projects by active category
  const filteredProjects = React.useMemo(() => {
    if (activeCategory === 'Semua') return projects
    return projects.filter((p) => p.category === activeCategory)
  }, [projects, activeCategory])

  if (isLoading) {
    return (
      <div className="py-12 lg:py-20">
        <section className="container mx-auto px-4 mb-12">
          <div className="max-w-3xl mx-auto text-center">
            <Skeleton className="h-12 w-64 mx-auto mb-6" />
            <Skeleton className="h-6 w-96 mx-auto" />
          </div>
        </section>
        <section className="container mx-auto px-4 mb-10">
          <div className="flex flex-wrap gap-2 justify-center">
            {[...Array(5)].map((_, i) => (
              <Skeleton key={i} className="h-9 w-28 rounded-full" />
            ))}
          </div>
        </section>
        <section className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Card key={i}>
                <Skeleton className="aspect-video w-full" />
                <CardContent className="p-5">
                  <Skeleton className="h-6 w-48 mb-3" />
                  <Skeleton className="h-4 w-32 mb-2" />
                  <Skeleton className="h-4 w-24" />
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    )
  }

  return (
    <div className="py-12 lg:py-20">
      {/* Hero Section */}
      <section className="container mx-auto px-4 mb-12">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">{t('title')}</h1>
          <p className="text-lg text-muted-foreground">{t('subtitle')}</p>
        </div>
      </section>

      {/* Category Filter — built dynamically from Sanity data */}
      {categories.length > 1 && (
        <section className="container mx-auto px-4 mb-10">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <Button
                key={cat}
                size="sm"
                variant={cat === activeCategory ? 'default' : 'outline'}
                className="rounded-full"
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </Button>
            ))}
          </div>
        </section>
      )}

      {/* Projects Grid */}
      <section className="container mx-auto px-4">
        {filteredProjects.length === 0 ? (
          <div className="text-center py-20 text-muted-foreground">
            Belum ada proyek dalam kategori ini.
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <Link key={project.slug} href={`/portofolio/${project.slug}`}>
                <Card className="h-full overflow-hidden hover:shadow-lg transition-shadow group">
                  <div className="aspect-video bg-gradient-to-br from-primary/20 to-primary/5 relative overflow-hidden">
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
                    <div className="absolute top-3 left-3 flex gap-2">
                      {project.category && (
                        <Badge variant="secondary" className="text-xs">
                          {project.category}
                        </Badge>
                      )}
                      {project.featured && (
                        <Badge className="text-xs">Featured</Badge>
                      )}
                    </div>
                  </div>
                  <CardContent className="p-5">
                    <h3 className="font-semibold mb-3 group-hover:text-primary transition-colors line-clamp-2">
                      {project.title}
                    </h3>
                    <div className="space-y-2 text-sm text-muted-foreground mb-4">
                      {project.client && (
                        <div className="flex items-center gap-2">
                          <Building2 className="h-4 w-4 shrink-0" />
                          <span className="truncate">{project.client}</span>
                        </div>
                      )}
                      {project.location && (
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 shrink-0" />
                          <span>{project.location}</span>
                        </div>
                      )}
                      {project.year && (
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 shrink-0" />
                          <span>{project.year}</span>
                        </div>
                      )}
                    </div>
                    <div className="flex items-center justify-between">
                      {project.service && (
                        <Badge variant="outline" className="text-xs">
                          {project.service}
                        </Badge>
                      )}
                      <span className="flex items-center text-sm font-medium text-primary ml-auto">
                        Detail
                        <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
