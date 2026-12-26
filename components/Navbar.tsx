'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { useCart } from './CartContext'
import { SITE_NAME } from '@/lib/config'

// If you changed your menu links earlier, keep your own list here.
const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/products?category=new-arrivals', label: 'New Arrivals' },
  { href: '/products?category=winter-collection', label: 'Winter Collection' },
  { href: '/products', label: 'All Products' },
  { href: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const { totalItems, openCart } = useCart()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-all duration-300 ${
        scrolled
          ? 'border-transparent bg-cream/90 shadow-[0_8px_30px_-14px_rgba(48,31,25,0.35)] backdrop-blur-md'
          : 'hairline bg-cream/95 backdrop-blur'
      }`}
    >
      <div
        className={`container-x flex items-center justify-between gap-4 transition-all duration-300 ${
          scrolled ? 'h-16' : 'h-20'
        }`}
      >
        <Link href="/" className="flex items-center gap-3 shrink-0" onClick={() => setMenuOpen(false)}>
          <Image
            src="/logo.jpg"
            alt={`${SITE_NAME} logo`}
            width={52}
            height={52}
            className={`object-contain transition-all duration-300 ${scrolled ? 'h-10 w-10' : 'h-12 w-12'}`}
            priority
          />
          <span className="hidden sm:flex flex-col leading-none">
            <span className="font-display text-xl text-espresso-700">{SITE_NAME}</span>
            <span className="text-[10px] tracking-widest2 text-espresso-500 mt-1">FASHION STORE</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="group relative py-1 text-[15px] text-ink/80 transition-colors hover:text-espresso-700"
            >
              {link.label}
              <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-espresso-700 transition-transform duration-300 group-hover:scale-x-100" />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/products"
            className="hidden md:inline-flex text-sm text-ink/70 hover:text-espresso-700 transition-colors"
          >
            Search
          </Link>
          <button
            onClick={openCart}
            aria-label={`Open cart, ${totalItems} items`}
            className="relative inline-flex items-center justify-center h-11 w-11 rounded-full border hairline hover:border-espresso-400 transition-colors"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M6 8h12l-1.2 11.5a2 2 0 0 1-2 1.8H9.2a2 2 0 0 1-2-1.8L6 8Z" />
              <path d="M9 8V6a3 3 0 0 1 6 0v2" />
            </svg>
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-espresso-700 px-1 text-[11px] text-cream">
                {totalItems}
              </span>
            )}
          </button>
          <button
            className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-full border hairline"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="lg:hidden border-t hairline bg-cream">
          <nav className="container-x flex flex-col py-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-3 text-[15px] border-b hairline last:border-none"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}