<template>
  <div
    class="absolute top-4 left-4 bg-[rgba(43,31,28,0.95)] border-2 border-gold p-3 rounded-lg shadow-lg z-[1000]"
  >
    <h4 class="text-xs font-bold text-gold uppercase mb-2 font-cinzel">
      {{ i18nData.layersTitle }}
    </h4>
    <div class="space-y-2">
      <label
        v-for="(enabled, layer) in baseLayers"
        :key="layer"
        class="flex items-center gap-2 text-xs text-parchment cursor-pointer"
      >
        <input
          type="checkbox"
          :checked="enabled"
          @change="toggleLayer(String(layer) as keyof LayerConfig)"
          class="w-4 h-4 accent-gold"
        />
        <span>{{ getLayerLabel(layer) }}</span>
      </label>
      <!-- Toggle buttons for additional features -->
      <div class="pt-2 border-t border-gold/30 mt-2 space-y-1">
        <label class="flex items-center gap-2 text-xs text-parchment cursor-pointer">
          <input
            type="checkbox"
            :checked="store.visibleLayers.influenceHeatmap"
            @change="store.toggleLayer('influenceHeatmap')"
            class="w-4 h-4 accent-gold"
          />
          <span>{{ i18nData.influenceHeatmap }}</span>
        </label>
        <label class="flex items-center gap-2 text-xs text-parchment cursor-pointer">
          <input
            type="checkbox"
            :checked="store.visibleLayers.allianceNetwork"
            @change="store.toggleLayer('allianceNetwork')"
            class="w-4 h-4 accent-gold"
          />
          <span>{{ i18nData.allianceNetwork }}</span>
        </label>
        <label class="flex items-center gap-2 text-xs text-parchment cursor-pointer">
          <input
            type="checkbox"
            :checked="store.visibleLayers.culturalZones"
            @change="store.toggleLayer('culturalZones')"
            class="w-4 h-4 accent-gold"
          />
          <span>{{ i18nData.culturalZones || 'Cultural Zones' }}</span>
        </label>
        <label class="flex items-center gap-2 text-xs text-parchment cursor-pointer">
          <input
            type="checkbox"
            :checked="store.visibleLayers.fogOfWar"
            @change="store.toggleLayer('fogOfWar')"
            class="w-4 h-4 accent-gold"
          />
          <span>{{ i18nData.fogOfWar }}</span>
        </label>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useMapStore } from '@/stores/mapStore'
import { i18n } from '@/data/i18n'
import type { LayerConfig } from '@/types'

const store = useMapStore()
const currentLanguage = computed(() => store.currentLanguage as 'ne' | 'en')
const visibleLayers = computed(() => store.visibleLayers)
const i18nData = computed(() => i18n[currentLanguage.value])

// Base layers that are shown in the main section (exclude advanced layers)
const baseLayers = computed(() => {
  const { influenceHeatmap, allianceNetwork, culturalZones, fogOfWar, ...base } = visibleLayers.value
  return base
})

function toggleLayer(layer: keyof LayerConfig) {
  store.toggleLayer(layer)
}

function getLayerLabel(layer: string): string {
  const labels: Record<string, { ne: string; en: string }> = {
    terrain: { ne: 'भू-भाग', en: 'Terrain' },
    modernBorders: { ne: 'आधुनिक सीमा', en: 'Modern Borders' },
    historicalBoundaries: { ne: 'ऐतिहासिक सीमा', en: 'Historical Boundaries' },
    riverLabels: { ne: 'नदी लेबल', en: 'River Labels' },
    influenceHeatmap: { ne: 'प्रभाव हिटम्याप', en: 'Influence Heatmap' },
    allianceNetwork: { ne: 'गठबन्धन नेटवर्क', en: 'Alliance Network' },
    culturalZones: { ne: 'सांस्कृतिक क्षेत्र', en: 'Cultural Zones' },
    fogOfWar: { ne: 'युद्धको धुवाँ', en: 'Fog of War' }
  }
  
  return labels[layer]?.[currentLanguage.value] || layer
}
</script>
