<script setup lang="ts">
import { ref, reactive, onMounted, onUnmounted, nextTick } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { gsap, ScrollTrigger } from '@/plugins/gsap'
import Section from '@/components/ui/Section.vue'
import Container from '@/components/ui/Container.vue'
import Button from '@/components/ui/Button.vue'
import Icon from '@/components/ui/Icon.vue'
import Input from '@/components/ui/Input.vue'
import Textarea from '@/components/ui/Textarea.vue'

const { t } = useI18n()
const router = useRouter()

// Refs para GSAP
const pageRef = ref<HTMLElement | null>(null)
const formCardRef = ref<HTMLElement | null>(null)
const statusRef = ref<HTMLElement | null>(null)
let ctx: gsap.Context | null = null
let refreshTimer: ReturnType<typeof setTimeout> | null = null

// Form state
const form = reactive({
  name: '',
  email: '',
  company: '',
  phone: '',
  subject: 'cotizacion',
  message: '',
})

const formErrors = reactive<Record<string, string>>({})
const isSubmitting = ref(false)
const submitStatus = ref<'idle' | 'success' | 'error'>('idle')

const subjects = [
  { value: 'cotizacion', label: 'Solicitud de Cotización / Licitación' },
  { value: 'servicios', label: 'Información sobre Servicios' },
  { value: 'alianzas', label: 'Alianzas Estratégicas' },
  { value: 'empleo', label: 'Oportunidades Laborales' },
  { value: 'otro', label: 'Otro' },
]

function validateForm(): boolean {
  formErrors.name = form.name.trim() ? '' : t('contact.form.errors.required')
  formErrors.email =
    form.email.trim() && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
      ? ''
      : t('contact.form.errors.email')
  formErrors.message = form.message.trim() ? '' : t('contact.form.errors.required')

  return !formErrors.name && !formErrors.email && !formErrors.message
}

function shakeForm() {
  if (!formCardRef.value) return
  gsap.fromTo(
    formCardRef.value,
    { x: -8 },
    {
      x: 0,
      duration: 0.45,
      ease: 'elastic.out(1, 0.3)',
      clearProps: 'transform',
    }
  )
}

