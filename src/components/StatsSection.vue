<script setup lang="ts">
import { ref, onMounted, onUnmounted, nextTick, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { gsap, ScrollTrigger } from '@/plugins/gsap'
import Section from '@/components/ui/Section.vue'
import Container from '@/components/ui/Container.vue'

import es from '@/i18n/locales/es.json'
import en from '@/i18n/locales/en.json'

interface StatItem {
  target: number
  suffix: string
  prefix: string
  label: string
}

const { t, locale } = useI18n()

const statsData = computed<StatItem[]>(() => {
  const l = locale.value === 'en' ? en.stats : es.stats
  return l.items as StatItem[]
})

const wrapperRef = ref<HTMLElement | null>(null)
const statElements = ref<HTMLElement[]>([])
const lineRef = ref<HTMLElement | null>(null)

let ctx: gsap.Context | null = null
let refreshTimer: ReturnType<typeof setTimeout> | null = null

const formatNumber = (num: number): string => {
  return new Intl.NumberFormat(locale.value).format(num)
}

onMounted(async () => {
  await nextTick()

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduceMotion || !wrapperRef.value || statElements.value.length === 0) return

  ctx = gsap.context(() => {
    const tl = gsap.timeline({
      delay: 0.25,
      scrollTrigger: {
        trigger: wrapperRef.value,
        start: 'top 82%',
        once: true,
      },
    })

    // 1. Línea superior de acento
    if (lineRef.value) {
      tl.fromTo(
        lineRef.value,
        { scaleX: 0, transformOrigin: 'left center' },
        {
          scaleX: 1,
          duration: 1.1,
          ease: 'power3.inOut',
          clearProps: 'transform',
        },
        0
      )
    }

    // 2. Entrada escalonada de cada métrica
    tl.fromTo(
      statElements.value,
      { opacity: 0, y: 28 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        stagger: 0.14,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      },
      0.2
    )

    // 3. Contadores numéricos con mayor delay
    statElements.value.forEach((el, index) => {
      const data = statsData.value[index]
      const counterEl = el.querySelector('[data-stat-counter]') as HTMLElement | null
      if (!data || !counterEl) return

      const obj = { value: 0 }
      tl.to(
        obj,
        {
          value: data.target,
          duration: 2.1,
          ease: 'power2.out',
          onUpdate: () => {
            counterEl.textContent = `${data.prefix}${formatNumber(Math.round(obj.value))}${data.suffix}`
          },
        },
        0.35 + index * 0.14
      )
    })
  }, wrapperRef.value)

  refreshTimer = setTimeout(() => {
    ScrollTrigger.refresh()
  }, 150)
})

onUnmounted(() => {
  if (refreshTimer) clearTimeout(refreshTimer)
  ctx?.revert()
})
</script>

<template>
  <Section
    id="estadisticas"
    background="primary"
    class="relative z-10 overflow-hidden bg-industrial-grid"
  >
    <div ref="wrapperRef" class="relative">
      <!-- Top accent line -->
      <div
        ref="lineRef"
        class="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent will-change-transform"
        aria-hidden="true"
      />

      <Container class="py-20 lg:py-28">
        <div
          class="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/10 text-center"
        >
          <div
            v-for="(stat, index) in statsData"
            :key="index"
            ref="statElements"
            class="flex flex-col items-center px-4 py-8 lg:py-2 will-change-transform"
          >
            <!-- Counter -->
            <div
              class="font-heading font-extralight tabular-nums tracking-tight leading-none text-5xl sm:text-6xl lg:text-7xl xl:text-[5.5rem] text-white mb-4"
            >
              <span data-stat-counter>
                {{ stat.prefix }}{{ formatNumber(stat.target) }}{{ stat.suffix }}
              </span>
            </div>

            <!-- Divider -->
            <div class="w-10 h-px bg-accent/60 mb-3" aria-hidden="true" />

            <!-- Label -->
            <p class="font-mono text-[11px] sm:text-xs uppercase tracking-[0.18em] text-white/70 leading-snug max-w-[180px]">
              {{ t(`stats.items.${index}.label`) }}
            </p>
          </div>
        </div>
      </Container>
    </div>
  </Section>
</template>