import { landmarks } from '@/data/landmarks'
import type { Landmark } from '@/types'

export function useLandmarks() {
  /**
   * Get all landmarks - they are always visible regardless of timeline
   * Status changes (conquered/not conquered) are shown via visual indicators
   * Excludes dahachowk as it's part of the valley elements
   */
  const getVisibleLandmarks = (_bsYear: number): Landmark[] => {
    // Return all landmarks except dahachowk (it's merged with valley elements)
    return landmarks.filter((l: Landmark) => l.id !== 'dahachowk')
  }

  const getLandmarkById = (id: string): Landmark | undefined => {
    return landmarks.find((l: Landmark) => l.id === id)
  }

  const getLandmarksByType = (type: Landmark['type']): Landmark[] => {
    return landmarks.filter((l: Landmark) => l.type === type)
  }

  return {
    landmarks,
    getVisibleLandmarks,
    getLandmarkById,
    getLandmarksByType
  }
}
