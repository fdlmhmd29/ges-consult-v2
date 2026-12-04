'use client'

import { useTranslations, useLocale } from 'next-intl'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { useCertifications } from '@/lib/use-sanity-data'
import { urlFor } from '@/lib/sanity'
import {
  Award,
  FileCheck,
  Shield,
  Download,
  CheckCircle,
  Calendar,
  Building2,
} from 'lucide-react'
import Image from 'next/image'

// Icon mapping
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  'award': Award,
  'file-check': FileCheck,
  'shield': Shield,
}

// Fallback data
const fallbackCertifications = [
  {
    title: 'LPJP AMDAL',
    description: 'Sertifikasi resmi untuk menyusun dokumen Analisis Mengenai Dampak Lingkungan (AMDAL) di seluruh Indonesia.',
    issuer: 'Kementerian Lingkungan Hidup dan Kehutanan',
    issueDate: '2020-01-15',
    validUntil: '2025-01-14',
    documentNumber: 'LPJP/001/2020/KLHK',
    category: 'certification',
    image: null,
  },
  {
    title: 'ISO 14001:2015',
    description: 'Sertifikasi sistem manajemen lingkungan internasional yang menunjukkan komitmen terhadap pengelolaan lingkungan yang berkelanjutan.',
    issuer: 'SGS Indonesia',
    issueDate: '2022-06-01',
    validUntil: '2025-05-31',
    documentNumber: 'ID22/04521',
    category: 'certification',
    image: null,
  },
  {
    title: 'ISO 9001:2015',
    description: 'Sertifikasi sistem manajemen mutu internasional yang menjamin kualitas layanan konsultasi.',
    issuer: 'SGS Indonesia',
    issueDate: '2021-03-15',
    validUntil: '2024-03-14',
    documentNumber: 'ID21/02341',
    category: 'certification',
    image: null,
  },
]

const fallbackLicenses = [
  {
    title: 'Akta Pendirian Perusahaan',
    documentNumber: 'No. 123 Tahun 2016',
    issuer: 'Notaris Ahmad Sudirman, S.H.',
    issueDate: '2016-05-20',
    category: 'license',
  },
  {
    title: 'NIB (Nomor Induk Berusaha)',
    documentNumber: '1234567890123',
    issuer: 'OSS-RBA Kementerian Investasi',
    issueDate: '2022-01-10',
    category: 'license',
  },
  {
    title: 'NPWP',
    documentNumber: '01.234.567.8-901.000',
    issuer: 'Direktorat Jenderal Pajak',
    issueDate: '2016-06-01',
    category: 'license',
  },
  {
    title: 'SKT Konsultan',
    documentNumber: 'SKT-K/2023/12345',
    issuer: 'LPJK Nasional',
    issueDate: '2023-02-15',
    category: 'license',
  },
]

const memberships = [
  {
    name: 'IAPPI',
    fullName: 'Ikatan Ahli Penyusun AMDAL dan Penilai AMDAL Indonesia',
    since: 2017,
  },
  {
    name: 'IATPI',
    fullName: 'Ikatan Ahli Teknik Penyehatan dan Teknik Lingkungan Indonesia',
    since: 2018,
  },
  {
    name: 'INKINDO',
    fullName: 'Ikatan Nasional Konsultan Indonesia',
    since: 2016,
  },
]

