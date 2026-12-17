<script setup lang="ts">
import { ref } from 'vue'

interface Props {
  variant?: 'primary' | 'secondary' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  type?: 'button' | 'submit' | 'reset'
  class?: string
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  disabled: false,
  type: 'button',
})

const variantClasses = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  outline: 'btn-outline',
}

const sizeClasses = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
}

const isPressed = ref(false)
const rippleRef = ref<HTMLElement | null>(null)

function getClientCoordinates(e: MouseEvent | TouchEvent): { x: number; y: number } | null {
  const button = e.currentTarget as HTMLElement
  const rect = button.getBoundingClientRect()

  if ('touches' in e) {
    const touch = e.touches[0] || e.changedTouches[0]
    if (!touch) return null
    return {
      x: touch.clientX - rect.left,
      y: touch.clientY - rect.top,
    }
  }

  return {
    x: e.clientX - rect.left,
    y: e.clientY - rect.top,
  }
}

function handleMouseDown(e: MouseEvent | TouchEvent) {
  if (props.disabled) return
  isPressed.value = true

  const coords = getClientCoordinates(e)
  if (!coords) return

  // Create ripple element
  const ripple = document.createElement('span')
  ripple.className = 'btn-ripple'
  ripple.style.left = `${coords.x}px`
  ripple.style.top = `${coords.y}px`
  const button = e.currentTarget as HTMLElement
  button.appendChild(ripple)
  rippleRef.value = ripple

  // Clean up ripple after animation
  setTimeout(() => {
    ripple?.remove()
    rippleRef.value = null
  }, 400)
}

function handleMouseUp() {
  isPressed.value = false
}

function handleMouseLeave() {
  isPressed.value = false
}
</script>

<template>
  <button
    :type="props.type"
    :disabled="props.disabled"
    :class="[
      'btn',
      variantClasses[props.variant],
      sizeClasses[props.size],
      props.class,
      { 'btn-pressed': isPressed && !props.disabled },
    ]"
    @mousedown="handleMouseDown"
    @mouseup="handleMouseUp"
    @mouseleave="handleMouseLeave"
    @touchstart="handleMouseDown"
    @touchend="handleMouseUp"
    @touchcancel="handleMouseLeave"
  >
    <span class="relative z-10"><slot /></span>
  </button>
</template>