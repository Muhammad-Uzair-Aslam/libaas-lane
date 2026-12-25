# Libaas Lane — Fashion Store

A professional Next.js 14 + Tailwind CSS website for a women's stitched-clothing store — with
WhatsApp checkout, no login/signup, and optional Sanity CMS + Firebase integration.

## What's included

- **Home page** — auto-rotating hero slider, shop-by-category tiles, a New Arrivals product
  carousel, Summer Collection banner, customer favourites, and a trust/USP strip.
- **All Products page** (`/products`) — filter by category, size, tags, price, live search, and
  sorting. Works with `?category=new-arrivals` / `?category=summer-collection` links from the navbar.
- **Product detail page** (`/products/[slug]`) — gallery, colour and size selection, quantity,
  "Add to Bag" and "Buy Now", stock status, full product details, and a "You May Also Like"
  related-products section (matched by category and tags).
- **Cart** — a slide-over drawer plus a full `/cart` page. Cart is saved in the browser
  (localStorage) so it survives a refresh.
- **Checkout on WhatsApp** — "Checkout on WhatsApp" builds a message listing every item, size,
  colour, quantity and the total, then opens WhatsApp with it pre-filled.
- **Contact Us page** (`/contact`) — store address, phone, email, socials, and a message form that
  also sends via WhatsApp.
- **No login/signup** — as requested, there is no account system anywhere.
- **Your logo** — used as the navbar logo, footer logo, browser tab icon (favicon), and homepage hero.
- **Optional Sanity CMS** — manage products from a visual dashboard instead of editing code.
- **Optional Firebase** — every order and contact message is quietly saved to a database, in
  addition to being sent to WhatsApp, so you have a permanent record.

Both integrations are **fully optional**. Out of the box, with zero setup, the site runs on a
built-in list of 12 demo products and WhatsApp is the only order record — exactly like the first
version delivered to you. You can turn on one, both, or neither.

## 1. Before you launch: set your WhatsApp number

Open `lib/config.ts` and replace the placeholder number:

```ts
export const WHATSAPP_NUMBER = '923001234567'
```

Use the full international format with the country code, no `+`, no spaces, no leading `0`.
Example for a Pakistani number `0300 1234567` → `923001234567`.

While you're there, also update `CONTACT` (address, phone, email, hours, Instagram, Facebook) —
these appear on the Contact page and in the footer.

## 2. Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## 3. Build for production / deploy

```bash
npm run build
npm run start
```

This is a standard Next.js app, so it deploys directly to Vercel, Netlify, or any Node.js hosting.
For Vercel: push this folder to a GitHub repo, import it at vercel.com, and add the same
environment variables from `.env.local` (see below) in the Vercel project settings.

---

## Connect Sanity CMS (manage products without touching code)

This lets you (or anyone on your team) add products, upload photos, update prices, and mark
items "Out of Stock" — all from a clean dashboard, no code required.

### Step 1 — Create your Studio (one-time, ~2 minutes)

Sanity's dashboard ("Studio") runs as its own small project, separate from this website. In a
folder outside this project:

```bash
npm create sanity@latest -- --template clean --create-project "Libaas Lane" --dataset production
```

Follow the prompts (log in / sign up free at sanity.io when asked). When it finishes, it prints
your **Project ID** — copy it.

### Step 2 — Add the product schema

Open the new Studio project it created, find the `schemaTypes` folder, and copy in the file from
this project at:

```
sanity-studio-schema/product.js
```

Register it in that project's `schemaTypes/index.ts` (the Studio's own setup script usually shows
you where). Then run the Studio:

```bash
npm run dev
```

Open the URL it gives you (usually http://localhost:3333) and start adding products — name,
photos, price, category, tags, sizes, colours, fabric, description, stock, etc.

### Step 3 — Connect this website to it

In **this** project (Libaas Lane website), copy `.env.local.example` to `.env.local` and fill in:

```
NEXT_PUBLIC_SANITY_PROJECT_ID=your-project-id
NEXT_PUBLIC_SANITY_DATASET=production
```

Restart `npm run dev`. The site now pulls products live from your Sanity dataset — every page
(home, listing, filters, product detail, related items) switches over automatically. If Sanity is
ever unreachable or empty, the site quietly falls back to the built-in demo products instead of
breaking.

> Don't want to manage a separate Studio project? Skip this whole section — the site works fine
> without it, editing `lib/products.ts` directly instead.

---

## Connect Firebase (keep a record of every order and message)

Right now, an order only exists as a WhatsApp message. Connecting Firebase additionally saves a
copy of every order and every contact-form message to a database you can view anytime — useful if
a WhatsApp chat gets lost or you want to track sales.

### Step 1 — Create a Firebase project

1. Go to https://console.firebase.google.com → **Add project** → give it a name → create.
2. Inside the project, click the **Web (</>) icon** to register a web app.
3. Firebase shows you a `firebaseConfig` object with your keys.

### Step 2 — Enable Firestore

In the Firebase Console sidebar: **Build → Firestore Database → Create database** → start in
**production mode** → pick a location close to your customers.

Then, in the **Rules** tab, paste the contents of `firestore.rules` (included in this project) and
publish. This lets customers submit orders/messages but never read anyone else's data.

### Step 3 — Add the keys to this project

Copy `.env.local.example` to `.env.local` (if you haven't already) and fill in the Firebase
section using the values from Step 1:

```
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...
```

Restart the dev server. From now on, every checkout and every contact message is saved to two
Firestore collections — `orders` and `messages` — visible in the Firebase Console under
**Firestore Database → Data**. WhatsApp checkout keeps working exactly the same either way; saving
to Firestore never blocks or delays it.

---

## Editing products (without Sanity)

If you're not using Sanity, all product data lives in one file: `lib/products.ts` (the
`FALLBACK_PRODUCTS` array). Duplicate an existing entry and change the fields to add a new
product — it will automatically appear in listings, filters, and get its own detail page at
`/products/your-slug`.

## Tech stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- Self-hosted fonts (Fraunces for headings, Jost for body) — no external font requests
- Product data: Sanity CMS (optional) with a built-in static fallback
- Order/message logging: Firebase Firestore (optional, best-effort, never blocks checkout)
- No authentication anywhere — matches the "no login/signup" requirement
