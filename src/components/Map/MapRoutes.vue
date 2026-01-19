<template>
  <div></div>
</template>

<script setup lang="ts">
import { onMounted, watch, computed } from 'vue'
import L from 'leaflet'
import { routes } from '@/data/routes'
import { useMapStore } from '@/stores/mapStore'
import { bsToCE } from '@/composables/useBSDates'

interface Props {
  map: L.Map | null
}

const props = defineProps<Props>()
const store = useMapStore()

const routeLayers: (L.Polyline | L.Marker)[] = []
const activeTimelineYear = computed(() => store.activeTimelineYear)
const showRoutes = computed(() => store.showRoutes)

function renderRoutes() {
  if (!props.map || !showRoutes.value) {
    clearRoutes()
    return
  }

  clearRoutes()

  const ceYear = bsToCE(activeTimelineYear.value)
  routes.forEach((route) => {
    // Only show routes that are active at the current timeline year (convert BS to CE)
    if (
      route.startYear <= ceYear &&
      (!route.endYear || route.endYear >= ceYear)
    ) {
      const polyline = L.polyline(route.waypoints as L.LatLngExpression[], {
        color: route.color || '#991b1b',
        weight: route.isSupplyLine ? 3 : 2,
        opacity: 0.7,
        dashArray: route.isSupplyLine ? '10, 5' : undefined
      }).addTo(props.map!)

      routeLayers.push(polyline)

      // Add arrow markers for advancement (non-supply routes)
      if (!route.isSupplyLine && route.waypoints.length > 1) {
        const midPoint = Math.floor(route.waypoints.length / 2)
        const waypoint = route.waypoints[midPoint]
        if (waypoint && waypoint.length === 2) {
          const [lat, lng] = waypoint
          const arrowMarker = L.marker([lat, lng], {
            icon: L.divIcon({
              className: 'route-arrow',
              html: '→',
              iconSize: [20, 20]
            }),
            interactive: false
          }).addTo(props.map!)
          
          routeLayers.push(arrowMarker)
        }
      }
    }
  })
}

function clearRoutes() {
  routeLayers.forEach((layer) => {
    layer.remove()
  })
  routeLayers.length = 0
}

watch([activeTimelineYear, showRoutes], () => {
  renderRoutes()
})

onMounted(() => {
  if (props.map) {
    renderRoutes()
  }
})
</script>


<style scoped>
.route-arrow {
  color: #991b1b;
  font-size: 16px;
  font-weight: bold;
  text-shadow: 0 0 2px white;
}
</style>
