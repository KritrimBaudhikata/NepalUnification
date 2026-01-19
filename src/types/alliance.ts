export interface Alliance {
  id: string
  name: { ne: string; en: string }
  type: 'Chaubise' | 'Baise' | 'Other'
  memberStateIds: string[]
  startYear: number
  endYear?: number
  status: 'active' | 'dissolved'
}
