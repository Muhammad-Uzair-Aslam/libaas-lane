import { sanityClient, sanityConfigured, urlForImage } from './sanity'
import { hexForColorName } from './colorMap'

export type Product = {
  id: string
  slug: string
  name: string
  price: number
  compareAtPrice?: number
  category: 'new-arrivals' | 'summer-collection' | 'formal' | 'casual' | 'party-wear'| 'winter-collection'
  tags: string[]
  sizes: ('S' | 'M' | 'L' | 'XL' | 'XXL')[]
  colors: { name: string; hex: string }[]
  fabric: string
  description: string
  details: string[]
  swatch: [string, string]
  featured?: boolean
  images?: string[]
  stock?: number
}

export const CATEGORY_LABELS: Record<Product['category'], string> = {
  'new-arrivals': 'New Arrivals',
  'summer-collection': 'Summer Collection',
  'winter-collection': 'Winter Collection',
  formal: 'Formal Wear',
  casual: 'Casual Wear',
  'party-wear': 'Party Wear',
}

// Add this function anywhere in lib/products.ts, alongside your other
// exported functions (e.g. right after getRelatedProducts).
const FALLBACK_PRODUCTS: Product[] = []
export function getRandomProductImage(
  products: Product[],
  category: Product['category'],
  exclude?: string
): string | undefined {
  const pool = products
    .filter((p) => p.category === category)
    .flatMap((p) => p.images || [])
    .filter((url) => url && url !== exclude)

  if (pool.length === 0) {
    // fall back to including the excluded one rather than showing nothing
    const fallbackPool = products
      .filter((p) => p.category === category)
      .flatMap((p) => p.images || [])
    if (fallbackPool.length === 0) return undefined
    return fallbackPool[Math.floor(Math.random() * fallbackPool.length)]
  }

  return pool[Math.floor(Math.random() * pool.length)]
}


const SANITY_PRODUCT_QUERY = `*[_type == "product"] | order(_createdAt desc) {
  "id": _id,
  "slug": slug.current,
  name,
  price,
  compareAtPrice,
  category,
  tags,
  sizes,
  colorNames,
  fabric,
  description,
  details,
  featured,
  stock,
  "images": images[].asset->url
}`

function mapSanityDoc(doc: any): Product {
  return {
    id: doc.id,
    slug: doc.slug,
    name: doc.name,
    price: doc.price,
    compareAtPrice: doc.compareAtPrice || undefined,
    category: doc.category,
    tags: doc.tags || [],
    sizes: doc.sizes || [],
    colors: (doc.colorNames || []).map((name: string) => ({ name, hex: hexForColorName(name) })),
    fabric: doc.fabric || '',
    description: doc.description || '',
    details: doc.details || [],
    featured: Boolean(doc.featured),
    stock: typeof doc.stock === 'number' ? doc.stock : undefined,
    images: doc.images || [],
    // Sanity products don't need a placeholder gradient once real photos are set,
    // but we still generate one as a safe fallback in case an image is missing.
    swatch: ['#e9dcc7', '#c69c87'],
  }
}

/**
 * Returns the full product catalogue. Reads live from Sanity when
 * NEXT_PUBLIC_SANITY_PROJECT_ID is set; otherwise (and on any fetch error)
 * falls back to the bundled FALLBACK_PRODUCTS so the site always works.
 */
export async function getProducts(): Promise<Product[]> {
  if (sanityConfigured && sanityClient) {
    try {
      const docs = await sanityClient.fetch(SANITY_PRODUCT_QUERY)
      if (Array.isArray(docs) && docs.length > 0) {
        return docs.map(mapSanityDoc)
      }
    } catch (err) {
      console.warn('Sanity fetch failed, falling back to local product data:', err)
    }
  }
  return FALLBACK_PRODUCTS
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  const all = await getProducts()
  return all.find((p) => p.slug === slug)
}

export function getAllTags(list: Product[] = FALLBACK_PRODUCTS): string[] {
  const set = new Set<string>()
  list.forEach((p) => p.tags.forEach((t) => set.add(t)))
  return Array.from(set).sort()
}

export function getRelatedProducts(product: Product, list: Product[], count = 4): Product[] {
  const scored = list
    .filter((p) => p.id !== product.id)
    .map((p) => {
      let score = 0
      if (p.category === product.category) score += 2
      score += p.tags.filter((t) => product.tags.includes(t)).length
      return { p, score }
    })
    .sort((a, b) => b.score - a.score)
  return scored.slice(0, count).map((s) => s.p)
}
