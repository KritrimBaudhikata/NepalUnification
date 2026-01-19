<template>
  <div
    id="map-frame"
    class="relative border-[6px] border-[#3e2723] shadow-[inset_0_0_80px_rgba(0,0,0,0.6),0_0_30px_rgba(0,0,0,0.5)] bg-map-bg rounded overflow-hidden h-full w-full"
  >
    <div ref="mapContainer" id="map" class="h-full w-full z-[1] bg-map-bg"></div>
    <MapRoutes :map="map" />
    <TimelineAnimations v-if="map" :map="map" />
    <MapLayers />
    <InfluenceHeatmap :map="map" />
    <AllianceNetwork :map="map" />
    <FogOfWar :map="map" />
    <CulturalZones :map="map" />
    <GlobalContext />
    <SiegeIndicator :map="map" />

    <!-- Legend -->
    <div
      class="absolute bottom-4 left-4 hud-overlay pointer-events-none hidden md:block"
    >
        <h4
          id="legend-title"
          class="text-[9px] font-bold text-gold border-b border-gold/30 mb-2 uppercase"
        >
          {{ i18nData.legendTitle }}
        </h4>
        <div id="legend" class="flex gap-4 flex-wrap">
          <div
            v-for="(label, key) in i18nData.legend"
            :key="String(key)"
            class="flex items-center gap-1.5"
          >
          <span
            :class="[
              'w-2 h-2 rounded-full',
              {
                'bg-[#991b1b]': key === 'gorkha',
                'bg-[#92400e]': key === 'chaubise',
                'bg-[#6b21a8]': key === 'holy',
                'bg-[#854d0e]': key === 'durbars',
                'bg-[#166534]': key === 'strategic'
              }
            ]"
          ></span>
          <span class="text-white text-[7px] uppercase font-bold tracking-tight">
            {{ label }}
          </span>
        </div>
      </div>
    </div>

    <!-- Compass -->
    <div
      class="absolute top-4 right-4 pointer-events-none opacity-30 hidden md:block"
    >
      <div
        class="w-14 h-14 border-2 border-gold rounded-full flex items-center justify-center"
      >
        <span class="text-gold font-bold text-base">N</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, computed, watch } from 'vue'
import L from 'leaflet'
import { useMapStore } from '@/stores/mapStore'
import { useLandmarks } from '@/composables/useLandmarks'
import { i18n } from '@/data/i18n'
import { personalities } from '@/data/personalities'
import { dibyopadeshQuotes } from '@/data/dibyopadesh'
import MapRoutes from './MapRoutes.vue'
import TimelineAnimations from './TimelineAnimations.vue'
import MapLayers from './MapLayers.vue'
import InfluenceHeatmap from './InfluenceHeatmap.vue'
import AllianceNetwork from './AllianceNetwork.vue'
import FogOfWar from './FogOfWar.vue'
import CulturalZones from './CulturalZones.vue'
import GlobalContext from '../Overlays/GlobalContext.vue'
import SiegeIndicator from '../Overlays/SiegeIndicator.vue'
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

const mapContainer = ref<HTMLElement | null>(null)
const map = ref<L.Map | null>(null)
const markers: L.Marker[] = []
const riverLabels: L.Marker[] = []
let valleyClusterLabel: L.Marker | null = null
const hoverTimeouts: Map<L.Marker, NodeJS.Timeout> = new Map()

const store = useMapStore()
const currentLanguage = computed(() => store.currentLanguage as 'ne' | 'en')
const activeTimelineYear = computed(() => store.activeTimelineYear)
const mapCenter = computed(() => store.mapCenter)
const mapZoom = computed(() => store.mapZoom)
const selectedLandmark = computed(() => store.selectedLandmark)
const i18nData = computed(() => i18n[currentLanguage.value])

const { getVisibleLandmarks } = useLandmarks()

// River labeling locations
const riverLabelsData = [
  { name: { ne: 'त्रिशूली नदी', en: 'Trishuli River' }, pos: [27.85, 84.85] },
  {
    name: { ne: 'मर्स्याङ्दी नदी', en: 'Marsyangdi River' },
    pos: [28.25, 84.4]
  },
  {
    name: { ne: 'बागमती नदी', en: 'Bagmati River' },
    pos: [27.3, 85.32]
  },
  { name: { ne: 'सेती नदी', en: 'Seti River' }, pos: [28.1, 84.15] },
  {
    name: { ne: 'नारायणी नदी', en: 'Narayani River' },
    pos: [27.3, 84.35]
  },
  {
    name: { ne: 'सप्तकोशी नदी', en: 'Sapta Koshi River' },
    pos: [27.0, 87.1]
  }
]