async function handleSubmit() {
  if (!validateForm()) {
    shakeForm()
    return
  }

  isSubmitting.value = true
  submitStatus.value = 'idle'

  // Simulate API call
  await new Promise((resolve) => setTimeout(resolve, 1500))

  // In production: await api.contact.submit(form)
  isSubmitting.value = false
  submitStatus.value = 'success'

  await nextTick()
  if (statusRef.value) {
    gsap.fromTo(
      statusRef.value,
      { y: -12, opacity: 0, scale: 0.96 },
      { y: 0, opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(1.6)' }
    )
  }

  // Reset form
  Object.assign(form, {
    name: '',
    email: '',
    company: '',
    phone: '',
    subject: 'cotizacion',
    message: '',
  })

  // Reset status after 5s
  setTimeout(() => {
    submitStatus.value = 'idle'
  }, 5000)
}

// WhatsApp configuration
const whatsappNumber = '584140000000' // Replace with actual number
const whatsappMessage = encodeURIComponent(
  'Hola LAO PETROL, me gustaría solicitar información sobre sus servicios.'
)
const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`

onMounted(async () => {
  await nextTick()
  if (!pageRef.value) return

  ctx = gsap.context(() => {
    // 1. HERO: Entrada coreografiada inmediata
    const heroTl = gsap.timeline({
      delay: 0.15,
      defaults: { ease: 'expo.out' },
    })

    heroTl
      .fromTo(
        '.contact-hero-badge',
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.85, clearProps: 'transform,opacity' },
        0
      )
      .fromTo(
        '.contact-hero-title',
        { yPercent: 115 },
        { yPercent: 0, duration: 1.25, clearProps: 'transform' },
        0.12
      )
      .fromTo(
        '.contact-hero-sub',
        { yPercent: 110, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 1.1, clearProps: 'transform,opacity' },
        0.3
      )
      .fromTo(
        '.contact-hero-line',
        { scaleX: 0 },
        { scaleX: 1, duration: 1, ease: 'power3.inOut', clearProps: 'transform' },
        0.45
      )
      .fromTo(
        '.contact-wa-fab',
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.7,
          ease: 'back.out(1.8)',
          clearProps: 'transform,opacity',
        },
        0.8
      )

    // 2. HERO: Pin tipo telón + Parallax en imagen, grilla y contenido
    const heroParallaxTl = gsap.timeline({
      scrollTrigger: {
        trigger: '.contact-hero-section',
        start: 'top top',
        end: '+=100%',
        scrub: true,
        pin: true,
        pinSpacing: false,
        anticipatePin: 1,
      },
    })

    heroParallaxTl
      // Imagen de fondo: baja lento y hace zoom sutil (el overlay se mantiene oscuro)
      .to('.contact-hero-bg', { yPercent: 12, scale: 1.15, ease: 'none' }, 0)
      // Grilla: se desplaza más rápido para separar capas
      .to('.contact-hero-grid', { y: 80, scale: 1.05, ease: 'none' }, 0)
      // Letras: se alejan (scale), se opacan (opacity) y suben un poco
      .to(
        '.contact-hero-content',
        {
          scale: 0.88,
          opacity: 0.1,
          yPercent: -12,
          transformOrigin: 'center center',
          ease: 'none',
        },
        0
      )

    // 3. INFO DE CONTACTO (Izquierda): cabecera + tarjetas escalonadas
    gsap.from('.contact-info-header', {
      y: 26,
      opacity: 0,
      duration: 0.85,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: '.contact-main-grid',
        start: 'top 80%',
        once: true,
      },
    })

    gsap.from('.contact-info-card', {
      x: -32,
      opacity: 0,
      duration: 0.8,
      stagger: 0.12,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: '.contact-info-list',
        start: 'top 82%',
        once: true,
      },
    })

    gsap.from('.contact-wa-card', {
      y: 28,
      scale: 0.96,
      opacity: 0,
      duration: 0.85,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: '.contact-wa-card',
        start: 'top 88%',
        once: true,
      },
    })

    // 4. FORMULARIO (Derecha): panel + campos en cascada
    const formTl = gsap.timeline({
      scrollTrigger: {
        trigger: formCardRef.value,
        start: 'top 80%',
        once: true,
      },
    })

    formTl
      .from(formCardRef.value, {
        y: 40,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      })
      .from(
        '.contact-form-field',
        {
          y: 18,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        },
        '-=0.55'
      )

    // 5. MAPA: Wipe reveal con clip-path al hacer scroll
    gsap.fromTo(
      '.contact-map-reveal',
      { clipPath: 'inset(12% 0% 0% 0%)', scale: 1.04 },
      {
        clipPath: 'inset(0% 0% 0% 0%)',
        scale: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: '.contact-map-section',
          start: 'top 90%',
          end: 'center 55%',
          scrub: true,
        },
      }
    )

    // 6. CTA FINAL
    gsap.from('.contact-back-cta', {
      y: 24,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: '.contact-back-cta',
        start: 'top 90%',
        once: true,
      },
    })
  }, pageRef.value)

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
  <div ref="pageRef" class="min-h-screen">
    <!-- Page Hero -->
    <Section
      background="primary"
      class="contact-hero-section relative z-10 overflow-hidden !min-h-[70vh] flex items-center pt-32 pb-20"
    >
      <!-- 1. Imagen de fondo (z-0) -->
      <img
        src="/assets/images/contact/contact-hero.jpg"
        alt="Operaciones LAO PETROL"
        aria-hidden="true"
        class="contact-hero-bg absolute inset-0 z-0 w-full h-full object-cover will-change-transform"
      />

      <!-- 2. Overlay oscuro (z-[1]) -->
      <div
        aria-hidden="true"
        class="contact-hero-overlay absolute inset-0 z-[1] bg-gradient-to-b from-primary/85 via-primary/70 to-primary/90 pointer-events-none"
      />

      <!-- 3. Grilla técnica (z-[2]) -->
      <div
        aria-hidden="true"
        class="contact-hero-grid absolute -inset-y-12 inset-x-0 z-[2] bg-grid-pattern opacity-20 pointer-events-none will-change-transform"
      />

      <!-- 4. Scanline sutil (z-[3]) -->
      <div
        aria-hidden="true"
        class="contact-scanline pointer-events-none absolute left-0 right-0 z-[3] h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent"
      />

      <!-- 5. Contenido (z-10) -->
      <Container class="contact-hero-content relative z-10 will-change-transform">
        <div class="text-center max-w-3xl mx-auto">
          <div class="contact-hero-badge industrial-badge mb-5 inline-flex will-change-transform">
            <span class="w-2 h-2 rounded-full bg-accent animate-pulse mr-2" />
            {{ t('contact.hero.badge') }}
          </div>

          <div class="overflow-hidden mb-6 pb-2">
            <h1 class="contact-hero-title font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white will-change-transform">
              {{ t('contact.hero.title') }}
            </h1>
          </div>

          <div class="overflow-hidden pb-1 max-w-2xl mx-auto">
            <p class="contact-hero-sub text-lg sm:text-xl text-white/80 leading-relaxed will-change-transform">
              {{ t('contact.hero.subtitle') }}
            </p>
          </div>

          <div class="contact-hero-line mx-auto mt-8 h-px w-28 bg-gradient-to-r from-transparent via-accent to-transparent origin-center will-change-transform" />
        </div>
      </Container>
    </Section>

    <!-- WhatsApp Floating Button -->
    <a
      :href="whatsappUrl"
      target="_blank"
      rel="noopener noreferrer"
      class="contact-wa-fab fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-green-500 flex items-center justify-center shadow-2xl hover:shadow-green-500/40 hover:scale-110 transition-transform duration-300 will-change-transform"
      aria-label="Contactar por WhatsApp"
    >
      <span class="absolute inset-0 rounded-full bg-green-400 opacity-40 animate-ping" />
      <svg class="relative z-10 w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.611-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.263.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378 9.86 9.86 0 0 1-.397-.424l-.022-.017-.017-.023a9.88 9.88 0 0 1-.424-.397 9.87 9.87 0 0 1-1.378-5.031h-.003a9.87 9.87 0 0 1 1.378-5.031 9.86 9.86 0 0 1 .397-.424l.022-.017.017-.023a9.88 9.88 0 0 1 .424-.397 9.87 9.87 0 0 1 5.031-1.378h.003c2.15 0 4.137.868 5.67 2.41a9.87 9.87 0 0 1 2.41 5.67h-.003a9.87 9.87 0 0 1-2.41 5.67 9.87 9.87 0 0 1-5.67 2.41Z" />
      </svg>
      <span class="absolute -top-1 -right-1 z-20 w-5 h-5 bg-accent rounded-full flex items-center justify-center text-[10px] font-bold text-white shadow">1</span>
    </a>

    <!-- Contact Info + Form -->
    <Section background="surface" class="relative z-20 py-16 sm:py-24">
      <Container>
        <div class="contact-main-grid grid lg:grid-cols-2 gap-12">
          <!-- Contact Info - Left -->
          <div class="space-y-8 pr-0 lg:pr-8">
            <div class="contact-info-header">
              <h2 class="font-heading text-3xl sm:text-4xl font-bold text-primary mb-4">
                {{ t('contact.info.title') }}
              </h2>
              <p class="text-text-secondary leading-relaxed">
                {{ t('contact.info.description') }}
              </p>
            </div>

            <div class="contact-info-list space-y-6">
              <!-- Address -->
              <div class="contact-info-card flex gap-4 p-6 industrial-card rounded-xl hover:border-accent/40 hover:-translate-y-0.5 transition-all duration-300 will-change-transform">
                <div class="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-accent flex-shrink-0">
                  <Icon name="map-pin" class="w-6 h-6" />
                </div>
                <div>
                  <h3 class="font-heading font-semibold text-lg text-primary mb-1">
                    {{ t('contact.info.address.title') }}
                  </h3>
                  <p class="text-text-secondary">{{ t('contact.info.address.detail') }}</p>
                </div>
              </div>

              <!-- Phones -->
              <div class="contact-info-card flex gap-4 p-6 industrial-card rounded-xl hover:border-accent/40 hover:-translate-y-0.5 transition-all duration-300 will-change-transform">
                <div class="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-accent flex-shrink-0">
                  <Icon name="phone" class="w-6 h-6" />
                </div>
                <div>
                  <h3 class="font-heading font-semibold text-lg text-primary mb-1">
                    {{ t('contact.info.phone.title') }}
                  </h3>
                  <div class="flex flex-col space-y-1">
                    <a href="tel:+582125550123" class="text-text-secondary hover:text-accent transition-colors">
                      {{ t('contact.info.phone.landline') }}
                    </a>
                    <a href="tel:+584145550123" class="text-text-secondary hover:text-accent transition-colors">
                      {{ t('contact.info.phone.mobile') }}
                    </a>
                  </div>
                </div>
              </div>

              <!-- Emails -->
              <div class="contact-info-card flex gap-4 p-6 industrial-card rounded-xl hover:border-accent/40 hover:-translate-y-0.5 transition-all duration-300 will-change-transform">
                <div class="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-accent flex-shrink-0">
                  <Icon name="mail" class="w-6 h-6" />
                </div>
                <div>
                  <h3 class="font-heading font-semibold text-lg text-primary mb-1">
                    {{ t('contact.info.email.title') }}
                  </h3>
                  <div class="flex flex-col space-y-1">
                    <a href="mailto:operaciones@laopetrol.com" class="text-text-secondary hover:text-accent transition-colors">
                      {{ t('contact.info.email.operations') }}
                    </a>
                    <a href="mailto:comercial@laopetrol.com" class="text-text-secondary hover:text-accent transition-colors">
                      {{ t('contact.info.email.commercial') }}
                    </a>
                    <a href="mailto:rrhh@laopetrol.com" class="text-text-secondary hover:text-accent transition-colors">
                      {{ t('contact.info.email.hr') }}
                    </a>
                  </div>
                </div>
              </div>

              <!-- Hours -->
              <div class="contact-info-card flex gap-4 p-6 industrial-card rounded-xl hover:border-accent/40 hover:-translate-y-0.5 transition-all duration-300 will-change-transform">
                <div class="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-accent flex-shrink-0">
                  <Icon name="clock" class="w-6 h-6" />
                </div>
                <div>
                  <h3 class="font-heading font-semibold text-lg text-primary mb-1">
                    {{ t('contact.info.hours.title') }}
                  </h3>
                  <div class="space-y-1 text-text-secondary">
                    <p>{{ t('contact.info.hours.weekdays') }}</p>
                    <p>{{ t('contact.info.hours.saturday') }}</p>
                    <p>{{ t('contact.info.hours.sunday') }}</p>
                    <p class="text-accent font-medium">{{ t('contact.info.hours.emergency') }}</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- WhatsApp CTA Card -->
            <div class="contact-wa-card p-6 bg-gradient-to-r from-green-500 to-green-600 rounded-xl text-white shadow-lg will-change-transform">
              <div class="flex items-center gap-4">
                <div class="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
                  <svg class="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.611-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.263.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378 9.86 9.86 0 0 1-.397-.424l-.022-.017-.017-.023a9.88 9.88 0 0 1-.424-.397 9.87 9.87 0 0 1-1.378-5.031h-.003a9.87 9.87 0 0 1 1.378-5.031 9.86 9.86 0 0 1 .397-.424l.022-.017.017-.023a9.88 9.88 0 0 1 .424-.397 9.87 9.87 0 0 1 5.031-1.378h.003c2.15 0 4.137.868 5.67 2.41a9.87 9.87 0 0 1 2.41 5.67h-.003a9.87 9.87 0 0 1-2.41 5.67 9.87 9.87 0 0 1-5.67 2.41Z" />
                  </svg>
                </div>
                <div>
                  <h3 class="font-heading font-semibold text-xl mb-1">
                    {{ t('contact.info.whatsapp.title') }}
                  </h3>
                  <p class="text-green-100 mb-3">{{ t('contact.info.whatsapp.description') }}</p>
                  <a
                    :href="whatsappUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-green-600 rounded-lg font-semibold hover:bg-green-50 transition-colors"
                  >
                    {{ t('contact.info.whatsapp.button') }}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <!-- Contact Form - Right -->
          <div>
            <div
              ref="formCardRef"
              class="relative industrial-card p-8 rounded-2xl shadow-xl border border-primary/10 will-change-transform"
            >
              <!-- Esquinas crosshair -->
              <span aria-hidden="true" class="pointer-events-none absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-accent/40 rounded-tl-2xl" />
              <span aria-hidden="true" class="pointer-events-none absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-accent/40 rounded-tr-2xl" />
              <span aria-hidden="true" class="pointer-events-none absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-accent/40 rounded-bl-2xl" />
              <span aria-hidden="true" class="pointer-events-none absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-accent/40 rounded-br-2xl" />

              <h2 class="contact-form-field font-heading text-2xl sm:text-3xl font-bold text-primary mb-6">
                {{ t('contact.form.title') }}
              </h2>

              <!-- Success Message -->
              <div
                v-if="submitStatus === 'success'"
                ref="statusRef"
                class="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-3"
              >
                <svg class="w-6 h-6 text-green-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
                <p class="text-green-800">{{ t('contact.form.successMessage') }}</p>
              </div>

              <!-- Error Message -->
              <div
                v-if="submitStatus === 'error'"
                class="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3"
              >
                <svg class="w-6 h-6 text-red-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
                <p class="text-red-800">{{ t('contact.form.errorMessage') }}</p>
              </div>

              <form @submit.prevent="handleSubmit" class="space-y-5">
                <div class="contact-form-field grid sm:grid-cols-2 gap-5">
                  <Input
                    v-model="form.name"
                    :label="t('contact.form.fields.name')"
                    :error="formErrors.name"
                    placeholder="Juan Pérez"
                    required
                    autocomplete="name"
                  />
                  <Input
                    v-model="form.email"
                    type="email"
                    :label="t('contact.form.fields.email')"
                    :error="formErrors.email"
                    placeholder="correo@empresa.com"
                    required
                    autocomplete="email"
                  />
                </div>

                <div class="contact-form-field grid sm:grid-cols-2 gap-5">
                  <Input
                    v-model="form.company"
                    :label="t('contact.form.fields.company')"
                    placeholder="Empresa / Organización"
                    autocomplete="organization"
                  />
                  <Input
                    v-model="form.phone"
                    type="tel"
                    :label="t('contact.form.fields.phone')"
                    placeholder="+58 414 555 0123"
                    autocomplete="tel"
                  />
                </div>

                <div class="contact-form-field">
                  <label class="block text-sm font-medium text-text-secondary mb-2">
                    {{ t('contact.form.fields.subject') }}
                  </label>
                  <select
                    v-model="form.subject"
                    class="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent text-text-primary transition-shadow"
                    aria-label="Asunto"
                  >
                    <option v-for="s in subjects" :key="s.value" :value="s.value">
                      {{ s.label }}
                    </option>
                  </select>
                </div>

                <div class="contact-form-field">
                  <Textarea
                    v-model="form.message"
                    :label="t('contact.form.fields.message')"
                    :error="formErrors.message"
                    :rows="5"
                    placeholder="Describa su consulta, proyecto o requerimiento..."
                    required
                  />
                </div>

                <div class="contact-form-field">
                  <Button
                    type="submit"
                    size="lg"
                    class="w-full sm:w-auto"
                    :disabled="isSubmitting"
                  >
                    <span v-if="isSubmitting" class="flex items-center gap-2">
                      <svg class="animate-spin h-5 w-5" viewBox="0 0 24 24">
                        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none" />
                        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      {{ t('contact.form.submitting') }}
                    </span>
                    <span v-else>{{ t('contact.form.submit') }}</span>
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </Container>
    </Section>

    <!-- Map Section -->
    <Section background="default" class="contact-map-section py-0 overflow-hidden">
      <div class="contact-map-reveal relative h-[500px] lg:h-[600px] will-change-transform">
        <iframe
          :title="t('contact.map.title')"
          src="https://maps.google.com/maps?q=10.49051523599662,-66.86566104925306&hl=es&z=16&output=embed"
          class="absolute inset-0 w-full h-full"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
          allowfullscreen
          style="border: 0;"
        />
      </div>
    </Section>

    <!-- Back to Home CTA -->
    <Section background="primary" class="py-16">
      <Container>
        <div class="contact-back-cta text-center will-change-transform">
          <Button
            variant="secondary"
            size="lg"
            @click="router.push('/')"
            class="w-full sm:w-auto"
          >
            {{ t('contact.backToHome') }}
          </Button>
        </div>
      </Container>
    </Section>
  </div>
</template>

<style scoped>
@keyframes contactScan {
  0% {
    transform: translateY(-20%);
    opacity: 0;
  }
  20% {
    opacity: 1;
  }
  80% {
    opacity: 1;
  }
  100% {
    transform: translateY(420px);
    opacity: 0;
  }
}

.contact-scanline {
  top: 0;
  animation: contactScan 7s linear infinite;
  will-change: transform, opacity;
}
</style>