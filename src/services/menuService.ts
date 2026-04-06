import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
} from 'firebase/firestore'
import { db } from '../lib/firebase'
import type { DietaryType } from '../data/menuData'

export interface MenuItemDoc {
  id: string
  nameEn: string
  nameTr: string
  descriptionEn: string
  descriptionTr: string
  price: number
  category: 'meze' | 'pide' | 'lahmacun' | 'grill' | 'durum' | 'signature' | 'starter' | 'dessert' | 'drinks'
  isChefSpecial: boolean
  dietary: DietaryType
  imageUrl: string
  order: number
  isActive: boolean
}

export type MenuItemInput = Omit<MenuItemDoc, 'id'>

const COL = 'menu'

export async function getAllMenuItemsOnce(): Promise<MenuItemDoc[]> {
  const q = query(collection(db, COL), orderBy('order', 'asc'))
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as MenuItemDoc))
}

export async function addMenuItem(data: MenuItemInput): Promise<string> {
  const ref = await addDoc(collection(db, COL), data)
  return ref.id
}

export async function updateMenuItem(id: string, data: Partial<MenuItemInput>): Promise<void> {
  await updateDoc(doc(db, COL, id), data as Record<string, unknown>)
}

export async function deleteMenuItem(id: string): Promise<void> {
  await deleteDoc(doc(db, COL, id))
}
