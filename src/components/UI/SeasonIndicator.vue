<template>
  <div class="bg-[rgba(43,31,28,0.95)] border-2 border-gold p-3 rounded-lg shadow-lg">
      <h4 class="text-xs font-bold text-gold uppercase mb-2 font-cinzel">
        {{ i18nData.seasonTitle }}
      </h4>
    <div class="flex items-center gap-3">
      <div class="flex-1">
        <div class="text-sm font-bold text-parchment mb-1">
          {{ currentSeasonData.name[currentLanguage] }}
        </div>
        <div class="text-[10px] text-parchment/70">
          {{ currentSeasonData.description[currentLanguage] }}
        </div>
        <div
          v-if="currentSeasonData.movementPenalty > 0"
          class="text-[9px] text-gold/80 mt-1"
        >
          {{ i18nData.movementPenalty }}:
          {{ Math.round(currentSeasonData.movementPenalty * 100) }}%
        </div>
      </div>
      <div class="text-3xl">{{ seasonIcon }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useMapStore } from '@/stores/mapStore'
import { seasons, getSeasonForYear } from '@/data/seasons'
import { i18n } from '@/data/i18n'
import { bsToCE } from '@/composables/useBSDates'

const store = useMapStore()
const currentLanguage = computed(() => store.currentLanguage as 'ne' | 'en')
const i18nData = computed(() => i18n[currentLanguage.value])

const activeTimelineYear = computed(() => store.activeTimelineYear)

// Calculate current season based on timeline year
const currentSeason = computed(() => {
  const ceYear = bsToCE(activeTimelineYear.value)
  // Approximate month based on year progress (simplified)
  // For more accuracy, you'd track actual month
  const month = ((ceYear % 1) * 12 + 6) % 12 || 6 // Default to mid-year
  return getSeasonForYear(ceYear, Math.floor(month) + 1)
})

const currentSeasonData = computed(() => {
  const found = seasons.find((s) => s.season === currentSeason.value)
  if (!found) {
    return seasons[0]!
  }
  return found
})

const seasonIcon = computed(() => {
  const icons: Record<string, string> = {
    'pre-monsoon': '🌸',
    monsoon: '🌧️',
    'post-monsoon': '🍂',
    winter: '❄️'
  }
  return icons[currentSeason.value] || '🌤️'
})
</script>
