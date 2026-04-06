import { createContext, useContext, useState, ReactNode } from 'react'

export type Language = 'en' | 'tr'

interface LanguageContextType {
  language: Language
  toggleLanguage: () => void
  t: (key: string) => string
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // ── Navigation ─────────────────────────────────────────────────────────
    'nav.home': 'Home',
    'nav.menu': 'Menu',
    'nav.story': 'Our Story',
    'nav.gallery': 'Gallery',
    'nav.contact': 'Contact',
    'nav.book': 'Reserve a Table',

    // ── Hero ───────────────────────────────────────────────────────────────
    'hero.badge': 'Karaköy, Istanbul',
    'hero.title': 'Fire.\nTradition.\nKaraköy.',
    'hero.headline.line1': 'Authentic Kebab',
    'hero.headline.accent': 'Flavour,',
    'hero.headline.line2': 'Straight from the Fire',
    'hero.subtitle': 'Authentic kebabs, hand-rolled lahmacun and the warmth of Turkish hospitality — in the heart of Karaköy, Istanbul.',
    'hero.cta.order': 'Order Now',
    'hero.cta.book': 'Reserve a Table',
    'hero.cta.menu': 'View Menu',
    'hero.cta.visit': 'Visit Us',
    'hero.stat.years': 'Years of Experience',
    'hero.stat.rating': 'Google Rating',
    'hero.stat.reviews': 'Happy Customers',

    // ── Menu Preview ────────────────────────────────────────────────────
    'menuPreview.badge': 'From the Fire',
    'menuPreview.title': 'Our Signature\nDishes',
    'menuPreview.cta': 'View Full Menu',
    'menuPreview.note': '104 dishes · Mezes · Pides · Lahmacun · Grills · Wraps · Specials · Desserts · Drinks',
    'menuPreview.order': 'Order',
    'menuPreview.details': 'View Details',
    'menu.cat.grill': 'Grill',
    'menu.cat.meze': 'Meze',
    'menu.cat.pide': 'Pide',
    'menu.cat.lahmacun': 'Lahmacun',
    'menu.cat.durum': 'Wrap',
    'menu.cat.starter': 'Starter',
    'menu.cat.signature': 'Signature',
    'menu.cat.dessert': 'Dessert',
    'menu.cat.drinks': 'Drink',

    // ── CTA Section ─────────────────────────────────────────────────────
    'cta.badge': 'Come Dine With Us',
    'cta.title.line1': 'Experience the Flame,',
    'cta.title.line2': 'Taste the Tradition',
    'cta.title': 'Ready to\nExperience?',
    'cta.subtitle': 'Visit us in Karaköy for a memorable dining experience.',
    'cta.cta.order': 'Order Now',
    'cta.cta.menu': 'View Menu',
    'cta.cta.reserve': 'Reserve a Table',
    'cta.action.whatsapp': 'WhatsApp',
    'cta.action.whatsapp.sub': 'Chat with us instantly',
    'cta.action.instagram': 'Instagram',
    'cta.action.instagram.sub': 'Follow our story',
    'cta.action.directions': 'Get Directions',
    'cta.action.directions.sub': 'Navigate to Karaköy',

    // ── Why Ali Baba ───────────────────────────────────────────────────────
    'why.badge': 'Why Ali Baba',
    'why.title': 'Quality You Can\nTaste Every Time',
    'why.subtitle': 'Three reasons why thousands of guests choose Ali Baba Kebap, day after day.',
    'why.f1.title': 'Daily Fresh Ingredients',
    'why.f1.desc': 'Every dish is prepared with carefully sourced, fresh ingredients. No shortcuts, no compromise.',
    'why.f2.title': 'Master Grill Craftsmanship',
    'why.f2.desc': 'Years of flame mastery. Our ocakbaşı tradition ensures every kebab is perfectly charred, every single time.',
    'why.f3.title': 'Warm Hospitality',
    'why.f3.desc': 'Every guest is family. From the first çay to the last bite, we create an experience that keeps you coming back.',
    'why.stat.years': 'Years of Experience',
    'why.stat.rating': 'Google Rating',
    'why.stat.reviews': 'Google Reviews',
    'why.stat.menu': 'Menu Items',

