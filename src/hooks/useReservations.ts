import { useEffect, useState } from 'react'
import { onSnapshot } from 'firebase/firestore'
import { reservationsQuery, type ReservationDoc } from '../services/reservationService'

export function useReservations() {
  const [reservations, setReservations] = useState<ReservationDoc[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = onSnapshot(
      reservationsQuery(),
      snap => {
        const docs = snap.docs.map(d => {
          const data = d.data()
          return {
            id: d.id,
            name: data.name,
            phone: data.phone,
            date: data.date,
            time: data.time,
            guests: data.guests,
            specialRequests: data.specialRequests,
            status: data.status,
            emailSent: data.emailSent,
            createdAt: data.createdAt?.toDate() ?? null,
          } as ReservationDoc
        })
        setReservations(docs)
        setLoading(false)
      },
      () => {
        setReservations([])
        setLoading(false)
      },
    )
    return unsubscribe
  }, [])

  return { reservations, loading }
}
