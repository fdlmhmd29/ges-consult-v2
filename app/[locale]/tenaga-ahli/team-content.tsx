'use client'

import { useTranslations, useLocale } from 'next-intl'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Skeleton } from '@/components/ui/skeleton'
import { useTeamMembers } from '@/lib/use-sanity-data'
import { urlFor } from '@/lib/sanity'
import { Linkedin, Mail } from 'lucide-react'

// Fallback dummy data when Sanity is empty
const fallbackTeamMembers = [
  {
    name: 'Dr. Ahmad Wijaya, M.Sc.',
    role: 'Direktur Utama & Lead Consultant',
    bio: 'Lebih dari 20 tahun pengalaman dalam bidang konsultasi lingkungan. Ahli dalam penyusunan dokumen AMDAL untuk proyek skala besar.',
    expertise: ['AMDAL', 'Kebijakan Lingkungan', 'Sustainable Development'],
    credentials: ['LPJP AMDAL', 'PhD Environmental Science - ITB'],
    image: null,
    linkedin: null,
    email: null,
  },
  {
    name: 'Ir. Siti Rahayu, M.Env.',
    role: 'Senior Environmental Specialist',
    bio: 'Spesialis dalam pengelolaan limbah B3 dan audit lingkungan. Telah menangani lebih dari 100 proyek audit lingkungan.',
    expertise: ['Pengelolaan Limbah B3', 'Audit Lingkungan', 'ISO 14001'],
    credentials: ['Auditor PROPER', 'Certified Environmental Manager'],
    image: null,
    linkedin: null,
    email: null,
  },
  {
    name: 'Dr. Bambang Susanto',
    role: 'Principal Scientist',
    bio: 'Pakar dalam bidang biodiversitas dan konservasi. Fokus pada kajian dampak lingkungan terhadap ekosistem sensitif.',
    expertise: ['Biodiversitas', 'Konservasi', 'Ekologi'],
    credentials: ['PhD Biology - UI', 'LIPI Research Fellow'],
    image: null,
    linkedin: null,
    email: null,
  },
  {
    name: 'Ir. Dewi Kartika, MT.',
    role: 'Water Quality Specialist',
    bio: 'Ahli dalam pengelolaan kualitas air dan sistem IPAL. Pengalaman 15 tahun dalam desain dan monitoring sistem pengolahan air limbah.',
    expertise: ['Kualitas Air', 'Desain IPAL', 'Water Treatment'],
    credentials: ['MT Teknik Lingkungan - ITS', 'Certified Water Quality Analyst'],
    image: null,
    linkedin: null,
    email: null,
  },
  {
    name: 'Muhammad Rizki, S.T., M.T.',
    role: 'Air Quality & Noise Specialist',
    bio: 'Spesialis pemodelan dispersi udara dan analisis kebisingan. Berpengalaman dalam proyek industri berat dan pertambangan.',
    expertise: ['Kualitas Udara', 'Pemodelan Dispersi', 'Kebisingan'],
    credentials: ['MT Teknik Lingkungan - ITB', 'Certified Air Quality Modeler'],
    image: null,
    linkedin: null,
    email: null,
  },
  {
    name: 'Ir. Lisa Permata, M.Si.',
    role: 'Social & Community Specialist',
    bio: 'Ahli dalam kajian sosial ekonomi dan community engagement. Fokus pada pengembangan program CSR yang berkelanjutan.',
    expertise: ['Social Impact Assessment', 'Community Development', 'CSR'],
    credentials: ['M.Si Sosiologi - UGM', 'Certified Social Auditor'],
    image: null,
    linkedin: null,
    email: null,
  },
]

function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(word => word.length > 2)
    .slice(0, 2)
    .map(word => word[0])
    .join('')
    .toUpperCase()
}

export function TeamContent() {
  const t = useTranslations('team')
  const locale = useLocale()
  const { members: sanityMembers, isLoading } = useTeamMembers(locale)
  
  // Use Sanity data if available, otherwise use fallback
  const teamMembers = sanityMembers && sanityMembers.length > 0 
    ? sanityMembers 
    : fallbackTeamMembers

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
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <Card key={i}>
                <CardContent className="p-6">
                  <Skeleton className="h-24 w-24 rounded-full mx-auto mb-4" />
                  <Skeleton className="h-6 w-32 mx-auto mb-2" />
                  <Skeleton className="h-4 w-24 mx-auto mb-4" />
                  <Skeleton className="h-16 w-full" />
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

      {/* Stats */}
      <section className="container mx-auto px-4 mb-12">
        <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto">
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-3xl font-bold text-primary">50+</div>
              <div className="text-sm text-muted-foreground">Tenaga Ahli</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-3xl font-bold text-primary">15+</div>
              <div className="text-sm text-muted-foreground">Spesialisasi</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-3xl font-bold text-primary">100%</div>
              <div className="text-sm text-muted-foreground">Tersertifikasi</div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Team Grid */}
      <section className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {teamMembers.map((member) => (
            <Card key={member.name} className="overflow-hidden group">
              <CardContent className="p-6">
                {/* Avatar */}
                <div className="flex justify-center mb-4">
                  <Avatar className="h-24 w-24">
                    {member.image ? (
                      <AvatarImage
                        src={urlFor(member.image).width(96).height(96).url()}
                        alt={member.name}
                      />
                    ) : null}
                    <AvatarFallback className="bg-primary text-primary-foreground text-2xl">
                      {getInitials(member.name)}
                    </AvatarFallback>
                  </Avatar>
                </div>

                {/* Info */}
                <div className="text-center mb-4">
                  <h3 className="font-semibold text-lg">{member.name}</h3>
                  <p className="text-sm text-primary">{member.role}</p>
                </div>

                {/* Bio */}
                <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                  {member.bio}
                </p>

                {/* Expertise */}
                {member.expertise && member.expertise.length > 0 && (
                  <div className="mb-4">
                    <div className="text-xs font-medium text-muted-foreground mb-2">
                      {t('expertise')}
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {member.expertise.map((exp) => (
                        <Badge key={exp} variant="secondary" className="text-xs">
                          {exp}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {/* Credentials */}
                {member.credentials && member.credentials.length > 0 && (
                  <div className="mb-4">
                    <div className="text-xs font-medium text-muted-foreground mb-2">
                      {t('credentials')}
                    </div>
                    <ul className="text-xs text-muted-foreground space-y-1">
                      {member.credentials.map((cred) => (
                        <li key={cred}>{cred}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Social links */}
                <div className="flex justify-center gap-2 pt-4 border-t">
                  {member.linkedin && (
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                    >
                      <Linkedin className="h-4 w-4" />
                    </a>
                  )}
                  {member.email && (
                    <a
                      href={`mailto:${member.email}`}
                      className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                    >
                      <Mail className="h-4 w-4" />
                    </a>
                  )}
                  {!member.linkedin && !member.email && (
                    <>
                      <span className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
                        <Linkedin className="h-4 w-4" />
                      </span>
                      <span className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
                        <Mail className="h-4 w-4" />
                      </span>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  )
}