    // ── About ──────────────────────────────────────────────────────────────
    'about.badge': 'Our Story',
    'about.title': 'Born from Fire,\nRooted in Istanbul',
    'about.p1': 'In the heart of Karaköy, where the old city meets a new wave of creativity, Ali Baba Kebapçısı has built its name around one thing: honest, flame-grilled food served with genuine warmth. This corner of Beyoğlu has become a crossroads for locals, artists, and travellers alike.',
    'about.p2': 'Every kebap is cut and prepared fresh to order over an open coal fire. Adana kebap, kuzu kebap, hand-rolled lahmacun — the fire never goes cold here.',
    'about.since': 'Karaköy',
    'about.location': 'Karaköy, Istanbul',
    'about.stat1': '15+ Years',
    'about.stat1sub': 'of Experience',
    'about.stat2': 'Karaköy',
    'about.stat2sub': 'Istanbul',

    // ── Gallery (home) ─────────────────────────────────────────────────────
    'gallery.badge': 'Visual Feast',
    'gallery.title': 'A Glimpse Inside\nthe Flame',

    // ── Videos ────────────────────────────────────────────────────────────
    'videos.badge': 'The Experience',
    'videos.title': 'Feel the Ocakbaşı',

    // ── Map ───────────────────────────────────────────────────────────────
    'map.badge': 'Find Us',
    'map.title': 'In the Heart\nof Karaköy',
    'map.address': 'Kılıç Ali Paşa Mescidi Sk. No:8, Karaköy, Beyoğlu, Istanbul',
    'map.hours': 'Every day: 09:00 – 02:00',
    'map.phone': '+90 212 250 60 61',
    'map.directions': 'Get Directions',
    'map.address.label': 'Address',
    'map.hours.label': 'Hours',
    'map.phone.label': 'Reservations',

    // ── Reviews (home slider) ──────────────────────────────────────────────
    'reviews.badge': 'Guest Voices',
    'reviews.title': 'What Our\nGuests Say',

    // ── Google Reviews section ─────────────────────────────────────────────
    'google.reviews.badge': 'Google Reviews',
    'google.reviews.title': 'Real Customers,\nReal Experiences.',
    'google.reviews.powered': 'Reviews powered by Google',
    'google.reviews.rating': '4.7',
    'google.reviews.count': '1,800+ reviews',
    'google.reviews.cta': 'View All on Google →',
    'google.reviews.verified': 'Verified reviews via Google',

    // ── Footer ────────────────────────────────────────────────────────────
    'footer.tagline': 'Authentic Turkish Grill in Karaköy',
    'footer.hours': 'Open Daily: 09:00 – 02:00',
    'footer.rights': '© 2026 Ali Baba Kebapçısı. All rights reserved.',
    'footer.links': 'Quick Links',
    'footer.contact': 'Contact',

    // ── Menu page ─────────────────────────────────────────────────────────
    'menu.title': 'Our Menu',
    'menu.subtitle': 'Crafted with Fire & Tradition',
    'menu.filter.all': 'All',
    'menu.filter.meze': 'Mezes & Salads',
    'menu.filter.starter': 'Soups & Starters',
    'menu.filter.pide': 'Stone Oven Pides',
    'menu.filter.lahmacun': 'Lahmacun',
    'menu.filter.grill': 'From the Grill',
    'menu.filter.durum': 'Wraps',
    'menu.filter.signature': 'Ali Baba Specials',
    'menu.filter.dessert': 'Desserts',
    'menu.filter.drinks': 'Drinks',
    'menu.badge.special': "Chef's Special",
    'menu.badge.spicy': 'Spicy',
    'menu.badge.vegetarian': 'Vegetarian',
    'menu.badge.meat': 'Signature Meat',
    'menu.empty': 'No items in this category.',

