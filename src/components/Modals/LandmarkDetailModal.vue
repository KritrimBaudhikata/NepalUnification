<template>
  <div
    v-if="landmark"
    class="fixed inset-0 bg-black/60 flex items-center justify-center z-[2000]"
    @click.self="$emit('close')"
  >
    <div
      class="bg-parchment border-4 border-gold p-6 rounded-lg shadow-2xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto"
    >
      <div class="flex justify-between items-start mb-4">
        <div class="flex items-start gap-4 flex-1">
          <img
            v-if="landmarkImage"
            :src="landmarkImage"
            :alt="landmark.name[currentLanguage]"
            class="w-32 h-32 object-contain rounded border-2 border-gold flex-shrink-0"
          />
          <div class="flex-1">
            <h3 class="text-2xl font-bold text-ink font-cinzel uppercase mb-1">
              {{ landmark.name[currentLanguage] }}
            </h3>
            <p class="text-sm font-bold uppercase tracking-wider text-[#5d4a3e] border-b border-[#d9c5b2] mb-2 pb-1">
              {{ getLandmarkTypeLabel(landmark.type) }}
            </p>
            <p class="text-base leading-relaxed text-ink/80 mb-2">
              {{ landmark.desc[currentLanguage] }}
            </p>
            <div v-if="landmark.conquestYear" class="text-sm text-[#5d4a3e] italic">
              {{ i18nData.conquestYear }}: {{ landmark.conquestYear }}
            </div>
          </div>
        </div>
        <button
          @click="$emit('close')"
          class="text-ink/50 hover:text-ink text-3xl flex-shrink-0"
        >
          ×
        </button>
      </div>

      <div v-if="landmark.stories && landmark.stories.length > 0" class="mt-6">
        <h4 class="text-lg font-bold uppercase text-[#5d4a3e] mb-3 border-b-2 border-[#d9c5b2] pb-2">
          {{ i18nData.historicalStories }}
        </h4>
        <div class="space-y-4">
          <div
            v-for="(story, idx) in landmark.stories"
            :key="idx"
            class="bg-black/5 p-4 rounded border border-dashed border-[#8b6b55]"
          >
            <h5 class="text-base font-semibold text-ink mb-2">{{ story.title[currentLanguage] }}</h5>
            <p class="text-sm leading-relaxed text-ink/80 italic">{{ story.content[currentLanguage] }}</p>
            <p v-if="story.year" class="text-xs text-[#5d4a3e] mt-2 italic">
              {{ formatYear(story.year) }}
            </p>
          </div>
        </div>
      </div>

      <div v-if="quote" class="mt-6 pt-6 border-t-2 border-gold bg-gold/10 p-4 rounded">
        <p class="text-base italic text-ink/90 mb-2">"{{ quote.quote[currentLanguage] }}"</p>
        <p class="text-sm text-ink/60">— {{ quote.context[currentLanguage] }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useMapStore } from '@/stores/mapStore'
import { i18n } from '@/data/i18n'
import { dibyopadeshQuotes } from '@/data/dibyopadesh'
import { formatYear as formatYearUtil } from '@/composables/useBSDates'
import type { Landmark } from '@/types'

// Import landmark images
import GorkhaImg from '@/assets/icons/landmarks/GorkhaNobg.png'
import ChandragiriImg from '@/assets/icons/landmarks/Chandragiri.png'
import KathmanduImg from '@/assets/icons/landmarks/Kathmandu.png'
import PatanImg from '@/assets/icons/landmarks/Patan.png'
import BhaktapurImg from '@/assets/icons/landmarks/Bhaktapur.png'
import PashupatinathImg from '@/assets/icons/landmarks/Pashupatinath.png'
import MakwanpurImg from '@/assets/icons/landmarks/Makwanpurgadhi_nobg.png'
import SindhuliGadhiImg from '@/assets/icons/landmarks/SindhuliGadhi.png'
import BaghBhairavImg from '@/assets/icons/landmarks/BaghBhairav.png'
import HariharpurGadhiImg from '@/assets/icons/landmarks/HariharupurGadhi.png'
import LamjungImg from '@/assets/icons/landmarks/Lamjung.png'
import NuwakotImg from '@/assets/icons/landmarks/Nuwakot.png'

const landmarkImageMap: Record<string, string> = {
  'gorkha-durbar': GorkhaImg,
  'chandragiri': ChandragiriImg,
  'kathmandu-durbar': KathmanduImg,
  'patan-durbar': PatanImg,
  'bhaktapur-durbar': BhaktapurImg,
  'pashupatinath': PashupatinathImg,
  'makwanpur': MakwanpurImg,
  'sindhuli-gadhi': SindhuliGadhiImg,
  'baghbhairav': BaghBhairavImg,
  'hariharpur-gadhi': HariharpurGadhiImg,
  'lamjung': LamjungImg,
  'nuwakot': NuwakotImg
}

interface Props {
  landmark: Landmark | null
}

const props = defineProps<Props>()
defineEmits<{
  close: []
}>()

const store = useMapStore()
const currentLanguage = computed(() => store.currentLanguage as 'ne' | 'en')
const i18nData = computed(() => i18n[currentLanguage.value])

const landmarkImage = computed(() => {
  if (!props.landmark) return null
  return landmarkImageMap[props.landmark.id] || null
})

const quote = computed(() => {
  if (!props.landmark) return null
  return dibyopadeshQuotes.find((q: any) => q.landmarkId === props.landmark!.id) || null
})

function getLandmarkTypeLabel(type: string): string {
  const types = i18nData.value.landmarkTypes
  return types[type as keyof typeof types] || type
}

function formatYear(year: number): string {
  return formatYearUtil(year, false, currentLanguage.value)
}
</script>

<style scoped>
/* Modal styles are handled by Tailwind classes */
</style>
