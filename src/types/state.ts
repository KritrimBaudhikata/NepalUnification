export type DiplomaticStatus = 'Allied' | 'Neutral' | 'Hostile'

export interface State {
  id: string
  name: { ne: string; en: string }
  powerLevel: number
  influenceRadius: number
  diplomaticStatus: DiplomaticStatus
  color: string
  coords: [number, number]
  controlledResources: string[]
  allianceIds: string[]
}
