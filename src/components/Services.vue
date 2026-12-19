<script setup lang="ts">
import { onMounted, onUnmounted, ref, computed, nextTick } from 'vue'
import { useI18n } from 'vue-i18n'
import { gsap, ScrollTrigger } from '@/plugins/gsap'
import Section from '@/components/ui/Section.vue'
import Container from '@/components/ui/Container.vue'
import ServiceCard from './ServiceCard.vue'
import type { ServiceItem } from './ServiceCard.vue'

import es from '@/i18n/locales/es.json'
import en from '@/i18n/locales/en.json'

const { t, locale } = useI18n()

const currentServices = computed<ServiceItem[]>(() => {
  return (locale.value === 'en' ? en.services.items : es.services.items) as ServiceItem[]
})

const pinContainerRef = ref<HTMLElement | null>(null)
const bgGridRef = ref<HTMLElement | null>(null)
const cardsRef = ref<HTMLElement[]>([])
const progressBarRef = ref<HTMLElement | null>(null)
const activeIndex = ref(0)
const scrollProgress = ref(0)

let ctx: gsap.Context | null = null

onMounted(async () => {
  await nextTick()
  if (!pinContainerRef.value || cardsRef.value.length === 0) return

  const cards = cardsRef.value
  const count = cards.length
  const scrollPerCard = 100

  ctx = gsap.context(() => {
    cards.forEach((card, i) => {
      gsap.set(card, {
        opacity: i === 0 ? 1 : 0,
        y: i === 0 ? 0 : 40,
        scale: i === 0 ? 1 : 0.96,
        pointerEvents: i === 0 ? 'auto' : 'none',
        zIndex: count - i,
      })
    })

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: pinContainerRef.value,
        start: 'top top',
        end: `+=${(count - 1) * scrollPerCard}%`,
        pin: true,
        pinSpacing: true,
        scrub: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          const progress = self.progress
          const newIndex = Math.min(Math.round(progress * (count - 1)), count - 1)

          if (newIndex !== activeIndex.value) {
            activeIndex.value = newIndex
          }

          if (Math.abs(progress - scrollProgress.value) > 0.01) {
            scrollProgress.value = progress
          }

          if (progressBarRef.value) {
            progressBarRef.value.style.height = `${(progress * 100).toFixed(1)}%`
          }
        },
      },
    })

    // Parallax sencillo en la grilla de fondo
    if (bgGridRef.value) {
      tl.to(bgGridRef.value, { y: -80, ease: 'none', duration: count - 1 }, 0)
    }

    for (let i = 1; i < count; i++) {
      const prev = cards[i - 1]
      const curr = cards[i]
      const pos = i - 1

      tl.to(
        prev,
        {
          opacity: 0,
          y: -40,
          scale: 0.96,
          pointerEvents: 'none',
          duration: 1,
          ease: 'power2.inOut',
        },
        pos
      ).to(
        curr,
        {
          opacity: 1,
          y: 0,
          scale: 1,
          pointerEvents: 'auto',
          duration: 1,
          ease: 'power2.inOut',
        },
        pos
      )
    }
  }, pinContainerRef.value)

  ScrollTrigger.refresh()
})

onUnmounted(() => {
  ctx?.revert()
})
</script>

