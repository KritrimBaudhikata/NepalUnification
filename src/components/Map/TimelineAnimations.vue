<template>
  <div></div>
</template>

<script setup lang="ts">
import { watch, onMounted, onUnmounted, computed } from 'vue'
import L from 'leaflet'
import { gsap } from 'gsap'
import { useMapStore } from '@/stores/mapStore'
import { routes } from '@/data/routes'
import { timelineEvents } from '@/data/timelineEvents'
import { landmarks } from '@/data/landmarks'
import { bsToCE } from '@/composables/useBSDates'
import type { CampaignRoute, Landmark } from '@/types'

// Import army and battle images
import SenaImg from '@/assets/icons/people/sena.png'
import BattlesceneImg from '@/assets/icons/people/Battlescene.png'

interface Props {
  map: L.Map | null
}

const props = defineProps<Props>()
const store = useMapStore()

const activeTimelineYear = computed(() => store.activeTimelineYear)
const currentCEYear = computed(() => bsToCE(activeTimelineYear.value))

// Animation layers
const routeAnimations: (L.Polyline | L.Marker)[] = []
const battleMarkers: L.Marker[] = []
const leaderMarkers: L.Marker[] = []
const conquestIndicators: L.CircleMarker[] = []
const armyMarkers: L.Marker[] = [] // Army marching markers

// Debounce animation updates to prevent excessive re-renders
let animationUpdateTimeout: number | null = null

// Watch timeline changes and update animations (debounced)
watch([activeTimelineYear], () => {
  if (props.map) {
    // Debounce to prevent excessive updates
    if (animationUpdateTimeout) clearTimeout(animationUpdateTimeout)
    animationUpdateTimeout = window.setTimeout(() => {
      updateMapAnimations()
      autoFocusOnEvents()
    }, 50) // Small delay to batch updates
  }
})

// Watch for map prop to ensure it's initialized
watch(() => props.map, (newMap) => {
  if (newMap) {
    // Small delay to ensure map is fully ready
    setTimeout(() => {
      updateMapAnimations()
      autoFocusOnEvents()
    }, 100)
  }
}, { immediate: true })

function updateMapAnimations() {
  if (!props.map) return

  clearAnimations()

  const ceYear = currentCEYear.value

  // 1. Show active routes with animation
  routes.forEach((route) => {
    if (route.startYear <= ceYear && (!route.endYear || route.endYear >= ceYear)) {
      animateRoute(route)
    }
  })

  // 2. Show battles/defenses for current year and generate routes if needed
  const currentYearEvents = timelineEvents.filter(
    (e) => bsToCE(e.year) === ceYear && (e.type === 'battle' || e.type === 'victory' || e.type === 'defeat' || e.type === 'defense')
  )
  currentYearEvents.forEach((event) => {
    if (event.landmarkId) {
      // Generate route to battle if it doesn't exist
      generateBattleRoute(event, ceYear)
      showBattleAnimation(event.landmarkId, event.type)
    }
  })

  // 3. Show conquest indicators
  landmarks.forEach((landmark) => {
    if (landmark.conquestYear && landmark.conquestYear <= ceYear) {
      showConquestIndicator(landmark)
    }
  })

  // 4. Show leader positions (PNS location based on events)
  updateLeaderPositions(ceYear)
}

