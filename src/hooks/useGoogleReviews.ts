import { useState, useEffect } from 'react'
import { reviewsEn, reviewsTr } from '../data/reviewsData'

export interface GoogleReview {
  id: string
  authorName: string
  rating: number
  text: string
  photoUrl: string
  relativeTime: string
}

type Status = 'idle' | 'loading' | 'success' | 'error'

export function useGoogleReviews(_apiKey: string, _placeId: string, language: string) {
  const [reviews, setReviews] = useState<GoogleReview[]>([])
  const [status, setStatus] = useState<Status>('idle')

  useEffect(() => {
    setStatus('loading')

    // English mode → real reviews from foreign (non-Turkish) guests
    // Turkish mode → real reviews from Turkish guests
    const source = language === 'en' ? reviewsEn : reviewsTr

    const mapped = source.map((r, i) => ({
      id: String(i),
      authorName: r.name,
      rating: r.rating,
      text: r.text,
      photoUrl: r.photoUrl,
      relativeTime: r.date,
    }))

    setReviews(mapped)
    setStatus('success')
  }, [language])

  return { reviews, status }
}
