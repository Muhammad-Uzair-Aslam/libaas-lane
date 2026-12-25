import { initializeApp, getApps, type FirebaseApp } from 'firebase/app'
import { getFirestore, collection, addDoc, serverTimestamp, type Firestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
}

// The site works perfectly well without Firebase configured — orders and
// messages simply aren't recorded anywhere except the WhatsApp chat itself.
// Add your Firebase project's config to .env.local (see README.md → "Connect
// Firebase") to also keep a record of every order and enquiry.
export const firebaseConfigured = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId)

let app: FirebaseApp | null = null
let db: Firestore | null = null

if (firebaseConfigured) {
  app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig)
  db = getFirestore(app)
}

type OrderItem = {
  name: string
  size: string
  color: string
  quantity: number
  price: number
}

/**
 * Best-effort order log. Never throws — if Firebase isn't configured or the
 * write fails for any reason, checkout still proceeds to WhatsApp normally.
 */
export async function logOrderToFirestore(items: OrderItem[], total: number) {
  if (!db) return
  try {
    await addDoc(collection(db, 'orders'), {
      items,
      total,
      status: 'pending',
      createdAt: serverTimestamp(),
    })
  } catch (err) {
    console.warn('Could not save order to Firestore (continuing to WhatsApp anyway):', err)
  }
}

/**
 * Best-effort contact-message log, same fail-open behaviour as orders.
 */
export async function logContactMessageToFirestore(name: string, message: string) {
  if (!db) return
  try {
    await addDoc(collection(db, 'messages'), {
      name,
      message,
      createdAt: serverTimestamp(),
    })
  } catch (err) {
    console.warn('Could not save message to Firestore (continuing to WhatsApp anyway):', err)
  }
}
