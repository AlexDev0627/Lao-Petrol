<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { gsap } from '@/plugins/gsap'

interface Props {
  /** Animation variant */
  variant?: 'fade-up' | 'fade-in' | 'slide-left' | 'slide-right' | 'scale-up'
  /** Delay before animation starts (ms) */
  delay?: number
  /** Animation duration (ms) */
  duration?: number
  /** Only animate once */
  once?: boolean
  /** Additional CSS classes */
  customClass?: string
  /** Tag to render */
  tag?: 'div' | 'section' | 'article' | 'aside'
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'fade-up',
  delay: 0,
  duration: 800,
  once: false, // Default to false to allow repeat by default as requested
  tag: 'div',
})

const element = ref<HTMLElement | null>(null)
let animation: gsap.core.Tween | null = null

onMounted(() => {
  if (!element.value) return

  const fromVars: gsap.TweenVars = {
    opacity: 0,
    y: 0,
    x: 0,
    scale: 1,
  }

  // Set initial state based on variant
  if (props.variant === 'fade-up') fromVars.y = 40
  else if (props.variant === 'slide-left') fromVars.x = -40
  else if (props.variant === 'slide-right') fromVars.x = 40
  else if (props.variant === 'scale-up') fromVars.scale = 0.9

  animation = gsap.from(element.value, {
    ...fromVars,
    duration: props.duration / 1000,
    delay: props.delay / 1000,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: element.value,
      // Start when element's top reaches bottom of viewport (entering from bottom)
      start: 'top bottom',
      // End when element's bottom reaches top of viewport (fully out of view)
      end: 'bottom top',
      // Play on enter, reverse on leave back (scrolling up)
      toggleActions: props.once ? 'play none none none' : 'play none none reverse',
      // Smooth scrub is not needed since we use toggleActions
    },
  })
})

onUnmounted(() => {
  if (animation) {
    animation.kill()
    if (animation.scrollTrigger) {
      animation.scrollTrigger.kill()
    }
  }
})
</script>

<template>
  <component
    :is="tag"
    ref="element"
    :class="['will-change-[transform,opacity]', customClass]"
  >
    <slot />
  </component>
</template>