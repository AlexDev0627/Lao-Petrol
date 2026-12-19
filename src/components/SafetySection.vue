<script setup lang="ts">
import { ref, onMounted, onUnmounted, nextTick } from 'vue'
import { gsap, ScrollTrigger } from '@/plugins/gsap'
import Section from '@/components/ui/Section.vue'
import Container from '@/components/ui/Container.vue'
import Icon from '@/components/ui/Icon.vue'

interface SafetyPillar {
  index: string
  code: string
  icon: string
  title: string
  description: string
}

const safetyPillars: SafetyPillar[] = [
  {
    index: '01',
    code: 'HSE • PROTOCOLO',
    icon: 'shield',
    title: 'Cero Accidentes (HSE)',
    description:
      'Protocolos estrictos de seguridad industrial y salud ocupacional en cada locación petrolera.',
  },
  {
    index: '02',
    code: 'ISO 14001',
    icon: 'droplet',
    title: 'Remediación Ambiental',
    description:
      'Gestión segura y ecológica de fluidos, lodos de perforación y aguas de producción bajo normas ambientales.',
  },
  {
    index: '03',
    code: 'INSPECCIÓN ACTIVA',
    icon: 'tools',
    title: 'Certificación y Mantenimiento',
    description:
      'Inspección rigurosa de equipos de alta presión, válvulas y unidades vacuum antes de cada operación.',
  },
]

const sectionRef = ref<HTMLElement | null>(null)
let ctx: gsap.Context | null = null
let refreshTimer: ReturnType<typeof setTimeout> | null = null

onMounted(async () => {
  await nextTick()

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduceMotion || !sectionRef.value) return

  ctx = gsap.context(() => {
    // 1. Encabezado: línea superior, badge, masked reveal del h2 y subtítulo
    const headerTl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.value,
        start: 'top 80%',
        once: true,
      },
      defaults: { ease: 'expo.out' },
    })

    headerTl
      .fromTo(
        '.safety-top-line',
        { scaleX: 0, transformOrigin: 'center center' },
        { scaleX: 1, duration: 0.95, ease: 'power3.inOut', clearProps: 'transform' },
        0
      )
      .fromTo(
        '.safety-eyebrow',
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, clearProps: 'transform,opacity' },
        0.1
      )
      .fromTo(
        '.safety-title-reveal',
        { yPercent: 115 },
        { yPercent: 0, duration: 1.05, clearProps: 'transform' },
        0.18
      )
      .fromTo(
        '.safety-subtitle',
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, clearProps: 'transform,opacity' },
        0.32
      )

    // 2. Tarjetas en cascada
    gsap.fromTo(
      '.safety-card',
      { y: 32, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.14,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.safety-grid',
          start: 'top 82%',
          once: true,
        },
      }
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
  <Section
    id="seguridad"
    background="default"
    class="relative z-10 overflow-hidden bg-industrial-grid"
  >
    <div ref="sectionRef" class="relative">
      <!-- Línea superior de acento -->
      <div
        aria-hidden="true"
        class="safety-top-line pointer-events-none absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent will-change-transform"
      />

      <Container class="pt-12 lg:pt-16">
        <!-- Encabezado -->
        <div class="text-center max-w-3xl mx-auto mb-16">
          <div class="safety-eyebrow industrial-badge mb-4 inline-flex items-center will-change-transform">
            <span class="relative flex h-2 w-2 mr-1">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
              <span class="relative inline-flex rounded-full h-2 w-2 bg-accent" />
            </span>
            Normativa y Control SIHO
          </div>

          <div class="overflow-hidden mb-5 pb-1">
            <h2
              class="safety-title-reveal font-heading text-3xl sm:text-4xl lg:text-5xl font-light text-primary leading-[1.08] tracking-tight will-change-transform"
            >
              Compromiso Absoluto con la Seguridad e Higiene
            </h2>
          </div>

          <p class="safety-subtitle text-base sm:text-lg text-text-secondary leading-relaxed will-change-transform">
            La seguridad industrial, ambiente y ocupación (SIHO) es el núcleo de nuestra operación. Garantizamos estándares internacionales en cada proyecto energético.
          </p>
        </div>

        <!-- Grid de pilares -->
        <div class="safety-grid grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          <article
            v-for="pillar in safetyPillars"
            :key="pillar.index"
            class="safety-card industrial-card p-8 rounded-xl h-full flex flex-col relative group overflow-hidden will-change-transform"
          >
            <!-- Línea superior activa en hover -->
            <div
              aria-hidden="true"
              class="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-accent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />

            <!-- Crosshair mínimo en esquinas al hacer hover -->
            <span
              aria-hidden="true"
              class="pointer-events-none absolute top-3 right-3 w-3 h-3 border-t border-r border-accent/0 group-hover:border-accent/60 transition-colors duration-300"
            />
            <span
              aria-hidden="true"
              class="pointer-events-none absolute bottom-3 left-3 w-3 h-3 border-b border-l border-accent/0 group-hover:border-accent/60 transition-colors duration-300"
            />

            <!-- Header de la tarjeta: icono + índice -->
            <div class="flex items-start justify-between mb-6">
              <div
                class="w-13 h-13 rounded-xl bg-accent/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all duration-300"
              >
                <Icon :name="pillar.icon" class="w-6 h-6" />
              </div>

              <span class="font-mono text-xs tracking-[0.2em] text-primary/35 group-hover:text-accent transition-colors duration-300">
                {{ pillar.index }}
              </span>
            </div>

            <!-- Etiqueta técnica -->
            <span class="font-mono text-[10px] uppercase tracking-[0.18em] text-accent/80 mb-2">
              {{ pillar.code }}
            </span>

            <h3 class="font-heading font-light text-2xl text-primary mb-3 tracking-tight">
              {{ pillar.title }}
            </h3>

            <p class="text-text-secondary leading-relaxed text-sm sm:text-base mt-auto">
              {{ pillar.description }}
            </p>
          </article>
        </div>
      </Container>
    </div>
  </Section>
</template>