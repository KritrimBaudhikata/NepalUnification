<template>
  <div
    class="bg-[rgba(43,31,28,0.95)] shadow-lg h-full flex flex-col"
  >
    <div class="px-4 py-2 flex-shrink-0">
      <div class="flex items-center justify-between mb-3">
        <h3 class="text-sm font-bold text-gold uppercase tracking-wider font-cinzel">
          {{ i18nData?.timelineTitle || 'Timeline' }}
        </h3>
        <div class="flex items-center gap-2">
          <button
            @click="togglePlay"
            class="game-btn text-xs px-3 py-1 flex items-center gap-1"
            :class="{ active: isPlaying }"
          >
            <PlayIcon v-if="!isPlaying" class="w-4 h-4" />
            <PauseIcon v-else class="w-4 h-4" />
          </button>
          <span class="text-gold text-sm font-bold">{{ formattedYear }}</span>
        </div>
      </div>

      <div class="relative flex items-center gap-2 flex-shrink-0">
        <button
          @click="decrementYear"
          class="game-btn text-xs px-2 py-1 flex-shrink-0"
          :disabled="sliderValue <= minYear"
        >
          −
        </button>
        <div class="flex-1 relative">
          <input
            v-model.number="sliderValue"
            @input="handleSliderChange"
            type="range"
            :min="minYear"
            :max="maxYear"
            step="1"
            class="w-full h-2 bg-[#5d4a3e] rounded-lg appearance-none cursor-pointer slider"
          />
          <div class="flex justify-between mt-2 text-[10px] text-gold/70">
            <span>{{ formatYear(minYear, true, currentLanguage) }}</span>
            <span>{{ formatYear(maxYear, true, currentLanguage) }}</span>
          </div>
        </div>
        <button
          @click="incrementYear"
          class="game-btn text-xs px-2 py-1 flex-shrink-0"
          :disabled="sliderValue >= maxYear"
        >
          +
        </button>
      </div>
    </div>

    <div 
      v-if="currentEvents.length > 0" 
      ref="eventsListRef"
      class="mt-3 pt-3 border-t border-gold/30 space-y-2 flex-1 overflow-y-auto px-4 pb-2 min-h-0 timeline-events-scroll"
      @wheel.passive="handleWheel"
      style="overscroll-behavior-y: auto;"
    >
      <div
        v-for="event in currentEvents"
        :key="event.id"
        class="border-l-2 border-gold/50 pl-2 cursor-pointer hover:bg-gold/10 transition-colors rounded p-2"
        @click="handleEventClick(event)"
      >
        <div class="text-[10px] text-gold/80 mb-1">
          {{ formatEventDate(event, currentLanguage) }}
        </div>
        <p class="text-xs font-semibold text-parchment mb-1">
          {{ event.event[currentLanguage] }}
        </p>
        <p class="text-[10px] text-parchment/70 italic leading-relaxed">
          {{ event.significance[currentLanguage] }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onUnmounted } from 'vue'
import { PlayIcon, PauseIcon } from '@heroicons/vue/24/solid'
import { useMapStore } from '@/stores/mapStore'
import { i18n } from '@/data/i18n'
import { getEventsForYear, formatEventDate, getEventsBySeason } from '@/data/timelineEvents'
import { formatYear } from '@/composables/useBSDates'
import { landmarks } from '@/data/landmarks'
import type { TimelineEvent } from '@/data/timelineEvents'

const eventsListRef = ref<HTMLElement | null>(null)

const store = useMapStore()
const currentLanguage = computed(() => store.currentLanguage as 'ne' | 'en')
const activeYear = computed(() => store.activeTimelineYear)
const isPlaying = computed(() => store.isTimelinePlaying)
const i18nData = computed(() => {
  try {
    return i18n[currentLanguage.value] || i18n.en
  } catch {
    return i18n.en
  }
})
const useBSDates = computed(() => store.useBSDates ?? true)

// Timeline range: Prithvi Narayan Shah's birth (1779 BS) to death (1831 BS)
const minYear = 1779
const maxYear = 1831

const sliderValue = ref(store.activeTimelineYear || minYear)

// Initialize if store value is outside range
if (sliderValue.value < minYear || sliderValue.value > maxYear) {
  sliderValue.value = minYear
  store.setTimelineYear(minYear)
}

let playInterval: number | null = null
let currentSeasonIndex = 0 // Track current season (0-4: spring, summer, monsoon, autumn, winter)
// Map our internal seasons to store Season type (monsoon, winter, pre-monsoon, post-monsoon)
const seasons: ('spring' | 'summer' | 'monsoon' | 'autumn' | 'winter')[] = ['spring', 'summer', 'monsoon', 'autumn', 'winter']
const seasonToStoreType: Record<string, 'monsoon' | 'winter' | 'pre-monsoon' | 'post-monsoon'> = {
  spring: 'pre-monsoon',
  summer: 'pre-monsoon',
  monsoon: 'monsoon',
  autumn: 'post-monsoon',
  winter: 'winter'
}

const formattedYear = computed(() => {
  return formatYear(sliderValue.value, useBSDates.value, currentLanguage.value)
})

const currentEvents = computed(() => {
  try {
    return getEventsForYear(activeYear.value)
  } catch (error) {
    console.error('Error getting events for year:', error)
    return []
  }
})

function handleSliderChange() {
  store.setTimelineYear(sliderValue.value)
}

function incrementYear() {
  if (sliderValue.value < maxYear) {
    sliderValue.value++
    store.setTimelineYear(sliderValue.value)
  }
}

function decrementYear() {
  if (sliderValue.value > minYear) {
    sliderValue.value--
    store.setTimelineYear(sliderValue.value)
  }
}

function togglePlay() {
  if (isPlaying.value) {
    stopPlay()
  } else {
    startPlay()
  }
}

