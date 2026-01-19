<template>
  <div></div>
</template>

<script setup lang="ts">
import { onMounted, watch, computed } from 'vue'
import L from 'leaflet'
import { useMapStore } from '@/stores/mapStore'
import { landmarks } from '@/data/landmarks'
import { i18n } from '@/data/i18n'
import { bsToCE } from '@/composables/useBSDates'

interface Props {
  map: L.Map | null
}

const props = defineProps<Props>()
const store = useMapStore()

const activeTimelineYear = computed(() => store.activeTimelineYear)

const siegeIndicators: L.Marker[] = []

// Landmarks that were under siege/blockade
const siegeData = [
  {
    landmarkId: 'kathmandu-durbar',
    startYear: 1744, // BS 1801
    endYear: 1769, // BS 1826 - 25 year blockade
    type: 'blockade'
  },
  {
    landmarkId: 'patan-durbar',
    startYear: 1744,
    endYear: 1768,
    type: 'blockade'
  },
  {
    landmarkId: 'bhaktapur-durbar',
    startYear: 1744,
    endYear: 1769,
    type: 'blockade'
  }
]

function renderSiegeIndicators() {
  if (!props.map) {
    clearSiegeIndicators()
    return
  }

  clearSiegeIndicators()

  const ceYear = bsToCE(activeTimelineYear.value)

  siegeData.forEach((siege) => {
    const landmark = landmarks.find((l) => l.id === siege.landmarkId)
    if (!landmark) return

    // Show indicator if currently under siege
    if (ceYear >= siege.startYear && ceYear <= siege.endYear) {
      const indicator = L.marker(landmark.coords, {
        icon: L.divIcon({
          className: 'siege-indicator',
          html: `<div class="siege-icon">⚔️</div>`,
          iconSize: [30, 30],
          iconAnchor: [15, 15]
        }),
        zIndexOffset: 1000
      }).addTo(props.map!)

      const i18nData = i18n[store.currentLanguage as 'ne' | 'en']
      indicator.bindTooltip(
        siege.type === 'blockade' ? i18nData.blockade : i18nData.siege,
        {
          permanent: false,
          direction: 'top',
          className: 'siege-tooltip'
        }
      )

      siegeIndicators.push(indicator)
    }
  })
}

function clearSiegeIndicators() {
  siegeIndicators.forEach((indicator) => {
    indicator.remove()
  })
  siegeIndicators.length = 0
}

watch(activeTimelineYear, () => {
  renderSiegeIndicators()
})

onMounted(() => {
  if (props.map) {
    renderSiegeIndicators()
  }
})
</script>

<style scoped>
.siege-indicator {
  background: none !important;
  border: none !important;
}

.siege-icon {
  font-size: 24px;
  filter: drop-shadow(0 0 4px rgba(255, 0, 0, 0.8));
  animation: pulse-siege 2s infinite;
}

@keyframes pulse-siege {
  0%, 100% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(1.2);
    opacity: 0.8;
  }
}
</style>
