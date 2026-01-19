import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Landmark, LayerConfig, Season } from '@/types'
import type { LatLngExpression } from 'leaflet'

export type Language = 'ne' | 'en'

export const useMapStore = defineStore('map', () => {
  // Language
  const currentLanguage = ref<Language>('ne')

  // Map state
  const mapZoom = ref(9)
  const mapCenter = ref<LatLngExpression>([27.85, 85.1])
  const selectedLandmark = ref<Landmark | null>(null)

  // Timeline (BS dates)
  const activeTimelineYear = ref(1779) // Prithvi Narayan Shah's birth year in BS (1723 CE)
  const isTimelinePlaying = ref(false)
  const useBSDates = ref(true) // Bikram Sambat as default

  // Expose isTimelinePlaying for external mutation
  function setIsTimelinePlaying(value: boolean) {
    isTimelinePlaying.value = value
  }

  // Layers
  const visibleLayers = ref<LayerConfig>({
    terrain: true,
    modernBorders: false,
    historicalBoundaries: false,
    riverLabels: true,
    influenceHeatmap: false,
    allianceNetwork: false,
    culturalZones: false,
    fogOfWar: false
  })

  // Search
  const searchQuery = ref('')

  // Features
  const showRoutes = ref(true)
  const showAlliances = ref(false)
  const showInfluenceHeatmap = ref(false)
  const fogOfWarEnabled = ref(false)

  // Season
  const currentSeason = ref<Season>('winter')

  // Audio
  const audioEnabled = ref(false)

  // Selected personality
  const selectedPersonality = ref<string | null>(null)

  // Computed
  const filteredLandmarks = computed(() => {
    // This will be implemented in the composable
    return []
  })

  // Actions
  function setLanguage(lang: Language) {
    currentLanguage.value = lang
  }

  function setTimelineYear(year: number) {
    // Prithvi Narayan Shah: 1779 BS (birth) to 1831 BS (death)
    activeTimelineYear.value = Math.max(1779, Math.min(1831, year))
  }

  function toggleLayer(layer: keyof LayerConfig) {
    visibleLayers.value[layer] = !visibleLayers.value[layer]
  }

  function setSelectedLandmark(landmark: Landmark | null) {
    selectedLandmark.value = landmark
  }

  function setMapView(center: LatLngExpression, zoom: number) {
    mapCenter.value = center
    mapZoom.value = zoom
  }

  function setSearchQuery(query: string) {
    searchQuery.value = query
  }

  function toggleRoutes() {
    showRoutes.value = !showRoutes.value
  }

  function toggleAlliances() {
    showAlliances.value = !showAlliances.value
  }

  function toggleInfluenceHeatmap() {
    showInfluenceHeatmap.value = !showInfluenceHeatmap.value
  }

  function toggleFogOfWar() {
    fogOfWarEnabled.value = !fogOfWarEnabled.value
  }

  function setSeason(season: Season) {
    currentSeason.value = season
  }

  function toggleAudio() {
    audioEnabled.value = !audioEnabled.value
  }

  function setSelectedPersonality(personalityId: string | null) {
    selectedPersonality.value = personalityId
  }

  return {
    // State
    currentLanguage,
    mapZoom,
    mapCenter,
    selectedLandmark,
    activeTimelineYear,
    isTimelinePlaying,
    useBSDates,
    visibleLayers,
    searchQuery,
    showRoutes,
    showAlliances,
    showInfluenceHeatmap,
    fogOfWarEnabled,
    currentSeason,
    audioEnabled,
    selectedPersonality,
    // Computed
    filteredLandmarks,
    // Actions
    setLanguage,
    setTimelineYear,
    setIsTimelinePlaying,
    toggleLayer,
    setSelectedLandmark,
    setMapView,
    setSearchQuery,
    toggleRoutes,
    toggleAlliances,
    toggleInfluenceHeatmap,
    toggleFogOfWar,
    setSeason,
    toggleAudio,
    setSelectedPersonality
  }
})
