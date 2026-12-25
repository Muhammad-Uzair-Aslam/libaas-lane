import { createClient } from '@sanity/client'
import imageUrlBuilder from '@sanity/image-url'

export const sanityProjectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || ''
export const sanityDataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'
export const sanityApiVersion = '2024-01-01'

// The site works perfectly well without Sanity configured — it just falls back
// to the built-in product list in lib/products.ts. Once you add a real project ID
// (see README.md → "Connect Sanity CMS"), it automatically switches to live data.
export const sanityConfigured = Boolean(sanityProjectId)

export const sanityClient = sanityConfigured
  ? createClient({
      projectId: sanityProjectId,
      dataset: sanityDataset,
      apiVersion: sanityApiVersion,
      useCdn: true,
    })
  : null

const builder = sanityClient ? imageUrlBuilder(sanityClient) : null

export function urlForImage(source: any) {
  if (!builder || !source) return undefined
  return builder.image(source).url()
}
