import { useEffect, useState } from 'react'
import { onSnapshot, query, collection, orderBy } from 'firebase/firestore'
import { db } from '../lib/firebase'
import { menuItems as staticItems } from '../data/menuData'
import type { MenuItemDoc } from '../services/menuService'

export function useMenuItems() {
  const [items, setItems] = useState<MenuItemDoc[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    try {
      const q = query(collection(db, 'menu'), orderBy('order', 'asc'))
      const unsubscribe = onSnapshot(
        q,
        snap => {
          const docs = snap.docs
            .map(d => ({ id: d.id, ...d.data() } as MenuItemDoc))
            .filter(item => item.isActive !== false)

          if (docs.length === 0) {
            // Fallback to static data when Firestore is empty
            const fallback: MenuItemDoc[] = staticItems.map((item, idx) => ({
              ...item,
              id: String(item.id),
              order: idx,
              isActive: true,
            }))
            setItems(fallback)
          } else {
            setItems(docs)
          }
          setLoading(false)
        },
        () => {
          // On error fall back to static
          const fallback: MenuItemDoc[] = staticItems.map((item, idx) => ({
            ...item,
            id: String(item.id),
            order: idx,
            isActive: true,
          }))
          setItems(fallback)
          setLoading(false)
        },
      )
      return unsubscribe
    } catch (e) {
      console.warn('Firestore menu items query failed, falling back to static items.', e)
      const fallback: MenuItemDoc[] = staticItems.map((item, idx) => ({
        ...item,
        id: String(item.id),
        order: idx,
        isActive: true,
      }))
      setItems(fallback)
      setLoading(false)
    }
  }, [])

  return { items, loading }
}
