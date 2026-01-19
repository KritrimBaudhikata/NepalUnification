<template>
  <div
    v-if="personality"
    class="fixed inset-0 bg-black/50 flex items-center justify-center z-[2000]"
    @click.self="$emit('close')"
  >
    <div
      class="bg-parchment border-4 border-gold p-6 rounded-lg shadow-2xl max-w-md w-full mx-4 max-h-[80vh] overflow-y-auto"
    >
      <div class="flex justify-between items-start mb-4">
        <div class="flex items-start gap-4 flex-1">
          <img
            v-if="personalityImage"
            :src="personalityImage"
            :alt="personality.name[currentLanguage]"
            class="w-20 h-20 object-contain rounded border-2 border-gold flex-shrink-0"
          />
          <div>
            <h3 class="text-xl font-bold text-ink font-cinzel uppercase">
              {{ personality.name[currentLanguage] }}
            </h3>
            <p class="text-sm text-ink/70 italic">
              {{ personality.title[currentLanguage] }}
            </p>
          </div>
        </div>
        <button
          @click="$emit('close')"
          class="text-ink/50 hover:text-ink text-2xl flex-shrink-0"
        >
          ×
        </button>
      </div>

      <div class="space-y-3">
        <p class="text-sm text-ink leading-relaxed">
          {{ personality.bio[currentLanguage] }}
        </p>

        <div v-if="personality.birthYear || personality.deathYear" class="text-xs text-ink/60">
          <span v-if="personality.birthYear">
            {{ i18nData.born }}: {{ formatYear(personality.birthYear, true) }}
          </span>
          <span v-if="personality.deathYear" class="ml-4">
            {{ i18nData.died }}: {{ formatYear(personality.deathYear, true) }}
          </span>
        </div>

        <div v-if="personality.significantLocations.length > 0" class="mt-4">
          <h4 class="text-sm font-bold text-ink mb-2 uppercase">
            {{ i18nData.significantEvents }}
          </h4>
          <div class="space-y-2">
            <div
              v-for="(location, idx) in personality.significantLocations"
              :key="idx"
              class="text-xs text-ink/80 border-l-2 border-gold pl-2"
            >
              <span class="font-bold">{{ formatYear(location.year, true) }}:</span>
              {{ location.event[currentLanguage] }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useMapStore } from '@/stores/mapStore'
import { i18n } from '@/data/i18n'
import { formatYear as formatYearUtil } from '@/composables/useBSDates'
import { ceToBS } from '@/composables/useBSDates'
import type { Personality } from '@/types'

// Import personality portraits
import KaluPandeImg from '@/assets/icons/people/KajiKaluPandey.png'
import BanshuGurungImg from '@/assets/icons/people/BanshuGurung.png'
import BabaGorakhnathImg from '@/assets/icons/people/BabaGorakhnath.png'

const personalityImageMap: Record<string, string> = {
  'kalu-pande': KaluPandeImg,
  'banshu-gurung': BanshuGurungImg,
  'baba-gorakhnath': BabaGorakhnathImg
}

interface Props {
  personality: Personality | null
}

const props = defineProps<Props>()
defineEmits<{
  close: []
}>()

const store = useMapStore()
const currentLanguage = computed(() => store.currentLanguage as 'ne' | 'en')
const i18nData = computed(() => i18n[currentLanguage.value])

const personalityImage = computed(() => {
  if (!props.personality) return null
  return personalityImageMap[props.personality.id] || null
})

// Helper to format year (convert CE to BS)
function formatYear(year: number, useBS: boolean): string {
  if (useBS) {
    return formatYearUtil(ceToBS(year), true, currentLanguage.value)
  }
  return formatYearUtil(year, false, currentLanguage.value)
}
</script>
