<script setup lang="ts">
import { ref, onMounted, onUnmounted, nextTick } from 'vue'
import { useI18n } from 'vue-i18n'
import { gsap, ScrollTrigger } from '@/plugins/gsap'
import { useSmoothScroll } from '@/composables/useSmoothScroll'

const { t } = useI18n()
const { scrollToSection } = useSmoothScroll()

const currentYear = new Date().getFullYear()
const footerRef = ref<HTMLElement | null>(null)
let ctx: gsap.Context | null = null

const footerLinks = [
  { key: 'home', href: '#inicio' },
  { key: 'about', href: '#nosotros' },
  { key: 'services', href: '#servicios' },
  { key: 'safety', href: '#seguridad' },
  { key: 'contact', href: '#contacto' },
]

const services = [
  'Ingeniería y Mantenimiento Industrial',
  'Manejo de Fluidos y Servicios Vacuum',
  'Transporte Pesado y Logística',
  'Procura e Insumos Especializados',
  'Obras Civiles y Eléctricas',
  'Uniformes y Equipos EPP (SIHO)',
]

const handleNavClick = (href: string) => {
  scrollToSection(href)
}

onMounted(async () => {
  await nextTick()

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduceMotion || !footerRef.value) return

  ctx = gsap.context(() => {
    gsap.fromTo(
      '.footer-top-line',
      { scaleX: 0, transformOrigin: 'left center' },
      {
        scaleX: 1,
        duration: 1.0,
        ease: 'power3.inOut',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: footerRef.value,
          start: 'top 90%',
          once: true,
        },
      }
    )

    gsap.fromTo(
      '.footer-col',
      { y: 20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: footerRef.value,
          start: 'top 85%',
          once: true,
        },
      }
    )
  }, footerRef.value)

  setTimeout(() => ScrollTrigger.refresh(), 150)
})

onUnmounted(() => {
  ctx?.revert()
})
</script>

