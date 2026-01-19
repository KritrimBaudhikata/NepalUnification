<template>
  <div id="app" class="min-h-screen w-full max-w-full bg-[#0f0a09] overflow-x-hidden">
    <Header class="flex-shrink-0 sticky top-0 z-50" />
    <!-- Main content area: Map (75%) and Timeline (25%) - Fixed height, never shrinks -->
    <div class="flex flex-col md:flex-row min-h-0 overflow-hidden flex-shrink-0" style="height: 60vh;">
      <!-- Map: 75% on desktop/tablet, full width on mobile -->
      <MapContainer class="flex-[3] h-full" />
      <!-- Timeline: 25% on desktop/tablet, hidden on mobile -->
      <div class="hidden md:block md:flex-[1] h-full overflow-hidden bg-[rgba(43,31,28,0.95)] border-l-2 border-gold">
        <Timeline />
      </div>
    </div>
    <!-- State Power Chart below map - part of main scroll -->
    <div class="hidden md:block border-t-2 border-gold">
      <div class="bg-[rgba(43,31,28,0.95)] p-4">
        <StatePowerMeter />
      </div>
    </div>
    <!-- Bottom section: Sidebar content (landmarks, war diary, stats, audio) - Part of main scroll -->
    <div class="hidden md:block border-t-2 border-gold">
      <Sidebar />
    </div>
    <!-- Mobile timeline -->
    <div class="md:hidden border-t-2 border-gold">
      <Timeline />
    </div>
    <!-- Mobile: Show sidebar content -->
    <div class="md:hidden border-t-2 border-gold">
      <Sidebar />
    </div>
    <HeroProfile
      v-if="selectedPersonality"
      :personality="selectedPersonality"
      @close="closeHeroProfile"
    />
    <LandmarkDetailModal
      v-if="selectedLandmark"
      :landmark="selectedLandmark"
      @close="closeLandmarkDetail"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useMapStore } from './stores/mapStore'
import { personalities } from './data/personalities'
import Header from './components/UI/Header.vue'
import MapContainer from './components/Map/MapContainer.vue'
import Sidebar from './components/UI/Sidebar.vue'
import HeroProfile from './components/Modals/HeroProfile.vue'
import LandmarkDetailModal from './components/Modals/LandmarkDetailModal.vue'
import Timeline from './components/UI/Timeline.vue'
import StatePowerMeter from './components/UI/StatePowerMeter.vue'

const store = useMapStore()

const selectedPersonality = computed(() => {
  if (!store.selectedPersonality) return null
  return personalities.find((p) => p.id === store.selectedPersonality) || null
})

const selectedLandmark = computed(() => store.selectedLandmark)

function closeHeroProfile() {
  store.setSelectedPersonality(null)
}

function closeLandmarkDetail() {
  store.setSelectedLandmark(null)
}
</script>

<style scoped>
#app {
  font-family: 'Mukta', 'Spectral', serif;
}
</style>