function animateRoute(route: CampaignRoute) {
  if (!props.map || !props.map.getContainer()) return

  // Create animated polyline with GSAP animation
  const polyline = L.polyline(route.waypoints as L.LatLngExpression[], {
    color: route.color || '#991b1b',
    weight: route.isSupplyLine ? 3 : 2, // Reduced weight for better performance
    opacity: 0,
    dashArray: route.isSupplyLine ? '15, 10' : '20, 10'
  })
  
  try {
    polyline.addTo(props.map)
  } catch (e) {
    console.warn('Failed to add route polyline:', e)
    return
  }

  // Animate route appearance using style animation
  const routeObj = { opacity: 0 }
  gsap.to(routeObj, {
    opacity: 0.8,
    duration: 1,
    ease: 'power2.out',
    onUpdate: () => {
      polyline.setStyle({ opacity: routeObj.opacity })
    }
  })

  // Add animated army markers marching along the route
  if (route.waypoints.length > 1) {
    // Create multiple army markers along the route
    const numArmyMarkers = Math.min(route.waypoints.length - 1, 5) // Max 5 army markers per route
    const step = Math.floor((route.waypoints.length - 1) / numArmyMarkers)
    
    for (let i = 0; i < numArmyMarkers; i++) {
      const waypointIndex = Math.min(i * step, route.waypoints.length - 1)
      const waypoint = route.waypoints[waypointIndex]
      if (!waypoint) continue
      const [lat, lng] = waypoint
      
      const armyDiv = document.createElement('div')
      armyDiv.className = 'army-march'
      // Optimized: Reduced size from 32px to 24px for better performance
      // Important: Use transform-origin to ensure GSAP animations don't interfere with Leaflet positioning
      armyDiv.innerHTML = `<img src="${SenaImg}" alt="Gorkhali Army" style="width: 24px; height: 24px; object-fit: contain; filter: drop-shadow(0 0 2px rgba(0,0,0,0.6)); image-rendering: crisp-edges; transform-origin: center center;" />`
      armyDiv.style.opacity = '0'
      armyDiv.style.transform = 'scale(0)'
      armyDiv.style.transformOrigin = 'center center'
      armyDiv.style.willChange = 'transform, opacity' // Optimize for animations
      
      const armyIcon = L.divIcon({
        className: 'army-marker',
        html: armyDiv.outerHTML,
        iconSize: [24, 24],
        iconAnchor: [12, 12]
      })

      // Check if map is ready before adding marker
      if (!props.map || !props.map.getContainer()) return
      
      const armyMarker = L.marker([lat, lng], {
        icon: armyIcon,
        interactive: false,
        zIndexOffset: 500
      })
      
      try {
        armyMarker.addTo(props.map)
      } catch (e) {
        console.warn('Failed to add army marker:', e)
        return
      }

      // GSAP animation for army marching
      const armyElement = armyMarker.getElement()?.querySelector('.army-march')
      if (armyElement) {
        // Stagger animation start
        gsap.to(armyElement, {
          opacity: 1,
          scale: 1,
          duration: 0.5,
          delay: i * 0.2,
          ease: 'back.out(1.7)'
        })
        
        // Continuous marching animation (slight movement)
        // Use transform instead of y to avoid positioning conflicts
        gsap.to(armyElement, {
          y: -3,
          duration: 1.5,
          repeat: -1,
          yoyo: true,
          ease: 'power1.inOut',
          delay: i * 0.2,
          force3D: true // Use GPU acceleration
        })
      }

      armyMarkers.push(armyMarker)
      routeAnimations.push(armyMarker)
    }
  }

  // Add animated arrow marker at the end of route (only if map is ready)
  if (route.waypoints.length > 1 && props.map && props.map.getContainer()) {
    const lastWaypoint = route.waypoints[route.waypoints.length - 1]
    if (!lastWaypoint) return
    const [lat, lng] = lastWaypoint
    
    const arrowDiv = document.createElement('div')
    arrowDiv.className = 'route-arrow-pulse'
    arrowDiv.innerHTML = '→'
    arrowDiv.style.fontSize = '20px'
    arrowDiv.style.fontWeight = 'bold'
    arrowDiv.style.color = route.color || '#991b1b'
    arrowDiv.style.textShadow = '0 0 3px white'
    arrowDiv.style.transformOrigin = 'center center'
    arrowDiv.style.willChange = 'transform, opacity' // Optimize for animations
    
    const arrowIcon = L.divIcon({
      className: 'animated-route-arrow',
      html: arrowDiv.outerHTML,
      iconSize: [24, 24],
      iconAnchor: [12, 12]
    })

    const arrowMarker = L.marker([lat, lng], {
      icon: arrowIcon,
      interactive: false
    })
    
    try {
      arrowMarker.addTo(props.map)
    } catch (e) {
      console.warn('Failed to add arrow marker:', e)
      return
    }

    // GSAP animation for arrow - get the actual DOM element
    const arrowElement = arrowMarker.getElement()?.querySelector('.route-arrow-pulse')
    if (arrowElement) {
      gsap.to(arrowElement, {
        x: 5,
        opacity: 0.6,
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut'
      })
    }

    routeAnimations.push(arrowMarker)
  }

  routeAnimations.push(polyline)
}

