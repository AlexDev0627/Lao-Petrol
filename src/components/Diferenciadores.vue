<script setup lang="ts">
import { ref, onMounted, onUnmounted, nextTick, markRaw, shallowRef } from 'vue'
import { useI18n } from 'vue-i18n'
import { gsap, ScrollTrigger } from '@/plugins/gsap'
import Section from '@/components/ui/Section.vue'
import Container from '@/components/ui/Container.vue'
import { defineComponent, h } from 'vue'

const { t } = useI18n()

const sectionRef = ref<HTMLElement | null>(null)
const reduceMotion = ref(false)
let ctx: gsap.Context | null = null
let refreshTimer: ReturnType<typeof setTimeout> | null = null

// Iconos SVG como componentes inline (usando markRaw para evitar warnings de reactividad)
const ShieldCheck = markRaw(defineComponent({
  render() {
    return h('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.6', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'w-full h-full', 'aria-hidden': 'true' }, [
      h('path', { d: 'M12 2.5 4.5 5.8v5.7c0 4.9 3.2 9.4 7.5 10.5 4.3-1.1 7.5-5.6 7.5-10.5V5.8L12 2.5Z' }),
      h('path', { d: 'm9 12 2 2 4-4' })
    ])
  }
}));

const Engine = markRaw(defineComponent({
  render() {
    return h('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.6', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'w-full h-full', 'aria-hidden': 'true' }, [
      h('circle', { cx: '12', cy: '12', r: '3' }),
      h('path', { d: 'M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z' })
    ])
  }
}))

const DoubleShield = markRaw(defineComponent({
  render() {
    return h('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.6', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'w-full h-full', 'aria-hidden': 'true' }, [
      h('path', { d: 'M12 2.5 4.5 5.8v5.7c0 4.9 3.2 9.4 7.5 10.5 4.3-1.1 7.5-5.6 7.5-10.5V5.8L12 2.5Z' }),
      h('path', { d: 'M18 2.5 25.5 5.8v5.7c0 4.9-3.2 9.4-7.5 10.5-4.3-1.1-7.5-5.6-7.5-10.5V5.8L18 2.5Z' }),
      h('path', { d: 'm9 12 2 2 4-4' }),
      h('path', { d: 'm15 12 2 2 4-4' })
    ])
  }
}))

const ClipboardCheck = markRaw(defineComponent({
  render() {
    return h('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.6', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'w-full h-full', 'aria-hidden': 'true' }, [
      h('rect', { x: '2', y: '4', width: '20', height: '16', rx: '2' }),
      h('path', { d: 'M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2' }),
      h('path', { d: 'm9 14 2 2 4-4' })
    ])
  }
}));

const CalendarCheck = markRaw(defineComponent({
  render() {
    return h('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.6', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'w-full h-full', 'aria-hidden': 'true' }, [
      h('rect', { x: '3', y: '4', width: '18', height: '18', rx: '2' }),
      h('path', { d: 'M16 2v4' }),
      h('path', { d: 'M8 2v4' }),
      h('path', { d: 'M3 10h18' }),
      h('path', { d: 'm9 16 2 2 4-4' })
    ])
  }
}))

const OilDrum = markRaw(defineComponent({
  render() {
    return h('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.6', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'w-full h-full', 'aria-hidden': 'true' }, [
      h('path', { d: 'M5 8v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8' }),
      h('ellipse', { cx: '12', cy: '8', rx: '7', ry: '3' }),
      h('path', { d: 'M5 8a7 3 0 0 1 14 0' })
    ])
  }
}))

const Truck = markRaw(defineComponent({
  render() {
    return h('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.6', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'w-full h-full', 'aria-hidden': 'true' }, [
      h('path', { d: 'M2.5 7.5h11.5v9H2.5z' }),
      h('path', { d: 'M14 10h4.2l3.3 3.4v3.1H14z' }),
      h('circle', { cx: '7', cy: '17.5', r: '2' }),
      h('circle', { cx: '17.5', cy: '17.5', r: '2' })
    ])
  }
}))

const ArrowUp = markRaw(defineComponent({
  render() {
    return h('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.6', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'w-full h-full', 'aria-hidden': 'true' }, [
      h('path', { d: 'M18 15l-6-6-6 6' }),
      h('path', { d: 'M12 3v18' })
    ])
  }
}))

