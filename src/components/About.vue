<script setup lang="ts">
import { ref, onMounted, onUnmounted, nextTick } from 'vue'
import { useI18n } from 'vue-i18n'
import { gsap, ScrollTrigger } from '@/plugins/gsap'
import Section from '@/components/ui/Section.vue'
import Container from '@/components/ui/Container.vue'

const { t } = useI18n()

const highlights = [
  { textKey: 'about.highlights.0' },
  { textKey: 'about.highlights.1' },
  { textKey: 'about.highlights.2' },
]

const sectionRef = ref<HTMLElement | null>(null)
const videoWrapRef = ref<HTMLElement | null>(null)
const videoRef = ref<HTMLVideoElement | null>(null)
const videoLoaded = ref(false)
const reduceMotion = ref(false)

let ctx: gsap.Context | null = null
let refreshTimer: ReturnType<typeof setTimeout> | null = null

function onVideoLoaded() {
  videoLoaded.value = true
}

onMounted(async () => {
  await nextTick()

  reduceMotion.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (videoRef.value) {
    if (reduceMotion.value) {
      videoRef.value.pause()
      videoRef.value.removeAttribute('autoplay')
      videoLoaded.value = true
    } else if (videoRef.value.readyState >= 2) {
      // Fix: si el video ya estaba en caché, @loadeddata puede no dispararse
      videoLoaded.value = true
    }
  }

  if (reduceMotion.value || !sectionRef.value) return

  ctx = gsap.context(() => {
    // 1. IZQUIERDA: Revelado tipo cortina en el contenedor del video
    const mediaTl = gsap.timeline({
      scrollTrigger: {
        trigger: videoWrapRef.value,
        start: 'top 82%',
        once: true,
      },
    })

    mediaTl
      .fromTo(
        '.about-video-mask',
        { clipPath: 'inset(0% 100% 0% 0% round 1rem)' },
        {
          clipPath: 'inset(0% 0% 0% 0% round 1rem)',
          duration: 1.25,
          ease: 'expo.inOut',
          clearProps: 'clipPath',
        }
      )
      .fromTo(
        '.about-video-media',
        { scale: 1.14 },
        {
          scale: 1,
          duration: 1.4,
          ease: 'power3.out',
          clearProps: 'transform',
        },
        0.15
      )
      .fromTo(
        '.about-corner',
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.6,
          stagger: 0.06,
          ease: 'back.out(1.8)',
          clearProps: 'transform,opacity',
        },
        0.6
      )
      .fromTo(
        '.about-iso-badge',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        },
        0.75
      )

    // 2. Parallax interno suave en el video al hacer scroll
    gsap.fromTo(
      '.about-video-parallax',
      { yPercent: -5 },
      {
        yPercent: 5,
        ease: 'none',
        scrollTrigger: {
          trigger: videoWrapRef.value,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      }
    )

    // 3. DERECHA: Coreografía de texto y highlights
    const textTl = gsap.timeline({
      scrollTrigger: {
        trigger: '.about-content-col',
        start: 'top 80%',
        once: true,
      },
      defaults: { ease: 'expo.out' },
    })

    textTl
      .fromTo(
        '.about-eyebrow',
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, clearProps: 'transform,opacity' },
        0
      )
      .fromTo(
        '.about-title-reveal',
        { yPercent: 115 },
        { yPercent: 0, duration: 1.2, clearProps: 'transform' },
        0.12
      )
      .fromTo(
        '.about-accent-line',
        { scaleX: 0 },
        { scaleX: 1, duration: 0.9, ease: 'power3.inOut', clearProps: 'transform' },
        0.3
      )
      .fromTo(
        '.about-desc',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, clearProps: 'transform,opacity' },
        0.35
      )
      .fromTo(
        '.about-highlight-card',
        { x: 28, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        },
        0.48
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
  <Section id="nosotros" background="surface" class="relative z-10 overflow-hidden bg-industrial-grid">
    <div ref="sectionRef">
      <Container class="py-16 lg:py-28">
        <div class="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <!-- IZQUIERDA: Video con marco técnico y parallax -->
          <div ref="videoWrapRef" class="relative p-2.5 sm:p-3.5">
            <!-- Esquinas crosshair -->
            <span
              aria-hidden="true"
              class="about-corner pointer-events-none absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-accent/60 origin-top-left"
            />
            <span
              aria-hidden="true"
              class="about-corner pointer-events-none absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-accent/60 origin-top-right"
            />
            <span
              aria-hidden="true"
              class="about-corner pointer-events-none absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-accent/60 origin-bottom-left"
            />
            <span
              aria-hidden="true"
              class="about-corner pointer-events-none absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-accent/60 origin-bottom-right"
            />

            <!-- Contenedor enmascarado del video -->
            <div
              class="about-video-mask relative aspect-[4/3] lg:aspect-[5/4] rounded-2xl overflow-hidden bg-primary/10 shadow-2xl group will-change-transform"
            >
              <!-- Capa parallax -->
              <div class="about-video-parallax absolute -inset-y-[6%] inset-x-0 will-change-transform">
                <!-- Poster mientras carga / fallback reduced-motion -->
                <img
                  src="/assets/images/about-plant-poster.svg"
                  alt="Planta LAO PETROL 13 - vista aérea de tanques de almacenamiento"
                  class="about-video-media absolute inset-0 w-full h-full object-cover transition-opacity duration-500"
                  :class="videoLoaded ? 'opacity-0' : 'opacity-100'"
                  aria-hidden="true"
                />

                <video
                  ref="videoRef"
                  class="about-video-media w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  autoplay
                  muted
                  loop
                  playsinline
                  preload="metadata"
                  @loadeddata="onVideoLoaded"
                  poster="/assets/images/about-plant-poster.svg"
                  aria-hidden="true"
                >
                  <source src="/assets/video/about-plant.mp4" type="video/mp4" />
                </video>
              </div>

              <!-- Overlay degradado para contraste del badge -->
              <div
                aria-hidden="true"
                class="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary/85 via-primary/25 to-transparent"
              />

              <!-- Scanline sutil -->
              <div
                aria-hidden="true"
                class="about-scanline pointer-events-none absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/45 to-transparent"
              />

              <!-- Badge flotante ISO 9001 en cápsula glass -->
              <div
                class="about-iso-badge absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-auto z-10 flex items-center gap-3.5 px-4 py-3 rounded-xl bg-primary/55 backdrop-blur-md border border-white/15 shadow-xl will-change-transform"
              >
                <img
                  src="/assets/images/iso-9001.png"
                  alt="ISO 9001:2015 Certified Company"
                  class="w-12 h-12 sm:w-14 sm:h-14 object-contain drop-shadow-lg flex-shrink-0"
                />
                <div>
                  <p class="font-mono text-[10px] uppercase tracking-[0.2em] text-accent mb-0.5">
                    Estándar Internacional
                  </p>
                  <p class="font-heading font-semibold text-white text-sm sm:text-base leading-tight">
                    Certificado ISO 9001
                  </p>
                  <p class="text-white/80 text-xs mt-0.5">
                    Normativa internacional de calidad
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- DERECHA: Contenido -->
          <div class="about-content-col lg:pl-4">
            <!-- Eyebrow badge -->
            <div
              class="about-eyebrow inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/25 mb-6 will-change-transform"
            >
              <span class="relative flex h-2 w-2">
                <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                <span class="relative inline-flex rounded-full h-2 w-2 bg-accent" />
              </span>
              <span class="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
                Excelencia Operativa
              </span>
            </div>

            <!-- Título con Masked Reveal -->
            <div class="overflow-hidden mb-5 pb-1.5">
              <h2
                class="about-title-reveal font-heading font-light text-3xl sm:text-4xl lg:text-5xl text-primary leading-[1.08] tracking-tight will-change-transform"
              >
                {{ t('about.title') }}
              </h2>
            </div>

            <!-- Separador con acento animado -->
            <div class="about-accent-line flex items-center gap-3 mb-6 origin-left will-change-transform">
              <div class="w-12 h-0.5 bg-accent" />
              <div class="w-20 h-px bg-text-secondary/20" />
            </div>

            <p class="about-desc text-base sm:text-lg text-text-secondary leading-relaxed mb-8 max-w-xl will-change-transform">
              {{ t('about.description') }}
            </p>

            <!-- Highlights con iconos SVG industriales de trazo fino -->
            <div class="flex flex-col gap-3.5">
              <div
                v-for="(highlight, index) in highlights"
                :key="highlight.textKey"
                class="about-highlight-card group flex items-start gap-4 p-4 rounded-xl bg-white/70 backdrop-blur-sm border border-primary/10 border-l-2 border-l-transparent hover:border-accent/30 hover:border-l-accent hover:bg-white hover:shadow-md transition-all duration-300 will-change-transform"
              >
                <div
                  class="w-11 h-11 rounded-lg bg-primary/5 border border-primary/10 group-hover:bg-accent/10 group-hover:border-accent/25 flex items-center justify-center text-accent flex-shrink-0 transition-all duration-300 group-hover:scale-105"
                >
                  <!-- 0: Shield Check (Seguridad / Certificación) -->
                  <svg
                    v-if="index === 0"
                    class="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 2.5 4.5 5.8v5.7c0 4.9 3.2 9.4 7.5 10.5 4.3-1.1 7.5-5.6 7.5-10.5V5.8L12 2.5Z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>

                  <!-- 1: Droplet / Fuel (Hidrocarburos / Calidad) -->
                  <svg
                    v-else-if="index === 1"
                    class="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 2.8S5.5 10 5.5 14.5a6.5 6.5 0 0 0 13 0C18.5 10 12 2.8 12 2.8Z" />
                    <path d="M9.5 15.2a2.8 2.8 0 0 0 2.6 2.3" />
                  </svg>

                  <!-- 2: Industrial Truck (Flota / Logística) -->
                  <svg
                    v-else
                    class="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M2.5 7.5h11.5v9H2.5z" />
                    <path d="M14 10h4.2l3.3 3.4v3.1H14z" />
                    <circle cx="7" cy="17.5" r="2" />
                    <circle cx="17.5" cy="17.5" r="2" />
                  </svg>
                </div>

                <div class="flex-1 pt-0.5">
                  <span class="block font-mono text-[10px] tracking-[0.2em] text-accent/70 mb-1">
                    0{{ index + 1 }}
                  </span>
                  <p class="text-text-secondary leading-relaxed font-medium text-sm sm:text-base">
                    {{ t(highlight.textKey) }}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  </Section>
</template>

<style scoped>
@keyframes aboutScan {
  0% {
    transform: translateY(-10%);
    opacity: 0;
  }
  20% {
    opacity: 1;
  }
  80% {
    opacity: 1;
  }
  100% {
    transform: translateY(500px);
    opacity: 0;
  }
}

.about-scanline {
  top: 0;
  animation: aboutScan 7s linear infinite;
  will-change: transform, opacity;
}
</style>