    // ── Story page ────────────────────────────────────────────────────────
    'story.badge': 'Heritage & Craft',
    'story.hero.title': 'Our Story',
    'story.s1.badge': 'Our Heritage',
    'story.s1.title': 'The Hearth of Istanbul',
    'story.s1.p1': 'In the heart of Karaköy, where the old city meets a new wave of creativity, Ali Baba Kebapçısı has built its name around one thing: honest, flame-grilled food served with genuine warmth. This corner of Beyoğlu has become a crossroads for locals, artists, and travellers from all over the world.',
    'story.s1.p2': 'We keep it simple. Fresh ingredients, an open coal fire, and the craft that comes from doing one thing well, every single day. Every kebap is cut and prepared fresh to order — no shortcuts, ever.',
    'story.s1.quote': 'The fire must never be rushed. It has its own wisdom, and the meat knows when it is ready.',
    'story.s1.quote.author': '— Ali Baba Kebapçısı, Karaköy',
    'story.s1.p3': 'The ocakbaşı is the heart of the kitchen. Coal-fired, unhurried, and consistent — it is what sets Ali Baba apart in a neighbourhood that keeps reinventing itself.',
    'story.s2.badge': 'Karaköy & Beyond',
    'story.s2.title': 'Tradition Meets\nthe Bosphorus',
    'story.s2.p1': 'Karaköy has transformed around Ali Baba, but the restaurant has remained its anchor. As galleries, design studios, and specialty coffee shops moved into the neighbourhood, Ali Baba quietly continued what it has always done: charring meat over fire, hand-rolling lahmacun, and pouring çay for everyone who walked in.',
    'story.s2.p2': 'The menu spans Istanbul\'s best-loved Turkish classics — Adana kebap, Urfa kebap, lahmacun, katmer — prepared with care and served in a room that feels genuinely local. "Türk Mutfağının En Lezzetli Hali" is not just a tagline. It is a daily promise.',
    'story.stat.menu': 'Menu Items',
    'story.stat.rating': 'Google Rating',
    'story.stat.reviews': 'Google Reviews',
    'story.stat.years': 'Years of Experience',
    'story.cta.title': 'Come. Eat. Be Welcome.',
    'story.cta.body': 'Every table at Ali Baba is a seat at the fire. We\'d love to welcome you.',
    'story.cta.book': 'Reserve a Table',
    'story.cta.menu': 'Explore Our Menu',

    // ── Gallery page ──────────────────────────────────────────────────────
    'gallery.page.badge': 'Our World',
    'gallery.page.title': 'Through the Lens',
    'gallery.page.cat.all': 'All',
    'gallery.page.cat.grill': 'The Grill',
    'gallery.page.cat.meze': 'Our Mezes',
    'gallery.page.cat.atmosphere': 'The Atmosphere',

    // ── Contact page ──────────────────────────────────────────────────────
    'contact.status.open': 'Open now',
    'contact.phone.note': 'Open every day 09:00 – 02:00',
    'contact.social.badge': 'Follow Us',
    'contact.social.title': 'Find Us Online',

