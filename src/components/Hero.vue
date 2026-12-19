<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import Button from '@/components/ui/Button.vue'
import AnimatedSection from '@/components/ui/AnimatedSection.vue'
import { useSmoothScroll } from '@/composables/useSmoothScroll'

const { t } = useI18n()
const { scrollToSection } = useSmoothScroll()

const heroVideo = ref<HTMLVideoElement | null>(null)

onMounted(() => {
  if (heroVideo.value) {
    heroVideo.value.playbackRate = 0.75
  }
})
</script>

<template>
  <section
    id="inicio"
    class="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-16"
    aria-labelledby="hero-title"
  >
    <!-- Background Video & Industrial Overlay -->
    <div class="absolute inset-0 z-0">
      <video
        ref="heroVideo"
        class="w-full h-full object-cover scale-105 filter brightness-90"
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
      <!-- Deep Industrial Gradient -->
      <div class="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary-light/70" />
      <!-- Subtle Technical Grid Pattern -->
      <div class="absolute inset-0 bg-industrial-grid opacity-30" />
      <!-- Vignette for Depth -->
      <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(5,11,20,0.6)_100%)]" />
    </div>

    <!-- Content -->
    <div class="relative z-10 container py-12 lg:py-20">
      <div class="max-w-4xl">
        <!-- Certification / Authority Eyebrow Badge -->
        <AnimatedSection variant="fade-up" :delay="0" :duration="700" tag="div">
          <div class="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-6 shadow-lg">
            <span class="relative flex h-2.5 w-2.5">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span class="text-xs font-semibold uppercase tracking-wider text-white/90">
              Certificación SIHO • Operaciones Nacionales e Internacionales
            </span>
          </div>
        </AnimatedSection>

        <!-- Main Headline -->
        <AnimatedSection variant="fade-up" :delay="100" :duration="800" tag="div">
          <h1
            id="hero-title"
            class="font-heading text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-[1.1] mb-6 text-balance tracking-tight drop-shadow-2xl"
          >
            {{ t('hero.headline') }}
          </h1>
        </AnimatedSection>

        <!-- Subheadline -->
        <AnimatedSection variant="fade-up" :delay="200" :duration="800" tag="div">
          <p class="text-lg sm:text-xl text-white/85 mb-10 max-w-2xl leading-relaxed drop-shadow-md font-body">
            {{ t('hero.subheadline') }}
          </p>
        </AnimatedSection>

        <!-- CTAs -->
        <AnimatedSection variant="fade-up" :delay="300" :duration="800" tag="div">
          <div class="flex flex-col sm:flex-row gap-4 mb-16">
            <Button
              size="lg"
              @click="scrollToSection('#contacto')"
              class="w-full sm:w-auto shadow-2xl hover:shadow-orange-500/20 transition-all duration-300 font-semibold"
            >
              {{ t('hero.ctaPrimary') }}
            </Button>
            <Button
              variant="secondary"
              size="lg"
              @click="scrollToSection('#servicios')"
              class="w-full sm:w-auto shadow-xl hover:bg-white/20 transition-all duration-300 backdrop-blur-md border-white/30 text-white font-semibold"
            >
              {{ t('hero.ctaSecondary') }}
            </Button>
          </div>
        </AnimatedSection>

        <!-- Quick Trust Indicators Bar -->
        <AnimatedSection variant="fade-up" :delay="400" :duration="800" tag="div">
          <div class="grid grid-cols-2 md:grid-cols-3 gap-6 pt-8 border-t border-white/15 backdrop-blur-sm bg-primary/20 p-6 rounded-xl border border-white/10 shadow-xl">
            <div class="flex flex-col items-center gap-1">
              <div class="flex items-center gap-2">
                <div class="text-2xl sm:text-3xl font-heading font-bold text-white mb-1">100%</div>
              </div>
              <div class="text-xs sm:text-sm text-white/70 uppercase tracking-wide font-medium">
                Cumplimiento SIHO
              </div>
            </div>
            <div>
              <div class="text-2xl sm:text-3xl font-heading font-bold text-white mb-1">24/7</div>
              <div class="text-xs sm:text-sm text-white/70 uppercase tracking-wide font-medium">Disponibilidad Flota</div>
            </div>
            <div class="col-span-2 md:col-span-1">
              <div class="text-2xl sm:text-3xl font-heading font-bold text-white mb-1">Nacional</div>
              <div class="text-xs sm:text-sm text-white/70 uppercase tracking-wide font-medium">Cobertura en Cuencas</div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </div>

    <!-- Scroll Indicator -->
    <AnimatedSection variant="fade-in" :delay="700" :duration="1000" tag="div">
      <div class="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce hidden md:flex flex-col items-center gap-1">
        <span class="text-[10px] uppercase tracking-widest text-white/50 font-medium">Scroll</span>
        <svg class="w-5 h-5 text-gold drop-shadow-md" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </AnimatedSection>
  </section>
</template>
