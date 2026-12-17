import { ref, onMounted, onUnmounted, computed, type ComputedRef } from 'vue'

export interface UseScrollRevealOptions {
  /** Threshold at which to trigger (0-1) */
  threshold?: number
  /** Root margin for intersection observer */
  rootMargin?: string
  /** Only trigger once */
  once?: boolean
  /** Delay in ms before starting animation */
  delay?: number
  /** Custom root element */
  root?: Element | null
}

export interface UseScrollRevealReturn {
  /** Ref to attach to the target element */
  elementRef: (el: HTMLElement | null) => void
  /** Whether the element is visible/intersecting */
  isVisible: Readonly<ComputedRef<boolean>>
  /** Whether the element has been triggered (for once mode) */
  hasTriggered: Readonly<ComputedRef<boolean>>
}

/**
 * Composable for scroll-triggered reveal animations using IntersectionObserver.
 * Supports staggered delays, once mode, and reduced motion preference.
 */
export function useScrollReveal(options: UseScrollRevealOptions = {}): UseScrollRevealReturn {
  const {
    threshold = 0.1,
    rootMargin = '0px 0px -50px 0px',
    once = true,
    delay = 0,
    root = null,
  } = options

  const element = ref<HTMLElement | null>(null)
  const isIntersecting = ref(false)
  const hasBeenTriggered = ref(false)

  // Check for reduced motion preference
  const prefersReducedMotion = computed(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  const isVisible = computed(() => {
    if (prefersReducedMotion.value) return true
    return isIntersecting.value
  })

  const hasTriggered = computed(() => hasBeenTriggered.value)

  let observer: IntersectionObserver | null = null

  const elementRef = (el: HTMLElement | null) => {
    // Cleanup previous observer
    if (observer && element.value) {
      observer.unobserve(element.value)
    }

    element.value = el

    if (!el) return

    // If reduced motion, immediately show
    if (prefersReducedMotion.value) {
      isIntersecting.value = true
      hasBeenTriggered.value = true
      return
    }

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Apply delay before triggering
            if (delay > 0) {
              setTimeout(() => {
                isIntersecting.value = true
                hasBeenTriggered.value = true
              }, delay)
            } else {
              isIntersecting.value = true
              hasBeenTriggered.value = true
            }

            if (once) {
              observer?.unobserve(entry.target)
            }
          } else if (!once) {
            isIntersecting.value = false
          }
        })
      },
      { threshold, rootMargin, root }
    )

    observer.observe(el)
  }

  onUnmounted(() => {
    if (observer && element.value) {
      observer.unobserve(element.value)
    }
    observer?.disconnect()
  })

  return {
    elementRef,
    isVisible,
    hasTriggered,
  }
}

/**
 * Composable for staggered scroll reveal - useful for lists/grids
 */
export function useStaggeredReveal(
  count: number,
  options: UseScrollRevealOptions & { staggerDelay?: number } = {}
) {
  const { staggerDelay = 100, ...revealOptions } = options

  const reveals = Array.from({ length: count }, (_, i) =>
    useScrollReveal({
      ...revealOptions,
      delay: (revealOptions.delay || 0) + i * staggerDelay,
    })
  )

  return reveals
}