// Update this with the store's real WhatsApp number in international format
// (country code, no +, no spaces, no leading 0). Example for Pakistan: 923001234567
export const WHATSAPP_NUMBER = '923015566104'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://libaas-lane.vercel.app').replace(/\/$/, '')
export const SITE_NAME = 'Libaas Lane'
export const SITE_TAGLINE = 'Fashion Store'

export const CONTACT = {
  address: 'Warburtan, Pakistan',
  phone: '+92 301 5566104',
  email: 'hello@libaaslane.com',
  hours: '24/7',
  instagram: 'https://instagram.com/libaaslane',
  facebook: 'https://facebook.com/libaaslane',
}

export function buildWhatsAppOrderMessage(
  items: { name: string; slug: string; color: string; quantity: number; price: number }[],
  total: number
) {
  const lines = [
    `Hi Libaas Lane! I'd like to place an order:`,
    '',
    ...items.flatMap((item, idx) => [
      `${idx + 1}. ${item.name} — Color: ${item.color}, Qty: ${item.quantity} — Rs. ${(
        item.price * item.quantity
      ).toLocaleString()}`,
      `   ${SITE_URL}/products/${item.slug}`,
    ]),
    '',
    `Total: Rs. ${total.toLocaleString()}`,
    '',
    `Please confirm availability and delivery details. Thank you!`,
  ]
  return lines.join('\n')
}

export function buildWhatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

