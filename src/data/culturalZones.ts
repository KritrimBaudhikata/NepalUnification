export interface CulturalZone {
  id: string
  name: { ne: string; en: string }
  ethnicity: string
  coords: [number, number][]
  description: { ne: string; en: string }
  isRecruitmentHub?: boolean
  warriorType?: string
}

export const culturalZones: CulturalZone[] = [
  {
    id: 'magar-zone',
    name: { ne: 'मगर क्षेत्र', en: 'Magar Region' },
    ethnicity: 'Magar',
    coords: [
      [28.0, 84.0],
      [28.5, 84.0],
      [28.5, 84.5],
      [28.0, 84.5]
    ],
    description: {
      ne: 'मगर समुदायको पारम्परिक क्षेत्र, गोर्खाली सेनाको मुख्य भर्ती केन्द्र',
      en: 'Traditional region of Magar community, main recruitment center for Gorkhali army'
    },
    isRecruitmentHub: true,
    warriorType: 'Infantry'
  },
  {
    id: 'gurung-zone',
    name: { ne: 'गुरुङ क्षेत्र', en: 'Gurung Region' },
    ethnicity: 'Gurung',
    coords: [
      [28.2, 84.2],
      [28.7, 84.2],
      [28.7, 84.7],
      [28.2, 84.7]
    ],
    description: {
      ne: 'गुरुङ समुदायको क्षेत्र, प्रसिद्ध योद्धा',
      en: 'Region of Gurung community, renowned warriors'
    },
    isRecruitmentHub: true,
    warriorType: 'Elite Infantry'
  },
  {
    id: 'newar-valley',
    name: { ne: 'नेवार उपत्यका', en: 'Newar Valley' },
    ethnicity: 'Newar',
    coords: [
      [27.6, 85.2],
      [27.8, 85.2],
      [27.8, 85.5],
      [27.6, 85.5]
    ],
    description: {
      ne: 'नेवार समुदायको काठमाडौं उपत्यका',
      en: 'Kathmandu Valley, home of Newar community'
    }
  }
]
