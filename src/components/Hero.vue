<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import Button from '@/components/ui/Button.vue'
import AnimatedSection from '@/components/ui/AnimatedSection.vue'
import { useParallax } from '@/composables/useParallax'
import { ScrollTrigger } from '@/plugins/gsap'
import heroImage from '@/assets/images/truck.jpeg'

const { t } = useI18n()

const { elementRef: parallaxRef, transform: parallaxTransform } = useParallax({
  maxTranslate: 50,
  speed: 0.25,
  useGPU: true,
})

// Get the raw ref value for template
const parallaxElement = parallaxRef

function scrollToSection(href: string) {
  const id = href.replace('#', '')
  const element = document.getElementById(id)
  if (element) {
    const navbarHeight = 80
    const st = ScrollTrigger.create({
      trigger: element,
      start: `top ${navbarHeight}px`,
    })

    const targetScroll = st.start
    st.kill()

    const smoother = (window as any).ScrollSmoother?.get()
    if (smoother) {
      smoother.scrollTo(targetScroll, true)
    } else {
      window.scrollTo({
        top: targetScroll,
        behavior: 'smooth',
      })
    }
  }
}
</script>

<template>
  <section
    id="inicio"
    class="relative min-h-screen flex items-center justify-center overflow-hidden"
    aria-labelledby="hero-title"
  >
    <!-- Background Image with Parallax -->
    <div class="absolute inset-0 z-0">
      <img
        :src="heroImage"
        alt="Flota de transporte pesado LAO PETROL 13"
        class="w-full h-full object-cover will-change-transform"
        loading="eager"
        fetchpriority="high"
        :style="{ transform: parallaxTransform }"
        ref="parallaxElement"
      />
      <!-- Balanced overlay - dark enough for text, shows image -->
      <div class="absolute inset-0 bg-gradient-to-br from-primary/85 via-primary/70 to-primary-light/60" />
      <!-- Subtle vignette for depth -->
      <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.3)_100%)]" />
    </div>

    <!-- Content -->
    <div class="relative z-10 container py-20">
      <div class="max-w-4xl">
        <AnimatedSection variant="fade-up" :delay="0" :duration="800" tag="div">
          <h1
            id="hero-title"
            class="font-heading text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight mb-6 text-balance drop-shadow-lg"
          >
            {{ t('hero.headline') }}
          </h1>
        </AnimatedSection>

        <AnimatedSection variant="fade-up" :delay="150" :duration="800" tag="div">
          <p class="text-lg sm:text-xl lg:text-2xl text-white/90 mb-10 max-w-2xl leading-relaxed drop-shadow-md">
            {{ t('hero.subheadline') }}
          </p>
        </AnimatedSection>

        <AnimatedSection variant="fade-up" :delay="300" :duration="800" tag="div">
          <div class="flex flex-col sm:flex-row gap-4">
            <Button
              size="lg"
              @click="scrollToSection('#contacto')"
              class="w-full sm:w-auto shadow-xl hover:shadow-2xl transition-shadow duration-300"
            >
              {{ t('hero.ctaPrimary') }}
            </Button>
            <Button
              variant="secondary"
              size="lg"
              @click="scrollToSection('#servicios')"
              class="w-full sm:w-auto shadow-xl hover:shadow-2xl transition-shadow duration-300 backdrop-blur-sm"
            >
              {{ t('hero.ctaSecondary') }}
            </Button>
          </div>
        </AnimatedSection>
      </div>
    </div>

    <!-- Scroll Indicator -->
    <AnimatedSection variant="fade-in" :delay="600" :duration="1000" tag="div">
      <div class="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce hidden md:block">
        <svg class="w-6 h-6 text-white/60 drop-shadow-md" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </AnimatedSection>
  </section>
</template>