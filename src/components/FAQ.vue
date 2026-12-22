<script setup lang="ts">
import { ref, onMounted, onUnmounted, nextTick } from 'vue'
import { useI18n } from 'vue-i18n'
import { gsap, ScrollTrigger } from '@/plugins/gsap'
import Section from '@/components/ui/Section.vue'
import Container from '@/components/ui/Container.vue'

const { t } = useI18n()

const faqs = ref([
  { qKey: 'faq.items.0.q', aKey: 'faq.items.0.a' },
  { qKey: 'faq.items.1.q', aKey: 'faq.items.1.a' },
  { qKey: 'faq.items.2.q', aKey: 'faq.items.2.a' },
  { qKey: 'faq.items.3.q', aKey: 'faq.items.3.a' },
  { qKey: 'faq.items.4.q', aKey: 'faq.items.4.a' },
  { qKey: 'faq.items.5.q', aKey: 'faq.items.5.a' },
  { qKey: 'faq.items.6.q', aKey: 'faq.items.6.a' },
  { qKey: 'faq.items.7.q', aKey: 'faq.items.7.a' },
])

const sectionRef = ref<HTMLElement | null>(null)
const reduceMotion = ref(false)
let ctx: gsap.Context | null = null
let refreshTimer: ReturnType<typeof setTimeout> | null = null

onMounted(async () => {
  await nextTick()
  reduceMotion.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduceMotion.value || !sectionRef.value) return

  ctx = gsap.context(() => {
    // Eyebrow + Título
    gsap.timeline({
      scrollTrigger: {
        trigger: '.faq-header',
        start: 'top 85%',
        once: true,
      },
      defaults: { ease: 'expo.out' },
    })
      .fromTo(
        '.faq-eyebrow',
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, clearProps: 'transform,opacity' },
        0
      )
      .fromTo(
        '.faq-title-reveal',
        { yPercent: 115 },
        { yPercent: 0, duration: 1.2, clearProps: 'transform' },
        0.12
      )
      .fromTo(
        '.faq-accent-line',
        { scaleX: 0 },
        { scaleX: 1, duration: 0.9, ease: 'power3.inOut', clearProps: 'transform' },
        0.3
      )

    // Items del FAQ - stagger
    gsap.fromTo(
      '.faq-item',
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.faq-grid',
          start: 'top 85%',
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
  <Section id="faq" background="surface" class="relative z-10 overflow-hidden bg-industrial-grid">
    <div ref="sectionRef">
      <Container class="py-16 lg:py-28">
        <!-- Header -->
        <div class="faq-header max-w-3xl mx-auto text-center mb-14 lg:mb-20">
          <div
            class="faq-eyebrow inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/25 mb-6 will-change-transform"
          >
            <span class="relative flex h-2 w-2">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
              <span class="relative inline-flex rounded-full h-2 w-2 bg-accent" />
            </span>
            <span class="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
              {{ t('faq.eyebrow') }}
            </span>
          </div>

          <div class="overflow-hidden mb-5 pb-1.5">
            <h2
              class="faq-title-reveal font-heading font-light text-3xl sm:text-4xl lg:text-5xl text-primary leading-[1.08] tracking-tight will-change-transform"
            >
              {{ t('faq.title') }}
            </h2>
          </div>

          <div class="faq-accent-line flex items-center justify-center gap-3 mb-6 origin-center will-change-transform">
            <div class="w-12 h-0.5 bg-accent" />
            <div class="w-20 h-px bg-text-secondary/20" />
          </div>
        </div>

        <!-- Grid FAQ -->
        <div class="faq-grid grid gap-4 lg:gap-5 max-w-4xl mx-auto">
          <div
            v-for="(faq, index) in faqs"
            :key="faq.qKey"
            class="faq-item group will-change-transform"
          >
            <details class="faq-details group bg-white/50 backdrop-blur-sm border border-primary/10 rounded-xl overflow-hidden transition-all duration-300 hover:border-accent/30 hover:shadow-lg">
              <summary class="faq-summary flex items-center justify-between gap-4 p-5 lg:p-6 cursor-pointer list-none select-none">
                <span
                  class="faq-number flex-shrink-0 w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-primary/5 border border-primary/10 flex items-center justify-center font-mono text-[11px] sm:text-[12px] font-semibold text-accent/80 transition-all duration-300 group-open:bg-accent/10 group-open:border-accent/25 group-open:text-accent"
                >
                  0{{ index + 1 }}
                </span>
                <h3 class="faq-question flex-1 font-heading font-medium text-base sm:text-lg text-primary leading-snug pr-4 transition-colors group-open:text-accent">
                  {{ t(faq.qKey) }}
                </h3>
                <div class="faq-icon flex-shrink-0 w-6 h-6 sm:w-7 sm:h-7 transition-transform duration-300 ease-out group-open:rotate-180 text-text-secondary/60" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-full h-full">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </div>
              </summary>
              <div class="faq-answer px-5 lg:px-6 pb-5 lg:pb-6 pt-0 text-text-secondary leading-relaxed text-sm sm:text-base border-t border-primary/10">
                {{ t(faq.aKey) }}
              </div>
            </details>
          </div>
        </div>
      </Container>
    </div>
  </Section>
</template>

<style scoped>
/* Animación scanline reutilizada */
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

/* Estilos para <details> - FAQ accordion */
.faq-details {
  will-change: height, opacity;
}

.faq-summary::-webkit-details-marker {
  display: none;
}

.faq-summary:focus-visible {
  outline: 2px solid theme('colors.accent');
  outline-offset: -2px;
  border-radius: theme('borderRadius.xl');
}

/* Transición suave del contenido */
.faq-answer {
  animation: faqSlideDown 0.35s ease-out forwards;
  will-change: height, opacity;
}

@keyframes faqSlideDown {
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Estado cerrado - altura 0 */
.faq-details:not([open]) .faq-answer {
  display: none;
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
  .faq-answer {
    animation: none;
  }
}

/* Hover effect en el número */
.faq-details:hover .faq-number {
  border-color: theme('colors.accent') / 40%;
}
</style>