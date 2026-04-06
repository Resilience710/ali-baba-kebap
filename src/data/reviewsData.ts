export interface Review {
  id: number
  name: string
  date: string
  rating: number
  text: string
  photoUrl: string
}

// Real Google reviews by non-Turkish (foreign) guests — shown in English mode
export const reviewsEn: Review[] = [
  {
    id: 1,
    name: 'Steve Nicholls',
    date: '1 month ago',
    rating: 5,
    text: 'Great atmosphere with professional staff. Sat outside with a lovely fire blanket and the food was amazing.',
    photoUrl: '',
  },
  {
    id: 2,
    name: 'DAVID LEE',
    date: '6 months ago',
    rating: 5,
    text: 'Francisco explained the menu & gave his recommendations...Got the full spread! Kebabs were good, chicken wings were good & all the sides were good. Would like to explore more of the menu.',
    photoUrl: '',
  },
  {
    id: 3,
    name: 'Lori Jones',
    date: '5 months ago',
    rating: 5,
    text: 'We were 6 of us and had the metrelik kebab...A huge selection of different Turkish popular dishes. A good price. Service great. Very local atmosphere. Outside dining on a pedestrian street.',
    photoUrl: '',
  },
]

// Real Google reviews by Turkish guests — shown in Turkish mode
export const reviewsTr: Review[] = [
  {
    id: 4,
    name: 'ecenur gülbay',
    date: '4 ay önce',
    rating: 5,
    text: 'Bu aralar bazı mekanlar görüyorum sadece turistlere ilgi gösterir, seni takmaz. Ama gerçekten burası herkesle aynı derecede ve aynı samimiyetle ilgileniyor.',
    photoUrl: '',
  },
  {
    id: 5,
    name: 'Hatice Demir',
    date: '3 ay önce',
    rating: 5,
    text: 'Yemekleri harika hizmetleri müthiş herkese tavsiye ederim özellikle serdar bey ve ziyareti beyin ilgisi için ayrıca teşekkür ederim.',
    photoUrl: '',
  },
  {
    id: 6,
    name: 'Güliz AYKUT',
    date: 'bir ay önce',
    rating: 4,
    text: 'İftar için geldik öğleye doğru rezervasyon yaptırdık, şaşırtıcı biçimde yer bulundu. Yemekler lezzetliydi, servis güzeldi.',
    photoUrl: '',
  },
]
