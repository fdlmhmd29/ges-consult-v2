'use client'

import { useTranslations } from 'next-intl'
import { Card, CardContent } from '@/components/ui/card'
import {
  Target,
  Eye,
  Shield,
  Award,
  Lightbulb,
  Leaf,
  Users,
  Building2,
  TrendingUp,
} from 'lucide-react'

const values = [
  { key: 'integrity', icon: Shield },
  { key: 'excellence', icon: Award },
  { key: 'innovation', icon: Lightbulb },
  { key: 'sustainability', icon: Leaf },
]

const timeline = [
  {
    year: 2016,
    titleId: 'Pendirian Perusahaan',
    titleEn: 'Company Founded',
    descId: 'PT Greenfield Environment Solution didirikan dengan visi menjadi konsultan lingkungan terdepan di Indonesia.',
    descEn: 'PT Greenfield Environment Solution was founded with a vision to become the leading environmental consultant in Indonesia.',
  },
  {
    year: 2018,
    titleId: 'Sertifikasi LPJP AMDAL',
    titleEn: 'LPJP AMDAL Certification',
    descId: 'Memperoleh sertifikasi LPJP AMDAL dari Kementerian Lingkungan Hidup dan Kehutanan.',
    descEn: 'Obtained LPJP AMDAL certification from the Ministry of Environment and Forestry.',
  },
  {
    year: 2020,
    titleId: 'Ekspansi Nasional',
    titleEn: 'National Expansion',
    descId: 'Memperluas layanan ke seluruh 34 provinsi di Indonesia dengan tim profesional berpengalaman.',
    descEn: 'Expanded services to all 34 provinces in Indonesia with experienced professional team.',
  },
  {
    year: 2022,
    titleId: 'Sertifikasi ISO 14001',
    titleEn: 'ISO 14001 Certification',
    descId: 'Meraih sertifikasi ISO 14001 untuk sistem manajemen lingkungan.',
    descEn: 'Achieved ISO 14001 certification for environmental management system.',
  },
  {
    year: 2024,
    titleId: '500+ Proyek Selesai',
    titleEn: '500+ Projects Completed',
    descId: 'Mencapai milestone 500+ proyek yang telah berhasil diselesaikan dengan tingkat kepuasan klien tinggi.',
    descEn: 'Reached milestone of 500+ successfully completed projects with high client satisfaction.',
  },
]

export function AboutContent() {
  const t = useTranslations('about')

  return (
    <div className="py-12 lg:py-20">
      {/* Hero Section */}
      <section className="container mx-auto px-4 mb-16">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">{t('title')}</h1>
          <p className="text-lg text-muted-foreground">{t('subtitle')}</p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="container mx-auto px-4 mb-16">
        <div className="grid md:grid-cols-2 gap-8">
          <Card className="bg-primary text-primary-foreground">
            <CardContent className="p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-primary-foreground/10 flex items-center justify-center">
                  <Target className="h-6 w-6" />
                </div>
                <h2 className="text-2xl font-bold">{t('mission.title')}</h2>
              </div>
              <p className="text-lg opacity-90">{t('mission.description')}</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Eye className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-2xl font-bold">{t('vision.title')}</h2>
              </div>
              <p className="text-lg text-muted-foreground">
                {t('vision.description')}
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Values */}
      <section className="container mx-auto px-4 mb-16">
        <h2 className="text-3xl font-bold text-center mb-10">
          {t('values.title')}
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value) => {
            const Icon = value.icon
            return (
              <Card key={value.key} className="text-center">
                <CardContent className="p-6">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold">
                    {t(`values.${value.key}`)}
                  </h3>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>

      {/* Company Stats */}
      <section className="bg-muted/30 py-16 mb-16">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <Users className="h-7 w-7 text-primary" />
                </div>
              </div>
              <div className="text-4xl font-bold text-primary mb-2">50+</div>
              <div className="text-muted-foreground">Tenaga Ahli</div>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <Building2 className="h-7 w-7 text-primary" />
                </div>
              </div>
              <div className="text-4xl font-bold text-primary mb-2">350+</div>
              <div className="text-muted-foreground">Klien Korporat</div>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <TrendingUp className="h-7 w-7 text-primary" />
                </div>
              </div>
              <div className="text-4xl font-bold text-primary mb-2">95%</div>
              <div className="text-muted-foreground">Tingkat Kepuasan</div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-10">
          {t('history.title')}
        </h2>
        <div className="max-w-3xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border md:-translate-x-0.5" />

            {timeline.map((item, index) => (
              <div
                key={item.year}
                className={`relative flex items-start gap-6 mb-8 ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Year badge */}
                <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold z-10">
                  {item.year.toString().slice(-2)}
                </div>

                {/* Content */}
                <div
                  className={`ml-12 md:ml-0 md:w-[calc(50%-2rem)] ${
                    index % 2 === 0 ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'
                  }`}
                >
                  <Card>
                    <CardContent className="p-4">
                      <div className="text-sm text-primary font-medium mb-1">
                        {item.year}
                      </div>
                      <h3 className="font-semibold mb-2">{item.titleId}</h3>
                      <p className="text-sm text-muted-foreground">
                        {item.descId}
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
