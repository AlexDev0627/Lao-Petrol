<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

interface Props {
  service: ServiceItem
  index: number
}

const props = defineProps<Props>()
const { t } = useI18n()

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
  benefits: string
  image?: string
}
</script>

<template>
  <article
    class="industrial-card group relative w-full flex flex-col overflow-hidden rounded-md border border-gray-200/90 hover:border-accent/60 bg-white shadow-xl hover:shadow-2xl hover:shadow-primary/15 transition-all duration-500"
  >
    <!-- Línea superior de acento -->
    <div
      class="absolute top-0 left-0 right-0 z-20 h-[3px] bg-gradient-to-r from-accent via-accent/70 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300"
    />

    <!-- Imagen protagonista -->
    <div
      v-if="props.service.image"
      class="relative w-full h-[320px] sm:h-[380px] lg:h-[420px] overflow-hidden bg-primary/5"
    >
      <img
        :src="props.service.image"
        :alt="props.service.title"
        class="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        loading="lazy"
      />

      <!-- Vignette sutil inferior para integrar la imagen con el cuerpo -->
      <div
        class="absolute inset-0 bg-gradient-to-t from-primary/70 via-primary/15 to-transparent"
      />

      <!-- Etiqueta numérica industrial -->
      <div
        class="absolute top-5 left-5 z-10 inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-sm bg-primary/85 backdrop-blur-md border border-white/15"
      >
        <span class="w-1.5 h-1.5 rounded-full bg-accent" />
        <span class="font-mono text-xs font-semibold tracking-[0.2em] text-white tabular-nums">
          {{ formattedNumber }}
        </span>
      </div>

      <!-- Título superpuesto opcional sobre la base de la imagen en pantallas grandes -->
      <div class="absolute bottom-5 left-6 right-6 z-10 flex items-end justify-between gap-4">
        <span class="font-mono text-[11px] uppercase tracking-[0.2em] text-white/80">
          Servicio {{ formattedNumber }}
        </span>
      </div>
    </div>

    <!-- Contenido -->
    <div class="relative p-7 sm:p-8 lg:p-9 flex flex-col flex-1 bg-white">
      <!-- Número de respaldo si no hay imagen -->
      <div v-if="!props.service.image" class="flex items-center justify-between mb-4">
        <span
          class="font-mono font-bold text-base tracking-[0.2em] text-accent tabular-nums"
        >
          {{ formattedNumber }}
        </span>
      </div>

      <!-- Título -->
      <h3
        class="font-heading font-bold text-2xl sm:text-3xl text-primary mb-3 leading-[1.15] tracking-tight group-hover:text-accent transition-colors duration-300"
      >
        {{ props.service.title }}
      </h3>

      <!-- Descripción -->
      <p class="text-text-secondary leading-relaxed text-sm sm:text-base lg:text-[17px] flex-1 mb-7 max-w-2xl">
        {{ props.service.summary }}
      </p>

      <!-- Beneficios -->
      <div class="mb-7 max-w-2xl">
        <p class="text-[12px] font-mono uppercase tracking-[0.15em] text-accent mb-2">{{ t('services.benefitsLabel') }}</p>
        <p class="text-text-secondary leading-relaxed text-sm sm:text-base lg:text-[17px]">
          {{ props.service.benefits }}
        </p>
      </div>

      <!-- Footer -->
      <div
        class="pt-5 border-t border-gray-100 flex items-center justify-between text-xs font-mono font-semibold uppercase tracking-[0.18em] text-text-secondary group-hover:text-accent transition-colors duration-300"
      >
        <span class="flex items-center gap-3">
          <span
            class="w-6 h-px bg-text-secondary/40 group-hover:bg-accent group-hover:w-10 transition-all duration-300"
          />
          Alcance Operativo
        </span>
        <span
          aria-hidden="true"
          class="text-base leading-none transform group-hover:translate-x-1.5 transition-transform duration-300"
        >
          →
        </span>
      </div>
    </div>
  </article>
</template>