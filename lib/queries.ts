import { sanityClient } from './sanity'
import type {
  SiteConfig,
  Homepage,
  AboutPage,
  Service,
  ServiceCategory,
  Project,
  ProjectCategory,
  TeamMember,
  LegalityDoc,
} from './types'

// Site Config
export async function getSiteConfig(): Promise<SiteConfig | null> {
  return sanityClient.fetch(`*[_type == "siteConfig"][0]`)
}

// Homepage
export async function getHomepage(): Promise<Homepage | null> {
  return sanityClient.fetch(`
    *[_type == "homepage"][0] {
      ...,
      featuredServices[]-> {
        ...,
        category->
      },
      featuredProjects[]-> {
        ...,
        category->
      }
    }
  `)
}

// About Page
export async function getAboutPage(): Promise<AboutPage | null> {
  return sanityClient.fetch(`*[_type == "aboutPage"][0]`)
}

// Services
export async function getAllServices(): Promise<Service[]> {
  return sanityClient.fetch(`
    *[_type == "service"] | order(order asc) {
      ...,
      category->
    }
  `)
}

export async function getServiceBySlug(slug: string): Promise<Service | null> {
  return sanityClient.fetch(
    `
    *[_type == "service" && slug == $slug][0] {
      ...,
      category->
    }
  `,
    { slug }
  )
}

export async function getServiceCategories(): Promise<ServiceCategory[]> {
  return sanityClient.fetch(`*[_type == "serviceCategory"] | order(order asc)`)
}

// Projects
export async function getAllProjects(): Promise<Project[]> {
  return sanityClient.fetch(`
    *[_type == "project"] | order(year desc) {
      ...,
      category->
    }
  `)
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  return sanityClient.fetch(
    `
    *[_type == "project" && slug == $slug][0] {
      ...,
      category->
    }
  `,
    { slug }
  )
}

export async function getFeaturedProjects(): Promise<Project[]> {
  return sanityClient.fetch(`
    *[_type == "project" && featured == true] | order(year desc)[0...6] {
      ...,
      category->
    }
  `)
}

export async function getProjectCategories(): Promise<ProjectCategory[]> {
  return sanityClient.fetch(`*[_type == "projectCategory"] | order(order asc)`)
}

// Team Members
export async function getAllTeamMembers(): Promise<TeamMember[]> {
  return sanityClient.fetch(`*[_type == "teamMember"] | order(order asc)`)
}

// Legality Documents
export async function getAllLegalityDocs(): Promise<LegalityDoc[]> {
  return sanityClient.fetch(`*[_type == "legalityDoc"] | order(order asc)`)
}
