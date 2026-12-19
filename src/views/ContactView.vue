<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import Section from '@/components/ui/Section.vue'
import Container from '@/components/ui/Container.vue'
import Button from '@/components/ui/Button.vue'
import AnimatedSection from '@/components/ui/AnimatedSection.vue'
import Icon from '@/components/ui/Icon.vue'
import Input from '@/components/ui/Input.vue'
import Textarea from '@/components/ui/Textarea.vue'

const { t } = useI18n()
const router = useRouter()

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
  formErrors.email = form.email.trim() && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
    ? '' : t('contact.form.errors.email')
  formErrors.message = form.message.trim() ? '' : t('contact.form.errors.required')

  return !formErrors.name && !formErrors.email && !formErrors.message
}

async function handleSubmit() {
  if (!validateForm()) return

  isSubmitting.value = true
  submitStatus.value = 'idle'

  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 1500))

  // In production: await api.contact.submit(form)
  isSubmitting.value = false
  submitStatus.value = 'success'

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
  setTimeout(() => { submitStatus.value = 'idle' }, 5000)
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

// WhatsApp configuration
const whatsappNumber = '584140000000' // Replace with actual number
const whatsappMessage = encodeURIComponent(
  'Hola LAO PETROL, me gustaría solicitar información sobre sus servicios.'
)
const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`
</script>

<template>
  <div class="min-h-screen">
    <!-- Page Hero -->
    <Section background="primary" class="relative overflow-hidden pt-32 pb-16">
      <div class="absolute inset-0 bg-grid-pattern opacity-20" />
      <Container>
        <AnimatedSection variant="fade-up" :delay="0" :duration="700" tag="div">
          <div class="text-center max-w-3xl mx-auto">
            <div class="industrial-badge mb-4 inline-flex">
              <span class="w-2 h-2 rounded-full bg-accent animate-pulse mr-2"></span>
              {{ t('contact.hero.badge') }}
            </div>
            <h1 class="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
              {{ t('contact.hero.title') }}
            </h1>
            <p class="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
              {{ t('contact.hero.subtitle') }}
            </p>
          </div>
        </AnimatedSection>
      </Container>
    </Section>

    <!-- WhatsApp Floating Button -->
    <a
      :href="whatsappUrl"
      target="_blank"
      rel="noopener noreferrer"
      class="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-green-500 flex items-center justify-center shadow-2xl hover:shadow-green-500/30 hover:scale-105 transition-all duration-300 animate-bounce"
      aria-label="Contactar por WhatsApp"
    >
      <svg class="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.611-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.263.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378 9.86 9.86 0 0 1-.397-.424l-.022-.017-.017-.023a9.88 9.88 0 0 1-.424-.397 9.87 9.87 0 0 1-1.378-5.031h-.003a9.87 9.87 0 0 1 1.378-5.031 9.86 9.86 0 0 1 .397-.424l.022-.017.017-.023a9.88 9.88 0 0 1 .424-.397 9.87 9.87 0 0 1 5.031-1.378h.003c2.15 0 4.137.868 5.67 2.41a9.87 9.87 0 0 1 2.41 5.67h-.003a9.87 9.87 0 0 1-2.41 5.67 9.87 9.87 0 0 1-5.67 2.41Z" />
      </svg>
      <span class="absolute -bottom-2 right-0 w-5 h-5 bg-green-400 rounded-full flex items-center justify-center text-[10px] font-bold text-white animate-ping">1</span>
    </a>

    <!-- Contact Info + Form -->
    <Section background="surface" class="py-16 sm:py-24">
      <Container>
        <div class="grid lg:grid-cols-2 gap-12">
          <!-- Contact Info - Left -->
          <AnimatedSection variant="fade-up" :delay="0" :duration="700" tag="div">
            <div class="space-y-8 pr-4 lg:pr-8">
              <div>
                <h2 class="font-heading text-3xl sm:text-4xl font-bold text-primary mb-4">
                  {{ t('contact.info.title') }}
                </h2>
                <p class="text-text-secondary leading-relaxed mb-8">
                  {{ t('contact.info.description') }}
                </p>
              </div>

              <div class="space-y-6">
                <!-- Address -->
                <div class="flex gap-4 p-6 industrial-card rounded-xl hover:border-accent/30 transition-all duration-300">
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
                <div class="flex gap-4 p-6 industrial-card rounded-xl hover:border-accent/30 transition-all duration-300">
                  <div class="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-accent flex-shrink-0">
                    <Icon name="phone" class="w-6 h-6" />
                  </div>
                  <div>
                    <h3 class="font-heading font-semibold text-lg text-primary mb-1">
                      {{ t('contact.info.phone.title') }}
                    </h3>
                    <div class="space-y-1">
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
                <div class="flex gap-4 p-6 industrial-card rounded-xl hover:border-accent/30 transition-all duration-300">
                  <div class="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-accent flex-shrink-0">
                    <Icon name="mail" class="w-6 h-6" />
                  </div>
                  <div>
                    <h3 class="font-heading font-semibold text-lg text-primary mb-1">
                      {{ t('contact.info.email.title') }}
                    </h3>
                    <div class="space-y-1">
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
                <div class="flex gap-4 p-6 industrial-card rounded-xl hover:border-accent/30 transition-all duration-300">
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
              <div class="p-6 bg-gradient-to-r from-green-500 to-green-600 rounded-xl text-white">
                <div class="flex items-center gap-4">
                  <div class="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center">
                    <svg class="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.611-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.263.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378 9.86 9.86 0 0 1-.397-.424l-.022-.017-.017-.023a9.88 9.88 0 0 1-.424-.397 9.87 9.87 0 0 1-1.378-5.031h-.003a9.87 9.87 0 0 1 1.378-5.031 9.86 9.86 0 0 1 .397-.424l.022-.017.017-.023a9.88 9.88 0 0 1 .424-.397 9.87 9.87 0 0 1 5.031-1.378h.003c2.15 0 4.137.868 5.67 2.41a9.87 9.87 0 0 1 2.41 5.67h-.003a9.87 9.87 0 0 1-2.41 5.67 9.87 9.87 0 0 1-5.67 2.41Z" />
                    </svg>
                  </div>
                  <div>
                    <h3 class="font-heading font-semibold text-xl mb-1">
                      {{ t('contact.info.whatsapp.title') }}
                    </h3>
                    <p class="text-green-100 mb-2">{{ t('contact.info.whatsapp.description') }}</p>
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
          </AnimatedSection>

          <!-- Contact Form - Right -->
          <AnimatedSection variant="fade-up" :delay="150" :duration="700" tag="div">
            <div class="industrial-card p-8 rounded-2xl shadow-xl border border-primary/10">
              <h2 class="font-heading text-2xl sm:text-3xl font-bold text-primary mb-6">
                {{ t('contact.form.title') }}
              </h2>

              <!-- Success Message -->
              <div v-if="submitStatus === 'success'" class="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-3 animate-fade-in">
                <svg class="w-6 h-6 text-green-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
                <p class="text-green-800">{{ t('contact.form.successMessage') }}</p>
              </div>

              <!-- Error Message -->
              <div v-if="submitStatus === 'error'" class="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3 animate-fade-in">
                <svg class="w-6 h-6 text-red-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
                <p class="text-red-800">{{ t('contact.form.errorMessage') }}</p>
              </div>

              <form @submit.prevent="handleSubmit" class="space-y-5">
                <div class="grid sm:grid-cols-2 gap-5">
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

                <div class="grid sm:grid-cols-2 gap-5">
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

                <div>
                  <label class="block text-sm font-medium text-text-secondary mb-2">
                    {{ t('contact.form.fields.subject') }}
                  </label>
                  <select
                    v-model="form.subject"
                    class="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent text-text-primary"
                    aria-label="Asunto"
                  >
                    <option v-for="s in subjects" :key="s.value" :value="s.value">
                      {{ s.label }}
                    </option>
                  </select>
                </div>

                <Textarea
                  v-model="form.message"
                  :label="t('contact.form.fields.message')"
                  :error="formErrors.message"
                  :rows="5"
                  placeholder="Describa su consulta, proyecto o requerimiento..."
                  required
                />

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
              </form>
            </div>
          </AnimatedSection>
        </div>
      </Container>
    </Section>

    <!-- Map Section -->
    <Section background="default" class="py-0 overflow-hidden">
      <div class="relative h-[500px] lg:h-[600px]">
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
        <div class="text-center">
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