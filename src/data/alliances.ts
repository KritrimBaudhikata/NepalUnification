import type { Alliance } from '@/types/alliance'

export const alliances: Alliance[] = [
  {
    id: 'chaubise-alliance',
    name: { ne: 'चौबिसे गठबन्धन', en: 'Chaubise Alliance' },
    type: 'Chaubise',
    memberStateIds: ['lamjung', 'tanahun', 'palpa'],
    startYear: 1740,
    status: 'active'
  },
  {
    id: 'baisi-alliance',
    name: { ne: 'बाइसे गठबन्धन', en: 'Baisi Alliance' },
    type: 'Baise',
    memberStateIds: ['jumla'],
    startYear: 1700,
    status: 'active'
  },
  {
    id: 'malla-alliance',
    name: { ne: 'मल्ल गठबन्धन', en: 'Malla Alliance' },
    type: 'Other',
    memberStateIds: ['kantipur', 'lalitpur', 'bhaktapur'],
    startYear: 1700,
    endYear: 1769,
    status: 'dissolved'
  },
  {
    id: 'chepe-river-treaty',
    name: { ne: 'चेपे खोलाको सन्धि', en: 'Chepe River Treaty' },
    type: 'Other',
    memberStateIds: ['gorkha', 'lamjung'],
    startYear: 1743, // CE 1743 = BS 1800
    endYear: 1757, // Approximate end when Gorkha-Lamjung relations deteriorated
    status: 'dissolved'
  },
  {
    id: 'salyan-marriage',
    name: { ne: 'सल्यान विवाह गठबन्धन', en: 'Salyan Marriage Alliance' },
    type: 'Other',
    memberStateIds: ['gorkha'], // Salyan not in states list, but alliance exists
    startYear: 1760, // Approximate
    status: 'active'
  }
]
