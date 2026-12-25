'use client'

import Link from 'next/link'
import { useCart } from '@/components/CartContext'
import { buildWhatsAppOrderMessage, buildWhatsAppUrl } from '@/lib/config'
import { logOrderToFirestore } from '@/lib/firebase'

export default function CartPage() {
  const { items, removeItem, updateQuantity, totalPrice, totalItems, clearCart } = useCart()

  const handleCheckout = () => {
    if (items.length === 0) return
    const message = buildWhatsAppOrderMessage(items, totalPrice)
    window.open(buildWhatsAppUrl(message), '_blank')
    logOrderToFirestore(items, totalPrice)
  }

  if (items.length === 0) {
    return (
      <main className="container-x py-24 text-center">
        <p className="font-display text-2xl text-espresso-800">Your bag is empty</p>
        <p className="text-ink/60 mt-3">Discover pieces you'll want to wear on repeat.</p>
        <Link href="/products" className="inline-flex mt-8 btn-primary px-7 py-3.5 text-sm">
          Start Shopping
        </Link>
      </main>
    )
  }

  return (
    <main className="container-x py-10 md:py-14">
      <h1 className="font-display text-3xl md:text-4xl text-espresso-800 mb-10">
        Your Bag ({totalItems})
      </h1>

      <div className="grid lg:grid-cols-[1fr_360px] gap-12">
        <ul className="divide-y hairline border-y hairline">
          {items.map((item, index) => (
            <li key={`${item.productId}-${item.size}-${item.color}`} className="flex gap-5 py-6">
              <div
                className="h-28 w-24 shrink-0 rounded-lg"
                style={{ background: 'linear-gradient(155deg, #e9dcc7, #c69c87)' }}
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <Link
                      href={`/products/${item.slug}`}
                      className="font-medium text-ink hover:text-espresso-700"
                    >
                      {item.name}
                    </Link>
                    <p className="text-sm text-ink/50 mt-1">
                      Size {item.size} · {item.color}
                    </p>
                  </div>
                  <button
                    onClick={() => removeItem(index)}
                    className="text-ink/40 hover:text-espresso-700 text-sm"
                  >
                    Remove
                  </button>
                </div>
                <div className="flex items-center justify-between mt-5">
                  <div className="flex items-center border hairline rounded-full">
                    <button
                      className="h-9 w-9 text-sm"
                      onClick={() => updateQuantity(index, item.quantity - 1)}
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span className="text-sm w-8 text-center">{item.quantity}</span>
                    <button
                      className="h-9 w-9 text-sm"
                      onClick={() => updateQuantity(index, item.quantity + 1)}
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                  <span className="font-medium text-espresso-700">
                    Rs. {(item.price * item.quantity).toLocaleString()}
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="border hairline rounded-xl p-6 h-fit sticky top-28">
          <h2 className="font-display text-xl text-espresso-700 mb-5">Order Summary</h2>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between text-ink/70">
              <span>Subtotal ({totalItems} items)</span>
              <span>Rs. {totalPrice.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-ink/70">
              <span>Delivery</span>
              <span>Confirmed on WhatsApp</span>
            </div>
          </div>
          <div className="border-t hairline mt-5 pt-5 flex justify-between items-baseline">
            <span className="text-ink/70">Total</span>
            <span className="font-display text-2xl text-espresso-800">
              Rs. {totalPrice.toLocaleString()}
            </span>
          </div>
          <button
            onClick={handleCheckout}
            className="w-full mt-6 btn-primary py-3.5 text-sm flex items-center justify-center gap-2"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.6 6.3A8.4 8.4 0 0 0 12 4a8.5 8.5 0 0 0-7.4 12.8L4 21l4.3-.6A8.5 8.5 0 0 0 12 20.5 8.5 8.5 0 0 0 17.6 6.3Zm-5.6 13a7 7 0 0 1-3.6-1l-.3-.2-2.7.4.5-2.6-.2-.3A7 7 0 1 1 12 19.3Zm3.9-5.3c-.2-.1-1.3-.6-1.5-.7-.2-.1-.3-.1-.5.1-.1.2-.5.7-.6.8-.1.1-.2.1-.4 0-.2-.1-.9-.3-1.7-1a6.5 6.5 0 0 1-1.2-1.5c-.1-.2 0-.3.1-.4l.3-.4.2-.3c.1-.1 0-.3 0-.4l-.7-1.6c-.2-.4-.4-.3-.5-.3h-.4a.9.9 0 0 0-.6.3c-.2.2-.8.8-.8 1.9s.8 2.2.9 2.4c.1.2 1.6 2.5 3.9 3.4.5.2 1 .4 1.3.5.5.1 1 .1 1.3.1.4-.1 1.3-.5 1.5-1.1.2-.5.2-1 .1-1.1-.1-.1-.2-.1-.4-.2Z" />
            </svg>
            Checkout on WhatsApp
          </button>
          <button
            onClick={clearCart}
            className="w-full mt-3 text-sm text-ink/50 hover:text-espresso-700"
          >
            Clear Bag
          </button>
          <p className="text-xs text-ink/50 mt-5 leading-relaxed">
            Tapping "Checkout on WhatsApp" opens a chat with your order details filled in — our
            team will confirm availability, delivery time and payment method with you there.
          </p>
        </div>
      </div>
    </main>
  )
}