// Datos reactivos
const mainItems = ref([
  { iconKey: 'ShieldCheck', icon: ShieldCheck, titleKey: 'diferenciadores.items.0.title', descKey: 'diferenciadores.items.0.desc' },
  { iconKey: 'Engine', icon: Engine, titleKey: 'diferenciadores.items.1.title', descKey: 'diferenciadores.items.1.desc' },
  { iconKey: 'DoubleShield', icon: DoubleShield, titleKey: 'diferenciadores.items.2.title', descKey: 'diferenciadores.items.2.desc' },
  { iconKey: 'ClipboardCheck', icon: ClipboardCheck, titleKey: 'diferenciadores.items.3.title', descKey: 'diferenciadores.items.3.desc' },
  { iconKey: 'CalendarCheck', icon: CalendarCheck, titleKey: 'diferenciadores.items.4.title', descKey: 'diferenciadores.items.4.desc' },
])

const stats = ref([
  { value: '189.155', suffix: 'bls', labelKey: 'diferenciadores.stats.0' },
  { value: '60.537', suffix: 'bls', labelKey: 'diferenciadores.stats.1' },
  { value: '3.072', suffix: '', labelKey: 'diferenciadores.stats.2' },
  { value: '11', suffix: 'uds.', labelKey: 'diferenciadores.stats.3' },
])