onMounted(() => {
  if (mapContainer.value) {
    initMap()
  }
})

function handleMapWheel(event: WheelEvent) {
  if (!map.value) return
  
  const currentZoom = map.value.getZoom()
  const minZoom = map.value.getMinZoom()
  const maxZoom = map.value.getMaxZoom()
  const deltaY = event.deltaY
  
  // If scrolling down (zoom out) and at min zoom, or scrolling up (zoom in) and at max zoom
  // Allow the event to propagate to the page for scrolling
  if ((deltaY > 0 && currentZoom <= minZoom) || (deltaY < 0 && currentZoom >= maxZoom)) {
    // Don't prevent default or stop propagation - let it scroll the page
    return
  }
  
  // Otherwise, stop propagation so Leaflet can handle the zoom
  // Leaflet will prevent default itself
  event.stopPropagation()
}

function initMap() {
  if (!mapContainer.value) return

  // Use store's map center and zoom if available, otherwise defaults
  const initialCenter = store.mapCenter || [27.85, 85.1]
  const initialZoom = store.mapZoom || 9

  map.value = L.map(mapContainer.value, { 
    zoomControl: false,
    scrollWheelZoom: true,
    wheelDebounceTime: 40
  }).setView(
    initialCenter,
    initialZoom
  )
  
  // Allow page scrolling when map is at zoom limits
  if (mapContainer.value) {
    mapContainer.value.addEventListener('wheel', handleMapWheel, { passive: false })
  }

  // Using Shaded Relief - Pure topography
  L.tileLayer(
    'https://server.arcgisonline.com/ArcGIS/rest/services/World_Shaded_Relief/MapServer/tile/{z}/{y}/{x}',
    {
      attribution: 'Esri',
      maxZoom: 13
    }
  ).addTo(map.value)

  // Update markers on zoom and move - use requestAnimationFrame for smoother updates
  let zoomUpdateFrame: number | null = null
  map.value.on('zoomend', () => {
    if (map.value) {
      // Cancel any pending update
      if (zoomUpdateFrame) {
        cancelAnimationFrame(zoomUpdateFrame)
      }
      // Use requestAnimationFrame for smoother, immediate updates
      zoomUpdateFrame = requestAnimationFrame(() => {
        if (map.value) {
          renderContent()
        }
        zoomUpdateFrame = null
      })
    }
  })
  
  map.value.on('moveend', () => {
    // Markers automatically update on move - no need to re-render
    // Leaflet handles this natively
  })
  
  // Ensure map is fully initialized before rendering
  setTimeout(() => {
    if (map.value && mapContainer.value) {
      try {
        map.value.invalidateSize()
        renderContent()
      } catch (error) {
        console.warn('Error initializing map:', error)
      }
    }
  }, 300)
}

function getMarkerIcon(place: Landmark, zoom: number, isSelected = false) {
  const selectedClass = isSelected ? 'landmark-selected' : ''
  const selectedStyle = isSelected ? 'box-shadow: 0 0 15px #ffd700, 0 0 25px #ffd700; border: 3px solid #ffd700;' : ''
  
  // Try to get image for this landmark
  const imagePath = landmarkImageMap[place.id]
  
  // Always use image if available, adjust size based on zoom with more aggressive scaling
  if (imagePath) {
    // More aggressive scaling: 20px at zoom 8, 24px at zoom 9, 32px at zoom 11, 40px at zoom 12, 48px at zoom 13+
    let size = 20
    if (zoom >= 13) {
      size = 48
    } else if (zoom >= 12) {
      size = 40
    } else if (zoom >= 11) {
      size = 32
    } else if (zoom >= 10) {
      size = 28
    } else if (zoom >= 9) {
      size = 24
    } else {
      size = 20
    }
    
    const iconHtml = `<img src="${imagePath}" alt="${place.name.en}" class="landmark-icon-image ${place.isGorkha ? 'gorkha-pulse' : ''} ${selectedClass}" style="width: ${size}px; height: ${size}px; object-fit: contain; ${selectedStyle}" />`
    
    return L.divIcon({
      className: '',
      html: iconHtml,
      iconSize: [size, size],
      iconAnchor: [size / 2, size / 2]
    })
  }
  
  // Fallback to emoji or colored dot if no image
  if (zoom > 11) {
    return L.divIcon({
      className: '',
      html: `<div class="icon-container ${place.isGorkha ? 'gorkha-pulse' : ''} ${selectedClass}" style="${selectedStyle}">${place.icon}</div>`,
      iconSize: [28, 28],
      iconAnchor: [14, 14]
    })
  } else {
    return L.divIcon({
      className: '',
      html: `<div style="background:${place.color}; width:10px; height:10px; border-radius:50%; border:${isSelected ? '3px' : '1.5px'} solid ${isSelected ? '#ffd700' : '#fff'}; ${selectedStyle}" class="${place.isGorkha ? 'gorkha-pulse' : ''} ${selectedClass}"></div>`,
      iconSize: [10, 10],
      iconAnchor: [5, 5]
    })
  }
}

