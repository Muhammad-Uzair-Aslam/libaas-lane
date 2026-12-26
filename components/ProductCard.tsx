'use client'

import Link from 'next/link'
import ProductImage from './ProductImage'
import { Product, CATEGORY_LABELS } from '@/lib/products'
import { useCart } from './CartContext'
import Reveal from './Reveal'

export default function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { addItem } = useCart()

  const outOfStock = product.stock === 0
  const primary = product.images?.[0]
  const secondary = product.images?.[1]

  const quickAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    if (outOfStock) return
    addItem(product, '', product.colors[0]?.name || 'Default', 1)
  }

  const discount =
    product.compareAtPrice && product.compareAtPrice > product.price
      ? Math.round(100 - (product.price / product.compareAtPrice) * 100)
      : null

  const zoom =
    'transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100'

  return (
    <Reveal delay={(index % 4) * 90}>
    <Link href={`/products/${product.slug}`} className="group block">
      <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-sand-100 shadow-sm transition-shadow duration-500 group-hover:shadow-xl">
        {primary ? (
          <>
            <img
              src={primary}
              alt={product.name}
              loading="lazy"
              className={`absolute inset-0 h-full w-full object-cover ${zoom}`}
            />
            {secondary && (
              <img
                src={secondary}
                alt=""
                aria-hidden="true"
                loading="lazy"
                className={`absolute inset-0 h-full w-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${zoom}`}
              />
            )}
          </>
        ) : (
          <ProductImage swatch={product.swatch} className={`h-full w-full ${zoom}`} />
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        <div className="absolute top-3 left-3 flex flex-col items-start gap-1.5">
          <span className="rounded-full bg-cream/95 px-2.5 py-1 text-[11px] tracking-wide text-espresso-700">
            {CATEGORY_LABELS[product.category]}
          </span>
          {discount && !outOfStock && (
            <span className="rounded-full bg-espresso-700 px-2.5 py-1 text-[11px] tracking-wide text-cream">
              -{discount}%
            </span>
          )}
          {outOfStock && (
            <span className="rounded-full bg-ink px-2.5 py-1 text-[11px] tracking-wide text-cream">
              Out of Stock
            </span>
          )}
        </div>

        {!outOfStock && (
          <button
            onClick={quickAdd}
            className="absolute inset-x-3 bottom-3 translate-y-14 rounded-full bg-cream/95 py-2.5 text-xs font-medium text-espresso-800 opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 hover:bg-white"
          >
            Quick Add to Bag
          </button>
        )}
      </div>

      <div className="mt-3 min-w-0">
        <h3 className="line-clamp-2 text-sm text-ink transition-colors duration-300 group-hover:text-espresso-700">
          {product.name}
        </h3>
        {product.fabric && <p className="mt-0.5 text-xs text-ink/50">{product.fabric}</p>}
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
    </Reveal>
  )
}