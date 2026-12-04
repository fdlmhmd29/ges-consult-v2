import type { Locale } from '@/i18n/config'

export interface LocalizedString {
  id: string
  en: string
  zh: string
  ko: string
  ja: string
}

export interface LocalizedBlock {
  id: unknown[]
  en: unknown[]
  zh: unknown[]
  ko: unknown[]
  ja: unknown[]
}

export interface SanityImage {
  _type: 'image'
  asset: {
    _ref: string
    _type: 'reference'
  }
  alt?: string
}

export interface SiteConfig {
  _id: string
  companyName: string
  logo: SanityImage
  logoDark: SanityImage
  contactEmail: string
  contactPhone: string
  address: LocalizedString
  socialLinks: {
    linkedin?: string
    instagram?: string
    twitter?: string
    facebook?: string
  }
}

export interface Service {
  _id: string
  title: LocalizedString
  slug: string
  shortDescription: LocalizedString
  longDescription: LocalizedBlock
  icon: string
  category: ServiceCategory
  order: number
  featured: boolean
}

export interface ServiceCategory {
  _id: string
  name: LocalizedString
  slug: string
}

export interface Project {
  _id: string
  title: LocalizedString
  slug: string
  client: string
  industry: LocalizedString
  location: string
  year: number
  description: LocalizedBlock
  images: SanityImage[]
  outcomes: LocalizedString
  category: ProjectCategory
  featured: boolean
}

export interface ProjectCategory {
  _id: string
  name: LocalizedString
  slug: string
}

export interface TeamMember {
  _id: string
  name: string
  photo: SanityImage
  role: LocalizedString
  bio: LocalizedBlock
  credentials: string[]
  expertise: LocalizedString[]
  linkedIn?: string
  email?: string
  order: number
}

export interface LegalityDoc {
  _id: string
  name: LocalizedString
  issuer: string
  issueDate: string
  expiryDate?: string
  documentFile?: {
    asset: {
      _ref: string
      url: string
    }
  }
  badge?: SanityImage
  order: number
}

export interface Homepage {
  _id: string
  heroTitle: LocalizedString
  heroSubtitle: LocalizedString
  heroImage: SanityImage
  stats: {
    projects: number
    clients: number
    provinces: number
    years: number
  }
  featuredServices: Service[]
  featuredProjects: Project[]
  testimonials: Testimonial[]
}

export interface Testimonial {
  _id: string
  quote: LocalizedString
  author: string
  company: string
  role: string
  image?: SanityImage
}

export interface AboutPage {
  _id: string
  title: LocalizedString
  subtitle: LocalizedString
  mission: LocalizedString
  vision: LocalizedString
  values: {
    title: LocalizedString
    description: LocalizedString
    icon: string
  }[]
  history: {
    year: number
    title: LocalizedString
    description: LocalizedString
  }[]
  teamPhoto: SanityImage
}

export interface ContactSubmission {
  name: string
  email: string
  company?: string
  phone?: string
  serviceType?: string
  message: string
  locale: Locale
}