function renderContent() {
  if (!map.value) return

  const zoom = map.value.getZoom()

  // Clear hover timeouts when re-rendering
  hoverTimeouts.forEach((timeout) => clearTimeout(timeout))
  hoverTimeouts.clear()

  // Clear existing markers
  markers.forEach((m) => map.value?.removeLayer(m))
  riverLabels.forEach((l) => map.value?.removeLayer(l))
  markers.length = 0
  riverLabels.length = 0
  if (valleyClusterLabel) {
    map.value?.removeLayer(valleyClusterLabel)
    valleyClusterLabel = null
  }

  // Render River Labels
  const lang = currentLanguage.value
  riverLabelsData.forEach((r) => {
    const label = L.marker(r.pos as L.LatLngExpression, {
      icon: L.divIcon({
        className: 'river-label',
        html: `<span>${r.name[lang]}</span>`,
        iconSize: [120, 20]
      }),
      interactive: false
    }).addTo(map.value!)
    riverLabels.push(label)
  })

  // Valley cluster label at low zoom
  if (zoom <= 10) {
    valleyClusterLabel = L.marker([27.69, 85.34], {
      icon: L.divIcon({
        className: 'valley-cluster-label',
        html: `<span>${i18nData.value.valleyCluster}</span>`,
        iconSize: [180, 20]
      }),
      interactive: false
    }).addTo(map.value!)
  }

  // Get visible landmarks based on timeline (BS year is converted internally)
  const visibleLandmarks = getVisibleLandmarks(activeTimelineYear.value)

  // Define grouping rules: landmarks that should be hidden when zoomed out
  const gorkhaGroupIds = ['siraanchowk', 'manakamana'] // gorkha-durbar is the main one, so it's always shown
  const nuwakotGroupIds = ['belkot']
  const valleyGroupIds = ['naldum', 'bhirikot'] // These group into Kathmandu Valley

  // Filter landmarks based on zoom level for grouping
  const landmarksToRender = visibleLandmarks.filter((p: Landmark) => {
    // Always show main landmarks (gorkha-durbar, nuwakot, valley landmarks)
    if (p.id === 'gorkha-durbar' || p.id === 'nuwakot') return true
    if (p.isValley && !valleyGroupIds.includes(p.id)) return true
    
    // Group Gorkha area landmarks when zoomed out (zoom <= 10)
    if (gorkhaGroupIds.includes(p.id) && zoom <= 10) return false
    
    // Group Nuwakot area landmarks when zoomed out (zoom <= 11)
    if (nuwakotGroupIds.includes(p.id) && zoom <= 11) return false
    
    // Group Valley area landmarks when zoomed out (zoom <= 11)
    if (valleyGroupIds.includes(p.id) && zoom <= 11) return false
    
    return true
  })

  function getPersonalityForLandmark(landmarkId: string) {
    return personalities.find((p: any) =>
      p.significantLocations.some((loc: any) => loc.landmarkId === landmarkId)
    )
  }

  function getLandmarkTypeLabel(type: string, lang: 'ne' | 'en'): string {
    const types = i18n[lang].landmarkTypes
    return types[type as keyof typeof types] || type
  }

  // Render landmarks
  landmarksToRender.forEach((p: Landmark) => {
    // Check if this landmark is selected (use current value, not stale closure)
    const currentSelected = store.selectedLandmark
    const isSelected = currentSelected?.id === p.id
    
    const marker = L.marker(p.coords, {
      icon: getMarkerIcon(p, zoom, isSelected)
    }).addTo(map.value!)
    
    // Store landmark data on marker for later reference
    ;(marker as any)._landmarkData = p

    // Show individual labels when zoomed in or if NOT in Valley cluster
    if (zoom > 10 || !p.isValley) {
      marker.bindTooltip(p.name[lang], {
        permanent: true,
        direction: 'bottom',
        className: 'historical-label',
        offset: [0, 8]
      })
    }
    const storiesHtml = p.stories && p.stories.length > 0
      ? `<div class="mt-3 pt-3 border-t border-[#d9c5b2]">
          <h4 class="text-xs font-bold uppercase text-[#5d4a3e] mb-2">${i18nData.value.historicalStories}</h4>
          ${p.stories.map((story: any) => `
            <div class="mb-2">
              <h5 class="text-xs font-semibold text-ink mb-1">${story.title[lang]}</h5>
              <p class="text-[11px] leading-relaxed text-ink/70 italic">${story.content[lang]}</p>
            </div>
          `).join('')}
        </div>`
      : ''

    // Check for Dibyopadesh quote
    const quote = dibyopadeshQuotes.find((q: any) => q.landmarkId === p.id)
    const quoteHtml = quote
      ? `<div class="mt-3 pt-3 border-t border-gold bg-gold/10 p-2 rounded">
          <p class="text-[10px] italic text-ink/90 mb-1">"${quote.quote[lang]}"</p>
          <p class="text-[9px] text-ink/60">— ${quote.context[lang]}</p>
        </div>`
      : ''

    // Get image for popup
    const popupImage = landmarkImageMap[p.id]
    const popupIconHtml = popupImage
      ? `<img src="${popupImage}" alt="${p.name[lang]}" style="width: 32px; height: 32px; object-fit: contain;" />`
      : `<span class="text-2xl">${p.icon}</span>`
    
    // Don't bind Leaflet popup - we'll use our custom modal instead
    // marker.bindPopup(...) - REMOVED to prevent double popups

    // Handle click - open expanded modal
    marker.on('click', () => {
      // Clear any pending hover timeout
      const hoverTimeout = hoverTimeouts.get(marker)
      if (hoverTimeout) {
        clearTimeout(hoverTimeout)
        hoverTimeouts.delete(marker)
      }
      
      store.setSelectedLandmark(p)
      // Check if there's a personality associated with this landmark
      const personality = getPersonalityForLandmark(p.id)
      if (personality) {
        store.setSelectedPersonality(personality.id)
      }
    })

    // Handle hover - open modal after 5 seconds
    marker.on('mouseover', () => {
      // Clear any existing timeout for this marker
      const existingTimeout = hoverTimeouts.get(marker)
      if (existingTimeout) {
        clearTimeout(existingTimeout)
      }
      
      // Set new timeout to open modal after 5 seconds
      const timeout = setTimeout(() => {
        store.setSelectedLandmark(p)
        // Check if there's a personality associated with this landmark
        const personality = getPersonalityForLandmark(p.id)
        if (personality) {
          store.setSelectedPersonality(personality.id)
        }
        hoverTimeouts.delete(marker)
      }, 5000) // 5 seconds
      
      hoverTimeouts.set(marker, timeout)
    })

    // Clear timeout on mouseout
    marker.on('mouseout', () => {
      const hoverTimeout = hoverTimeouts.get(marker)
      if (hoverTimeout) {
        clearTimeout(hoverTimeout)
        hoverTimeouts.delete(marker)
      }
    })

    markers.push(marker)
  })
}

