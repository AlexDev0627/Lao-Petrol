import { ref, onMounted, onUnmounted, computed, type Ref, type ComputedRef } from 'vue'

export interface UseParallaxOptions {
  /** Maximum translation in pixels */
  maxTranslate?: number
  /** Speed factor (0-1) - lower = slower parallax */
  speed?: number
  /** Whether to use GPU acceleration (transform3d) */
  useGPU?: boolean
  /** Element to watch for scroll (default: window) */
  root?: Element | Window
}

export interface UseParallaxReturn {
  /** Ref to attach to the parallax element */
  elementRef: Ref<HTMLElement | null>
  /** Current transform style */
  transform: Readonly<ComputedRef<string>>
}

/**
 * Composable for lightweight parallax effect on scroll.
 * Uses requestAnimationFrame for smooth 60fps performance.
 */
export function useParallax(options: UseParallaxOptions = {}): UseParallaxReturn {
  const {
    maxTranslate = 50,
    speed = 0.3,
    useGPU = true,
    root = typeof window !== 'undefined' ? window : null,
  } = options

  const element = ref<HTMLElement | null>(null)
  const scrollY = ref(0)
  let ticking = false
  let rafId: number | null = null

  const transform = computed(() => {
    if (!element.value) return 'none'
    const translateY = Math.min(scrollY.value * speed, maxTranslate)
    return useGPU
      ? `translate3d(0, ${translateY}px, 0)`
      : `translateY(${translateY}px)`
  })

  const updateScroll = () => {
    if (!root) return

    const newScrollY = root === window
      ? window.scrollY
      : (root as Element).scrollTop

    scrollY.value = newScrollY
    ticking = false
  }

  const onScroll = () => {
    if (!ticking) {
      ticking = true
      rafId = requestAnimationFrame(updateScroll)
    }
  }

  onMounted(() => {
    if (!root) return
    root.addEventListener('scroll', onScroll, { passive: true })
  })

  onUnmounted(() => {
    if (!root) return
    root.removeEventListener('scroll', onScroll)
    if (rafId) cancelAnimationFrame(rafId)
  })

  return {
    elementRef: element,
    transform,
  }
}