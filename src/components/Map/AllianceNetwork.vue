<template>
  <div></div>
</template>

<script setup lang="ts">
import { onMounted, watch, computed } from 'vue'
import L from 'leaflet'
import { useMapStore } from '@/stores/mapStore'
import { alliances } from '@/data/alliances'
import { states } from '@/data/states'
import { bsToCE } from '@/composables/useBSDates'

interface Props {
  map: L.Map | null
}

const props = defineProps<Props>()
const store = useMapStore()

const showAlliances = computed(() => store.showAlliances)
const activeTimelineYear = computed(() => store.activeTimelineYear)

const allianceLines: L.Polyline[] = []

function renderAllianceNetwork() {
  if (!props.map || !showAlliances.value) {
    clearAllianceNetwork()
    return
  }

  clearAllianceNetwork()

  const ceYear = bsToCE(activeTimelineYear.value)

  alliances.forEach((alliance) => {
    // Only show active alliances at current timeline year
    if (
      alliance.status === 'active' &&
      alliance.startYear <= ceYear &&
      (!alliance.endYear || alliance.endYear >= ceYear)
    ) {
      const memberStates = states.filter((s) =>
        alliance.memberStateIds.includes(s.id)
      )

      // Draw lines between all member states
      for (let i = 0; i < memberStates.length; i++) {
        for (let j = i + 1; j < memberStates.length; j++) {
          const state1 = memberStates[i]
          const state2 = memberStates[j]

          if (!state1 || !state2) continue

          const line = L.polyline(
            [state1.coords, state2.coords] as L.LatLngExpression[],
            {
              color: '#c5a059',
              weight: 2,
              opacity: 0.6,
              dashArray: '5, 5'
            }
          ).addTo(props.map!)

          allianceLines.push(line)
        }
      }
    }
  })
}

function clearAllianceNetwork() {
  allianceLines.forEach((line) => {
    line.remove()
  })
  allianceLines.length = 0
}

watch([activeTimelineYear, showAlliances], () => {
  renderAllianceNetwork()
})

onMounted(() => {
  if (props.map) {
    renderAllianceNetwork()
  }
})
</script>
