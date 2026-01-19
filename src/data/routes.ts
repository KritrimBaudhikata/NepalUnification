import type { CampaignRoute } from '@/types'

export const routes: CampaignRoute[] = [
  // Northern Corridor: Gorkha → Siraanchowk → Borlang → Salyantar → Kunchha → Nuwakot
  {
    id: 'northern-corridor',
    name: { ne: 'उत्तरी गलियारा', en: 'Northern Corridor' },
    waypoints: [
      [28.0042, 84.6297], // Gorkha
      [28.00, 84.50], // Siraanchowk (approximate)
      [27.95, 84.60], // Borlang (approximate)
      [27.93, 84.80], // Salyantar (approximate)
      [27.92, 85.00], // Kunchha (approximate)
      [27.9150, 85.1667] // Nuwakot
    ],
    startYear: 1744,
    endYear: 1744,
    difficulty: 'medium',
    duration: 1,
    connectedLandmarks: ['gorkha-durbar', 'siraanchowk', 'nuwakot'],
    isSupplyLine: true,
    routeType: 'ridge-line',
    seasonalRestrictions: false,
    tacticalNotes: {
      ne: 'रिज-लाइन मार्ग, नदी उपत्यकाहरूबाट बचेर। रातको हमला र देवीघाट नजिकैको गुप्त फोर्ड प्रयोग गरेको।',
      en: 'Ridge-line route avoiding river valleys. Night attack and secret ford near Devighat used.'
    },
    color: '#991b1b'
  },
  // Southern Gateway: Nuwakot → Dahachowk → Chandragiri → Kulekhani → Makwanpur Gadhi
  {
    id: 'southern-gateway',
    name: { ne: 'दक्षिणी प्रवेशद्वार', en: 'Southern Gateway' },
    waypoints: [
      [27.9150, 85.1667], // Nuwakot
      [27.70, 85.21], // Dahachowk
      [27.6705, 85.1950], // Chandragiri
      [27.60, 85.15], // Kulekhani (approximate)
      [27.4100, 85.0500] // Makwanpur
    ],
    startYear: 1762,
    endYear: 1762,
    difficulty: 'high',
    duration: 1,
    connectedLandmarks: ['nuwakot', 'dahachowk', 'chandragiri', 'makwanpur'],
    isSupplyLine: true,
    routeType: 'supply-line',
    seasonalRestrictions: true,
    tacticalNotes: {
      ne: 'भारत व्यापार काट्ने मार्ग। मकवानपुर कब्जा गरेर तराई पासहरू नियन्त्रण गरेको।',
      en: 'Route to cut off India trade. Captured Makwanpur to control Terai passes.'
    },
    color: '#4a3728'
  },
  // Eastern Expansion: Kathmandu → Banepa → Dhulikhel → Sindhuli → Chaudandi → Vijaypur
  {
    id: 'eastern-expansion',
    name: { ne: 'पूर्वी विस्तार', en: 'Eastern Expansion' },
    waypoints: [
      [27.7042, 85.3073], // Kathmandu
      [27.63, 85.52], // Banepa (approximate)
      [27.62, 85.55], // Dhulikhel (approximate)
      [27.2750, 85.9600], // Sindhuli Gadhi
      [27.20, 86.00], // Chaudandi (approximate)
      [27.15, 86.10] // Vijaypur (approximate)
    ],
    startYear: 1769,
    endYear: 1775,
    difficulty: 'high',
    duration: 6,
    connectedLandmarks: ['kathmandu-durbar', 'sindhuli-gadhi'],
    isSupplyLine: true,
    routeType: 'valley',
    seasonalRestrictions: true,
    tacticalNotes: {
      ne: 'उपत्यका पतन पछि पूर्वी विस्तार। सुन कोसी नदी उपत्यकालाई लजिस्टिक्स गलियारा बनाएको तर मुख्य ग्यारिसनहरू उच्च रिजहरूमा राखेको।',
      en: 'Eastern expansion after Valley fall. Used Sun Kosi river valley as logistics corridor but maintained main garrisons on high ridges.'
    },
    color: '#166534'
  },
  // Ring of Forts - Dahachowk to Naldum
  {
    id: 'dahachowk-to-naldum',
    name: { ne: 'दहचोक देखि नाल्दुम', en: 'Dahachowk to Naldum' },
    waypoints: [
      [27.70, 85.21], // Dahachowk
      [27.75, 85.30] // Naldum (approximate)
    ],
    startYear: 1767,
    endYear: 1769,
    difficulty: 'medium',
    duration: 2,
    connectedLandmarks: ['dahachowk'],
    isSupplyLine: false,
    routeType: 'blockade',
    tacticalNotes: {
      ne: 'तिब्बत र पूर्वी व्यापार मार्ग ब्लक गर्ने व्यापार सुरक्षा चौकी।',
      en: 'Trade sentry blocking route to Tibet and eastern trade.'
    },
    color: '#92400e'
  },
  // Ring of Forts - Dahachowk to Pharping
  {
    id: 'dahachowk-to-pharping',
    name: { ne: 'दहचोक देखि फर्पिङ', en: 'Dahachowk to Pharping' },
    waypoints: [
      [27.70, 85.21], // Dahachowk
      [27.58, 85.28] // Pharping (approximate)
    ],
    startYear: 1767,
    endYear: 1769,
    difficulty: 'medium',
    duration: 2,
    connectedLandmarks: ['dahachowk'],
    isSupplyLine: false,
    routeType: 'blockade',
    tacticalNotes: {
      ne: 'उपत्यकाको दक्षिणी प्रवेशद्वार नियन्त्रण गर्ने आपूर्ति चोक-पोइन्ट।',
      en: 'Supply choke-point controlling southern entrance to the Valley.'
    },
    color: '#92400e'
  },
  // Ring of Forts - Dahachowk to Shivapuri
  {
    id: 'dahachowk-to-shivapuri',
    name: { ne: 'दहचोक देखि शिवपुरी', en: 'Dahachowk to Shivapuri' },
    waypoints: [
      [27.70, 85.21], // Dahachowk
      [27.80, 85.38] // Shivapuri (approximate)
    ],
    startYear: 1767,
    endYear: 1769,
    difficulty: 'high',
    duration: 2,
    connectedLandmarks: ['dahachowk'],
    isSupplyLine: false,
    routeType: 'blockade',
    tacticalNotes: {
      ne: 'उत्तरबाट आउने गतिविधिहरू निगरानी गर्ने अवलोकन चौकी।',
      en: 'Observation post monitoring movements from the north.'
    },
    color: '#92400e'
  },
  // Ring of Forts - Dahachowk to Nagarkot
  {
    id: 'dahachowk-to-nagarkot',
    name: { ne: 'दहचोक देखि नगरकोट', en: 'Dahachowk to Nagarkot' },
    waypoints: [
      [27.70, 85.21], // Dahachowk
      [27.72, 85.52] // Nagarkot (approximate)
    ],
    startYear: 1767,
    endYear: 1769,
    difficulty: 'medium',
    duration: 2,
    connectedLandmarks: ['dahachowk'],
    isSupplyLine: false,
    routeType: 'blockade',
    tacticalNotes: {
      ne: 'भक्तपुरलाई पुग्ने सुदृढीकरण रोक्ने रक्षात्मक रिज।',
      en: 'Defensive ridge preventing reinforcements from reaching Bhaktapur.'
    },
    color: '#92400e'
  },
  // Original routes kept for backward compatibility
  {
    id: 'gorkha-to-lamjung',
    name: { ne: 'गोर्खा देखि लम्जुङ', en: 'Gorkha to Lamjung' },
    waypoints: [
      [28.0042, 84.6297],
      [28.2190, 84.3750]
    ],
    startYear: 1757,
    endYear: 1757,
    difficulty: 'high',
    duration: 1,
    connectedLandmarks: ['gorkha-durbar', 'lamjung'],
    color: '#92400e'
  },
  {
    id: 'gorkha-to-tanahun',
    name: { ne: 'गोर्खा देखि तनहुँ', en: 'Gorkha to Tanahun' },
    waypoints: [
      [28.0042, 84.6297],
      [27.9200, 84.2800]
    ],
    startYear: 1756,
    endYear: 1756,
    difficulty: 'medium',
    duration: 1,
    connectedLandmarks: ['gorkha-durbar', 'tanahun'],
    color: '#92400e'
  },
  // Belkot Route: Nuwakot → Belkot (adjacent consolidation)
  {
    id: 'nuwakot-to-belkot',
    name: { ne: 'नुवाकोट देखि बेलकोट', en: 'Nuwakot to Belkot' },
    waypoints: [
      [27.9150, 85.1667], // Nuwakot
      [27.92, 85.18] // Belkot
    ],
    startYear: 1744,
    endYear: 1744,
    difficulty: 'low',
    duration: 1,
    connectedLandmarks: ['nuwakot', 'belkot'],
    isSupplyLine: false,
    routeType: 'blockade',
    seasonalRestrictions: false,
    tacticalNotes: {
      ne: 'नुवाकोट विजय पछिको नजिकैको समेकन। व्यापार नियन्त्रण कडा बनाउँदै।',
      en: 'Adjacent consolidation after Nuwakot victory. Tighter trade control.'
    },
    color: '#92400e'
  },
  // Bhirikot Route: From Nuwakot area
  {
    id: 'bhirikot-capture-route',
    name: { ne: 'भिरिकोट कब्जा मार्ग', en: 'Bhirikot Capture Route' },
    waypoints: [
      [27.9150, 85.1667], // Nuwakot
      [27.80, 85.25] // Bhirikot
    ],
    startYear: 1748,
    endYear: 1748,
    difficulty: 'medium',
    duration: 1,
    connectedLandmarks: ['nuwakot', 'bhirikot'],
    isSupplyLine: false,
    routeType: 'blockade',
    seasonalRestrictions: false,
    tacticalNotes: {
      ne: 'उपत्यकाको आपूर्ति मार्गहरू वरिपरि रिङ विस्तार।',
      en: 'Expands ring around valley supply lines.'
    },
    color: '#92400e'
  },
  // Dolakha Route: Eastern approach
  {
    id: 'dolakha-capture-route',
    name: { ne: 'दोलखा कब्जा मार्ग', en: 'Dolakha Capture Route' },
    waypoints: [
      [27.70, 85.50], // Approximate eastern approach point
      [27.65, 86.05] // Dolakha
    ],
    startYear: 1754,
    endYear: 1754,
    difficulty: 'high',
    duration: 1,
    connectedLandmarks: ['dolakha'],
    isSupplyLine: false,
    routeType: 'valley',
    seasonalRestrictions: true,
    tacticalNotes: {
      ne: 'पूर्वी दबाब र रणनीतिक पहाड नियन्त्रण थप्दै।',
      en: 'Adds eastern pressure and strategic hill control.'
    },
    color: '#166534'
  },
  // Varanasi Travel Route: Gorkha → Varanasi (long distance)
  {
    id: 'varanasi-travel',
    name: { ne: 'वाराणसी यात्रा', en: 'Varanasi Travel' },
    waypoints: [
      [28.0042, 84.6297], // Gorkha
      [27.65, 85.00], // Approximate waypoint
      [25.3176, 82.9739] // Varanasi (approximate coordinates)
    ],
    startYear: 1743,
    endYear: 1744,
    difficulty: 'high',
    duration: 2,
    connectedLandmarks: ['gorkha-durbar'],
    isSupplyLine: false,
    routeType: 'valley',
    seasonalRestrictions: false,
    tacticalNotes: {
      ne: 'क्षेत्र अध्ययन र हतियार खरिद गर्न वाराणसी यात्रा। सैन्य आधुनिकीकरण, युद्ध योजना, व्यापक कूटनीति।',
      en: 'Travel to Varanasi to study region and procure arms. Military modernization, war planning, wider diplomacy.'
    },
    color: '#6b21a8'
  }
]
