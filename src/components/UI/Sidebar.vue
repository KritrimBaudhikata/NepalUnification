<template>
  <aside
    id="sidebar"
    class="bg-[url('https://www.transparenttextures.com/patterns/old-map.png')] bg-parchment border-t-4 border-[#8b6b55] shadow-[0_-5px_25px_rgba(0,0,0,0.6)] text-ink flex flex-col relative"
  >
    <div class="scroll-cap"></div>
    <div class="bot-l corner"></div>
    <div class="bot-r corner"></div>

    <div class="scroll-content flex-1 p-4 flex flex-col gap-4">
      <!-- Search Bar -->
      <SearchBar />

        <!-- Strategic Landmarks Grid -->
        <div>
          <h2
            id="list-header"
            class="text-base md:text-lg font-bold border-b-2 border-ink mb-3 pb-1 text-ink uppercase tracking-wider font-cinzel"
          >
            {{ i18nData.listHeader }}
          </h2>
          <div
            id="landmark-list"
            class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2"
          >
            <LandmarkCard
              v-for="landmark in visibleLandmarks"
              :key="landmark.id"
              :landmark="landmark"
              @click="handleLandmarkClick(landmark)"
            />
          </div>
        </div>

        <!-- War Diary -->
        <div class="diary-section bg-black/5 p-3 rounded border border-dashed border-[#8b6b55] shadow-[inset_0_0_10px_rgba(0,0,0,0.05)]">
          <h3
            id="ctx-header"
            class="font-bold mb-1 text-[10px] md:text-xs tracking-widest text-[#8b6b55] uppercase"
          >
            {{ i18nData.ctxHeader }}
          </h3>
          <div
            id="ctx-body"
            class="text-[11px] md:text-sm leading-relaxed italic text-ink/80"
          >
            {{ i18nData.ctxBody }}
          </div>
        </div>

        <!-- Stats Panel -->
        <StatsPanel />

        <!-- Audio Controls -->
        <AudioControls />
    </div>
  </aside>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useMapStore } from '@/stores/mapStore'
import { useLandmarks } from '@/composables/useLandmarks'
import { i18n } from '@/data/i18n'
import LandmarkCard from './LandmarkCard.vue'
import SearchBar from './SearchBar.vue'
import StatsPanel from './StatsPanel.vue'
import AudioControls from './AudioControls.vue'
import type { Landmark } from '@/types'

const store = useMapStore()
const currentLanguage = computed(() => store.currentLanguage as 'ne' | 'en')
const activeTimelineYear = computed(() => store.activeTimelineYear)
const i18nData = computed(() => i18n[currentLanguage.value])

const { getVisibleLandmarks } = useLandmarks()
// Timeline year is in BS, conversion happens in getVisibleLandmarks
const visibleLandmarks = computed(() =>
  getVisibleLandmarks(activeTimelineYear.value)
)

function handleLandmarkClick(landmark: Landmark) {
  store.setSelectedLandmark(landmark)
  store.setMapView(landmark.coords, 12)
}
</script>

<style scoped>
.scroll-cap {
  height: 8px;
  background: #3e2723;
  width: 100%;
  border: 1px solid var(--gold);
  flex-shrink: 0;
}

.corner {
  position: absolute;
  width: 25px;
  height: 25px;
  border: 3px solid var(--gold);
  pointer-events: none;
}

.bot-l {
  bottom: -4px;
  left: -4px;
  border-right: none;
  border-top: none;
}

.bot-r {
  bottom: -4px;
  right: -4px;
  border-left: none;
  border-top: none;
}

.scroll-content::-webkit-scrollbar {
  width: 6px;
}

.scroll-content::-webkit-scrollbar-thumb {
  background: #8b6b55;
  border-radius: 10px;
}
</style>
