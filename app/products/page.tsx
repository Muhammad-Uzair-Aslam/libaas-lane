import { Suspense } from 'react'
import type { Metadata } from 'next'
import ProductsExplorer from '@/components/ProductsExplorer'
import { getProducts } from '@/lib/products'

export const metadata: Metadata = {
  title: 'Shop All Products — Libaas Lane',
  description: 'Browse new arrivals, Summer Collection, Winter collection, formal and party wear stitched suits.',
}

export const revalidate = 60

export default async function ProductsPage() {
  const products = await getProducts()
  return (
    <Suspense fallback={<div className="container-x py-20 text-center text-ink/50">Loading…</div>}>
      <ProductsExplorer products={products} />
    </Suspense>
  )
}

