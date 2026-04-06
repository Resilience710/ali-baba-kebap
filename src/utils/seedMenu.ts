import { collection, addDoc, getDocs } from 'firebase/firestore'
import { db } from '../lib/firebase'
import { menuItems } from '../data/menuData'

export async function seedMenuToFirestore(): Promise<void> {
  const snap = await getDocs(collection(db, 'menu'))
  if (!snap.empty) {
    console.log('Menu collection already has data, skipping seed.')
    return
  }
  for (let i = 0; i < menuItems.length; i++) {
    const { id: _id, ...rest } = menuItems[i]
    await addDoc(collection(db, 'menu'), { ...rest, order: i, isActive: true })
  }
  console.log(`Seeded ${menuItems.length} menu items to Firestore.`)
}

// Usage from browser DevTools console:
// import('/src/utils/seedMenu.ts').then(m => m.seedMenuToFirestore())
