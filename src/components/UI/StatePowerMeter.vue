<template>
  <div class="flex flex-col">
    <h4 class="text-xs font-bold text-gold uppercase mb-3 font-cinzel flex-shrink-0">
      {{ i18nData.statePowerTitle }}
    </h4>
    <div class="space-y-2">
      <div
        v-for="state in visibleStates"
        :key="state.id"
        class="space-y-1"
      >
        <div class="flex justify-between items-center">
          <span class="text-[10px] text-parchment font-bold">
            {{ state.name[currentLanguage] }}
          </span>
          <span class="text-[10px] text-gold font-bold">
            {{ statePower(state) }}%
          </span>
        </div>
        <div class="w-full bg-[#5d4a3e] rounded-full h-1.5">
          <div
            class="h-1.5 rounded-full transition-all duration-300"
            :style="{
              width: `${statePower(state)}%`,
              backgroundColor: state.color
            }"
          ></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useMapStore } from '@/stores/mapStore'
import { useLandmarks } from '@/composables/useLandmarks'
import { states } from '@/data/states'
import { i18n } from '@/data/i18n'
import { bsToCE } from '@/composables/useBSDates'
import type { State } from '@/types'

const store = useMapStore()
const currentLanguage = computed(() => store.currentLanguage as 'ne' | 'en')
const activeTimelineYear = computed(() => store.activeTimelineYear)
const i18nData = computed(() => i18n[currentLanguage.value])

const visibleStates = computed(() => {
  const ceYear = bsToCE(activeTimelineYear.value)
  // Get all landmarks to check conquest status
  const { landmarks } = useLandmarks()
  return states.filter((state) => {
    // Show states that haven't been fully conquered yet
    const isConquered = landmarks.some(
      (l) => l.stateId === state.id && l.conquestYear && l.conquestYear <= ceYear
    )
    return !isConquered
  })
})

function statePower(state: State): number {
  const ceYear = bsToCE(activeTimelineYear.value)
  // Power decreases as timeline progresses (simplified)
  // In reality, this would be based on historical data
  let power = state.powerLevel

  // Reduce power if state is being threatened
  const { landmarks } = useLandmarks()
  const nearbyConquests = landmarks.filter(
    (l) =>
      l.conquestYear &&
      l.conquestYear <= ceYear &&
      l.conquestYear >= ceYear - 5
  ).length

  power = Math.max(0, power - nearbyConquests * 10)

  return Math.round(power)
}
</script>
