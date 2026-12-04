'use client'

import useSWR from 'swr'
import { sanityClient, getLocalizedField } from './sanity'

// Generic fetcher for Sanity
const fetcher = (query: string) => sanityClient.fetch(query)

// SWR config — prevent excessive refetches but allow stale data to revalidate
const swrConfig = {
  revalidateOnFocus: false,
  revalidateOnReconnect: true,
  revalidateIfStale: true,    // revalidate in background when data is stale
  dedupingInterval: 10000,    // deduplicate requests within 10 seconds
  refreshInterval: 0,         // no polling
}

// Hook to fetch all services
export function useServices(locale: string) {
  const { data, error, isLoading } = useSWR(
    `*[_type == "service"] | order(order asc)`,
    fetcher,
    swrConfig
  )

  const localizedServices = data?.map((service: any) => ({
    slug: service.slug,
    title: getLocalizedField(service.title, locale) || service.title?.id || '',
    description: getLocalizedField(service.description, locale) || service.description?.id || '',
    features: service.features?.map((f: any) => getLocalizedField(f, locale) || f?.id || '') || [],
    icon: service.icon,
    category: service.category,
    image: service.image,
  })) || []

  return { services: localizedServices, error, isLoading }
}

// Hook to fetch all projects
export function useProjects(locale: string) {
  const { data, error, isLoading } = useSWR(
    // Explicitly select slug.current so we get the string value, not the object
    `*[_type == "project"] | order(year desc) {
      _id,
      title,
      "slug": slug.current,
      description,
      client,
      location,
      year,
      category,
      serviceType,
      featured,
      image
    }`,
    fetcher,
    swrConfig
  )

  const localizedProjects = data?.map((project: any) => ({
    slug: project.slug,
    title: getLocalizedField(project.title, locale) || project.title?.id || '',
    description: getLocalizedField(project.description, locale) || project.description?.id || '',
    client: project.client,
    location: project.location,
    year: project.year,
    category: getLocalizedField(project.category, locale) || project.category?.id || '',
    service: project.serviceType,
    featured: project.featured,
    image: project.image,
  })) || []

  return { projects: localizedProjects, error, isLoading }
}

const projectQuery = `*[_type == "project" && slug.current == $slug][0] {
  _id,
  title,
  "slug": slug.current,
  description,
  content,
  client,
  location,
  year,
  category,
  serviceType,
  outcomes,
  featured,
  image
}`

// Fetcher for parameterized project query
const projectFetcher = ([, slugParam]: [string, string]) =>
  sanityClient.fetch(projectQuery, { slug: slugParam })

// Hook to fetch a single project by slug
export function useProject(slug: string, locale: string) {
  const { data, error, isLoading } = useSWR(
    slug ? ['project', slug] : null,
    projectFetcher,
    swrConfig
  )

  const project = data
    ? {
        slug: data.slug,
        title: getLocalizedField(data.title, locale) || data.title?.id || '',
        description: getLocalizedField(data.description, locale) || data.description?.id || '',
        content: getLocalizedField(data.content, locale) || data.content?.id || [],
        client: data.client,
        location: data.location,
        year: data.year,
        category: getLocalizedField(data.category, locale) || data.category?.id || '',
        service: data.serviceType,
        featured: data.featured,
        image: data.image,
        outcomes: data.outcomes?.map(
          (o: any) => getLocalizedField(o, locale) || o?.id || ''
        ) || [],
      }
    : null

  return { project, error, isLoading }
}

// Hook to fetch all team members
export function useTeamMembers(locale: string) {
  const { data, error, isLoading } = useSWR(
    `*[_type == "teamMember"] | order(order asc)`,
    fetcher,
    swrConfig
  )

  const localizedMembers = data?.map((member: any) => ({
    name: member.name,
    role: getLocalizedField(member.role, locale) || member.role?.id || '',
    bio: getLocalizedField(member.bio, locale) || member.bio?.id || '',
    expertise: member.expertise?.map((e: any) => getLocalizedField(e, locale) || e?.id || '') || [],
    credentials: member.credentials || [],
    image: member.image,
    linkedin: member.linkedin,
    email: member.email,
  })) || []

  return { members: localizedMembers, error, isLoading }
}

// Hook to fetch all certifications
export function useCertifications(locale: string) {
  const { data, error, isLoading } = useSWR(
    `*[_type == "certification"] | order(order asc)`,
    fetcher,
    swrConfig
  )

  const localizedCerts = data?.map((cert: any) => ({
    title: getLocalizedField(cert.title, locale) || cert.title?.id || '',
    description: getLocalizedField(cert.description, locale) || cert.description?.id || '',
    issuer: cert.issuer,
    issueDate: cert.issueDate,
    validUntil: cert.validUntil,
    documentNumber: cert.documentNumber,
    category: cert.category,
    image: cert.image,
  })) || []

  return { certifications: localizedCerts, error, isLoading }
}

// Hook to fetch site config
export function useSiteConfig(locale: string) {
  const { data, error, isLoading } = useSWR(
    `*[_type == "siteConfig"][0]`,
    fetcher,
    swrConfig
  )

  const config = data ? {
    companyName: data.companyName,
    tagline: getLocalizedField(data.tagline, locale) || data.tagline?.id || '',
    description: getLocalizedField(data.description, locale) || data.description?.id || '',
    email: data.email,
    phone: data.phone,
    whatsapp: data.whatsapp,
    address: data.address,
    socialLinks: data.socialLinks,
    logo: data.logo,
  } : null

  return { config, error, isLoading }
}

// Hook to fetch homepage data
export function useHomepage(locale: string) {
  const { data, error, isLoading } = useSWR(
    `*[_type == "homePage"][0] { 
      ..., 
      featuredServices[]-> { ..., category-> },
      featuredProjects[]-> { ..., category-> }
    }`,
    fetcher,
    swrConfig
  )

  const homepage = data ? {
    heroTitle: getLocalizedField(data.heroTitle, locale) || data.heroTitle?.id || '',
    heroSubtitle: getLocalizedField(data.heroSubtitle, locale) || data.heroSubtitle?.id || '',
    stats: data.stats?.map((s: any) => ({
      value: s.value,
      label: getLocalizedField(s.label, locale) || s.label?.id || '',
    })) || [],
    featuredServices: data.featuredServices || [],
    featuredProjects: data.featuredProjects || [],
  } : null

  return { homepage, error, isLoading }
}