onMounted(async () => {
  await nextTick()
  reduceMotion.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduceMotion.value || !sectionRef.value) return

  ctx = gsap.context(() => {
    // Header coreografía
    gsap.timeline({
      scrollTrigger: {
        trigger: '.diff-header',
        start: 'top 85%',
        once: true,
      },
      defaults: { ease: 'expo.out' },
    })
      .fromTo(
        '.diff-eyebrow',
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, clearProps: 'transform,opacity' },
        0
      )
      .fromTo(
        '.diff-title-reveal',
        { yPercent: 115 },
        { yPercent: 0, duration: 1.2, clearProps: 'transform' },
        0.12
      )
      .fromTo(
        '.diff-accent-line',
        { scaleX: 0 },
        { scaleX: 1, duration: 0.9, ease: 'power3.inOut', clearProps: 'transform' },
        0.3
      )

    // Grid de tarjetas principales - stagger horizontal
    gsap.fromTo(
      '.diff-card-main',
      { x: 40, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.diff-main-grid',
          start: 'top 85%',
          once: true,
        },
      }
    )

    // Sección de estadísticas
    gsap.timeline({
      scrollTrigger: {
        trigger: '.diff-stats-section',
        start: 'top 85%',
        once: true,
      },
      defaults: { ease: 'expo.out' },
    })
      .fromTo(
        '.diff-stats-label',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, clearProps: 'transform,opacity' },
        0
      )
      .fromTo(
        '.diff-stat-card',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        },
        0.15
      )
      .fromTo(
        '.diff-disclaimer',
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, clearProps: 'transform,opacity' },
        0.4
      )
  }, sectionRef.value)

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
  <Section id="diferenciadores" background="surface" class="relative z-10 overflow-hidden bg-industrial-grid">
    <div ref="sectionRef">
      <Container class="py-16 lg:py-28">
        <!-- Header -->
        <div class="diff-header max-w-3xl mx-auto text-center mb-14 lg:mb-20">
          <div
            class="diff-eyebrow inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/25 mb-6 will-change-transform"
          >
            <span class="relative flex h-2 w-2">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
              <span class="relative inline-flex rounded-full h-2 w-2 bg-accent" />
            </span>
            <span class="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
              {{ t('diferenciadores.eyebrow') }}
            </span>
          </div>

          <div class="overflow-hidden mb-5 pb-1.5">
            <h2
              class="diff-title-reveal font-heading font-light text-3xl sm:text-4xl lg:text-5xl text-primary leading-[1.08] tracking-tight will-change-transform"
            >
              {{ t('diferenciadores.title') }}
            </h2>
          </div>

          <div class="diff-accent-line flex items-center justify-center gap-3 mb-6 origin-center will-change-transform">
            <div class="w-12 h-0.5 bg-accent" />
            <div class="w-20 h-px bg-text-secondary/20" />
          </div>
        </div>

        <!-- Grid principal: 5 tarjetas de diferenciadores técnicos -->
        <div class="diff-main-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-5 mb-16 lg:mb-20">
          <div
            v-for="(item, index) in mainItems"
            :key="item.iconKey"
            class="diff-card-main group relative p-5 lg:p-6 rounded-2xl bg-white/50 backdrop-blur-sm border border-primary/10 hover:border-accent/30 hover:shadow-xl transition-all duration-300 will-change-transform"
          >
            <!-- Número ordinal -->
            <span class="absolute -top-3 -right-3 lg:-top-4 lg:-right-4 w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-primary/5 border border-primary/10 flex items-center justify-center font-mono text-[10px] lg:text-[11px] font-semibold text-accent/70 group-hover:bg-accent/10 group-hover:border-accent/25 group-hover:text-accent transition-all duration-300">
              0{{ index + 1 }}
            </span>

            <!-- Icono -->
            <div class="w-12 h-12 lg:w-14 lg:h-14 rounded-xl bg-primary/5 border border-primary/10 flex items-center justify-center text-accent mb-4 lg:mb-5 group-hover:bg-accent/10 group-hover:border-accent/25 transition-all duration-300">
              <component :is="item.icon" class="w-6 h-6 lg:w-7 lg:h-7" />
            </div>

            <!-- Título -->
            <h3 class="font-heading font-medium text-lg lg:text-xl text-primary mb-2 lg:mb-3">
              {{ t(item.titleKey) }}
            </h3>

            <!-- Descripción -->
            <p class="text-text-secondary leading-relaxed text-sm lg:text-base">
              {{ t(item.descKey) }}
            </p>
          </div>
        </div>

        <!-- Sección de Estadísticas Operativas -->
        <div class="diff-stats-section relative">
          <!-- Línea divisoria superior -->
          <div class="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

          <div class="pt-10 lg:pt-12">
            <div class="diff-stats-label text-center mb-8 lg:mb-10">
              <span class="font-mono text-[11px] uppercase tracking-[0.2em] text-accent/80">
                {{ t('diferenciadores.statsLabel') }}
              </span>
            </div>

            <!-- Grid de 4 stat cards -->
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5 mb-8 lg:mb-10">
              <div
                v-for="(stat, index) in stats"
                :key="index"
                class="diff-stat-card group relative p-5 lg:p-6 rounded-2xl bg-white/50 backdrop-blur-sm border border-primary/10 hover:border-accent/30 hover:shadow-lg transition-all duration-300 will-change-transform"
              >
                <div class="flex items-baseline gap-1 mb-1 lg:mb-2">
                  <span class="font-heading font-light text-3xl lg:text-4xl text-primary group-hover:text-accent transition-colors">
                    {{ stat.value }}
                  </span>
                  <span class="font-mono text-[10px] lg:text-[11px] uppercase tracking-[0.15em] text-accent/60">
                    {{ stat.suffix }}
                  </span>
                </div>
                <p class="text-text-secondary leading-snug text-sm lg:text-base font-medium">
                  {{ t(stat.labelKey) }}
                </p>
              </div>
            </div>

            <!-- Disclaimer -->
            <p class="diff-disclaimer text-center text-text-secondary/60 text-[11px] lg:text-sm leading-relaxed max-w-3xl mx-auto">
              {{ t('diferenciadores.disclaimer') }}
            </p>
          </div>
        </div>
      </Container>
    </div>
  </Section>
</template>

<style scoped>
/* Scanline reutilizada */
@keyframes aboutScan {
  0% { transform: translateY(-10%); opacity: 0; }
  20% { opacity: 1; }
  80% { opacity: 1; }
  100% { transform: translateY(500px); opacity: 0; }
}

/* Detalles hover en tarjetas principales */
.diff-card-main::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: linear-gradient(135deg, theme('colors.accent') / 3%, transparent 50%);
  opacity: 0;
  transition: opacity 0.4s ease;
  pointer-events: none;
}

.diff-card-main:hover::before {
  opacity: 1;
}

/* Animación de entrada para stat cards */
.diff-stat-card {
  will-change: transform, opacity;
}

@media (prefers-reduced-motion: reduce) {
  .diff-stat-card,
  .diff-card-main {
    animation: none;
  }
}

/* Número ordinal pulse sutil al hover */
.diff-card-main:hover .absolute.-top-3 {
  animation: ordinalPulse 1.5s ease-in-out infinite;
}

@keyframes ordinalPulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
}
</style>