// Watch for language changes
watch(currentLanguage, () => {
  renderContent()
})

// Watch for timeline changes
watch(activeTimelineYear, () => {
  renderContent()
})

// Watch for map center/zoom changes (from timeline event clicks or search)
watch([mapCenter, mapZoom], ([center, zoom]) => {
  if (map.value && center && zoom && mapContainer.value) {
    // Check if map is fully initialized
    try {
      const container = map.value.getContainer()
      if (container && container.offsetParent !== null) {
        const currentCenter = map.value.getCenter()
        if (currentCenter && map.value._loaded) {
          map.value.setView(center, zoom, { animate: true, duration: 1 })
        }
      }
    } catch (error) {
      // Silently ignore - map might not be ready yet
    }
  }
})

// Watch for selected landmark to highlight it and center map
watch(selectedLandmark, (landmark) => {
  if (map.value && landmark && mapContainer.value) {
    // Check if map is fully initialized
    try {
      const container = map.value.getContainer()
      if (container && container.offsetParent !== null) {
        const currentCenter = map.value.getCenter()
        if (currentCenter && map.value._loaded) {
          // Move map to landmark with smooth animation
          map.value.flyTo(landmark.coords, 12, {
            animate: true,
            duration: 1.5
          })
          
          // Re-render to show highlight (no popup opening - modal handles that)
          setTimeout(() => {
            if (map.value) {
              renderContent()
            }
          }, 1600)
        }
      }
    } catch (error) {
      // Silently ignore - map might not be ready yet
    }
  }
}, { immediate: false })

// Cleanup event listener on unmount
onBeforeUnmount(() => {
  if (mapContainer.value) {
    mapContainer.value.removeEventListener('wheel', handleMapWheel)
  }
})
</script>

<style scoped>
.hud-overlay {
  position: absolute;
  background: rgba(43, 31, 28, 0.9);
  border: 2px solid var(--gold);
  padding: 6px 10px;
  border-radius: 4px;
  z-index: 1000;
}
</style>
