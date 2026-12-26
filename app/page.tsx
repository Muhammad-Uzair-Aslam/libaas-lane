import Link from 'next/link'
import ProductCard from '@/components/ProductCard'
import ProductSlider from '@/components/ProductSlider'
import HeroSlider from '@/components/HeroSlider'
import IntroSplash from '@/components/IntroSplash'
import Reveal from '@/components/Reveal'
import { getProducts, getRandomProductImage } from '@/lib/products'

// 0 = a fresh random photo is picked on every page load.
export const revalidate = 0

export default async function HomePage() {
  const products = await getProducts()
  const newArrivals = products.filter((p) => p.category === 'new-arrivals')
  const featured = (products.some((p) => p.featured)
    ? products.filter((p) => p.featured)
    : products
  ).slice(0, 4)

  // Hero slider: one random photo per category.
  const heroImages = {
    'new-arrivals': getRandomProductImage(products, 'new-arrivals'),
    'winter-collection': getRandomProductImage(products, 'winter-collection'),
    'party-wear': getRandomProductImage(products, 'party-wear'),
  }

  // Category tiles: prefer a different photo from the hero for the same
  // category. If a category has only one photo, that same photo is reused.
  const tileImages: Record<string, string | undefined> = {
    'new-arrivals': getRandomProductImage(products, 'new-arrivals', heroImages['new-arrivals']),
    'winter-collection': getRandomProductImage(products, 'winter-collection', heroImages['winter-collection']),
    formal: getRandomProductImage(products, 'formal'),
    'party-wear': getRandomProductImage(products, 'party-wear', heroImages['party-wear']),
  }

  // Winter banner: ONE photo. Best choice is one the hero and the tile are not
  // showing; if the winter collection only has one photo, it is used here too.
  const winterPool = products
    .filter((p) => p.category === 'winter-collection')
    .flatMap((p) => p.images || [])
  const notHeroNotTile = winterPool.filter(
    (u) => u !== heroImages['winter-collection'] && u !== tileImages['winter-collection']
  )
  const notHero = winterPool.filter((u) => u !== heroImages['winter-collection'])
  const bannerChoices = notHeroNotTile.length ? notHeroNotTile : notHero.length ? notHero : winterPool
  const winterBannerImage: string | undefined =
    bannerChoices[Math.floor(Math.random() * bannerChoices.length)]

  const categoryTiles = [
    { key: 'new-arrivals', label: 'New Arrivals', href: '/products?category=new-arrivals', swatch: ['#e9dcc7', '#c48a7a'] },
    { key: 'winter-collection', label: 'Winter Collection', href: '/products?category=winter-collection', swatch: ['#a9c6b8', '#5a3c2e'] },
    { key: 'formal', label: 'Formal Wear', href: '/products?category=formal', swatch: ['#5a3c2e', '#c69c87'] },
    { key: 'party-wear', label: 'Party Wear', href: '/products?category=party-wear', swatch: ['#7a2f3b', '#e9dcc7'] },
  ]

  return (
    <main>
      <IntroSplash />
      <HeroSlider images={heroImages} />

      {/* Category tiles */}
      <section className="container-x py-16">
        <Reveal>
          <div className="mb-8 flex items-end justify-between">
            <div>
              <p className="text-xs tracking-widest2 text-espresso-500">EXPLORE</p>
              <h2 className="mt-1 font-display text-2xl text-espresso-800 md:text-3xl">Shop by Category</h2>
            </div>
          </div>
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categoryTiles.map((cat, idx) => {
            const photoUrl = tileImages[cat.key]
            return (
              <Reveal key={cat.key} delay={idx * 110}>
              <Link
                href={cat.href}
                className="group relative block aspect-[4/5] overflow-hidden rounded-xl shadow-sm transition-shadow duration-500 hover:shadow-xl"
                style={{ background: `linear-gradient(155deg, ${cat.swatch[0]}, ${cat.swatch[1]})` }}
              >
                {photoUrl && (
                  <img
                    src={photoUrl}
                    alt={cat.label}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 motion-reduce:transition-none"
                  />
                )}
                {/* dark fade at the bottom so the text is always readable */}
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <span className="block font-display text-xl text-white">{cat.label}</span>
                  <span className="mt-1.5 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-widest2 text-white/80 transition-all duration-300 group-hover:gap-3 group-hover:text-white">
                    Shop Now
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </div>
              </Link>
              </Reveal>
            )
          })}
        </div>
      </section>

      {/* New arrivals */}
      <section className="container-x py-10">
        <Reveal>
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="font-display text-2xl text-espresso-800 md:text-3xl">New Arrivals</h2>
              <p className="mt-1 text-sm text-ink/60">Just landed this week</p>
            </div>
            <Link href="/products?category=new-arrivals" className="whitespace-nowrap text-sm text-espresso-700 hover:underline">
              View all
            </Link>
          </div>
        </Reveal>
        <ProductSlider products={newArrivals} />
      </section>

      {/* Winter banner */}
      <section className="container-x py-16">
        <div className="relative grid items-center gap-10 overflow-hidden rounded-2xl bg-espresso-700 px-8 py-14 text-cream md:grid-cols-2 md:px-16 md:py-20">
          <Reveal direction="right">
          <div>
            <p className="text-xs tracking-widest2 text-sand-200">LIMITED TIME</p>
            <h2 className="mt-3 font-display text-3xl md:text-4xl">The Winter Collection is here</h2>
            <p className="mt-4 max-w-sm text-[15px] text-sand-100/90">
              Warm fabrics and rich colours, cut for the cooler months without losing their shape.
            </p>
            <Link
              href="/products?category=winter-collection"
              className="mt-7 inline-flex bg-cream px-7 py-3.5 text-sm text-espresso-700 transition-colors hover:bg-sand-100"
            >
              Shop Winter Collection
            </Link>
          </div>
          </Reveal>
          <Reveal direction="left" delay={150}>
          <Link
            href="/products?category=winter-collection"
            className="group relative mx-auto block aspect-[4/5] w-full max-w-sm overflow-hidden rounded-xl md:ml-auto md:mr-0"
            style={{ background: 'linear-gradient(155deg, #a9c6b8, #c69c87)' }}
          >
            {winterBannerImage && (
              <img
                src={winterBannerImage}
                alt="Winter Collection"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
              />
            )}
            <div className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/15" />
          </Link>
          </Reveal>
        </div>
      </section>

      {/* Featured / best sellers */}
      <section className="container-x py-10">
        <Reveal>
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="font-display text-2xl text-espresso-800 md:text-3xl">Customer Favourites</h2>
              <p className="mt-1 text-sm text-ink/60">The pieces everyone keeps re-ordering</p>
            </div>
            <Link href="/products" className="whitespace-nowrap text-sm text-espresso-700 hover:underline">
              View all
            </Link>
          </div>
        </Reveal>
        <div className="grid grid-cols-2 gap-5 md:gap-7 lg:grid-cols-4">
          {featured.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </section>

      {/* USP strip */}
      <section className="border-y hairline bg-sand-50">
        <div className="container-x grid gap-8 py-12 text-center sm:grid-cols-3">
          {[
            { title: 'Fully Stitched', desc: 'No tailoring needed — wear it straight out of the box.' },
            { title: 'Order on WhatsApp', desc: 'Confirm your colour and delivery, all in one chat.' },
            { title: 'Nationwide Delivery', desc: 'We ship across the country with cash on delivery available.' },
          ].map((item, i) => (
            <Reveal key={item.title} delay={i * 120}>
              <h3 className="font-display text-lg text-espresso-700">{item.title}</h3>
              <p className="mx-auto mt-2 max-w-xs text-sm text-ink/60">{item.desc}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  )
}