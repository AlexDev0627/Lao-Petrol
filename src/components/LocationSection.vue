<script setup lang="ts">
import { ref, onMounted, onUnmounted, nextTick } from 'vue'
import { useI18n } from 'vue-i18n'
import { gsap, ScrollTrigger } from '@/plugins/gsap'
import Section from '@/components/ui/Section.vue'
import Container from '@/components/ui/Container.vue'
import Icon from '@/components/ui/Icon.vue'
import Button from '@/components/ui/Button.vue'
import { useSmoothScroll } from '@/composables/useSmoothScroll'

const { t } = useI18n()
const { scrollToSection } = useSmoothScroll()

const locationInfo = [
  {
    icon: 'map-pin',
    title: 'Oficina Principal',
    description: 'Torre El Rosal, Piso 6, Of. 6, Chacao, Caracas, Venezuela',
  },
  {
    icon: 'mail',
    title: 'Cobertura Operativa',
    description: 'Nacional e Internacional — Cuencas: Faja Petrolífera, Lago de Maracaibo, Oriente, Paraguaná',
  },
  {
    icon: 'phone',
    title: 'Disponibilidad',
    description: '24/7 — Respuesta en menos de 24 horas para cotizaciones y licitaciones',
  },
]

const wrapperRef = ref<HTMLElement | null>(null)
let ctx: gsap.Context | null = null
let refreshTimer: ReturnType<typeof setTimeout> | null = null

