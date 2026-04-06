// Centralised environment variable access with fallback placeholders.
// Copy .env.example to .env and fill in real values.

export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined ?? '',
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined ?? '',
  digestTemplateId: import.meta.env.VITE_EMAILJS_DIGEST_TEMPLATE_ID as string | undefined ?? '',
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined ?? '',
  get isConfigured() {
    return !!(this.serviceId && this.templateId && this.publicKey)
  },
  get digestConfigured() {
    return !!(this.serviceId && this.digestTemplateId && this.publicKey)
  },
}

export const googleConfig = {
  mapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined ?? '',
  placeId: import.meta.env.VITE_GOOGLE_PLACE_ID as string | undefined ?? '',
  get isConfigured() {
    return !!(this.mapsApiKey && this.placeId)
  },
}

export const ga4Config = {
  measurementId: import.meta.env.VITE_GA4_MEASUREMENT_ID as string | undefined ?? '',
  get isConfigured() {
    return !!(this.measurementId && !this.measurementId.includes('XXXXXXXXXX'))
  },
}

export const whatsappConfig = {
  number: import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined ?? '902122506061',
  get isConfigured() {
    return !!this.number
  },
}
