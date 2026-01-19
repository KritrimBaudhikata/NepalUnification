<template>
  <div class="game-card" @click="$emit('click', landmark)">
    <div class="landmark-icon-wrapper">
      <img
        v-if="landmarkImage"
        :src="landmarkImage"
        :alt="landmark.name[currentLanguage]"
        class="landmark-icon-image"
      />
      <span v-else class="text-base md:text-xl opacity-80">{{ landmark.icon }}</span>
    </div>
    <div class="overflow-hidden">
      <div
        class="font-bold text-[10px] md:text-xs text-ink truncate"
      >
        {{ landmark.name[currentLanguage] }}
      </div>
      <div
        class="text-[8px] md:text-[9px] uppercase text-gray-500 font-bold tracking-tighter"
      >
        {{ getLandmarkTypeLabel(landmark.type) }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useMapStore } from '@/stores/mapStore'
import { i18n } from '@/data/i18n'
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
  landmark: Landmark
}

const props = defineProps<Props>()
defineEmits<{
  click: [landmark: Landmark]
}>()

const store = useMapStore()
const currentLanguage = computed(() => store.currentLanguage as 'ne' | 'en')
const i18nData = computed(() => i18n[currentLanguage.value])

const landmarkImage = computed(() => {
  return landmarkImageMap[props.landmark.id] || null
})

function getLandmarkTypeLabel(type: string): string {
  return i18nData.value.landmarkTypes[type as keyof typeof i18nData.value.landmarkTypes] || type
}
</script>

<style scoped>
.game-card {
  background: rgba(139, 107, 85, 0.1);
  border: 1px solid rgba(139, 107, 85, 0.3);
  padding: 0.5rem;
  border-radius: 4px;
  transition: all 0.2s;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.6rem;
}

.game-card:hover {
  background: rgba(197, 160, 89, 0.2);
  border-color: var(--gold);
  transform: translateY(-2px);
}

.landmark-icon-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  flex-shrink: 0;
}

.landmark-icon-image {
  width: 100%;
  height: 100%;
  object-fit: contain;
}
</style>
