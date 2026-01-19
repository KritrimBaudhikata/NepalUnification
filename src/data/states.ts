import type { State } from '@/types'

export const states: State[] = [
  {
    id: 'gorkha',
    name: { ne: 'गोर्खा', en: 'Gorkha' },
    powerLevel: 60, // 12,000 households - economically poor but militarily disciplined
    influenceRadius: 50,
    diplomaticStatus: 'Allied',
    color: '#991b1b',
    coords: [28.0042, 84.6297],
    controlledResources: ['trade-passes', 'grain-baskets'],
    allianceIds: []
  },
  {
    id: 'lamjung',
    name: { ne: 'लम्जुङ', en: 'Lamjung' },
    powerLevel: 75,
    influenceRadius: 30,
    diplomaticStatus: 'Hostile',
    color: '#92400e',
    coords: [28.2190, 84.3750],
    controlledResources: [],
    allianceIds: ['chaubise-alliance']
  },
  {
    id: 'tanahun',
    name: { ne: 'तनहुँ', en: 'Tanahun' },
    powerLevel: 65,
    influenceRadius: 25,
    diplomaticStatus: 'Hostile',
    color: '#92400e',
    coords: [27.9200, 84.2800],
    controlledResources: [],
    allianceIds: ['chaubise-alliance']
  },
  {
    id: 'kantipur',
    name: { ne: 'कान्तिपुर', en: 'Kantipur' },
    powerLevel: 90, // 18,000-20,000 households - immense trade wealth, weapon tech, but internal political chaos
    influenceRadius: 20,
    diplomaticStatus: 'Hostile',
    color: '#854d0e',
    coords: [27.7042, 85.3073],
    controlledResources: ['trade-routes'],
    allianceIds: ['malla-alliance']
  },
  {
    id: 'lalitpur',
    name: { ne: 'ललितपुर', en: 'Lalitpur' },
    powerLevel: 75, // 15,000 households - artistic & trade hub, but ruled by "Six Pradhans" (noble infighting)
    influenceRadius: 18,
    diplomaticStatus: 'Hostile',
    color: '#854d0e',
    coords: [27.6744, 85.3240],
    controlledResources: [],
    allianceIds: ['malla-alliance']
  },
  {
    id: 'bhaktapur',
    name: { ne: 'भक्तपुर', en: 'Bhaktapur' },
    powerLevel: 60, // 12,000 households - strong fortifications, cultural center, but isolated, aging king
    influenceRadius: 15,
    diplomaticStatus: 'Hostile',
    color: '#854d0e',
    coords: [27.6710, 85.4298],
    controlledResources: [],
    allianceIds: ['malla-alliance']
  },
  {
    id: 'makwanpur',
    name: { ne: 'मकवानपुर', en: 'Makwanpur' },
    powerLevel: 70,
    influenceRadius: 28,
    diplomaticStatus: 'Hostile',
    color: '#4a3728',
    coords: [27.4100, 85.0500],
    controlledResources: ['southern-routes'],
    allianceIds: []
  },
  {
    id: 'palpa',
    name: { ne: 'पाल्पा', en: 'Palpa' },
    powerLevel: 95, // 18,000+ households - most powerful of Chaubise, high terrain
    influenceRadius: 40,
    diplomaticStatus: 'Hostile',
    color: '#92400e',
    coords: [27.8667, 83.5500],
    controlledResources: ['western-routes'],
    allianceIds: ['chaubise-alliance']
  },
  {
    id: 'jumla',
    name: { ne: 'जुम्ला', en: 'Jumla' },
    powerLevel: 100, // 20,000+ households - strongest of Baisi, ancient military tradition
    influenceRadius: 45,
    diplomaticStatus: 'Neutral',
    color: '#92400e',
    coords: [29.2833, 82.1833],
    controlledResources: ['western-trade'],
    allianceIds: ['baisi-alliance']
  }
]