function showBattleAnimation(landmarkId: string, eventType: string) {
  if (!props.map) return

  const landmark = landmarks.find((l) => l.id === landmarkId)
  if (!landmark) {
    console.warn(`Landmark not found for ID: ${landmarkId}`)
    return
  }

  const [lat, lng] = landmark.coords

  // Create battle marker container with Battlescene image
  const battleDiv = document.createElement('div')
  battleDiv.className = `battle-pulse battle-${eventType}`
  // Optimized: Reduced size from 64px to 48px for better performance
  // Important: Use transform-origin to ensure GSAP animations don't interfere with Leaflet positioning
  battleDiv.innerHTML = `<img src="${BattlesceneImg}" alt="Battle Scene" style="width: 48px; height: 48px; object-fit: contain; filter: drop-shadow(0 0 4px rgba(255,0,0,0.7)); image-rendering: crisp-edges; transform-origin: center center;" />`
  battleDiv.style.opacity = '0'
  battleDiv.style.transform = 'scale(0)'
  battleDiv.style.transformOrigin = 'center center'
  battleDiv.style.willChange = 'transform, opacity' // Optimize for animations

  const battleIcon = L.divIcon({
    className: 'battle-animation',
    html: battleDiv.outerHTML,
    iconSize: [48, 48],
    iconAnchor: [24, 24]
  })

  // Check if map is ready before adding marker
  if (!props.map || !props.map.getContainer()) return
  
  const marker = L.marker([lat, lng], {
    icon: battleIcon,
    interactive: false,
    zIndexOffset: 1000
  })
  
  try {
    marker.addTo(props.map)
  } catch (e) {
    console.warn('Failed to add battle marker:', e)
    return
  }

  battleMarkers.push(marker)

  // GSAP animation for battle marker
  const battleElement = marker.getElement()?.querySelector('.battle-pulse')
  if (battleElement) {
    gsap.to(battleElement, {
      opacity: 1,
      scale: 1.3,
      duration: 0.5,
      ease: 'back.out(1.7)'
    })
    gsap.to(battleElement, {
      scale: 1.1,
      rotation: 5,
      duration: 1,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut',
      force3D: true // Use GPU acceleration
    })
  }

  // Remove after 5 seconds if timeline is playing
  if (store.isTimelinePlaying) {
    setTimeout(() => {
      if (battleElement) {
        gsap.to(battleElement, {
          opacity: 0,
          scale: 0,
          duration: 0.5,
          onComplete: () => {
            marker.remove()
            const index = battleMarkers.indexOf(marker)
            if (index > -1) battleMarkers.splice(index, 1)
          }
        })
      } else {
        marker.remove()
        const index = battleMarkers.indexOf(marker)
        if (index > -1) battleMarkers.splice(index, 1)
      }
    }, 5000)
  }
}

