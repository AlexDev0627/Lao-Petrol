<script setup lang="ts">
interface Props {
  service: {
    id: number
    title: string
    summary: string
  }
  index: number
}

const props = defineProps<Props>()

const iconNames = [
  'tools',    // Ingeniería y Mantenimiento Industrial
  'droplet',  // Manejo de Fluidos y Servicios Vacuum
  'truck',    // Transporte Pesado y Logística
  'box',      // Procura e Insumos Especializados
  'building', // Obras Civiles y Eléctricas
  'shirt',    // Uniformes y Equipos EPP (SIHO)
]
</script>

<template>
  <article class="group relative border-b border-gray-100 pb-6 last:border-0 h-full flex flex-col hover:shadow-xl hover:shadow-primary/10 transition-all duration-300">
    <!-- Service icon with industrial badge -->
    <div class="w-14 h-14 rounded-xl bg-primary/5 flex items-center justify-center mb-4 shrink-0">
      <Icon :name="iconNames[props.index]" class="text-accent text-base" />
    </div>
    <!-- Service title and border accent -->
    <div class="flex-1 flex flex-col">
      <h3 class="font-heading font-semibold text-primary mb-1 line-clamp-1">
        {{ props.service.title }}
      </h3>
      <p class="text-sm text-text-secondary flex-1 line-clamp-2">
        {{ props.service.summary }}
      </p>
    </div>
    <!-- Hover indicator line -->
    <div class="absolute bottom-0 left-0 right-0 h-0.5 bg-accent group-hover:scale-x-100 transition-transform duration-300 opacity-0 group-hover:opacity-100" />
  </article>
</template>