export interface Personality {
  id: string
  name: { ne: string; en: string }
  title: { ne: string; en: string }
  bio: { ne: string; en: string }
  birthYear?: number
  deathYear?: number
  significantLocations: {
    landmarkId: string
    year: number
    event: { ne: string; en: string }
  }[]
  icon?: string
}
