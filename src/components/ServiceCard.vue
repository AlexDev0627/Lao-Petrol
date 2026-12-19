<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  service: ServiceItem
  index: number
}

const props = defineProps<Props>()

const formattedNumber = computed(() => {
  const num = props.service.id || props.index + 1
  return num < 10 ? `0${num}` : `${num}`
})
</script>

<script lang="ts">
export interface ServiceItem {
  id: number
  title: string
  summary: string
  image?: string
}
</script>

<template>
  <article
    class="industrial-card rounded-2xl h-full flex flex-col relative group overflow-hidden border border-gray-100 hover:border-accent/40 bg-white/95 backdrop-blur-sm shadow-sm hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300"
  >
    <!-- Service Image -->
    <div v-if="props.service.image" class="relative h-48 lg:h-52 overflow-hidden rounded-t-2xl">
      <img
        :src="props.service.image"
        :alt="props.service.title"
        class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        loading="lazy"
      />
      <!-- Image overlay -->
      <div class="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </div>

    <div class="p-7 lg:p-8 flex flex-col flex-1">
      <!-- Top accent border on hover -->
      <div
        class="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      />

      <!-- Ambient glow in corner -->
      <div
        class="absolute -top-10 -right-10 w-24 h-24 rounded-full bg-accent/5 group-hover:bg-accent/15 transition-all duration-500 blur-xl pointer-events-none"
      />

      <!-- Industrial numbering -->
      <div class="flex items-center justify-between mb-6">
        <span
          class="font-heading font-extrabold text-2xl text-primary/15 group-hover:text-accent/35 transition-colors duration-300 select-none"
        >
          {{ formattedNumber }}
        </span>
      </div>

      <!-- Title -->
      <h3
        class="font-heading font-bold text-xl text-primary mb-3 leading-snug group-hover:text-accent transition-colors duration-300"
      >
        {{ props.service.title }}
      </h3>

      <!-- Summary description -->
      <p class="text-text-secondary leading-relaxed text-sm sm:text-base flex-1 mb-6">
        {{ props.service.summary }}
      </p>

      <!-- Bottom Indicator -->
      <div
        class="pt-4 border-t border-gray-100 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-text-secondary group-hover:text-accent transition-colors duration-300"
      >
        <span>Alcance Operativo</span>
        <span class="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform duration-300">→</span>
      </div>
    </div>
  </article>
</template>
