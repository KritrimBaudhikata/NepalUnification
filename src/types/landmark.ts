export type LandmarkType = 
  | 'Capital' 
  | 'Chaubise' 
  | 'Holy Site' 
  | 'Royal Seat' 
  | 'Strategic Fort' 
  | 'Strategic Peak' 
  | 'Southern Capital'
  | 'Strategic Watchpost'
  | 'Staging Point'
  | 'Defensive Fort'

export interface Story {
  title: { ne: string; en: string }
  content: { ne: string; en: string }
  year?: number
}

export interface Landmark {
  id: string
  name: { ne: string; en: string }
  type: LandmarkType
  coords: [number, number]
  desc: { ne: string; en: string }
  color: string
  icon: string
  iconPath?: string
  conquestYear?: number
  campaignRoute?: string[]
  stories?: Story[]
  isGorkha?: boolean
  isValley?: boolean
  stateId?: string
  powerLevel?: number
}
