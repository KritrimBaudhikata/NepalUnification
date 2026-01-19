import type { Season } from '@/types'

export interface SeasonData {
  season: Season
  name: { ne: string; en: string }
  months: number[]
  movementPenalty: number
  description: { ne: string; en: string }
}

export const seasons: SeasonData[] = [
  {
    season: 'pre-monsoon',
    name: { ne: 'वसन्त', en: 'Spring' },
    months: [3, 4, 5],
    movementPenalty: 0,
    description: {
      ne: 'युद्धको लागि उपयुक्त मौसम',
      en: 'Favorable season for warfare'
    }
  },
  {
    season: 'monsoon',
    name: { ne: 'वर्षा', en: 'Monsoon' },
    months: [6, 7, 8, 9],
    movementPenalty: 0.5,
    description: {
      ne: 'भारी वर्षा, नदीहरू फुलेको, सैनिक आवतजावत कठिन',
      en: 'Heavy rains, swollen rivers, difficult troop movement'
    }
  },
  {
    season: 'post-monsoon',
    name: { ne: 'शरद', en: 'Autumn' },
    months: [10, 11],
    movementPenalty: 0,
    description: {
      ne: 'दशैं पछिको आदर्श युद्ध मौसम',
      en: 'Ideal warfare season after Dashain'
    }
  },
  {
    season: 'winter',
    name: { ne: 'शिशिर', en: 'Winter' },
    months: [12, 1, 2],
    movementPenalty: 0.2,
    description: {
      ne: 'ठण्डा तर युद्धको लागि उपयुक्त',
      en: 'Cold but suitable for warfare'
    }
  }
]

export function getSeasonForYear(_year: number, month: number): Season {
  const seasonData = seasons.find(s => s.months.includes(month))
  return seasonData?.season || 'winter'
}
