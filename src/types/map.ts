import type { LatLngExpression } from 'leaflet'

export interface LayerConfig {
  terrain: boolean
  modernBorders: boolean
  historicalBoundaries: boolean
  riverLabels: boolean
  influenceHeatmap: boolean
  allianceNetwork: boolean
  culturalZones: boolean
  fogOfWar: boolean
}

export type Season = 'monsoon' | 'winter' | 'pre-monsoon' | 'post-monsoon'

export interface MapState {
  zoom: number
  center: LatLngExpression
  bounds?: LatLngBounds
}

export interface LatLngBounds {
  north: number
  south: number
  east: number
  west: number
}
