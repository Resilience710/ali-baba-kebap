export function buildWhatsAppUrl(phone: string, message: string): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
}

interface ReservationInfo {
  name: string
  date: string
  time: string
  guests: string
  phone: string
}

export function buildCustomerWhatsAppMessage(data: ReservationInfo, lang: 'tr' | 'en'): string {
  if (lang === 'tr') {
    return (
      `Merhaba! Ali Baba Kebapçısı'nda rezervasyon yapmak istiyorum.\n\n` +
      `Ad: ${data.name}\n` +
      `Tarih: ${data.date}\n` +
      `Saat: ${data.time}\n` +
      `Kişi Sayısı: ${data.guests}\n` +
      `Telefon: ${data.phone}\n\n` +
      `Teşekkürler!`
    )
  }
  return (
    `Hello! I'd like to make a reservation at Ali Baba Kebapçısı.\n\n` +
    `Name: ${data.name}\n` +
    `Date: ${data.date}\n` +
    `Time: ${data.time}\n` +
    `Guests: ${data.guests}\n` +
    `Phone: ${data.phone}\n\n` +
    `Thank you!`
  )
}

export function buildApprovalWhatsAppMessage(data: ReservationInfo, lang: 'tr' | 'en'): string {
  if (lang === 'tr') {
    return (
      `Merhaba ${data.name}! 🔥\n\n` +
      `Ali Baba Kebapçısı olarak rezervasyonunuzu onayladık.\n\n` +
      `📅 Tarih: ${data.date}\n` +
      `🕐 Saat: ${data.time}\n` +
      `👥 Kişi: ${data.guests}\n\n` +
      `Sizi ağırlamaktan mutluluk duyacağız. Görüşmek üzere!`
    )
  }
  return (
    `Hello ${data.name}! 🔥\n\n` +
    `We're pleased to confirm your reservation at Ali Baba Kebapçısı.\n\n` +
    `📅 Date: ${data.date}\n` +
    `🕐 Time: ${data.time}\n` +
    `👥 Guests: ${data.guests}\n\n` +
    `We look forward to welcoming you!`
  )
}
