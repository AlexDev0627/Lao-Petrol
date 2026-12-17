<script setup lang="ts">
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { setLocale, getCurrentLocale } from '@/i18n'

const props = defineProps<{
  isScrolled?: boolean
}>()

const { t } = useI18n()
const isOpen = ref(false)
const currentLocale = ref(getCurrentLocale())

function switchLocale(locale: 'es' | 'en') {
  setLocale(locale)
  currentLocale.value = locale
  isOpen.value = false
  window.location.reload() // Fuerza recarga para actualizar el contenido de componentes reactivos
}

function toggleDropdown() {
  isOpen.value = !isOpen.value
}

const buttonClasses = computed(() => {
  const base = 'flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300'
  if (props.isScrolled) {
    return `${base} bg-primary/10 text-primary hover:bg-primary/20`
  }
  return `${base} bg-white/10 text-white hover:bg-white/20`
})

const dropdownClasses = computed(() => {
  if (props.isScrolled) {
    return 'absolute right-0 mt-2 w-32 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-50'
  }
  return 'absolute right-0 mt-2 w-32 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-50'
})
</script>

<template>
  <div class="relative">
    <button
      @click="toggleDropdown"
      :class="buttonClasses"
      aria-label="Cambiar idioma"
      :aria-expanded="isOpen"
    >
      <span class="uppercase">{{ currentLocale }}</span>
      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
      </svg>
    </button>

    <div v-if="isOpen" :class="dropdownClasses">
      <div class="py-1">
        <button
          @click="switchLocale('es')"
          class="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center justify-between"
        >
          <span class="uppercase font-medium">ES</span>
          <span v-if="currentLocale === 'es'" class="text-accent">✓</span>
        </button>
        <button
          @click="switchLocale('en')"
          class="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center justify-between"
        >
          <span class="uppercase font-medium">EN</span>
          <span v-if="currentLocale === 'en'" class="text-accent">✓</span>
        </button>
      </div>
    </div>
  </div>
</template>