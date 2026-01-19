<template>
  <div class="bg-[rgba(43,31,28,0.95)] border-b-2 border-gold shadow-lg">
    <div class="container mx-auto px-4 py-2">
      <div class="flex flex-col md:flex-row gap-4 items-start">
        <!-- Timeline Section -->
        <div class="flex-1 min-w-0">
          <Timeline />
        </div>
        <!-- State Power Section - Only on desktop/tablet -->
        <div class="hidden md:block md:w-64 lg:w-72 flex-shrink-0">
          <StatePowerMeter />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import Timeline from './Timeline.vue'
import StatePowerMeter from './StatePowerMeter.vue'
</script>
