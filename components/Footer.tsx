import Image from 'next/image'
import Link from 'next/link'
import { CONTACT, SITE_NAME } from '@/lib/config'

export default function Footer() {
  return (
    <footer className="mt-24 border-t hairline bg-espresso-700 text-sand-50">
      <div className="container-x py-14 grid gap-10 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <Image
              src="/logo.jpg"
              alt={`${SITE_NAME} logo`}
              width={44}
              height={44}
              className="h-10 w-10 object-contain rounded-full bg-cream/90 p-1"
            />
            <span className="font-display text-lg text-cream">{SITE_NAME}</span>
          </div>
          <p className="mt-4 text-sm text-sand-200/90 max-w-xs">
            Ready-to-wear stitched suits for women, cut from breathable fabric and finished by
            hand — from everyday lawn to occasion wear.
          </p>
        </div>

        <div>
          <h3 className="font-display text-sm tracking-wide text-cream mb-4">Shop</h3>
          <ul className="space-y-2 text-sm text-sand-200/90">
            <li><Link href="/products?category=new-arrivals" className="hover:text-cream">New Arrivals</Link></li>
            <li><Link href="/products?category=winter-collection" className="hover:text-cream">Winter Collection</Link></li>
            <li><Link href="/products?category=formal" className="hover:text-cream">Formal Wear</Link></li>
            <li><Link href="/products?category=party-wear" className="hover:text-cream">Party Wear</Link></li>
            <li><Link href="/products" className="hover:text-cream">All Products</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm tracking-wide text-cream mb-4">Help</h3>
          <ul className="space-y-2 text-sm text-sand-200/90">
            <li><Link href="/contact" className="hover:text-cream">Contact Us</Link></li>
            <li><Link href="/cart" className="hover:text-cream">My Cart</Link></li>
            <li><a href={`https://wa.me/${CONTACT.phone.replace(/\D/g, '')}`} className="hover:text-cream">Order on WhatsApp</a></li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm tracking-wide text-cream mb-4">Visit</h3>
          <ul className="space-y-2 text-sm text-sand-200/90">
            <li>{CONTACT.address}</li>
            <li>{CONTACT.phone}</li>
            <li>{CONTACT.email}</li>
            <li>{CONTACT.hours}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-cream/10">
        <div className="container-x py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-sand-200/70">
          <p>© {new Date().getFullYear()} {SITE_NAME}. All rights reserved.</p>
          <p>Designed for women who dress with intention.</p>
        </div>
      </div>
    </footer>
  )
}
