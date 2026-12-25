'use client'

import { useRef } from 'react'
import ProductCard from './ProductCard'
import { Product } from '@/lib/products'

export default function ProductSlider({ products }: { products: Product[] }) {
  const trackRef = useRef<HTMLDivElement>(null)

  const scrollByCards = (direction: 1 | -1) => {
    const track = trackRef.current
    if (!track) return
    const card = track.querySelector<HTMLElement>('[data-slide]')
    const cardWidth = card ? card.offsetWidth + 24 : 280
    track.scrollBy({ left: direction * cardWidth * 2, behavior: 'smooth' })
  }

  return (
    <div className="relative">
      <div
        ref={trackRef}
        className="flex gap-5 md:gap-7 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 -mx-1 px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {products.map((p) => (
          <div
            key={p.id}
            data-slide
            className="snap-start shrink-0 w-[46%] sm:w-[32%] lg:w-[23%]"
          >
            <ProductCard product={p} />
          </div>
        ))}
      </div>

      <button
        onClick={() => scrollByCards(-1)}
        aria-label="Scroll left"
        className="hidden md:flex absolute -left-5 top-[38%] -translate-y-1/2 h-10 w-10 items-center justify-center rounded-full bg-cream border hairline shadow-sm hover:border-espresso-400 transition-colors"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>
      <button
        onClick={() => scrollByCards(1)}
        aria-label="Scroll right"
        className="hidden md:flex absolute -right-5 top-[38%] -translate-y-1/2 h-10 w-10 items-center justify-center rounded-full bg-cream border hairline shadow-sm hover:border-espresso-400 transition-colors"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M9 6l6 6-6 6" />
        </svg>
      </button>
    </div>
  )
}
