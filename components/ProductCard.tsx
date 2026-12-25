'use client'

import Link from 'next/link'
import ProductImage from './ProductImage'
import { Product, CATEGORY_LABELS } from '@/lib/products'
import { useCart } from './CartContext'

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart()

  const quickAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    addItem(product, product.sizes[0], product.colors[0]?.name || 'Default', 1)
  }

  const discount =
    product.compareAtPrice && product.compareAtPrice > product.price
      ? Math.round(100 - (product.price / product.compareAtPrice) * 100)
      : null

  const outOfStock = product.stock === 0

  return (
    <Link href={`/products/${product.slug}`} className="group block">
      <div className="relative aspect-[3/4] rounded-lg overflow-hidden">
        <ProductImage
          swatch={product.swatch}
          imageUrl={product.images?.[0]}
          alt={product.name}
          className="h-full w-full"
        />
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 items-start">
          <span className="bg-cream/95 text-espresso-700 text-[11px] tracking-wide px-2.5 py-1 rounded-full">
            {CATEGORY_LABELS[product.category]}
          </span>
          {discount && (
            <span className="bg-espresso-700 text-cream text-[11px] tracking-wide px-2.5 py-1 rounded-full">
              -{discount}%
            </span>
          )}
          {outOfStock && (
            <span className="bg-ink text-cream text-[11px] tracking-wide px-2.5 py-1 rounded-full">
              Out of Stock
            </span>
          )}
        </div>
        {!outOfStock && (
          <button
            onClick={quickAdd}
            className="absolute inset-x-3 bottom-3 translate-y-14 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-200 bg-ink/85 text-cream text-xs py-2.5 rounded-full backdrop-blur-sm"
          >
            Quick Add to Bag
          </button>
        )}
      </div>
      <div className="mt-3 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="text-sm text-ink line-clamp-2">{product.name}</h3>
          <p className="text-xs text-ink/50 mt-0.5">{product.fabric}</p>
        </div>
      </div>
      <div className="mt-1.5 flex items-center gap-2">
        <span className="text-sm font-medium text-espresso-700">
          Rs. {product.price.toLocaleString()}
        </span>
        {product.compareAtPrice && (
          <span className="text-xs text-ink/40 line-through">
            Rs. {product.compareAtPrice.toLocaleString()}
          </span>
        )}
      </div>
    </Link>
  )
}
