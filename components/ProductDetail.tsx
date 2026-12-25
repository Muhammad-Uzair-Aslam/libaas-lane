'use client'

import { useState } from 'react'
import Link from 'next/link'
import ProductImage from './ProductImage'
import ProductCard from './ProductCard'
import { Product, CATEGORY_LABELS } from '@/lib/products'
import { useCart } from './CartContext'

export default function ProductDetail({ product, related }: { product: Product; related: Product[] }) {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0])
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || '')
  const [quantity, setQuantity] = useState(1)
  const [justAdded, setJustAdded] = useState(false)
  const { addItem, openCart } = useCart()

  const outOfStock = product.stock === 0


  const handleAddToCart = () => {
    addItem(product, selectedSize, selectedColor, quantity)
    setJustAdded(true)
    setTimeout(() => setJustAdded(false), 2000)
  }

  const discount =
    product.compareAtPrice && product.compareAtPrice > product.price
      ? Math.round(100 - (product.price / product.compareAtPrice) * 100)
      : null

  return (
    <main className="container-x py-8 md:py-14">
      <nav className="text-xs text-ink/50 mb-8 flex items-center gap-1.5 flex-wrap">
        <Link href="/" className="hover:text-espresso-700">Home</Link>
        <span>/</span>
        <Link href="/products" className="hover:text-espresso-700">Products</Link>
        <span>/</span>
        <Link href={`/products?category=${product.category}`} className="hover:text-espresso-700">
          {CATEGORY_LABELS[product.category]}
        </Link>
        <span>/</span>
        <span className="text-ink/70">{product.name}</span>
      </nav>

      <div className="grid md:grid-cols-2 gap-10 lg:gap-16">
        <div className="grid grid-cols-4 gap-3 md:sticky md:top-28 self-start">
          <div className="col-span-4 aspect-[3/4] rounded-xl overflow-hidden">
            <ProductImage
              swatch={product.swatch}
              imageUrl={product.images?.[0]}
              alt={product.name}
              className="h-full w-full"
            />
          </div>
          {[0, 1, 2].map((i) => (
            <div key={i} className="aspect-square rounded-lg overflow-hidden">
              <ProductImage
                swatch={i === 1 ? [product.swatch[1], product.swatch[0]] : product.swatch}
                imageUrl={product.images?.[i + 1]}
                alt={product.name}
                className="h-full w-full opacity-90"
              />
            </div>
          ))}
        </div>

        <div>
          <p className="text-xs tracking-widest2 text-espresso-500">
            {CATEGORY_LABELS[product.category]}
          </p>
          <h1 className="font-display text-3xl md:text-4xl text-espresso-800 mt-2">{product.name}</h1>

          <div className="mt-4 flex items-center gap-3">
            <span className="text-xl font-medium text-espresso-700">
              Rs. {product.price.toLocaleString()}
            </span>
            {product.compareAtPrice && (
              <>
                <span className="text-sm text-ink/40 line-through">
                  Rs. {product.compareAtPrice.toLocaleString()}
                </span>
                <span className="text-xs bg-espresso-700 text-cream px-2 py-1 rounded-full">
                  -{discount}%
                </span>
              </>
            )}
          </div>

          <p className="mt-5 text-[15px] text-ink/70 leading-relaxed max-w-md">{product.description}</p>

          {outOfStock && (
            <p className="mt-4 inline-flex items-center gap-2 text-sm bg-ink text-cream px-3 py-1.5 rounded-full">
              Currently Out of Stock
            </p>
          )}

          <div className="mt-6 flex flex-wrap gap-2">
            {product.tags.map((tag) => (
              <span key={tag} className="text-xs border hairline rounded-full px-3 py-1 text-ink/60">
                #{tag}
              </span>
            ))}
          </div>

          <div className="mt-8">
            <h3 className="text-sm font-medium text-ink mb-3">
              Colour: <span className="text-ink/60 font-normal">{selectedColor}</span>
            </h3>
            <div className="flex gap-3">
              {product.colors.map((color) => (
                <button
                  key={color.name}
                  onClick={() => setSelectedColor(color.name)}
                  aria-label={color.name}
                  aria-pressed={selectedColor === color.name}
                  className={`h-9 w-9 rounded-full border-2 transition-all ${
                    selectedColor === color.name ? 'border-espresso-700 scale-110' : 'border-transparent'
                  }`}
                  style={{ backgroundColor: color.hex }}
                />
              ))}
            </div>
          </div>

          <div className="mt-6">
            <h3 className="text-sm font-medium text-ink mb-3">Size: {selectedSize}</h3>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`h-11 min-w-11 px-3 rounded-full border text-sm transition-colors ${
                    selectedSize === size
                      ? 'bg-espresso-700 border-espresso-700 text-cream'
                      : 'hairline text-ink/70 hover:border-espresso-400'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 flex items-center gap-4">
            <div className="flex items-center border hairline rounded-full">
              <button
                className="h-11 w-11 text-lg"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span className="w-8 text-center text-sm">{quantity}</span>
              <button
                className="h-11 w-11 text-lg"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
            <button
              onClick={handleAddToCart}
              disabled={outOfStock}
              className="flex-1 btn-primary py-3.5 text-sm disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {outOfStock ? 'Out of Stock' : justAdded ? 'Added to Bag ✓' : 'Add to Bag'}
            </button>
          </div>

          <button
            onClick={() => {
              handleAddToCart()
              openCart()
            }}
            disabled={outOfStock}
            className="w-full mt-3 btn-outline py-3.5 text-sm disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Buy Now
          </button>

          <div className="mt-8 border-t hairline pt-6">
            <h3 className="font-display text-base text-espresso-700 mb-3">Product Details</h3>
            <ul className="space-y-1.5 text-sm text-ink/70">
              {product.details.map((d, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-espresso-500">—</span>
                  <span>{d}</span>
                </li>
              ))}
              <li className="flex gap-2">
                <span className="text-espresso-500">—</span>
                <span>Fabric: {product.fabric}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="font-display text-2xl md:text-3xl text-espresso-800 mb-8">You May Also Like</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-7">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </main>
  )
}