onMounted(async () => {
  await nextTick()

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduceMotion || !wrapperRef.value) return

  ctx = gsap.context(() => {
    // 1. Línea superior de acento que se expande al entrar la cortina
    const headerTl = gsap.timeline({
      scrollTrigger: {
        trigger: wrapperRef.value,
        start: 'top 80%',
        once: true,
      },
      defaults: { ease: 'expo.out' },
    })

    headerTl
      .fromTo(
        '.loc-top-line',
        { scaleX: 0, transformOrigin: 'center center' },
        { scaleX: 1, duration: 1.0, ease: 'power3.inOut', clearProps: 'transform' },
        0
      )
      .fromTo(
        '.loc-eyebrow',
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.75, clearProps: 'transform,opacity' },
        0.1
      )
      .fromTo(
        '.loc-title-reveal',
        { yPercent: 115 },
        { yPercent: 0, duration: 1.1, clearProps: 'transform' },
        0.2
      )
      .fromTo(
        '.loc-subtitle',
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.85, clearProps: 'transform,opacity' },
        0.35
      )

    // 2. Tarjetas de información y botones en cascada
    gsap.fromTo(
      '.loc-info-item',
      { x: -24, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.loc-info-col',
          start: 'top 82%',
          once: true,
        },
      }
    )

    // 3. Mapa con revelado tipo cortina y esquinas crosshair
    const mapTl = gsap.timeline({
      scrollTrigger: {
        trigger: '.loc-map-wrap',
        start: 'top 82%',
        once: true,
      },
    })

    mapTl
      .fromTo(
        '.loc-map-mask',
        { clipPath: 'inset(0% 0% 100% 0% round 1rem)' },
        {
          clipPath: 'inset(0% 0% 0% 0% round 1rem)',
          duration: 1.15,
          ease: 'expo.inOut',
          clearProps: 'clipPath',
        }
      )
      .fromTo(
        '.loc-corner',
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.55,
          stagger: 0.06,
          ease: 'back.out(1.8)',
          clearProps: 'transform,opacity',
        },
        0.55
      )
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
  <!-- z-20 + shadow superior para que suba como una cortina sobre CtaSection (z-10) -->
  <Section
    id="ubicacion"
    background="surface"
    class="relative z-20 overflow-hidden bg-industrial-grid shadow-[0_-24px_60px_-20px_rgba(0,0,0,0.45)]"
  >
    <div ref="wrapperRef" class="relative">
      <!-- Línea superior de acento -->
      <div
        aria-hidden="true"
        class="loc-top-line pointer-events-none absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent will-change-transform"
      />

      <Container class="py-16 lg:py-24">
        <!-- Encabezado -->
        <div class="text-center max-w-3xl mx-auto mb-16">
          <div class="loc-eyebrow industrial-badge mb-4 inline-flex items-center will-change-transform">
            <span class="relative flex h-2 w-2 mr-2">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
              <span class="relative inline-flex rounded-full h-2 w-2 bg-accent" />
            </span>
            {{ t('location.badge') }}
          </div>

          <div class="overflow-hidden mb-4 pb-1">
            <h2
              class="loc-title-reveal font-heading font-light text-3xl sm:text-4xl lg:text-5xl text-primary leading-[1.08] tracking-tight will-change-transform"
            >
              {{ t('location.title') }}
            </h2>
          </div>

          <p class="loc-subtitle text-lg text-text-secondary leading-relaxed will-change-transform">
            {{ t('location.subtitle') }}
          </p>
        </div>

        <div class="grid lg:grid-cols-2 gap-12 items-start">
          <!-- Info Panel - Left -->
          <div class="loc-info-col space-y-6">
            <div
              v-for="(item, index) in locationInfo"
              :key="index"
              class="loc-info-item group flex gap-4 p-6 industrial-card rounded-xl border border-primary/10 border-l-2 border-l-transparent hover:border-accent/30 hover:border-l-accent transition-all duration-300 will-change-transform"
            >
              <div
                class="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-accent flex-shrink-0 group-hover:bg-accent group-hover:text-white transition-all duration-300"
              >
                <Icon :name="item.icon" class="w-6 h-6" />
              </div>
              <div>
                <span class="block font-mono text-[10px] tracking-[0.2em] text-accent/70 mb-1">
                  0{{ index + 1 }}
                </span>
                <h3 class="font-heading font-semibold text-xl text-primary mb-2">
                  {{ item.title }}
                </h3>
                <p class="text-text-secondary leading-relaxed">
                  {{ item.description }}
                </p>
              </div>
            </div>

            <!-- CTA Buttons -->
            <div class="loc-info-item flex flex-col sm:flex-row gap-4 pt-4 will-change-transform">
              <Button
                size="lg"
                @click="scrollToSection('#contacto')"
                class="w-full sm:w-auto shadow-2xl hover:shadow-accent/25 transition-all duration-300 font-semibold"
              >
                {{ t('location.ctaPrimary') }}
              </Button>
              <Button
                variant="outline"
                size="lg"
                @click="scrollToSection('#servicios')"
                class="w-full sm:w-auto shadow-xl transition-all duration-300 font-semibold"
              >
                {{ t('location.ctaSecondary') }}
              </Button>
            </div>
          </div>

          <!-- Map - Right con marco crosshair -->
          <div class="loc-map-wrap relative p-2.5 sm:p-3.5">
            <span
              aria-hidden="true"
              class="loc-corner pointer-events-none absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-accent/60 origin-top-left"
            />
            <span
              aria-hidden="true"
              class="loc-corner pointer-events-none absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-accent/60 origin-top-right"
            />
            <span
              aria-hidden="true"
              class="loc-corner pointer-events-none absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-accent/60 origin-bottom-left"
            />
            <span
              aria-hidden="true"
              class="loc-corner pointer-events-none absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-accent/60 origin-bottom-right"
            />

            <div
              class="loc-map-mask relative rounded-2xl overflow-hidden shadow-2xl border border-primary/10 h-full min-h-[450px] lg:min-h-[550px] bg-primary/5 will-change-transform"
            >
              <iframe
                :title="t('location.mapTitle')"
                src="https://maps.google.com/maps?q=10.49051523599662,-66.86566104925306&hl=es&z=16&output=embed"
                class="absolute inset-0 w-full h-full"
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
                allowfullscreen
                style="border: 0;"
              />
            </div>
          </div>
        </div>
      </Container>
    </div>
  </Section>
</template>