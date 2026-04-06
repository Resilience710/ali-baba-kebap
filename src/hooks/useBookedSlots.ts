import { useEffect, useState } from 'react'
import { getSlotCounts } from '../services/reservationService'

export function useBookedSlots(date: string) {
  const [slotCounts, setSlotCounts] = useState<Record<string, number>>({})
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!date) {
      setSlotCounts({})
      return
    }
    setLoading(true)
    getSlotCounts(date)
      .then(counts => setSlotCounts(counts))
      .catch(() => setSlotCounts({}))
      .finally(() => setLoading(false))
  }, [date])

  return { slotCounts, loading }
}
