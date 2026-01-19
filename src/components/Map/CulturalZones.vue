<template>
  <div></div>
</template>

<script setup lang="ts">
import { onMounted, watch, computed } from 'vue'
import L from 'leaflet'
import { useMapStore } from '@/stores/mapStore'
import { culturalZones } from '@/data/culturalZones'

interface Props {
  map: L.Map | null
}

const props = defineProps<Props>()
const store = useMapStore()

const showCulturalZones = computed(() => store.visibleLayers.culturalZones)

const culturalPolygons: L.Polygon[] = []

function renderCulturalZones() {
  if (!props.map || !showCulturalZones.value) {
    clearCulturalZones()
    return
  }

  clearCulturalZones()

  culturalZones.forEach((zone) => {
    const polygon = L.polygon(zone.coords as L.LatLngExpression[], {
      fillColor: '#8b6b55',
      fillOpacity: 0.15,
      color: '#8b6b55',
      weight: 2,
      opacity: 0.4,
      dashArray: '3, 3'
    }).addTo(props.map!)

    // Add label at center
    const center = [
      zone.coords.reduce((sum, coord) => sum + coord[0], 0) / zone.coords.length,
      zone.coords.reduce((sum, coord) => sum + coord[1], 0) / zone.coords.length
    ]

    L.marker(center as L.LatLngExpression, {
      icon: L.divIcon({
        className: 'cultural-zone-label',
        html: `<span class="text-[10px] font-bold text-ink/70">${zone.name[store.currentLanguage as 'ne' | 'en']}</span>`,
        iconSize: [100, 20]
      }),
      interactive: false
    }).addTo(props.map!)

    culturalPolygons.push(polygon as unknown as L.Polygon)
  })
}

function clearCulturalZones() {
  culturalPolygons.forEach((polygon) => {
    polygon.remove()
  })
  culturalPolygons.length = 0
}

watch([showCulturalZones], () => {
  renderCulturalZones()
})

onMounted(() => {
  if (props.map) {
    renderCulturalZones()
  }
})
</script>

<style scoped>
.cultural-zone-label {
  background: none !important;
  border: none !important;
}
</style>
