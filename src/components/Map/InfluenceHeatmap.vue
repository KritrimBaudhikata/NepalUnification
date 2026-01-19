<template>
  <div></div>
</template>

<script setup lang="ts">
import { onMounted, watch, computed } from 'vue'
import L from 'leaflet'
import { useMapStore } from '@/stores/mapStore'
import { useLandmarks } from '@/composables/useLandmarks'
import { states } from '@/data/states'
import { bsToCE } from '@/composables/useBSDates'

interface Props {
  map: L.Map | null
}

const props = defineProps<Props>()
const store = useMapStore()

const showInfluenceHeatmap = computed(() => store.showInfluenceHeatmap)
const activeTimelineYear = computed(() => store.activeTimelineYear)

const influenceCircles: L.Circle[] = []

function renderInfluenceHeatmap() {
  if (!props.map || !showInfluenceHeatmap.value) {
    clearInfluenceHeatmap()
    return
  }

  clearInfluenceHeatmap()

  const ceYear = bsToCE(activeTimelineYear.value)

  const { landmarks } = useLandmarks()
  
  states.forEach((state) => {
    // Calculate power level based on timeline
    // States lose power as they're conquered
    const isConquered = landmarks.some(
      (l) => l.stateId === state.id && l.conquestYear && l.conquestYear <= ceYear
    )

    if (isConquered) return // Don't show influence for conquered states

    const power = state.powerLevel
    const radius = state.influenceRadius * 1000 // Convert to meters

    // Create gradient circle with opacity based on power
    const circle = L.circle(state.coords, {
      radius,
      fillColor: state.color,
      fillOpacity: Math.min(0.3, power / 100),
      color: state.color,
      weight: 2,
      opacity: 0.6
    }).addTo(props.map!)

    influenceCircles.push(circle)
  })
}

function clearInfluenceHeatmap() {
  influenceCircles.forEach((circle) => {
    circle.remove()
  })
  influenceCircles.length = 0
}

watch([activeTimelineYear, showInfluenceHeatmap], () => {
  renderInfluenceHeatmap()
})

onMounted(() => {
  if (props.map) {
    renderInfluenceHeatmap()
  }
})
</script>
