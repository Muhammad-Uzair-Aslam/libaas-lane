import Link from 'next/link'
import ProductCard from '@/components/ProductCard'
import ProductSlider from '@/components/ProductSlider'
import HeroSlider from '@/components/HeroSlider'
import { getProducts, getRandomProductImage } from '@/lib/products'

// Was `export const revalidate = 60`. Changed to 0 so a fresh random photo is
// picked on every single page load, not just once every 60 seconds.
export const revalidate = 0

export default async function HomePage() {
  const products = await getProducts()
  const newArrivals = products.filter((p) => p.category === 'new-arrivals')
  const winter = products.filter((p) => p.category === 'winter-collection').slice(0, 4)
  const featured = (products.some((p) => p.featured)
    ? products.filter((p) => p.featured)
    : products
  ).slice(0, 4)

  // One random photo per category for the hero slider — different every load.
  const heroImages = {
    'new-arrivals': getRandomProductImage(products, 'new-arrivals'),
    'winter-collection': getRandomProductImage(products, 'winter-collection'),
    'party-wear': getRandomProductImage(products, 'party-wear'),
  }

  // A different random photo per tile — excludes whatever the hero slider is
  // already showing for New Arrivals / Party Wear so they never match.
  const tileImages: Record<string, string | undefined> = {
    'new-arrivals': getRandomProductImage(products, 'new-arrivals', heroImages['new-arrivals']),
    'winter-collection': getRandomProductImage(products, 'winter-collection'),
    formal: getRandomProductImage(products, 'formal'),
    'party-wear': getRandomProductImage(products, 'party-wear', heroImages['party-wear']),
  }

  const categoryTiles = [
    { key: 'new-arrivals', label: 'New Arrivals', href: '/products?category=new-arrivals', swatch: ['#e9dcc7', '#c48a7a'] },
    { key: 'winter-collection', label: 'Winter Collection', href: '/products?category=winter-collection', swatch: ['#a9c6b8', '#fbf8f4'] },
    { key: 'formal', label: 'Formal Wear', href: '/products?category=formal', swatch: ['#5a3c2e', '#c69c87'] },
    { key: 'party-wear', label: 'Party Wear', href: '/products?category=party-wear', swatch: ['#7a2f3b', '#e9dcc7'] },
  ]

  return (
    <main>
      <HeroSlider images={heroImages} />

      {/* Category tiles */}
      <section className="container-x py-16">
        <div className="flex items-end justify-between mb-8">
          <h2 className="font-display text-2xl md:text-3xl text-espresso-800">Shop by Category</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {categoryTiles.map((cat) => {
            const photoUrl = tileImages[cat.key]
            return (
              <Link
                key={cat.label}
                href={cat.href}
                className="group relative aspect-[4/5] rounded-lg overflow-hidden flex items-end p-5"
                style={
                  photoUrl
                    ? undefined
                    : { background: `linear-gradient(155deg, ${cat.swatch[0]}, ${cat.swatch[1]})` }
                }
              >
                {photoUrl && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={photoUrl}
                    alt={cat.label}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                )}
                <span className="absolute inset-0 bg-ink/10 group-hover:bg-ink/25 transition-colors" />
                <span className="relative font-display text-lg text-cream drop-shadow">{cat.label}</span>
              </Link>
            )
          })}
        </div>
      </section>

      {/* New arrivals */}
      <section className="container-x py-10">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="font-display text-2xl md:text-3xl text-espresso-800">New Arrivals</h2>
            <p className="text-sm text-ink/60 mt-1">Just landed this week</p>
          </div>
          <Link href="/products?category=new-arrivals" className="text-sm text-espresso-700 hover:underline whitespace-nowrap">
            View all
          </Link>
        </div>
        <ProductSlider products={newArrivals} />
      </section>

      Winter banner
      <section className="container-x py-16">
        <div className="rounded-2xl bg-espresso-700 text-cream px-8 py-14 md:px-16 md:py-20 grid md:grid-cols-2 gap-10 items-center overflow-hidden relative">
          <div>
            <p className="text-xs tracking-widest2 text-sand-200">LIMITED TIME</p>
            <h2 className="font-display text-3xl md:text-4xl mt-3">The Winter Collection is here</h2>
            <p className="mt-4 text-sand-100/90 max-w-sm text-[15px]">
              Lightweight winter fabrics, including warm cotton and cozy blends, designed to keep you comfortable and stylish through the coldest days.
            </p>
            <Link href="/products?category=winter-collection" className="inline-flex mt-7 bg-cream text-espresso-700 px-7 py-3.5 text-sm hover:bg-sand-100 transition-colors">
              Shop Winter Collection
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {winter.slice(0, 2).map((p) => (
              <div key={p.id} className="aspect-[3/4] rounded-xl overflow-hidden">
                <div
                  className="h-full w-full"
                  style={{ background: `linear-gradient(155deg, ${p.swatch[0]}, ${p.swatch[1]})` }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured / best sellers */}
      <section className="container-x py-10">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="font-display text-2xl md:text-3xl text-espresso-800">Customer Favourites</h2>
            <p className="text-sm text-ink/60 mt-1">The pieces everyone keeps re-ordering</p>
          </div>
          <Link href="/products" className="text-sm text-espresso-700 hover:underline whitespace-nowrap">
            View all
          </Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-7">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* USP strip */}
      <section className="border-y hairline bg-sand-50">
        <div className="container-x py-12 grid sm:grid-cols-3 gap-8 text-center">
          {[
            { title: 'Fully Stitched', desc: 'No tailoring needed — wear it straight out of the box.' },
            { title: 'Order on WhatsApp', desc: 'Confirm your size, colour and delivery, all in one chat.' },
            { title: 'Nationwide Delivery', desc: 'We ship across the country with cash on delivery available.' },
          ].map((item) => (
            <div key={item.title}>
              <h3 className="font-display text-lg text-espresso-700">{item.title}</h3>
              <p className="text-sm text-ink/60 mt-2 max-w-xs mx-auto">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}