export function LegalityContent() {
  const t = useTranslations('legality')
  const locale = useLocale()
  const { certifications: sanityCerts, isLoading } = useCertifications(locale)
  
  // Separate certifications and licenses
  const allDocs = sanityCerts && sanityCerts.length > 0 
    ? sanityCerts 
    : [...fallbackCertifications, ...fallbackLicenses]
  
  const certifications = allDocs.filter(doc => doc.category === 'certification')
  const licenses = allDocs.filter(doc => doc.category === 'license')

  if (isLoading) {
    return (
      <div className="py-12 lg:py-20">
        <section className="container mx-auto px-4 mb-12">
          <div className="max-w-3xl mx-auto text-center">
            <Skeleton className="h-12 w-64 mx-auto mb-6" />
            <Skeleton className="h-6 w-96 mx-auto" />
          </div>
        </section>
        <section className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) => (
              <Card key={i}>
                <Skeleton className="h-32 w-full" />
                <CardContent className="p-6">
                  <Skeleton className="h-6 w-32 mb-2" />
                  <Skeleton className="h-4 w-full mb-4" />
                  <Skeleton className="h-4 w-3/4" />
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

      {/* Certifications */}
      <section className="container mx-auto px-4 mb-16">
        <h2 className="text-2xl font-bold mb-8">{t('certifications')}</h2>
        <div className="grid lg:grid-cols-3 gap-6">
          {(certifications.length > 0 ? certifications : fallbackCertifications).map((cert, index) => {
            const Icon = iconMap['file-check'] || FileCheck
            return (
              <Card key={cert.title || index} className="overflow-hidden">
                <div className="bg-primary/5 p-6 flex items-center justify-center">
                  {cert.image ? (
                    <div className="relative w-20 h-20">
                      <Image
                        src={urlFor(cert.image).width(80).height(80).url()}
                        alt={cert.title}
                        fill
                        className="object-contain"
                      />
                    </div>
                  ) : (
                    <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
                      <Icon className="h-10 w-10 text-primary" />
                    </div>
                  )}
                </div>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-semibold text-lg">{cert.title}</h3>
                    </div>
                    <Badge variant="secondary" className="shrink-0">
                      Active
                    </Badge>
                  </div>

                  {cert.description && (
                    <p className="text-sm text-muted-foreground mb-4">
                      {cert.description}
                    </p>
                  )}

                  <div className="space-y-2 text-sm mb-4">
                    <div className="flex items-center gap-2">
                      <Building2 className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">
                        {t('issuer')}:
                      </span>
                      <span className="truncate">{cert.issuer}</span>
                    </div>
                    {cert.validUntil && (
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span className="text-muted-foreground">
                          {t('validUntil')}:
                        </span>
                        <span>
                          {new Date(cert.validUntil).toLocaleDateString('id-ID', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                          })}
                        </span>
                      </div>
                    )}
                  </div>

                  <Button variant="outline" className="w-full" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    {t('download')}
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>

      {/* Licenses */}
      <section className="container mx-auto px-4 mb-16">
        <h2 className="text-2xl font-bold mb-8">{t('licenses')}</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {(licenses.length > 0 ? licenses : fallbackLicenses).map((license, index) => {
            const Icon = FileCheck
            return (
              <Card key={license.title || index}>
                <CardContent className="p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-medium text-sm">{license.title}</h3>
                    </div>
                  </div>
                  <div className="space-y-1 text-sm text-muted-foreground">
                    <p className="font-mono text-xs">{license.documentNumber}</p>
                    <p>{license.issuer}</p>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>

      {/* Memberships */}
      <section className="container mx-auto px-4 mb-16">
        <h2 className="text-2xl font-bold mb-8">Keanggotaan Asosiasi</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {memberships.map((membership) => (
            <Card key={membership.name}>
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <span className="text-xl font-bold text-primary">
                    {membership.name}
                  </span>
                </div>
                <h3 className="font-semibold mb-2">{membership.fullName}</h3>
                <p className="text-sm text-muted-foreground">
                  Anggota sejak {membership.since}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Trust indicators */}
      <section className="container mx-auto px-4">
        <Card className="bg-primary text-primary-foreground">
          <CardContent className="p-8 lg:p-12">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-2xl lg:text-3xl font-bold mb-6">
                Komitmen Kami terhadap Kualitas
              </h2>
              <div className="grid sm:grid-cols-3 gap-6">
                <div className="flex flex-col items-center">
                  <CheckCircle className="h-10 w-10 mb-3 opacity-90" />
                  <span className="font-medium">100% Legal & Tersertifikasi</span>
                </div>
                <div className="flex flex-col items-center">
                  <CheckCircle className="h-10 w-10 mb-3 opacity-90" />
                  <span className="font-medium">Audit Berkala</span>
                </div>
                <div className="flex flex-col items-center">
                  <CheckCircle className="h-10 w-10 mb-3 opacity-90" />
                  <span className="font-medium">Transparan & Akuntabel</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
