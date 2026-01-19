export interface CampaignRoute {
  id: string
  name: { ne: string; en: string }
  waypoints: [number, number][]
  startYear: number
  endYear: number
  difficulty: 'low' | 'medium' | 'high'
  duration: number
  connectedLandmarks: string[]
  isSupplyLine?: boolean
  color?: string
  tacticalNotes?: { ne: string; en: string }
  routeType?: 'ridge-line' | 'valley' | 'supply-line' | 'blockade' | 'battle'
  seasonalRestrictions?: boolean
}