    // ── Reservations page ─────────────────────────────────────────────────
    'reservations.badge': 'Secure Your Seat',
    'reservations.title': 'Reserve a Table',
    'reservations.subtitle': 'Book your place at the fire. We\'ll confirm within 30 minutes by phone.',
    'reservations.sidebar.title': 'Visit Us',
    'reservations.perk1': 'Complimentary house bread and spreads on arrival',
    'reservations.perk1.tr': 'Complimentary house bread and spreads on arrival',
    'reservations.perk2': 'All kebaps cut and prepared fresh to order',
    'reservations.perk2.tr': 'All kebaps cut and prepared fresh to order',
    'reservations.perk3': 'Vegetarian and dietary options available — just ask',
    'reservations.perk3.tr': 'Vegetarian and dietary options available — just ask',
    'reservations.perk4': '5-minute walk from Karaköy ferry terminal',
    'reservations.perk4.tr': '5-minute walk from Karaköy ferry terminal',
    'reservations.form.title': 'Reservation Details',
    'reservations.form.name': 'Full Name',
    'reservations.form.phone': 'Phone Number',
    'reservations.form.date': 'Date',
    'reservations.form.time': 'Preferred Time',
    'reservations.form.time.placeholder': 'Select a time',
    'reservations.form.guests': 'Number of Guests',
    'reservations.form.guests.unit': 'guest(s)',
    'reservations.form.special': 'Special Requests',
    'reservations.form.special.placeholder': 'Allergies, celebrations, high chairs, window seat preference…',
    'reservations.form.submit': 'Confirm Reservation',
    'reservations.form.submitting': 'Sending…',
    'reservations.form.note': 'We will call you to confirm within 30 minutes during opening hours.',
    'reservations.error': 'Failed to send. Please call us directly at +90 212 250 60 61.',
    'reservations.success.title': 'Request Received!',
    'reservations.success.body': 'Thank you! We\'ll call you within 30 minutes to confirm your reservation. We look forward to welcoming you.',
    'reservations.success.close': 'Done',
    'reservations.walkin': 'Walk-ins are always welcome, subject to availability. For large groups (8+), please call us directly.',
    'reservations.privacy': 'Your details are only used to confirm your reservation.',
    'reservations.privacy.link': 'Contact us',
    'reservations.slots.loading': 'Checking availability…',
    'reservations.slot.unavailable': 'Unavailable',
    'reservations.whatsapp.cta': 'Also Send via WhatsApp',
  },

  tr: {
    // ── Navigation ─────────────────────────────────────────────────────────
    'nav.home': 'Ana Sayfa',
    'nav.menu': 'Menü',
    'nav.story': 'Hikayemiz',
    'nav.gallery': 'Galeri',
    'nav.contact': 'İletişim',
    'nav.book': 'Rezervasyon Yap',

    // ── Hero ───────────────────────────────────────────────────────────────
    'hero.badge': 'Karaköy, İstanbul',
    'hero.title': 'Ateş.\nGelenek.\nKaraköy.',
    'hero.headline.line1': 'Gerçek Kebap',
    'hero.headline.accent': 'Lezzeti,',
    'hero.headline.line2': 'Ateşten Sofranıza',
    'hero.subtitle': 'Otantik kebaplar, el yapımı lahmacunlar ve Türk misafirperverliğinin sıcaklığı — Karaköy\'ün kalbinde sizi bekliyor.',
    'hero.cta.order': 'Sipariş Ver',
    'hero.cta.book': 'Rezervasyon Yap',
    'hero.cta.menu': 'Menüyü İncele',
    'hero.cta.visit': 'Bizi Ziyaret Edin',
    'hero.stat.years': 'Yıllık Deneyim',
    'hero.stat.rating': 'Google Puanı',
    'hero.stat.reviews': 'Mutlu Müşteri',

    // ── Menü Önizleme ───────────────────────────────────────────────────
    'menuPreview.badge': 'Ateşten',
    'menuPreview.title': 'İmza\nLezzetlerimiz',
    'menuPreview.cta': 'Tüm Menüyü Gör',
    'menuPreview.note': '104 çeşit · Meze · Pide · Lahmacun · Kebap · Dürüm · Özel · Tatlı · İçecek',
    'menuPreview.order': 'Sipariş Ver',
    'menuPreview.details': 'Detaylar',
    'menu.cat.grill': 'Izgara',
    'menu.cat.meze': 'Meze',
    'menu.cat.pide': 'Pide',
    'menu.cat.lahmacun': 'Lahmacun',
    'menu.cat.durum': 'Dürüm',
    'menu.cat.starter': 'Ara Sıcak',
    'menu.cat.signature': 'Özel',
    'menu.cat.dessert': 'Tatlı',
    'menu.cat.drinks': 'İçecek',

    // ── CTA Bölümü ──────────────────────────────────────────────────────
    'cta.badge': 'Bizi Ziyaret Edin',
    'cta.title.line1': 'Ateşi Hissedin,',
    'cta.title.line2': 'Geleneği Tadın',
    'cta.title': 'Deneyime\nHazır mısınız?',
    'cta.subtitle': 'Eşsiz bir yemek deneyimi için bizi Karaköy\'de ziyaret edin.',
    'cta.cta.order': 'Sipariş Ver',
    'cta.cta.menu': 'Menüyü İncele',
    'cta.cta.reserve': 'Rezervasyon Yap',
    'cta.action.whatsapp': 'WhatsApp',
    'cta.action.whatsapp.sub': 'Anında mesaj gönderin',
    'cta.action.instagram': 'Instagram',
    'cta.action.instagram.sub': 'Hikayemizi takip edin',
    'cta.action.directions': 'Yol Tarifi Al',
    'cta.action.directions.sub': 'Karaköy\'e yol tarifi alın',

    // ── Why Ali Baba ───────────────────────────────────────────────────────
    'why.badge': 'Neden Ali Baba',
    'why.title': 'Her Lokmada\nHissedilen Kalite',
    'why.subtitle': 'Binlerce misafirin her gün Ali Baba Kebap\'ı tercih etmesinin üç temel nedeni.',
    'why.f1.title': 'Günlük Taze Malzeme',
    'why.f1.desc': 'Her yemek, özenle seçilmiş taze malzemelerle hazırlanır. Kestirme yok, taviz yok.',
    'why.f2.title': 'Usta Izgara Lezzeti',
    'why.f2.desc': 'Yıllara dayanan alev ustalığı. Ocakbaşı geleneğimiz, her kebabın mükemmel köz lezzetinde pişmesini garanti eder.',
    'why.f3.title': 'Sıcak Misafirperverlik',
    'why.f3.desc': 'Her misafirimiz ailemizdir. İlk çaydan son lokmaya kadar sizi tekrar tekrar getiren bir deneyim sunuyoruz.',
    'why.stat.years': 'Yıllık Deneyim',
    'why.stat.rating': 'Google Puanı',
    'why.stat.reviews': 'Google Yorum',
    'why.stat.menu': 'Menü Çeşidi',

    // ── About ──────────────────────────────────────────────────────────────
    'about.badge': 'Hikayemiz',
    'about.title': 'Ateşten Doğdu,\nİstanbul\'a Köklendi',
    'about.p1': 'Eskinin yeniyle buluştuğu Karaköy\'ün kalbinde, Ali Baba Kebapçısı adını tek bir şey üzerine inşa etti: ateşte pişirilmiş dürüst yemekler ve gerçek sıcaklık. Beyoğlu\'nun bu köşesi, yerliler, sanatçılar ve dünyadan gezginler için bir buluşma noktasına dönüşmüştür.',
    'about.p2': 'Her kebap siparişe göre taze kesilip açık kömür ateşinde hazırlanır. Adana kebap, kuzu kebap, el açması lahmacun — burada ateş hiç sönmez.',
    'about.since': 'Karaköy',
    'about.location': 'Karaköy, İstanbul',
    'about.stat1': '15+ Yıl',
    'about.stat1sub': 'Deneyim',
    'about.stat2': 'Karaköy',
    'about.stat2sub': 'İstanbul',

    // ── Gallery (home) ─────────────────────────────────────────────────────
    'gallery.badge': 'Görsel Şölen',
    'gallery.title': 'Alevin İçinden\nBir Bakış',

    // ── Videos ────────────────────────────────────────────────────────────
    'videos.badge': 'Deneyim',
    'videos.title': 'Ocakbaşını Hisset',

    // ── Map ───────────────────────────────────────────────────────────────
    'map.badge': 'Bizi Bulun',
    'map.title': 'Karaköy\'ün\nKalbinde',
    'map.address': 'Kılıç Ali Paşa Mescidi Sk. No:8, Karaköy, Beyoğlu, İstanbul',
    'map.hours': 'Her gün: 09:00 – 02:00',
    'map.phone': '+90 212 250 60 61',
    'map.directions': 'Yol Tarifi Al',
    'map.address.label': 'Adres',
    'map.hours.label': 'Çalışma Saatleri',
    'map.phone.label': 'Rezervasyon',

    // ── Reviews (home slider) ──────────────────────────────────────────────
    'reviews.badge': 'Misafir Sesleri',
    'reviews.title': 'Misafirlerimiz\nNe Diyor',

    // ── Google Reviews section ─────────────────────────────────────────────
    'google.reviews.badge': 'GOOGLE YORUMLARI',
    'google.reviews.title': 'Gerçek Müşteriler,\nGerçek Deneyimler.',
    'google.reviews.powered': 'Google tarafından desteklenen yorumlar',
    'google.reviews.rating': '4.7',
    'google.reviews.count': '1.800+ değerlendirme',
    'google.reviews.cta': "Tümünü Google'da Gör →",
    'google.reviews.verified': 'Google üzerinden doğrulanmış yorumlar',

    // ── Footer ────────────────────────────────────────────────────────────
    'footer.tagline': 'Karaköy\'ün Otantik Türk Izgara',
    'footer.hours': 'Her Gün Açık: 09:00 – 02:00',
    'footer.rights': '© 2026 Ali Baba Kebapçısı. Tüm hakları saklıdır.',
    'footer.links': 'Hızlı Bağlantılar',
    'footer.contact': 'İletişim',

    // ── Menu page ─────────────────────────────────────────────────────────
    'menu.title': 'Menümüz',
    'menu.subtitle': 'Ateş ve Gelenekle Hazırlandı',
    'menu.filter.all': 'Tümü',
    'menu.filter.meze': 'Meze & Salatalar',
    'menu.filter.starter': 'Çorba & Ara Sıcaklar',
    'menu.filter.pide': 'Taş Fırın Pideler',
    'menu.filter.lahmacun': 'Lahmacun',
    'menu.filter.grill': 'Kebap Çeşitleri',
    'menu.filter.durum': 'Dürüm Çeşitleri',
    'menu.filter.signature': 'Ali Baba Özel',
    'menu.filter.dessert': 'Tatlılar',
    'menu.filter.drinks': 'İçecekler',
    'menu.badge.special': 'Şef\'in Önerisi',
    'menu.badge.spicy': 'Acılı',
    'menu.badge.vegetarian': 'Vejetaryen',
    'menu.badge.meat': 'Özel Et',
    'menu.empty': 'Bu kategoride ürün bulunmamaktadır.',

    // ── Story page ────────────────────────────────────────────────────────
    'story.badge': 'Miras ve Zanaat',
    'story.hero.title': 'Hikayemiz',
    'story.s1.badge': 'Mirasımız',
    'story.s1.title': 'İstanbul\'un Ocağı',
    'story.s1.p1': 'Eskinin yeniyle buluştuğu Karaköy\'ün kalbinde, Ali Baba Kebapçısı adını tek bir şey üzerine inşa etti: ateşte pişirilmiş dürüst yemekler ve gerçek sıcaklık. Beyoğlu\'nun bu köşesi, yerliler, sanatçılar ve dünyadan gezginler için bir buluşma noktasına dönüşmüştür.',
    'story.s1.p2': 'Basit tutuyoruz. Taze malzeme, açık kömür ateşi ve her gün aynı işi iyi yapmanın verdiği ustalık. Her kebap siparişe göre taze kesilip hazırlanır — hiçbir zaman kestirme yol yok.',
    'story.s1.quote': 'Ateş hiç aceleye getirilmemelidir. Onun kendi bilgeliği var ve et ne zaman hazır olduğunu bilir.',
    'story.s1.quote.author': '— Ali Baba Kebapçısı, Karaköy',
    'story.s1.p3': 'Ocakbaşı mutfağın kalbidir. Kömür ateşinde, aceleye gelmeden ve tutarlı biçimde pişirilen lezzetler — bu, Ali Baba\'yı sürekli yenilenen bu semtte farklı kılan şeydir.',
    'story.s2.badge': 'Karaköy ve Ötesi',
    'story.s2.title': 'Gelenek Boğaz\'la\nBuluşuyor',
    'story.s2.p1': 'Karaköy, Ali Baba\'nın etrafında değişti; ama restoran mahallinin çapası olarak kaldı. Galeriler, tasarım stüdyoları ve özel kahveciler semte taşınırken Ali Baba sessizce her zaman yaptığını yapmaya devam etti: eti ateşte kavurdu, lahmacunu elle açtı ve içeri giren herkese çay koydu.',
    'story.s2.p2': 'Menü, İstanbul\'un en sevilen Türk klasiklerini kapsıyor — Adana kebap, Urfa kebap, lahmacun, katmer — özenle hazırlanıp gerçekten yerel bir mekânda sunuluyor. "Türk Mutfağının En Lezzetli Hali" yalnızca bir slogan değil; her gün verilen bir sözdür.',
    'story.stat.menu': 'Menü Çeşidi',
    'story.stat.rating': 'Google Puanı',
    'story.stat.reviews': 'Google Yorum',
    'story.stat.years': 'Yıllık Deneyim',
    'story.cta.title': 'Gelin. Yiyin. Hoş Geldiniz.',
    'story.cta.body': 'Ali Baba\'daki her masa ateşin başında bir koltuktur. Sizi ağırlamaktan mutluluk duyarız.',
    'story.cta.book': 'Rezervasyon Yap',
    'story.cta.menu': 'Menüyü Keşfet',

    // ── Gallery page ──────────────────────────────────────────────────────
    'gallery.page.badge': 'Dünyamız',
    'gallery.page.title': 'Objektiften',
    'gallery.page.cat.all': 'Tümü',
    'gallery.page.cat.grill': 'Izgara',
    'gallery.page.cat.meze': 'Mezelerimiz',
    'gallery.page.cat.atmosphere': 'Atmosfer',

    // ── Contact page ──────────────────────────────────────────────────────
    'contact.status.open': 'Şu an açık',
    'contact.phone.note': 'Her gün 09:00 – 02:00 açık',
    'contact.social.badge': 'Bizi Takip Edin',
    'contact.social.title': 'Çevrimiçi Bizi Bulun',

    // ── Reservations page ─────────────────────────────────────────────────
    'reservations.badge': 'Yerinizi Ayırtın',
    'reservations.title': 'Rezervasyon Yap',
    'reservations.subtitle': 'Ateşin başındaki yerinizi ayırtın. 30 dakika içinde telefon ile onaylıyoruz.',
    'reservations.sidebar.title': 'Bizi Ziyaret Edin',
    'reservations.perk1': 'Karşılama için ev ekmeği ve mezeler ikram edilir',
    'reservations.perk1.tr': 'Karşılama için ev ekmeği ve mezeler ikram edilir',
    'reservations.perk2': 'Tüm kebaplar siparişe göre taze kesilip hazırlanır',
    'reservations.perk2.tr': 'Tüm kebaplar siparişe göre taze kesilip hazırlanır',
    'reservations.perk3': 'Vejetaryen ve diyet seçenekleri mevcuttur — sormaktan çekinmeyin',
    'reservations.perk3.tr': 'Vejetaryen ve diyet seçenekleri mevcuttur — sormaktan çekinmeyin',
    'reservations.perk4': 'Karaköy iskele terminaline 5 dakika yürüyüş mesafesinde',
    'reservations.perk4.tr': 'Karaköy iskele terminaline 5 dakika yürüyüş mesafesinde',
    'reservations.form.title': 'Rezervasyon Bilgileri',
    'reservations.form.name': 'Ad Soyad',
    'reservations.form.phone': 'Telefon Numarası',
    'reservations.form.date': 'Tarih',
    'reservations.form.time': 'Tercih Edilen Saat',
    'reservations.form.time.placeholder': 'Saat seçin',
    'reservations.form.guests': 'Kişi Sayısı',
    'reservations.form.guests.unit': 'kişi',
    'reservations.form.special': 'Özel İstekler',
    'reservations.form.special.placeholder': 'Alerji, kutlama, mama sandalyesi, pencere kenarı tercihi…',
    'reservations.form.submit': 'Rezervasyonu Onayla',
    'reservations.form.submitting': 'Gönderiliyor…',
    'reservations.form.note': 'Çalışma saatlerimiz içinde 30 dakika içinde onay için arayacağız.',
    'reservations.error': 'Gönderilemedi. Lütfen bizi doğrudan arayın: +90 212 250 60 61.',
    'reservations.success.title': 'Talep Alındı!',
    'reservations.success.body': 'Teşekkürler! Rezervasyonunuzu onaylamak için 30 dakika içinde arayacağız. Sizi ağırlamaktan mutluluk duyacağız.',
    'reservations.success.close': 'Tamam',
    'reservations.walkin': 'Rezervasyonsuz konuklar kapasiteye göre kabul edilir. 8 ve üzeri kişi için lütfen bizi arayın.',
    'reservations.privacy': 'Bilgileriniz yalnızca rezervasyonunuzu onaylamak için kullanılır.',
    'reservations.privacy.link': 'Bize ulaşın',
    'reservations.slots.loading': 'Müsaitlik kontrol ediliyor…',
    'reservations.slot.unavailable': 'Dolu',
    'reservations.whatsapp.cta': 'WhatsApp ile de Gönder',
  },
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('tr')

  const toggleLanguage = () => setLanguage(prev => (prev === 'en' ? 'tr' : 'en'))

  const t = (key: string): string => translations[language][key] ?? key

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