function startPlay() {
  if (playInterval) {
    clearInterval(playInterval)
  }
  store.setIsTimelinePlaying(true)
  
  // Reset season index when starting
  currentSeasonIndex = 0
  
  function advanceTimeline() {
    // Fast-forward logic: Years 1779-1794 BS (no significant events) advance at 0.5 seconds per year
    const isEarlyYear = sliderValue.value >= 1779 && sliderValue.value < 1794
    if (isEarlyYear) {
      // Fast-forward: skip seasons, advance by year
      if (sliderValue.value >= maxYear) {
        stopPlay()
        return
      }
      sliderValue.value++
      store.setTimelineYear(sliderValue.value)
      playInterval = window.setTimeout(advanceTimeline, 500) // 0.5 seconds per year
      return
    }
    
    // Normal flow: Get events for current year and season
    const eventsBySeason = getEventsBySeason(sliderValue.value)
    const currentSeason = seasons[currentSeasonIndex] as 'spring' | 'summer' | 'monsoon' | 'autumn' | 'winter' | undefined
    if (!currentSeason) {
      // Safety check - reset if invalid
      currentSeasonIndex = 0
      return
    }
    
    const currentSeasonEvents = eventsBySeason.find(s => s.season === currentSeason)?.events || []
    
    // Move to next season
    currentSeasonIndex++
    
    // If we've gone through all seasons, move to next year
    if (currentSeasonIndex >= seasons.length) {
      currentSeasonIndex = 0
      if (sliderValue.value >= maxYear) {
        stopPlay()
        return
      }
      sliderValue.value++
      store.setTimelineYear(sliderValue.value)
    }
    
    // Update store with current season (map to store Season type)
    const storeSeason: 'monsoon' | 'winter' | 'pre-monsoon' | 'post-monsoon' = seasonToStoreType[currentSeason] || 'winter'
    store.setSeason(storeSeason)
    
    // Check if there are events for current season
    const hasEvents = currentSeasonEvents.length > 0
    
    // Pause longer at event seasons (8 seconds) vs non-event seasons (1.5 seconds)
    const pauseDuration = hasEvents ? 8000 : 1500
    
    playInterval = window.setTimeout(advanceTimeline, pauseDuration)
  }
  
  // Start with appropriate pause duration based on year
  const isEarlyYear = sliderValue.value >= 1779 && sliderValue.value < 1794
  if (isEarlyYear) {
    // Fast-forward mode
    playInterval = window.setTimeout(advanceTimeline, 500)
  } else {
    // Normal seasonal mode
    const eventsBySeason = getEventsBySeason(sliderValue.value)
    const currentSeason = seasons[currentSeasonIndex]
    const currentSeasonEvents = eventsBySeason.find(s => s.season === currentSeason)?.events || []
    const hasEvents = currentSeasonEvents.length > 0
    const initialPause = hasEvents ? 8000 : 1500
    playInterval = window.setTimeout(advanceTimeline, initialPause)
  }
}

function stopPlay() {
  store.setIsTimelinePlaying(false)
  if (playInterval) {
    clearTimeout(playInterval)
    playInterval = null
  }
}

function handleEventClick(event: TimelineEvent) {
  if (event.landmarkId) {
    const landmark = landmarks.find((l: any) => l.id === event.landmarkId)
    if (landmark) {
      console.log(`Focusing on landmark: ${landmark.name.en} (${landmark.id}) at [${landmark.coords[0]}, ${landmark.coords[1]}]`)
      // Verify we found the correct landmark
      if (landmark.id !== event.landmarkId) {
        console.error(`Landmark ID mismatch! Expected ${event.landmarkId}, got ${landmark.id}`)
      }
      store.setSelectedLandmark(landmark)
      store.setMapView(landmark.coords, 12)
    } else {
      console.warn(`Landmark not found for event ${event.id}: landmarkId=${event.landmarkId}`)
      console.log('Available landmark IDs:', landmarks.map((l: any) => l.id))
    }
  }
}

function handleWheel(event: WheelEvent) {
  if (!eventsListRef.value) return
  
  const element = eventsListRef.value
  const { scrollTop, scrollHeight, clientHeight } = element
  const deltaY = event.deltaY
  
  // Small threshold to account for rounding
  const threshold = 2
  
  // Check if we can scroll in the direction of the wheel
  const isAtTop = scrollTop <= threshold
  const isAtBottom = scrollTop >= scrollHeight - clientHeight - threshold
  
  // If scrolling down and at bottom, or scrolling up and at top, don't stop propagation
  // This allows the scroll to continue to the main page
  if ((deltaY > 0 && isAtBottom) || (deltaY < 0 && isAtTop)) {
    // Let it propagate to main page - don't stop it
    return
  }
  
  // Otherwise, stop propagation so it only scrolls the timeline
  event.stopPropagation()
}

watch(activeYear, (newYear) => {
  if (sliderValue.value !== newYear) {
    sliderValue.value = newYear
  }
})

watch(isPlaying, (playing) => {
  if (!playing && playInterval) {
    stopPlay()
  }
})

onUnmounted(() => {
  stopPlay()
})
</script>

<style scoped>
.slider::-webkit-slider-thumb {
  appearance: none;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: var(--gold);
  cursor: pointer;
  border: 2px solid #1a1412;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
}

.slider::-moz-range-thumb {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: var(--gold);
  cursor: pointer;
  border: 2px solid #1a1412;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
}

button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Hide scrollbar for timeline events list but keep functionality */
.timeline-events-scroll {
  scrollbar-width: none; /* Firefox */
  -ms-overflow-style: none; /* IE and Edge */
}

.timeline-events-scroll::-webkit-scrollbar {
  display: none; /* Chrome, Safari, Opera */
}
</style>
