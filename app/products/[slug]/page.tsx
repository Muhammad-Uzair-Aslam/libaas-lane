import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getProducts, getRelatedProducts } from '@/lib/products'
import ProductDetail from '@/components/ProductDetail'

export const revalidate = 60

export async function generateStaticParams() {
  const products = await getProducts()
  return products.map((p) => ({ slug: p.slug }))
}

// WhatsApp previews work best with a small square JPG, so we ask Sanity's
// image CDN for exactly that instead of the full-size original.
function previewImage(url?: string) {
  if (!url) return undefined
  if (!url.includes('cdn.sanity.io')) return url
  return `${url}?w=800&h=800&fit=crop&fm=jpg&q=75`
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const products = await getProducts()
  const product = products.find((p) => p.slug === params.slug)
  if (!product) return {}

  const image = previewImage(product.images?.[0])
  const title = `${product.name} — Libaas Lane`
  const description = `Rs. ${product.price.toLocaleString()} — ${product.description}`

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'website',
      images: image ? [{ url: image, width: 800, height: 800, alt: product.name }] : undefined,
    },
    twitter: {
      card: image ? 'summary_large_image' : 'summary',
      title,
      description,
      images: image ? [image] : undefined,
    },
  }
}

export default async function ProductPage({ params }: { params: { slug: string } }) {
  const products = await getProducts()
  const product = products.find((p) => p.slug === params.slug)
  if (!product) notFound()
  const related = getRelatedProducts(product, products, 4)
  return <ProductDetail product={product} related={related} />
}