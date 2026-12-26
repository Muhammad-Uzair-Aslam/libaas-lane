'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { splashPending } from './IntroSplash'

type Slide = {
  categoryKey: string
  eyebrow: string
  title: string
  description: string
  ctaLabel: string
  ctaHref: string
  swatch: [string, string]
}

const SLIDES: Slide[] = [
  {
    categoryKey: 'new-arrivals',
    eyebrow: 'STITCHED FOR EVERY DAY',
    title: 'Ready-to-wear suits, cut for how you actually move.',
    description:
      "No tailoring queues, no waiting. Pick a size, add it to your bag, and we'll confirm your order over WhatsApp.",
    ctaLabel: 'Shop New Arrivals',
    ctaHref: '/products?category=new-arrivals',
    swatch: ['#e9dcc7', '#c48a7a'],
  },
  {
    categoryKey: 'winter-collection',
    eyebrow: 'LIMITED TIME',
    title: 'The Winter Collection has landed.',
    description: 'Warm fabrics and rich colours, cut for the cooler months without losing shape.',
    ctaLabel: 'Shop Winter Collection',
    ctaHref: '/products?category=winter-collection',
    swatch: ['#a9c6b8', '#fbf8f4'],
  },
  {
    categoryKey: 'party-wear',
    eyebrow: 'FOR YOUR NEXT EVENT',
    title: 'Party wear finished entirely by hand.',
    description: 'Embellished net, silk and organza pieces made for weddings and evenings out.',
    ctaLabel: 'Shop Party Wear',
    ctaHref: '/products?category=party-wear',
    swatch: ['#7a2f3b', '#e9dcc7'],
  },
]

export default function HeroSlider({ images = {} }: { images?: Record<string, string | undefined> }) {
  const [active, setActive] = useState(0)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setActive((i) => (i + 1) % SLIDES.length)
    }, 5500)
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [])

  const goTo = (index: number) => {
    setActive(index)
    if (timerRef.current) clearInterval(timerRef.current)
    timerRef.current = setInterval(() => {
      setActive((i) => (i + 1) % SLIDES.length)
    }, 5500)
  }

  const prev = () => goTo((active - 1 + SLIDES.length) % SLIDES.length)
  const next = () => goTo((active + 1) % SLIDES.length)

  return (
    <section className="relative border-b hairline overflow-hidden">
      <div
        className="flex transition-transform duration-700 ease-out"
        style={{ transform: `translateX(-${active * 100}%)` }}
      >
        {SLIDES.map((slide, i) => {
          const photoUrl = images[slide.categoryKey]
          const isActive = active === i
          // On a fresh visit, wait for the logo splash to finish before the
          // first slide's text animates in.
          const base = splashPending() ? 1300 : 0
          const anim = (extra: number) =>
            isActive
              ? { className: 'anim-fade-up', style: { animationDelay: `${base + extra}ms` } }
              : { className: '', style: undefined }
          return (
            <div
              key={slide.title}
              className="w-full shrink-0 bg-gradient-to-b from-sand-100/70 to-cream"
              aria-hidden={active !== i}
            >
              <div className="container-x py-16 md:py-24 grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <p
                    className={`text-xs tracking-widest2 text-espresso-500 ${anim(0).className}`}
                    style={anim(0).style}
                  >
                    {slide.eyebrow}
                  </p>
                  <h1
                    className={`font-display text-4xl md:text-5xl lg:text-6xl leading-[1.08] text-espresso-800 mt-4 ${anim(120).className}`}
                    style={anim(120).style}
                  >
                    {slide.title}
                  </h1>
                  <p
                    className={`mt-6 text-ink/70 max-w-md text-[15px] leading-relaxed ${anim(260).className}`}
                    style={anim(260).style}
                  >
                    {slide.description}
                  </p>
                  <div className={`mt-8 ${anim(400).className}`} style={anim(400).style}>
                    <Link href={slide.ctaHref} className="btn-primary inline-flex px-7 py-3.5 text-sm">
                      {slide.ctaLabel}
                    </Link>
                  </div>
                </div>
                <div
                  className={`relative flex justify-center ${isActive ? 'anim-hero-image' : ''}`}
                  style={isActive ? { animationDelay: `${base + 150}ms` } : undefined}
                >
                  {photoUrl ? (
                    <div className="aspect-[4/5] w-full max-w-sm rounded-2xl overflow-hidden shadow-xl shadow-espresso-900/10">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={photoUrl}
                        alt={slide.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ) : (
                    <div
                      className="aspect-[4/5] w-full max-w-sm rounded-2xl"
                      style={{
                        background: `linear-gradient(155deg, ${slide.swatch[0]}, ${slide.swatch[1]})`,
                      }}
                    />
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <button
        onClick={prev}
        aria-label="Previous slide"
        className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 h-11 w-11 items-center justify-center rounded-full bg-cream/90 border hairline hover:border-espresso-400 transition-colors"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>
      <button
        onClick={next}
        aria-label="Next slide"
        className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 h-11 w-11 items-center justify-center rounded-full bg-cream/90 border hairline hover:border-espresso-400 transition-colors"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M9 6l6 6-6 6" />
        </svg>
      </button>

      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2">
        {SLIDES.map((slide, i) => (
          <button
            key={slide.title}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={active === i}
            className={`h-1.5 rounded-full transition-all ${
              active === i ? 'w-8 bg-espresso-700' : 'w-1.5 bg-espresso-700/30'
            }`}
          />
        ))}
      </div>
    </section>
  )
}