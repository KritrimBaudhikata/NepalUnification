<template>
  <div
    v-if="showGlobalContext"
    class="absolute top-4 right-4 bg-[rgba(43,31,28,0.95)] border-2 border-gold p-3 rounded-lg shadow-lg z-[1500] max-w-xs"
  >
      <h4 class="text-xs font-bold text-gold uppercase mb-2 font-cinzel">
        {{ i18nData.globalContextTitle }}
      </h4>
    <div class="space-y-2 text-[10px] text-parchment">
      <div class="flex items-start gap-2">
        <span class="text-lg">🏔️</span>
        <div>
          <div class="font-bold">{{ i18nData.qingEmpire }}</div>
          <div class="text-[9px] text-parchment/70 italic">
            {{ i18nData.qingEmpireDesc }}
          </div>
        </div>
      </div>
      <div class="flex items-start gap-2">
        <span class="text-lg">🏴</span>
        <div>
          <div class="font-bold">{{ i18nData.britishEIC }}</div>
          <div class="text-[9px] text-parchment/70 italic">
            {{ i18nData.britishEICDesc }}
          </div>
        </div>
      </div>
      <div class="pt-2 border-t border-gold/30 text-[9px] text-gold/80">
        {{ i18nData.yamBetweenBoulders }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useMapStore } from '@/stores/mapStore'
import { i18n } from '@/data/i18n'

const store = useMapStore()
const currentLanguage = computed(() => store.currentLanguage as 'ne' | 'en')
const i18nData = computed(() => i18n[currentLanguage.value])
const showGlobalContext = computed(() => store.visibleLayers.historicalBoundaries)
</script>
