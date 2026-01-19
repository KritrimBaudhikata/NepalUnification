export interface DibyopadeshQuote {
  id: string
  quote: { ne: string; en: string }
  context: { ne: string; en: string }
  landmarkId?: string
  year?: number
}

export const dibyopadeshQuotes: DibyopadeshQuote[] = [
  {
    id: 'unity-strength',
    quote: {
      ne: 'एकतामा शक्ति छ।',
      en: 'Strength lies in unity.'
    },
    context: {
      ne: 'राजा पृथ्वीनारायण शाहको दिव्य उपदेश',
      en: 'Divine counsel of King Prithvi Narayan Shah'
    },
    landmarkId: 'gorkha-durbar'
  },
  {
    id: 'valley-strategy',
    quote: {
      ne: 'उपत्यकालाई घेराउनु र ब्लकड गर्नु आवश्यक छ।',
      en: 'It is necessary to surround and blockade the valley.'
    },
    context: {
      ne: 'काठमाडौं उपत्यकाको विजयको रणनीति',
      en: 'Strategy for conquering Kathmandu Valley'
    },
    landmarkId: 'nuwakot',
    year: 1767
  }
]
