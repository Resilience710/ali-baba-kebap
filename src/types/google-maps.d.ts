// Minimal Google Maps Places API type declarations
// Full types: npm install @types/google.maps

declare namespace google {
  namespace maps {
    namespace places {
      class PlacesService {
        constructor(attrContainer: Element)
        getDetails(
          request: PlaceDetailsRequest,
          callback: (result: PlaceResult | null, status: PlacesServiceStatus) => void
        ): void
      }

      interface PlaceDetailsRequest {
        placeId: string
        fields: string[]
      }

      interface PlaceResult {
        name?: string
        rating?: number
        reviews?: PlaceReview[]
      }

      interface PlaceReview {
        author_name: string
        rating: number
        text: string
        profile_photo_url: string
        relative_time_description: string
        time: number
      }

      enum PlacesServiceStatus {
        OK = 'OK',
        ZERO_RESULTS = 'ZERO_RESULTS',
        NOT_FOUND = 'NOT_FOUND',
        INVALID_REQUEST = 'INVALID_REQUEST',
        OVER_QUERY_LIMIT = 'OVER_QUERY_LIMIT',
        REQUEST_DENIED = 'REQUEST_DENIED',
        UNKNOWN_ERROR = 'UNKNOWN_ERROR',
      }
    }
  }
}

interface Window {
  google?: typeof google
  __mapsInitialized?: boolean
}
