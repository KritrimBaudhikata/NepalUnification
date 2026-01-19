<template>
  <header
    id="game-header"
    class="p-3 flex flex-row items-center justify-between bg-gradient-to-b from-[#4a3728] to-[#2b1f1c] border-[3px] border-gold border-b-[5px] border-b-[#1a1412] shadow-[0_10px_20px_rgba(0,0,0,0.8)] relative flex-shrink-0 z-[100]"
  >
    <div class="top-l corner"></div>
    <div class="top-r corner"></div>

    <div class="flex items-center gap-4">
      <div
        class="w-10 h-10 md:w-14 md:h-14 rounded-full border-4 border-gold bg-[#3e2723] flex items-center justify-center shadow-lg flex-shrink-0"
      >
        <span class="text-2xl md:text-3xl">👑</span>
      </div>
      <div>
        <h1
          id="main-title"
          class="text-base md:text-2xl font-black text-gold leading-none font-cinzel uppercase tracking-wider"
        >
          {{ i18nData.mainTitle }}
        </h1>
        <p
          id="sub-title"
          class="text-[8px] md:text-xs text-[#a69182] italic mt-1"
        >
          {{ i18nData.subTitle }}
        </p>
      </div>
    </div>

    <div class="flex gap-2">
      <button
        @click="setLanguage('ne')"
        id="btn-ne"
        :class="['game-btn', 'text-xs', { active: currentLanguage === 'ne' }]"
      >
        नेपाली
      </button>
      <button
        @click="setLanguage('en')"
        id="btn-en"
        :class="['game-btn', 'text-xs', { active: currentLanguage === 'en' }]"
      >
        EN
      </button>
    </div>
  </header>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useMapStore } from '@/stores/mapStore'
import { i18n } from '@/data/i18n'

const store = useMapStore()
const currentLanguage = computed(() => store.currentLanguage as 'ne' | 'en')
const i18nData = computed(() => i18n[currentLanguage.value])

function setLanguage(lang: 'ne' | 'en') {
  store.setLanguage(lang)
  document.documentElement.lang = lang
  document.body.style.fontFamily =
    lang === 'ne' ? "'Mukta', sans-serif" : "'Spectral', serif"
}
</script>

<style scoped>
.corner {
  position: absolute;
  width: 25px;
  height: 25px;
  border: 3px solid var(--gold);
  pointer-events: none;
}

.top-l {
  top: -4px;
  left: -4px;
  border-right: none;
  border-bottom: none;
}

.top-r {
  top: -4px;
  right: -4px;
  border-left: none;
  border-bottom: none;
}
</style>