function showConquestIndicator(landmark: Landmark) {
  if (!props.map || !props.map.getContainer()) return

  const [lat, lng] = landmark.coords

  // Only show if conquest happened in current year or recent past
  const ceYear = currentCEYear.value
  if (landmark.conquestYear && landmark.conquestYear <= ceYear && landmark.conquestYear >= ceYear - 2) {
    const circle = L.circleMarker([lat, lng], {
      radius: 8, // Reduced from 10
      fillColor: '#ffd700',
      color: '#ffaa00',
      weight: 2, // Reduced from 3
      opacity: 0,
      fillOpacity: 0
    })
    
    try {
      circle.addTo(props.map)
    } catch (e) {
      console.warn('Failed to add conquest indicator:', e)
      return
    }

    conquestIndicators.push(circle)

    // GSAP animation for conquest indicator
    gsap.to({ radius: 10, opacity: 0.8, fillOpacity: 0.3 }, {
      radius: 20,
      opacity: 0.8,
      fillOpacity: 0.5,
      duration: 1,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut',
      onUpdate: function() {
        const values = this.targets()[0] as any
        circle.setRadius(values.radius)
        circle.setStyle({ 
          opacity: values.opacity,
          fillOpacity: values.fillOpacity 
        })
      }
    })
  }
}

function updateLeaderPositions(ceYear: number) {
  if (!props.map || !props.map.getContainer()) return

  // Find events for current year that indicate PNS location
  const currentEvents = timelineEvents.filter((e) => bsToCE(e.year) === ceYear && e.landmarkId)

  currentEvents.forEach((event) => {
    if (event.landmarkId && (event.type === 'battle' || event.type === 'victory' || event.type === 'coronation' || event.type === 'defense')) {
      const landmark = landmarks.find((l) => l.id === event.landmarkId)
      if (landmark) {
        const [lat, lng] = landmark.coords

        const leaderDiv = document.createElement('div')
        leaderDiv.className = 'leader-pulse'
        leaderDiv.innerHTML = '👑'
        leaderDiv.style.fontSize = '28px'
        leaderDiv.style.opacity = '0'
        leaderDiv.style.transform = 'scale(0)'

        const leaderIcon = L.divIcon({
          className: 'leader-marker',
          html: leaderDiv.outerHTML,
          iconSize: [32, 32],
          iconAnchor: [16, 16]
        })

        const marker = L.marker([lat, lng], {
          icon: leaderIcon,
          interactive: false,
          zIndexOffset: 2000
        })
        
        try {
          if (props.map) {
            marker.addTo(props.map)
          }
        } catch (e) {
          console.warn('Failed to add leader marker:', e)
          return
        }

        // GSAP animation for leader marker
        const leaderElement = marker.getElement()?.querySelector('.leader-pulse')
        if (leaderElement) {
          gsap.to(leaderElement, {
            opacity: 1,
            scale: 1.2,
            rotation: 5,
            duration: 0.8,
            ease: 'back.out(1.7)'
          })
          gsap.to(leaderElement, {
            scale: 1,
            rotation: -5,
            duration: 2,
            repeat: -1,
            yoyo: true,
            ease: 'power1.inOut',
            force3D: true // Use GPU acceleration
          })
        }

        leaderMarkers.push(marker)
      } else {
        console.warn(`Landmark not found for event ${event.id}: ${event.landmarkId}`)
      }
    }
  })
}

