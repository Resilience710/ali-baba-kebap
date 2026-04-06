import {
  collection,
  addDoc,
  updateDoc,
  doc,
  query,
  where,
  getDocs,
  serverTimestamp,
  orderBy,
} from 'firebase/firestore'
import { db } from '../lib/firebase'

export type ReservationStatus = 'pending' | 'approved' | 'rejected'

export interface ReservationData {
  name: string
  phone: string
  date: string
  time: string
  guests: string
  specialRequests: string
}

export interface ReservationDoc extends ReservationData {
  id: string
  status: ReservationStatus
  createdAt: Date | null
  emailSent: boolean
}

const COL = 'reservations'

export async function saveReservation(data: ReservationData): Promise<string> {
  const ref = await addDoc(collection(db, COL), {
    ...data,
    status: 'pending',
    emailSent: false,
    createdAt: serverTimestamp(),
  })
  return ref.id
}

export async function getSlotCounts(date: string): Promise<Record<string, number>> {
  const q = query(
    collection(db, COL),
    where('date', '==', date),
    where('status', '!=', 'rejected'),
  )
  const snap = await getDocs(q)
  const counts: Record<string, number> = {}
  for (const d of snap.docs) {
    const time = d.data().time as string
    counts[time] = (counts[time] ?? 0) + 1
  }
  return counts
}

export async function updateReservationStatus(id: string, status: ReservationStatus): Promise<void> {
  await updateDoc(doc(db, COL, id), { status })
}

export async function markEmailSent(id: string): Promise<void> {
  await updateDoc(doc(db, COL, id), { emailSent: true })
}

export function reservationsQuery() {
  return query(collection(db, COL), orderBy('createdAt', 'desc'))
}