<template>
  <footer
    ref="footerRef"
    class="relative bg-primary text-white overflow-hidden"
    role="contentinfo"
  >
    <!-- Grilla técnica sutil -->
    <div
      aria-hidden="true"
      class="pointer-events-none absolute inset-0 bg-industrial-grid opacity-20"
    />

    <!-- Línea superior expansiva -->
    <div
      aria-hidden="true"
      class="footer-top-line pointer-events-none absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-accent via-accent/60 to-transparent will-change-transform"
    />

    <div class="relative z-10 container pt-16 pb-10 lg:pt-20 lg:pb-12">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
        <!-- Marca -->
        <div class="footer-col lg:col-span-4 lg:pr-8">
          <div class="flex items-center gap-3 mb-5">
            <div class="w-10 h-10 rounded-lg bg-accent flex items-center justify-center shrink-0">
              <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            </div>
            <div>
              <span class="font-heading font-light text-2xl tracking-tight text-white block leading-none">
                LAO PETROL 13
              </span>
              <span class="font-mono text-[10px] uppercase tracking-[0.18em] text-white/50">
                Energía y Logística
              </span>
            </div>
          </div>

          <p class="text-white/70 text-sm leading-relaxed max-w-sm mb-6">
            {{ t('footer.legal') }}
          </p>

          <!-- Indicador operativo -->
          <div class="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
            <span class="relative flex h-2 w-2">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
              <span class="relative inline-flex rounded-full h-2 w-2 bg-accent" />
            </span>
            <span class="font-mono text-[10px] uppercase tracking-[0.16em] text-white/80">
              Operaciones 24/7 • {{ t('footer.coverage') }}
            </span>
          </div>
        </div>

        <!-- Navegación -->
        <div class="footer-col lg:col-span-2">
          <h3 class="font-mono text-[11px] uppercase tracking-[0.2em] text-accent mb-5">
            Navegación
          </h3>
          <nav aria-label="Enlaces del pie de página">
            <ul class="space-y-3">
              <li v-for="link in footerLinks" :key="link.key">
                <a
                  :href="link.href"
                  class="group inline-flex items-center gap-2 text-white/70 hover:text-white transition-colors text-sm"
                  @click.prevent="handleNavClick(link.href)"
                >
                  <span class="w-0 h-px bg-accent transition-all duration-300 group-hover:w-3" />
                  {{ t(`nav.${link.key}`) }}
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <!-- Servicios -->
        <div class="footer-col lg:col-span-3">
          <h3 class="font-mono text-[11px] uppercase tracking-[0.2em] text-accent mb-5">
            Servicios
          </h3>
          <ul class="space-y-2.5 text-sm text-white/70">
            <li
              v-for="service in services"
              :key="service"
              class="leading-snug"
            >
              {{ service }}
            </li>
          </ul>
        </div>

        <!-- Contacto -->
        <div class="footer-col lg:col-span-3">
          <h3 class="font-mono text-[11px] uppercase tracking-[0.2em] text-accent mb-5">
            Contacto
          </h3>
          <address class="not-italic text-white/70 text-sm leading-relaxed space-y-1.5 mb-5">
            <p class="text-white/90">{{ t('footer.address') }}</p>
            <p>Av. Francisco de Miranda</p>
            <p>Torre El Rosal, Piso 6, Of. 6</p>
            <p>Chacao, Caracas, Venezuela</p>
          </address>

          <p class="font-mono text-[10px] tracking-[0.16em] text-white/40 mb-5">
            10.4905° N, 66.8656° W
          </p>

          <!-- Redes -->
          <div class="flex items-center gap-3">
            <a
              href="#"
              aria-label="LinkedIn"
              class="w-9 h-9 rounded-lg border border-white/15 bg-white/5 flex items-center justify-center text-white/70 hover:text-white hover:border-accent hover:bg-accent/15 transition-all duration-300"
            >
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
            <a
              href="#"
              aria-label="X / Twitter"
              class="w-9 h-9 rounded-lg border border-white/15 bg-white/5 flex items-center justify-center text-white/70 hover:text-white hover:border-accent hover:bg-accent/15 transition-all duration-300"
            >
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
              </svg>
            </a>
            <a
              href="#contacto"
              aria-label="Email"
              class="w-9 h-9 rounded-lg border border-white/15 bg-white/5 flex items-center justify-center text-white/70 hover:text-white hover:border-accent hover:bg-accent/15 transition-all duration-300"
              @click.prevent="handleNavClick('#contacto')"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <!-- Barra inferior -->
      <div class="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div class="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
          <p class="font-mono text-[11px] tracking-[0.08em] text-white/50">
            © {{ currentYear }} LAO PETROL 13, C.A. — Todos los derechos reservados
          </p>
          <span class="hidden sm:inline text-white/20">|</span>
         <a
  href="https://vortexagency-steel.vercel.app/"
  target="_blank"
  rel="noopener noreferrer"
  class="group inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.08em] text-white/50 transition-colors duration-300"
>
  <span>Desarrollado por</span>
  <span class="relative text-white/85 group-hover:text-accent transition-colors duration-300">
    Vortex Web Design
    <span
      class="absolute left-0 -bottom-0.5 h-px w-0 bg-accent transition-all duration-300 group-hover:w-full"
    />
  </span>
  <svg
    class="w-3 h-3 text-white/40 transition-all duration-300 group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 17L17 7M7 7h10v10" />
  </svg>
</a>
        </div>

        <div class="flex items-center gap-5">
          <span class="font-mono text-[10px] uppercase tracking-[0.18em] text-white/40 hidden sm:inline">
            ISO 9001 • SIHO
          </span>
          <button
            type="button"
            class="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-white/60 hover:text-accent transition-colors cursor-pointer"
            @click="handleNavClick('#inicio')"
          >
            Subir
            <svg
              class="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  </footer>
</template>