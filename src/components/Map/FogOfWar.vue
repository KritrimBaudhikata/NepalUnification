<template>
  <div></div>
</template>

<script setup lang="ts">
import { onMounted, watch, computed } from 'vue'
import L from 'leaflet'
import { useMapStore } from '@/stores/mapStore'
import { landmarks } from '@/data/landmarks'
import { bsToCE } from '@/composables/useBSDates'

interface Props {
  map: L.Map | null
}

const props = defineProps<Props>()
const store = useMapStore()

const fogOfWarEnabled = computed(() => store.fogOfWarEnabled)
const activeTimelineYear = computed(() => store.activeTimelineYear)

const fogLayers: L.Rectangle[] = []

function renderFogOfWar() {
  if (!props.map || !fogOfWarEnabled.value) {
    clearFogOfWar()
    return
  }

  clearFogOfWar()

  const ceYear = bsToCE(activeTimelineYear.value)

  // Get map bounds
  const bounds = props.map.getBounds()
  const ne = bounds.getNorthEast()
  const sw = bounds.getSouthWest()

  // Create fog rectangles for unconquered areas
  landmarks.forEach((landmark) => {
    if (landmark.conquestYear && landmark.conquestYear > ceYear) {
      // Create a fog rectangle around unconquered landmarks
      const fogBounds: L.LatLngBoundsExpression = [
        [landmark.coords[0] - 0.1, landmark.coords[1] - 0.1],
        [landmark.coords[0] + 0.1, landmark.coords[1] + 0.1]
      ]

      const fog = L.rectangle(fogBounds, {
        fillColor: '#000000',
        fillOpacity: 0.7,
        color: '#000000',
        weight: 1,
        opacity: 0.8
      }).addTo(props.map!)

      fogLayers.push(fog)
    }
  })

  // Add general fog for unexplored areas (simplified - could be more sophisticated)
  if (ceYear < 1750) {
    // Early years - more fog
    const earlyFogBounds: L.LatLngBoundsExpression = [
      [sw.lat, sw.lng],
      [ne.lat, ne.lng]
    ]

    const generalFog = L.rectangle(earlyFogBounds, {
      fillColor: '#000000',
      fillOpacity: 0.3,
      color: 'transparent',
      weight: 0
    }).addTo(props.map!)

    fogLayers.push(generalFog)
  }
}

function clearFogOfWar() {
  fogLayers.forEach((layer) => {
    layer.remove()
  })
  fogLayers.length = 0
}

watch([activeTimelineYear, fogOfWarEnabled], () => {
  renderFogOfWar()
})

onMounted(() => {
  if (props.map) {
    renderFogOfWar()
  }
})
</script>
