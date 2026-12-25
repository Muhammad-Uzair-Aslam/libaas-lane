import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="container-x py-28 text-center">
      <p className="font-display text-5xl text-espresso-800">404</p>
      <p className="mt-3 text-ink/60">We couldn't find that page.</p>
      <Link href="/" className="inline-flex mt-8 btn-primary px-7 py-3.5 text-sm">
        Back to Home
      </Link>
    </main>
  )
}
