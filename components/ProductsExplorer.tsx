'use client'

import { useMemo, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import ProductCard from './ProductCard'
import { CATEGORY_LABELS, getAllTags, Product } from '@/lib/products'

const SIZES: Product['sizes'][number][] = ['S', 'M', 'L', 'XL', 'XXL']
const CATEGORIES = Object.entries(CATEGORY_LABELS) as [Product['category'], string][]

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name-asc'

export default function ProductsExplorer({ products }: { products: Product[] }) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const allTags = useMemo(() => getAllTags(products), [products])

  const activeCategory = searchParams.get('category') || ''
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [selectedSizes, setSelectedSizes] = useState<string[]>([])
  const [maxPrice, setMaxPrice] = useState(16000)
  const [sort, setSort] = useState<SortOption>('featured')
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)
  const [query, setQuery] = useState('')

  const setCategory = (cat: string) => {
    const params = new URLSearchParams(searchParams.toString())
    if (cat) params.set('category', cat)
    else params.delete('category')
    router.push(`/products?${params.toString()}`)
  }

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]))
  }

  const toggleSize = (size: string) => {
    setSelectedSizes((prev) => (prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]))
  }

  const clearFilters = () => {
    setSelectedTags([])
    setSelectedSizes([])
    setMaxPrice(16000)
    setQuery('')
    setCategory('')
  }

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      if (activeCategory && p.category !== activeCategory) return false
      if (selectedTags.length && !selectedTags.every((t) => p.tags.includes(t))) return false
      if (selectedSizes.length && !selectedSizes.some((s) => p.sizes.includes(s as any))) return false
      if (p.price > maxPrice) return false
      if (query && !p.name.toLowerCase().includes(query.toLowerCase())) return false
      return true
    })

    switch (sort) {
      case 'price-asc':
        list = [...list].sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        list = [...list].sort((a, b) => b.price - a.price)
        break
      case 'name-asc':
        list = [...list].sort((a, b) => a.name.localeCompare(b.name))
        break
      default:
        list = [...list].sort((a, b) => Number(!!b.featured) - Number(!!a.featured))
    }
    return list
  }, [activeCategory, selectedTags, selectedSizes, maxPrice, sort, query])

  const activeFilterCount =
    selectedTags.length + selectedSizes.length + (maxPrice < 16000 ? 1 : 0) + (query ? 1 : 0)

  const FilterPanel = (
    <div className="space-y-8">
      <div>
        <h3 className="font-display text-sm text-espresso-700 mb-3">Search</h3>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search products…"
          className="w-full border hairline rounded-full px-4 py-2.5 text-sm bg-white focus:outline-none"
        />
      </div>

      <div>
        <h3 className="font-display text-sm text-espresso-700 mb-3">Category</h3>
        <ul className="space-y-2">
          <li>
            <button
              onClick={() => setCategory('')}
              className={`text-sm ${activeCategory === '' ? 'text-espresso-700 font-medium' : 'text-ink/60'}`}
            >
              All Products
            </button>
          </li>
          {CATEGORIES.map(([value, label]) => (
            <li key={value}>
              <button
                onClick={() => setCategory(value)}
                className={`text-sm ${activeCategory === value ? 'text-espresso-700 font-medium' : 'text-ink/60'}`}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="font-display text-sm text-espresso-700 mb-3">Size</h3>
        <div className="flex flex-wrap gap-2">
          {SIZES.map((size) => (
            <button
              key={size}
              onClick={() => toggleSize(size)}
              className={`h-9 min-w-9 px-2 rounded-full border text-xs transition-colors ${
                selectedSizes.includes(size)
                  ? 'bg-espresso-700 border-espresso-700 text-cream'
                  : 'hairline text-ink/70 hover:border-espresso-400'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-display text-sm text-espresso-700 mb-3">
          Max Price: Rs. {maxPrice.toLocaleString()}
        </h3>
        <input
          type="range"
          min={2500}
          max={16000}
          step={500}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-espresso-700"
        />
      </div>

      <div>
        <h3 className="font-display text-sm text-espresso-700 mb-3">Tags</h3>
        <div className="flex flex-wrap gap-2">
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => toggleTag(tag)}
              className={`px-3 py-1.5 rounded-full text-xs border transition-colors ${
                selectedTags.includes(tag)
                  ? 'bg-espresso-700 border-espresso-700 text-cream'
                  : 'hairline text-ink/70 hover:border-espresso-400'
              }`}
            >
              #{tag}
            </button>
          ))}
        </div>
      </div>

      {activeFilterCount > 0 && (
        <button onClick={clearFilters} className="text-sm text-espresso-700 underline underline-offset-2">
          Clear all filters
        </button>
      )}
    </div>
  )

  return (
    <div className="container-x py-10 md:py-14">
      <div className="mb-8">
        <p className="text-xs tracking-widest2 text-espresso-500">SHOP THE COLLECTION</p>
        <h1 className="font-display text-3xl md:text-4xl text-espresso-800 mt-2">
          {activeCategory ? CATEGORY_LABELS[activeCategory as Product['category']] : 'All Products'}
        </h1>
      </div>

      <div className="flex items-center justify-between mb-6 lg:hidden">
        <button
          onClick={() => setMobileFiltersOpen(true)}
          className="btn-outline px-4 py-2 text-sm flex items-center gap-2"
        >
          Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
        </button>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as SortOption)}
          className="border hairline rounded-full px-3 py-2 text-sm bg-white"
        >
          <option value="featured">Featured</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="name-asc">Name: A–Z</option>
        </select>
      </div>

      <div className="grid lg:grid-cols-[240px_1fr] gap-10">
        <aside className="hidden lg:block">{FilterPanel}</aside>

        {mobileFiltersOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div className="absolute inset-0 bg-ink/40" onClick={() => setMobileFiltersOpen(false)} />
            <div className="absolute inset-y-0 left-0 w-full max-w-xs bg-cream p-6 overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-display text-lg text-espresso-700">Filters</h2>
                <button onClick={() => setMobileFiltersOpen(false)} aria-label="Close filters">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
              </div>
              {FilterPanel}
            </div>
          </div>
        )}

        <div>
          <div className="hidden lg:flex items-center justify-between mb-6">
            <p className="text-sm text-ink/60">{filtered.length} products</p>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              className="border hairline rounded-full px-3 py-2 text-sm bg-white"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name-asc">Name: A–Z</option>
            </select>
          </div>

          {filtered.length === 0 ? (
            <div className="py-20 text-center">
              <p className="font-display text-xl text-espresso-700">No products match your filters</p>
              <button onClick={clearFilters} className="mt-4 text-sm text-espresso-700 underline">
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-5 md:gap-7">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
