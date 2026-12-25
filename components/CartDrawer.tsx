'use client'

import Link from 'next/link'
import { useCart } from './CartContext'
import { buildWhatsAppOrderMessage, buildWhatsAppUrl } from '@/lib/config'
import { logOrderToFirestore } from '@/lib/firebase'

export default function CartDrawer() {
  const { items, isCartOpen, closeCart, removeItem, updateQuantity, totalPrice, totalItems } =
    useCart()

  const handleCheckout = () => {
    if (items.length === 0) return
    const message = buildWhatsAppOrderMessage(items, totalPrice)
    window.open(buildWhatsAppUrl(message), '_blank')
    logOrderToFirestore(items, totalPrice)
  }

  return (
    <>
      <div
        className={`fixed inset-0 z-50 bg-ink/40 transition-opacity ${
          isCartOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={closeCart}
        aria-hidden="true"
      />
      <aside
        className={`fixed top-0 right-0 z-50 h-full w-full max-w-md bg-cream shadow-2xl transition-transform duration-300 flex flex-col ${
          isCartOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        role="dialog"
        aria-label="Shopping cart"
      >
        <div className="flex items-center justify-between px-6 h-20 border-b hairline">
          <h2 className="font-display text-xl text-espresso-700">Your Bag ({totalItems})</h2>
          <button
            onClick={closeCart}
            aria-label="Close cart"
            className="h-9 w-9 inline-flex items-center justify-center rounded-full hover:bg-sand-100"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-3 text-ink/60">
              <p className="font-display text-lg text-espresso-700">Your bag is empty</p>
              <p className="text-sm max-w-[220px]">
                Browse our new arrivals and Winter collection to find something you love.
              </p>
              <Link
                href="/products"
                onClick={closeCart}
                className="mt-2 btn-primary px-5 py-2.5 text-sm"
              >
                Start Shopping
              </Link>
            </div>
          ) : (
            <ul className="space-y-6">
              {items.map((item, index) => (
                <li key={`${item.productId}-${item.size}-${item.color}`} className="flex gap-4">
                  <div
                    className="h-20 w-16 shrink-0 rounded-md"
                    style={{ background: 'linear-gradient(155deg, #e9dcc7, #c69c87)' }}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={`/products/${item.slug}`}
                        onClick={closeCart}
                        className="text-sm font-medium text-ink hover:text-espresso-700 line-clamp-2"
                      >
                        {item.name}
                      </Link>
                      <button
                        onClick={() => removeItem(index)}
                        aria-label={`Remove ${item.name}`}
                        className="text-ink/40 hover:text-espresso-700 shrink-0"
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                          <path d="M6 6l12 12M18 6L6 18" />
                        </svg>
                      </button>
                    </div>
                    <p className="text-xs text-ink/50 mt-1">
                      Size {item.size} · {item.color}
                    </p>
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center border hairline rounded-full">
                        <button
                          className="h-7 w-7 text-sm"
                          onClick={() => updateQuantity(index, item.quantity - 1)}
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>
                        <span className="text-sm w-6 text-center">{item.quantity}</span>
                        <button
                          className="h-7 w-7 text-sm"
                          onClick={() => updateQuantity(index, item.quantity + 1)}
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>
                      <span className="text-sm font-medium text-espresso-700">
                        Rs. {(item.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t hairline px-6 py-6 space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-ink/60">Subtotal</span>
              <span className="font-display text-lg text-espresso-700">
                Rs. {totalPrice.toLocaleString()}
              </span>
            </div>
            <p className="text-xs text-ink/50">
              Shipping and delivery time will be confirmed with you on WhatsApp.
            </p>
            <button onClick={handleCheckout} className="w-full btn-primary py-3.5 text-sm flex items-center justify-center gap-2">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.6 6.3A8.4 8.4 0 0 0 12 4a8.5 8.5 0 0 0-7.4 12.8L4 21l4.3-.6A8.5 8.5 0 0 0 12 20.5 8.5 8.5 0 0 0 17.6 6.3Zm-5.6 13a7 7 0 0 1-3.6-1l-.3-.2-2.7.4.5-2.6-.2-.3A7 7 0 1 1 12 19.3Zm3.9-5.3c-.2-.1-1.3-.6-1.5-.7-.2-.1-.3-.1-.5.1-.1.2-.5.7-.6.8-.1.1-.2.1-.4 0-.2-.1-.9-.3-1.7-1a6.5 6.5 0 0 1-1.2-1.5c-.1-.2 0-.3.1-.4l.3-.4.2-.3c.1-.1 0-.3 0-.4l-.7-1.6c-.2-.4-.4-.3-.5-.3h-.4a.9.9 0 0 0-.6.3c-.2.2-.8.8-.8 1.9s.8 2.2.9 2.4c.1.2 1.6 2.5 3.9 3.4.5.2 1 .4 1.3.5.5.1 1 .1 1.3.1.4-.1 1.3-.5 1.5-1.1.2-.5.2-1 .1-1.1-.1-.1-.2-.1-.4-.2Z" />
              </svg>
              Checkout on WhatsApp
            </button>
            <Link
              href="/cart"
              onClick={closeCart}
              className="w-full inline-flex justify-center btn-outline py-3 text-sm"
            >
              View Full Cart
            </Link>
          </div>
        )}
      </aside>
    </>
  )
}
