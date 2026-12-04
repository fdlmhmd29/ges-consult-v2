'use client'

import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { getServiceOffering } from '@/lib/services-data'
import {
  FileText,
  ClipboardCheck,
  TreePine,
  Building2,
  Droplets,
  Factory,
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  Clock,
  Users,
  FileCheck,
} from 'lucide-react'

const iconMap = {
  'file-text': FileText,
  'clipboard-check': ClipboardCheck,
  'tree-pine': TreePine,
  building: Building2,
  droplets: Droplets,
  factory: Factory,
  leaf: FileText,
}

interface ServiceDetailContentProps {
  slug: string
}

export function ServiceDetailContent({ slug }: ServiceDetailContentProps) {
  const t = useTranslations('services.detail')
  const service = getServiceOffering(slug)

  if (!service) return null

  const Icon = iconMap[service.icon] || FileText

  return (
    <div className="py-12 lg:py-20">
      <div className="container mx-auto px-4">
        {/* Back button */}
        <Link
          href="/layanan"
          className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-8"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Kembali ke Layanan
        </Link>

        {/* Header */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
                <Icon className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h1 className="text-3xl lg:text-4xl font-bold">
                  {service.title}
                </h1>
                <p className="text-muted-foreground">{service.titleEn}</p>
              </div>
            </div>
            <p className="text-lg text-muted-foreground mb-8">
              {service.description}
            </p>
            <Button size="lg" asChild>
              <Link href="/kontak-kami">
                Konsultasi Sekarang
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          {/* Quick info cards */}
          <div className="grid sm:grid-cols-3 gap-4">
            <Card>
              <CardContent className="p-4 text-center">
                <Clock className="h-6 w-6 text-primary mx-auto mb-2" />
                <div className="text-sm text-muted-foreground">Durasi</div>
                <div className="font-semibold">{service.duration}</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <Users className="h-6 w-6 text-primary mx-auto mb-2" />
                <div className="text-sm text-muted-foreground">Tim</div>
                <div className="font-semibold">{service.team}</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <FileCheck className="h-6 w-6 text-primary mx-auto mb-2" />
                <div className="text-sm text-muted-foreground">Output</div>
                <div className="font-semibold text-sm">{service.documents}</div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Benefits */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-6">{t('benefits')}</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {service.benefits.map((benefit, idx) => (
              <div key={idx} className="flex items-start gap-3 p-4 rounded-lg bg-muted/50">
                <CheckCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <span>{benefit}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Process */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-6">{t('process')}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {service.process.map((step) => (
              <Card key={step.step}>
                <CardContent className="p-6">
                  <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold mb-4">
                    {step.step}
                  </div>
                  <h3 className="font-semibold mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-primary rounded-2xl p-8 lg:p-12 text-primary-foreground text-center">
          <h2 className="text-2xl lg:text-3xl font-bold mb-4">
            {t('contact')}
          </h2>
          <p className="text-lg opacity-90 mb-6 max-w-xl mx-auto">
            Hubungi tim kami untuk mendapatkan konsultasi gratis dan penawaran
            terbaik untuk kebutuhan {service.title} Anda.
          </p>
          <Button
            size="lg"
            variant="secondary"
            className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
            asChild
          >
            <Link href="/kontak-kami">
              Hubungi Kami
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </section>
      </div>
    </div>
  )
}
