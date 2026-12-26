'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'

// Lives for the lifetime of the page load: the splash plays on a fresh visit or
// refresh, but not again when the visitor clicks around and returns to Home.
let splashPlayed = false

/** True while the splash has not finished yet (HeroSlider waits for it). */
export function splashPending() {
  return !splashPlayed
}

export default function IntroSplash() {
  const [phase, setPhase] = useState<'show' | 'leave' | 'gone'>(splashPlayed ? 'gone' : 'show')

  useEffect(() => {
    if (splashPlayed) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      splashPlayed = true
      setPhase('gone')
      return
    }

    document.body.style.overflow = 'hidden'
    const leave = setTimeout(() => setPhase('leave'), 1500)
    const done = setTimeout(() => {
      splashPlayed = true
      document.body.style.overflow = ''
      setPhase('gone')
    }, 2200)

    return () => {
      clearTimeout(leave)
      clearTimeout(done)
      document.body.style.overflow = ''
    }
  }, [])

  if (phase === 'gone') return null

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white transition-opacity duration-700 ease-out ${
        phase === 'leave' ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="anim-splash-in">
        <Image
          src="/logo.jpg"
          alt=""
          width={320}
          height={320}
          priority
          className="h-auto w-56 object-contain sm:w-72"
        />
      </div>
      <div className="mt-6 h-px w-40 overflow-hidden bg-sand-200">
        <div className="anim-line-grow h-full w-full bg-espresso-700" />
      </div>
    </div>
  )
}