function generateBattleRoute(event: any, ceYear: number) {
  if (!props.map || !event.landmarkId) return

  // Check if route already exists for this battle
  const existingRoute = routes.find((r) => 
    r.connectedLandmarks?.includes(event.landmarkId) && 
    r.startYear <= ceYear && (!r.endYear || r.endYear >= ceYear)
  )
  
  if (existingRoute) return // Route already exists

  // Find the battle landmark
  const battleLandmark = landmarks.find((l) => l.id === event.landmarkId)
  if (!battleLandmark) return

  // Find nearest Gorkha-controlled landmark or Gorkha itself
  let startLandmark: Landmark | null = null
  const gorkhaLandmark = landmarks.find((l) => l.id === 'gorkha-durbar')
  
  // Find the closest conquered landmark before this battle
  const conqueredBefore = landmarks.filter((l) => 
    l.conquestYear && l.conquestYear < ceYear && l.id !== event.landmarkId
  )
  
  if (conqueredBefore.length > 0) {
    // Find closest to battle location
    let minDist = Infinity
    conqueredBefore.forEach((l) => {
      const dist = Math.sqrt(
        Math.pow(l.coords[0] - battleLandmark.coords[0], 2) +
        Math.pow(l.coords[1] - battleLandmark.coords[1], 2)
      )
      if (dist < minDist) {
        minDist = dist
        startLandmark = l
      }
    })
  }
  
  if (!startLandmark && gorkhaLandmark) {
    startLandmark = gorkhaLandmark
  }
  
  if (!startLandmark) return

  // Generate waypoints for battle route
  const waypoints: [number, number][] = [
    startLandmark.coords as [number, number],
    battleLandmark.coords as [number, number]
  ]

  // Create temporary route for animation
  const battleRoute: CampaignRoute = {
    id: `battle-route-${event.id}`,
    name: { ne: 'युद्ध मार्ग', en: 'Battle Route' },
    waypoints,
    startYear: ceYear,
    endYear: ceYear,
    difficulty: 'high',
    duration: 1,
    connectedLandmarks: [startLandmark.id, event.landmarkId],
    isSupplyLine: false,
    routeType: 'battle',
    color: '#dc2626' // Red for battle routes
  }

  // Animate the battle route (only if map is ready)
  if (props.map && props.map.getContainer()) {
    animateRoute(battleRoute)
  }
}

function clearAnimations() {
  routeAnimations.forEach((layer) => {
    try {
      if (props.map && props.map.hasLayer(layer)) {
        props.map.removeLayer(layer)
      } else {
        layer.remove()
      }
    } catch (e) {
      // Silently ignore if layer already removed
    }
  })
  routeAnimations.length = 0

  battleMarkers.forEach((marker) => {
    try {
      if (props.map && props.map.hasLayer(marker)) {
        props.map.removeLayer(marker)
      } else {
        marker.remove()
      }
    } catch (e) {
      // Silently ignore if marker already removed
    }
  })
  battleMarkers.length = 0

  leaderMarkers.forEach((marker) => {
    try {
      if (props.map && props.map.hasLayer(marker)) {
        props.map.removeLayer(marker)
      } else {
        marker.remove()
      }
    } catch (e) {
      // Silently ignore if marker already removed
    }
  })
  leaderMarkers.length = 0

  conquestIndicators.forEach((indicator) => {
    try {
      if (props.map && props.map.hasLayer(indicator)) {
        props.map.removeLayer(indicator)
      } else {
        indicator.remove()
      }
    } catch (e) {
      // Silently ignore if indicator already removed
    }
  })
  conquestIndicators.length = 0

  armyMarkers.forEach((marker) => {
    try {
      if (props.map && props.map.hasLayer(marker)) {
        props.map.removeLayer(marker)
      } else {
        marker.remove()
      }
    } catch (e) {
      // Silently ignore if marker already removed
    }
  })
  armyMarkers.length = 0
}

// Watch for map prop changes (when map is initialized)
watch(() => props.map, (newMap) => {
  if (newMap) {
    // Small delay to ensure map is fully initialized
    setTimeout(() => {
      updateMapAnimations()
    }, 100)
    
    // Add event listeners to update markers on zoom/move
    // Use requestAnimationFrame for smoother updates
    let zoomUpdateFrame: number | null = null
    try {
      newMap.on('zoomend', () => {
        if (newMap) {
          // Cancel any pending update
          if (zoomUpdateFrame) {
            cancelAnimationFrame(zoomUpdateFrame)
          }
          // Use requestAnimationFrame for immediate, smooth updates
          zoomUpdateFrame = requestAnimationFrame(() => {
            if (newMap) {
              updateMarkerPositions()
            }
            zoomUpdateFrame = null
          })
        }
      })
      
      newMap.on('moveend', () => {
        // Markers automatically update on move - Leaflet handles this natively
        // Only redraw polylines if needed
        if (newMap) {
          routeAnimations.forEach((layer) => {
            if (layer instanceof L.Polyline && newMap.hasLayer(layer)) {
              layer.redraw()
            }
          })
        }
      })
    } catch (e) {
      // Map not ready yet
    }
  }
}, { immediate: true })

