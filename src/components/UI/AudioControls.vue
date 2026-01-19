<template>
  <div class="bg-[rgba(43,31,28,0.95)] border-2 border-gold p-3 rounded-lg shadow-lg">
    <div class="flex items-center justify-between mb-2">
      <h4 class="text-xs font-bold text-gold uppercase font-cinzel">
        {{ i18nData.audioTitle }}
      </h4>
      <button
        @click="toggleAudio"
        class="game-btn text-xs px-2 py-1"
        :class="{ active: audioEnabled }"
      >
        {{ audioEnabled ? '🔊' : '🔇' }}
      </button>
    </div>
    <div v-if="audioEnabled" class="space-y-2 text-[10px] text-parchment">
      <label class="flex items-center gap-2 cursor-pointer">
        <input
          v-model.number="volume"
          type="range"
          min="0"
          max="100"
          step="10"
          class="flex-1 accent-gold"
        />
        <span class="text-xs text-gold w-8">{{ volume }}%</span>
      </label>
      <div class="text-[9px] text-parchment/70 italic">
        {{ i18nData.soundEffectsEnabled }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue'
import { useMapStore } from '@/stores/mapStore'
import { i18n } from '@/data/i18n'
// import { Howl } from 'howler' // TODO: Install @types/howler or add type declarations

const store = useMapStore()
const currentLanguage = computed(() => store.currentLanguage as 'ne' | 'en')
const i18nData = computed(() => i18n[currentLanguage.value])
const audioEnabled = computed(() => store.audioEnabled)

const volume = ref(50)
// eslint-disable-next-line @typescript-eslint/no-explicit-any
let currentSound: any = null // Howl type - install @types/howler

function toggleAudio() {
  store.toggleAudio()
}

watch(volume, (newVolume) => {
  if (currentSound) {
    currentSound.volume(newVolume / 100)
  }
})

watch(audioEnabled, (enabled) => {
  if (!enabled && currentSound) {
    currentSound.stop()
    currentSound = null
  }
})
</script>
