<template>
  <div class="mb-4">
    <div class="relative">
      <input
        v-model="query"
        type="text"
        :placeholder="i18nData.searchPlaceholder || 'Search landmarks...'"
        class="w-full px-4 py-2 bg-parchment/90 border-2 border-[#8b6b55] rounded text-ink placeholder-gray-500 focus:outline-none focus:border-gold"
        @input="handleSearch"
      />
      <button
        v-if="query"
        @click="clearSearch"
        class="absolute right-2 top-1/2 -translate-y-1/2 text-ink/50 hover:text-ink"
        aria-label="Clear search"
      >
        <XMarkIcon class="w-5 h-5" />
      </button>
    </div>
    <div v-if="filteredResults.length > 0" class="mt-2 space-y-1">
      <button
        v-for="result in filteredResults"
        :key="result.id"
        @click="selectLandmark(result)"
        class="w-full text-left px-3 py-2 bg-parchment/50 hover:bg-parchment border border-[#8b6b55]/30 rounded text-sm text-ink"
      >
        {{ result.name[currentLanguage] }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { XMarkIcon } from '@heroicons/vue/24/outline'
import { useMapStore } from '@/stores/mapStore'
import { useLandmarks } from '@/composables/useLandmarks'
import { i18n } from '@/data/i18n'
import type { Landmark } from '@/types'

const store = useMapStore()
const currentLanguage = computed(() => store.currentLanguage as 'ne' | 'en')
const i18nData = computed(() => i18n[currentLanguage.value])
const { getVisibleLandmarks } = useLandmarks()

const query = ref('')
const filteredResults = ref<Landmark[]>([])

function handleSearch() {
  store.setSearchQuery(query.value)
  
  if (!query.value.trim()) {
    filteredResults.value = []
    return
  }

  // Timeline year is in BS, conversion happens in getVisibleLandmarks
  const visible = getVisibleLandmarks(store.activeTimelineYear)
  const searchLower = query.value.toLowerCase()
  
  filteredResults.value = visible.filter((landmark: Landmark) => {
    const nameNe = landmark.name.ne.toLowerCase()
    const nameEn = landmark.name.en.toLowerCase()
    const descNe = landmark.desc.ne.toLowerCase()
    const descEn = landmark.desc.en.toLowerCase()
    const type = landmark.type.toLowerCase()
    
    return (
      nameNe.includes(searchLower) ||
      nameEn.includes(searchLower) ||
      descNe.includes(searchLower) ||
      descEn.includes(searchLower) ||
      type.includes(searchLower)
    )
  }).slice(0, 5) // Limit to 5 results
}

function selectLandmark(landmark: Landmark) {
  store.setSelectedLandmark(landmark)
  store.setMapView(landmark.coords, 12)
  query.value = ''
  filteredResults.value = []
}

function clearSearch() {
  query.value = ''
  store.setSearchQuery('')
  filteredResults.value = []
}

watch(() => store.searchQuery, (newQuery) => {
  if (newQuery !== query.value) {
    query.value = newQuery
    handleSearch()
  }
})
</script>
