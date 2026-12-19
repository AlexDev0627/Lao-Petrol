<script setup lang="ts">
import { ref, onMounted, onUnmounted, nextTick } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { gsap, ScrollTrigger } from '@/plugins/gsap'
import Section from '@/components/ui/Section.vue'
import Container from '@/components/ui/Container.vue'
import Button from '@/components/ui/Button.vue'
import { useSmoothScroll } from '@/composables/useSmoothScroll'

const { t } = useI18n()
const router = useRouter()
const { scrollToSection } = useSmoothScroll()

const wrapperRef = ref<HTMLElement | null>(null)
let ctx: gsap.Context | null = null
let refreshTimer: ReturnType<typeof setTimeout> | null = null

onMounted(async () => {
  await nextTick()

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduceMotion || !wrapperRef.value) return

  ctx = gsap.context(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: wrapperRef.value,
        start: 'top 50%',
        end: 'center 35%',
        scrub: 0.6,
      },
    })

    // 1. El panel arranca bien compacto al centro y se expande a sección completa
    tl.fromTo(
      '.cta-expand-panel',
      {
        clipPath: 'inset(26% 32% 26% 32% round 2.5rem)',
        scale: 0.9,
      },
      {
        clipPath: 'inset(0% 0% 0% 0% round 0rem)',
        scale: 1,
        duration: 0.9,
        ease: 'power2.out',
      },
      0
    )

      // 2. La imagen de fondo hace zoom-out suave mientras se abre el panel
      .fromTo(
        '.cta-bg-image',
        { scale: 1.22 },
        {
          scale: 1,
          duration: 0.9,
          ease: 'power2.out',
        },
        0
      )

      // 3. El overlay oscuro se intensifica ligeramente para garantizar contraste al aparecer el texto
      .fromTo(
        '.cta-bg-overlay',
        { opacity: 0.45 },
        {
          opacity: 0.72,
          duration: 0.7,
          ease: 'none',
        },
        0.15
      )

      // 4. Línea superior de acento
      .fromTo(
        '.cta-top-line',
        { scaleX: 0, transformOrigin: 'center center' },
        { scaleX: 1, duration: 0.5, ease: 'none' },
        0.45
      )

      // 5. Contenido interno entra progresivamente cuando el panel ya abrió
      .fromTo(
        '.cta-eyebrow',
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.35, ease: 'power2.out' },
        0.35
      )
      .fromTo(
        '.cta-title-reveal',
        { yPercent: 115, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.45, ease: 'power2.out' },
        0.42
      )
      .fromTo(
        '.cta-stagger',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.4,
          stagger: 0.08,
          ease: 'power2.out',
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
  <Section
    id="contacto"
    background="default"
    class="relative z-10 overflow-hidden !p-0"
  >
    <div
      ref="wrapperRef"
      class="relative w-full min-h-[70vh] lg:min-h-[80vh] flex items-center justify-center"
    >
      <!-- Panel full-bleed que se expande completo -->
      <div
        class="cta-expand-panel relative w-full min-h-[70vh] lg:min-h-[80vh] flex items-center justify-center overflow-hidden will-change-transform"
      >
        <!-- Imagen de fondo (reemplaza la ruta por tu imagen) -->
        <img
          src="/assets/images/truck.jpeg"
          alt="Operaciones LAO PETROL"
          class="cta-bg-image absolute inset-0 w-full h-full object-cover will-change-transform"
          loading="lazy"
          aria-hidden="true"
        />

        <!-- Overlay oscuro neutro para contraste sin fondo azul -->
        <div
          aria-hidden="true"
          class="cta-bg-overlay absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/85 pointer-events-none"
        />

        <!-- Grilla técnica muy sutil sobre la imagen -->
        <div
          aria-hidden="true"
          class="absolute inset-0 bg-industrial-grid opacity-15 pointer-events-none"
        />

        <!-- Línea superior de acento -->
        <div
          aria-hidden="true"
          class="cta-top-line pointer-events-none absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent z-10 will-change-transform"
        />

        <!-- Contenido centrado dentro del Container -->
        <Container class="relative z-10 py-20 lg:py-28">
          <div class="max-w-3xl mx-auto text-center">
            <!-- Eyebrow badge -->
            <div
              class="cta-eyebrow inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-black/35 backdrop-blur-md border border-white/15 mb-6 will-change-transform"
            >
              <span class="relative flex h-2 w-2">
                <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                <span class="relative inline-flex rounded-full h-2 w-2 bg-accent" />
              </span>
              <span class="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-white/90">
                Respuesta Operativa 24/7
              </span>
            </div>

            <!-- Título con Masked Reveal -->
            <div class="overflow-hidden mb-5 pb-1.5">
              <h2
                class="cta-title-reveal font-heading text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-[1.06] tracking-tight text-balance drop-shadow-lg will-change-transform"
              >
                {{ t('cta.headline') }}
              </h2>
            </div>

            <!-- Subtítulo -->
            <p class="cta-stagger text-base sm:text-lg lg:text-xl text-white/85 mb-10 max-w-2xl mx-auto leading-relaxed drop-shadow will-change-transform">
              {{ t('cta.subheadline') }}
            </p>

            <!-- Botones -->
            <div class="cta-stagger flex flex-col sm:flex-row gap-4 justify-center will-change-transform">
              <Button
                size="lg"
                @click="router.push('/contacto')"
                class="group w-full sm:w-auto shadow-2xl hover:shadow-accent/25 transition-all duration-300 font-semibold"
              >
                <span class="inline-flex items-center gap-2">
                  {{ t('cta.buttonPrimary') }}
                  <svg
                    class="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </span>
              </Button>

              <Button
                variant="secondary"
                size="lg"
                @click="scrollToSection('#servicios')"
                class="w-full sm:w-auto shadow-xl hover:bg-white/20 transition-all duration-300 backdrop-blur-md border-white/25 text-white font-semibold"
              >
                {{ t('cta.buttonSecondary') }}
              </Button>
            </div>

            <!-- Micro-copy de confianza -->
            <p class="cta-stagger mt-8 font-mono text-[11px] uppercase tracking-[0.18em] text-white/65 will-change-transform">
              Atención comercial y emergencias 24/7 • Cobertura nacional
            </p>
          </div>
        </Container>
      </div>
    </div>
  </Section>
</template>