<template>
  <Section id="servicios" background="default" class="relative">
    <div
      ref="pinContainerRef"
      class="relative w-full min-h-screen lg:h-screen flex items-center overflow-hidden py-16 lg:py-0"
    >
      <!-- Fondo animado sencillo (GPU) -->
      <div aria-hidden="true" class="pointer-events-none absolute inset-0 overflow-hidden">
        <!-- Grilla con parallax -->
        <div
          ref="bgGridRef"
          class="absolute -inset-y-24 inset-x-0 bg-industrial-grid opacity-80 will-change-transform"
        />
        <!-- Línea de escaneo -->
        <div
          class="scanline absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent"
        />
      </div>

      <!-- Glow ambiental sutil de fondo -->
      <div
        aria-hidden="true"
        class="pointer-events-none absolute -top-24 -right-24 w-[520px] h-[520px] rounded-full bg-accent/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        class="pointer-events-none absolute -bottom-32 -left-24 w-[420px] h-[420px] rounded-full bg-primary/5 blur-[100px]"
      />

      <Container class="relative z-10 w-full">
        <div class="grid lg:grid-cols-[0.85fr_1.35fr] gap-12 lg:gap-16 items-center">
          <!-- LEFT: Información fija -->
          <aside class="flex flex-col justify-center">
            <div class="max-w-lg">
              <!-- Badge técnico -->
              <div
                class="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-accent/25 bg-accent/5 backdrop-blur-sm mb-7"
              >
                <span class="relative flex h-2 w-2">
                  <span
                    class="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"
                  />
                  <span class="relative inline-flex rounded-full h-2 w-2 bg-accent" />
                </span>
                <span class="font-mono text-[11px] uppercase tracking-[0.2em] text-text-secondary">
                  Portafolio Operativo
                </span>
              </div>

              <!-- Título principal -->
              <h2
                class="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl text-primary leading-[1.06] tracking-tight mb-6"
              >
                {{ t('services.title') }}
              </h2>

              <!-- Subtítulo -->
              <p class="text-base sm:text-lg lg:text-xl text-text-secondary leading-relaxed mb-10 max-w-lg">
                {{ t('services.subtitle') }}
              </p>

              <!-- Separador con acento -->
              <div class="flex items-center gap-3 mb-8">
                <div class="w-12 h-0.5 bg-accent" />
                <div class="w-24 h-px bg-text-secondary/20" />
              </div>

              <!-- Panel de contador + pasos -->
              <div class="flex flex-wrap items-end justify-between gap-6 max-w-md">
                <div class="flex items-baseline gap-2.5 font-mono tabular-nums">
                  <span class="text-4xl sm:text-5xl font-heading font-bold text-primary leading-none">
                    {{ String(activeIndex + 1).padStart(2, '0') }}
                  </span>
                  <span class="text-text-secondary/40 text-lg">/</span>
                  <span class="text-text-secondary text-base">
                    {{ String(currentServices.length).padStart(2, '0') }}
                  </span>
                  <span class="ml-2 text-xs uppercase tracking-[0.18em] text-text-secondary/80">
                    Servicios
                  </span>
                </div>

                <!-- Indicador de puntos / pasos -->
                <div class="flex items-center gap-2 pb-1">
                  <span
                    v-for="(service, idx) in currentServices"
                    :key="service.id"
                    class="h-1.5 rounded-full transition-all duration-300"
                    :class="
                      idx === activeIndex
                        ? 'w-7 bg-accent'
                        : idx < activeIndex
                          ? 'w-2 bg-accent/50'
                          : 'w-2 bg-text-secondary/25'
                    "
                  />
                </div>
              </div>

              <!-- Indicador de scroll sutil (se atenúa al avanzar) -->
              <div
                class="hidden lg:flex items-center gap-3 mt-12 font-mono text-[11px] uppercase tracking-[0.2em] text-text-secondary/70 transition-opacity duration-300"
                :class="scrollProgress > 0.08 ? 'opacity-30' : 'opacity-100'"
              >
                <span class="inline-block w-px h-5 bg-gradient-to-b from-accent to-transparent" />
                <span>Desplaza para explorar</span>
              </div>
            </div>
          </aside>

          <!-- RIGHT: Escenario de cards ampliado -->
          <div class="relative flex items-center justify-center pr-8 sm:pr-12 lg:pr-14">
            <!-- Marco técnico con esquinas tipo crosshair -->
            <div class="relative w-full max-w-2xl p-2 sm:p-4">
              <!-- Esquinas decorativas -->
              <span
                aria-hidden="true"
                class="pointer-events-none absolute top-0 left-0 w-5 h-5 border-t border-l border-accent/50"
              />
              <span
                aria-hidden="true"
                class="pointer-events-none absolute top-0 right-0 w-5 h-5 border-t border-r border-accent/50"
              />
              <span
                aria-hidden="true"
                class="pointer-events-none absolute bottom-0 left-0 w-5 h-5 border-b border-l border-accent/50"
              />
              <span
                aria-hidden="true"
                class="pointer-events-none absolute bottom-0 right-0 w-5 h-5 border-b border-r border-accent/50"
              />

              <!-- Glow detrás de la card activa -->
              <div
                aria-hidden="true"
                class="pointer-events-none absolute inset-6 rounded-md bg-accent/10 blur-2xl"
              />

              <!-- Stack de cards -->
              <div class="relative w-full min-h-[580px] sm:min-h-[650px] lg:min-h-[680px]">
                <div
                  v-for="(service, index) in currentServices"
                  :key="service.id"
                  ref="cardsRef"
                  class="absolute inset-0 w-full flex items-center will-change-transform"
                >
                  <ServiceCard :service="service" :index="index" class="w-full" />
                </div>
              </div>
            </div>

            <!-- Barra de progreso vertical con nodos -->
            <div class="absolute right-1 sm:right-3 top-1/2 -translate-y-1/2 flex flex-col items-center gap-3">
              <div class="relative w-[2px] h-52 sm:h-60 rounded-full bg-text-secondary/20 overflow-hidden">
                <div
                  ref="progressBarRef"
                  class="w-full bg-accent rounded-full origin-top shadow-[0_0_10px_var(--color-accent,rgba(255,255,255,0.5))]"
                  style="height: 0%;"
                />
              </div>
              <span class="font-mono text-[10px] tracking-widest text-text-secondary/70 tabular-nums">
                {{ Math.round(scrollProgress * 100) }}%
              </span>
            </div>
          </div>
        </div>
      </Container>
    </div>
  </Section>
</template>

<style scoped>
:deep(.industrial-card) {
  max-width: 100%;
  box-shadow: 0 24px 60px -20px rgba(0, 0, 0, 0.35);
}

@keyframes scan {
  0% {
    transform: translateY(-10vh);
    opacity: 0;
  }
  15% {
    opacity: 1;
  }
  85% {
    opacity: 1;
  }
  100% {
    transform: translateY(110vh);
    opacity: 0;
  }
}

.scanline {
  animation: scan 8s linear infinite;
  will-change: transform, opacity;
}
</style>