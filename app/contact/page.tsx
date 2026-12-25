'use client'

import { useState } from 'react'
import { CONTACT, WHATSAPP_NUMBER } from '@/lib/config'
import { logContactMessageToFirestore } from '@/lib/firebase'

export default function ContactPage() {
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault()
    const text = `Hi Libaas Lane, my name is ${name || 'a customer'}.\n\n${message}`
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank')
    logContactMessageToFirestore(name || 'a customer', message)
  }

  return (
    <main className="container-x py-14 md:py-20">
      <div className="max-w-2xl">
        <p className="text-xs tracking-widest2 text-espresso-500">GET IN TOUCH</p>
        <h1 className="font-display text-3xl md:text-4xl text-espresso-800 mt-2">Contact Us</h1>
        <p className="mt-4 text-ink/70 max-w-md">
          Questions about sizing, an order, or a bulk request? Reach out and we'll get back to
          you within the day.
        </p>
      </div>

      <div className="mt-12 grid md:grid-cols-2 gap-14">
        <div className="space-y-8">
          <div>
            <h3 className="font-display text-lg text-espresso-700 mb-2">Visit the Store</h3>
            <p className="text-sm text-ink/70">{CONTACT.address}</p>
            <p className="text-sm text-ink/70 mt-1">{CONTACT.hours}</p>
          </div>
          <div>
            <h3 className="font-display text-lg text-espresso-700 mb-2">Call or Message</h3>
            <p className="text-sm text-ink/70">{CONTACT.phone}</p>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              className="inline-flex items-center gap-2 mt-3 text-sm text-espresso-700 hover:underline"
            >
              Chat with us on WhatsApp
            </a>
          </div>
          <div>
            <h3 className="font-display text-lg text-espresso-700 mb-2">Email</h3>
            <a href={`mailto:${CONTACT.email}`} className="text-sm text-ink/70 hover:text-espresso-700">
              {CONTACT.email}
            </a>
          </div>
          <div>
            <h3 className="font-display text-lg text-espresso-700 mb-2">Follow Along</h3>
            <div className="flex gap-4 text-sm text-ink/70">
              <a href={CONTACT.instagram} className="hover:text-espresso-700">Instagram</a>
              <a href={CONTACT.facebook} className="hover:text-espresso-700">Facebook</a>
            </div>
          </div>
        </div>

        <form onSubmit={handleSend} className="space-y-5">
          <div>
            <label htmlFor="name" className="block text-sm text-ink/70 mb-2">Your Name</label>
            <input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full border hairline rounded-lg px-4 py-3 text-sm bg-white focus:outline-none"
              placeholder="e.g. Ayesha Khan"
            />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm text-ink/70 mb-2">Message</label>
            <textarea
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              rows={5}
              className="w-full border hairline rounded-lg px-4 py-3 text-sm bg-white focus:outline-none resize-none"
              placeholder="How can we help?"
            />
          </div>
          <button type="submit" className="btn-primary w-full py-3.5 text-sm">
            Send via WhatsApp
          </button>
          <p className="text-xs text-ink/50">
            This opens WhatsApp with your message pre-filled, so we can reply to you directly.
          </p>
        </form>
      </div>
    </main>
  )
}