// Function to update marker positions (force Leaflet to recalculate)
function updateMarkerPositions() {
  if (!props.map) return
  
  // Leaflet automatically updates marker positions on zoom/move
  // We just need to ensure polylines are redrawn
  try {
    // Redraw route polylines (markers update automatically)
    routeAnimations.forEach((layer) => {
      if (layer instanceof L.Polyline && props.map && props.map.hasLayer(layer)) {
        layer.redraw()
      }
    })
  } catch (e) {
    // Silently ignore errors
  }
}

onMounted(() => {
  if (props.map) {
    // Small delay to ensure map is fully initialized
    setTimeout(() => {
      updateMapAnimations()
    }, 100)
  }
})

// Auto-focus map on events (only if autoplay is active and user hasn't manually moved map)
let userHasMovedMap = false
let mapMoveTimeout: number | null = null

// Track user map movements - set up listener when map is available
watch(() => props.map, (newMap) => {
  if (newMap) {
    try {
      newMap.on('dragstart', () => {
        userHasMovedMap = true
        if (mapMoveTimeout) clearTimeout(mapMoveTimeout)
        // Reset flag after 5 seconds of no movement
        mapMoveTimeout = window.setTimeout(() => {
          userHasMovedMap = false
        }, 5000)
      })
    } catch (e) {
      // Map not ready yet
    }
  }
}, { immediate: true })

function autoFocusOnEvents() {
  if (!props.map || !store.isTimelinePlaying || userHasMovedMap) return
  
  // Check if map is ready
  try {
    const container = props.map.getContainer()
    if (!container || container.offsetParent === null) return
  } catch (e) {
    return
  }
  
  try {
    const ceYear = currentCEYear.value
    const currentYearEvents = timelineEvents.filter(
      (e) => bsToCE(e.year) === ceYear && e.landmarkId
    )
    
    if (currentYearEvents.length === 0) return
    
    // Get all landmark coordinates for events
            const eventCoords: [number, number][] = []
            currentYearEvents.forEach((event) => {
              if (event.landmarkId) {
                const landmark = landmarks.find((l) => l.id === event.landmarkId)
                if (landmark && Array.isArray(landmark.coords) && landmark.coords.length >= 2) {
                  eventCoords.push([landmark.coords[0], landmark.coords[1]] as [number, number])
                }
              }
            })
    
    if (eventCoords.length === 0) return
    
    // Calculate bounds to show all events
    // Check if map is ready by verifying container exists
    const container = props.map.getContainer()
    if (!container || container.offsetParent === null) return
    
    if (eventCoords.length === 1) {
      // Single event - center and zoom to it
      const coord = eventCoords[0]
      if (!coord) return
      const [lat, lng] = coord
      try {
        props.map.flyTo([lat, lng], 12, {
          animate: true,
          duration: 1.5
        })
      } catch (e) {
        // Map not ready, ignore
      }
    } else {
      // Multiple events - fit bounds to show all
      const bounds = L.latLngBounds(eventCoords)
      try {
        props.map.flyToBounds(bounds, {
          animate: true,
          duration: 1.5,
          padding: [50, 50]
        })
      } catch (e) {
        // Map not ready, ignore
      }
    }
  } catch (error) {
    // Silently ignore errors
  }
}

onUnmounted(() => {
  clearAnimations()
  if (mapMoveTimeout) clearTimeout(mapMoveTimeout)
  if (animationUpdateTimeout) clearTimeout(animationUpdateTimeout)
})
</script>

<style scoped>
/* Animation styles will be added to global CSS */
</style>
