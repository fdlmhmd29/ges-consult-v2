import { createClient } from '@sanity/client'
import type { FilteredResponseQueryOptions, QueryParams } from '@sanity/client'
import {
  createImageUrlBuilder,
  type SanityImageSource,
} from '@sanity/image-url'

const sanityConfig = {
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2024-01-01',
  // Always use API directly (not CDN) so new content is immediately available
  useCdn: false,
  token: process.env.SANITY_API_TOKEN,
}

let client: ReturnType<typeof createClient> | null = null

function getSanityClient() {
  if (!sanityConfig.projectId) {
    throw new Error('Missing NEXT_PUBLIC_SANITY_PROJECT_ID')
  }

  client ??= createClient({
    projectId: sanityConfig.projectId,
    dataset: sanityConfig.dataset,
    apiVersion: sanityConfig.apiVersion,
    useCdn: sanityConfig.useCdn,
    token: sanityConfig.token,
  })

  return client
}

export const sanityClient = {
  fetch<T>(
    query: string,
    params?: QueryParams,
    options?: FilteredResponseQueryOptions
  ) {
    if (params === undefined) {
      return getSanityClient().fetch<T>(query)
    }

    return getSanityClient().fetch<T>(query, params, options)
  },
}

export function urlFor(source: SanityImageSource) {
  return createImageUrlBuilder(getSanityClient()).image(source)
}

// Helper to get localized field from Sanity document
export function getLocalizedField<T>(
  field: Record<string, T> | undefined,
  locale: string
): T | undefined {
  if (!field) return undefined
  return field[locale] || field['id'] || field['en']
}
