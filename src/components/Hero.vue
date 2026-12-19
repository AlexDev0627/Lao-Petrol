<script setup lang="ts">
import { ref, onMounted, onUnmounted, nextTick } from 'vue'
import { useI18n } from 'vue-i18n'
import { gsap } from '@/plugins/gsap'
import Button from '@/components/ui/Button.vue'
import { useSmoothScroll } from '@/composables/useSmoothScroll'

const { t } = useI18n()
const { scrollToSection } = useSmoothScroll()

const heroSectionRef = ref<HTMLElement | null>(null)
const heroVideo = ref<HTMLVideoElement | null>(null)

let ctx: gsap.Context | null = null

onMounted(async () => {
  await nextTick()

  if (heroVideo.value) {
    heroVideo.value.playbackRate = 0.75
  }

  if (!heroSectionRef.value) return

  ctx = gsap.context(() => {
    const tl = gsap.timeline({
      delay: 0.25,
      defaults: {
        ease: 'expo.out',
      },
    })

    // 1. Video de fondo: asentamiento cinemático sutil
    tl.fromTo(
      '.hero-bg-video',
      { scale: 1.08, opacity: 0.6 },
      {
        scale: 1,
        opacity: 1,
        duration: 2.2,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      },
      0
    )

      // 2. Badge superior
      .fromTo(
        '.hero-badge',
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          clearProps: 'transform,opacity',
        },
        0.15
      )

      // 3. Headline: masked reveal lento y firme
      .fromTo(
        '.hero-mask-title',
        { yPercent: 115 },
        {
          yPercent: 0,
          duration: 1.35,
          clearProps: 'transform',
        },
        0.3
      )

      // 4. Subheadline: masked reveal
      .fromTo(
        '.hero-mask-sub',
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.2,
          clearProps: 'transform,opacity',
        },
        0.55
      )

      // 5. Botones CTA escalonados
      .fromTo(
        '.hero-cta-item',
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.0,
          stagger: 0.14,
          clearProps: 'transform,opacity',
        },
        0.75
      )

      // 6. Contenedor de métricas
      .fromTo(
        '.hero-stats-bar',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.0,
          clearProps: 'transform,opacity',
        },
        0.95
      )

      // 7. Cada métrica dentro de la barra
      .fromTo(
        '.hero-stat-item',
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.12,
          clearProps: 'transform,opacity',
        },
        1.05
      )

      // 8. Indicador de scroll al final
      .fromTo(
        '.hero-scroll-indicator',
        { y: 12, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          clearProps: 'transform,opacity',
        },
        1.35
      )
  }, heroSectionRef.value)
})

onUnmounted(() => {
  ctx?.revert()
})
</script>

<template>
  <section
    ref="heroSectionRef"
    id="inicio"
    class="relative min-h-screen flex items-center overflow-hidden pt-20 pb-20"
    aria-labelledby="hero-title"
  >
    <!-- Background Video & Overlay con Parallax nativo de ScrollSmoother -->
    <div class="absolute inset-0 z-0 overflow-hidden">
      <div class="w-full h-[115%] -top-[7.5%] relative" data-speed="0.75">
        <video
          ref="heroVideo"
          class="hero-bg-video w-full h-full object-cover will-change-transform"
          autoplay
          muted
          loop
          playsinline
          poster="/assets/images/truck.jpeg"
          preload="auto"
          aria-hidden="true"
        >
          <source src="/assets/video/hero-background.mp4" type="video/mp4" />
        </video>
      </div>

      <!-- Gradiente principal -->
      <div class="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/50" />
      <!-- Grilla técnica -->
      <div class="absolute inset-0 bg-industrial-grid opacity-25" />
      <!-- Vignette -->
      <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(5,11,20,0.65)_100%)]" />
    </div>

    <!-- Content -->
    <div class="relative z-10 container py-12 lg:py-20">
      <div class="max-w-4xl">
        <!-- Badge -->
        <div
          class="hero-badge inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 mb-6 will-change-transform"
        >
          <span class="relative flex h-2 w-2">
            <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
            <span class="relative inline-flex rounded-full h-2 w-2 bg-accent" />
          </span>
          <span class="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-white/90">
            Certificación SIHO • Operaciones Nacionales e Internacionales
          </span>
        </div>

        <!-- Headline (Masked Text Reveal) -->
        <div class="overflow-hidden mb-6 pb-2">
          <h1
            id="hero-title"
            class="hero-mask-title font-heading text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-[1.06] text-balance tracking-tight drop-shadow-xl will-change-transform"
          >
            {{ t('hero.headline') }}
          </h1>
        </div>

        <!-- Subheadline (Masked Text Reveal) -->
        <div class="overflow-hidden mb-10 pb-1 max-w-2xl">
          <p class="hero-mask-sub text-lg sm:text-xl text-white/85 leading-relaxed font-body will-change-transform">
            {{ t('hero.subheadline') }}
          </p>
        </div>

        <!-- CTAs -->
        <div class="flex flex-col sm:flex-row gap-4 mb-14">
          <div class="hero-cta-item will-change-transform">
            <Button
              size="lg"
              @click="scrollToSection('#contacto')"
              class="w-full sm:w-auto shadow-xl hover:shadow-accent/25 transition-all duration-300 font-semibold"
            >
              {{ t('hero.ctaPrimary') }}
            </Button>
          </div>
          <div class="hero-cta-item will-change-transform">
            <Button
              variant="secondary"
              size="lg"
              @click="scrollToSection('#servicios')"
              class="w-full sm:w-auto hover:bg-white/20 transition-all duration-300 backdrop-blur-md border-white/25 text-white font-semibold"
            >
              {{ t('hero.ctaSecondary') }}
            </Button>
          </div>
        </div>

        <!-- Trust Indicators Bar -->
        <div
          class="hero-stats-bar grid grid-cols-2 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10 rounded-md bg-primary/40 backdrop-blur-md border border-white/15 shadow-2xl will-change-transform"
        >
          <div class="hero-stat-item p-5 sm:p-6">
            <div class="font-mono text-2xl sm:text-3xl font-bold text-white tabular-nums mb-1">
              100%
            </div>
            <div class="font-mono text-[11px] sm:text-xs text-white/70 uppercase tracking-[0.14em]">
              Cumplimiento SIHO
            </div>
          </div>

          <div class="hero-stat-item p-5 sm:p-6">
            <div class="font-mono text-2xl sm:text-3xl font-bold text-white tabular-nums mb-1">
              24/7
            </div>
            <div class="font-mono text-[11px] sm:text-xs text-white/70 uppercase tracking-[0.14em]">
              Disponibilidad Flota
            </div>
          </div>

          <div class="hero-stat-item col-span-2 md:col-span-1 p-5 sm:p-6">
            <div class="font-mono text-2xl sm:text-3xl font-bold text-white mb-1">
              Nacional
            </div>
            <div class="font-mono text-[11px] sm:text-xs text-white/70 uppercase tracking-[0.14em]">
              Cobertura en Cuencas
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Scroll Indicator -->
    <div
      class="hero-scroll-indicator absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-1.5 will-change-transform"
    >
      <span class="font-mono text-[10px] uppercase tracking-[0.22em] text-white/60">
        Scroll
      </span>
      <span class="w-px h-7 bg-gradient-to-b from-accent to-transparent animate-pulse" />
    </div>
  </section>
</template>