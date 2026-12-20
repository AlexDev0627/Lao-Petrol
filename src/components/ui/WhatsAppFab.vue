<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

interface Props {
  phone?: string
  message?: string
  triggerSelector?: string
  alwaysVisible?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  phone: '584140000000',
  message: 'Hola LAO PETROL, me gustaría solicitar información sobre sus servicios.',
  triggerSelector: '#inicio',
  alwaysVisible: false,
})

const isVisible = ref(props.alwaysVisible)
const whatsappUrl = `https://wa.me/${props.phone}?text=${encodeURIComponent(props.message)}`
let observer: IntersectionObserver | null = null

onMounted(() => {
  if (props.alwaysVisible) {
    isVisible.value = true
    return
  }

  const heroEl = document.querySelector(props.triggerSelector)
  if (!heroEl) {
    isVisible.value = true
    return
  }

  observer = new IntersectionObserver(
    ([entry]) => {
      isVisible.value = !entry.isIntersecting
    },
    { threshold: 0.15 }
  )

  observer.observe(heroEl)
})

onUnmounted(() => {
  observer?.disconnect()
})
</script>

<template>
  <Teleport to="body">
    <a
      :href="whatsappUrl"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
      style="position: fixed; bottom: 24px; right: 24px; z-index: 99999;"
      :class="[
        'group flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-[0_6px_20px_rgba(37,211,102,0.4)] hover:shadow-[0_10px_28px_rgba(37,211,102,0.55)] hover:scale-110 active:scale-95 transition-all duration-300',
        isVisible
          ? 'opacity-100 scale-100 pointer-events-auto'
          : 'opacity-0 scale-50 pointer-events-none',
      ]"
    >
      <!-- Ícono oficial WhatsApp -->
      <svg
        class="w-7 h-7 transition-transform duration-300 group-hover:scale-105"
        fill="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.82 14.01c-.24.68-1.41 1.3-1.94 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.93-4.37-.14-.19-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1.01-2.41.26-.29.58-.36.77-.36.19 0 .38 0 .55.01.18.01.42-.07.66.5.24.58.82 2 .89 2.14.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.12.59.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.42.29.14.46.12.62-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.65-.14.26.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.69-.17 1.37Z"
        />
      </svg>
    </a>
  </Teleport>
</template>