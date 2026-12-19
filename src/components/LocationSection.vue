<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import Section from '@/components/ui/Section.vue'
import Container from '@/components/ui/Container.vue'
import AnimatedSection from '@/components/ui/AnimatedSection.vue'
import Icon from '@/components/ui/Icon.vue'
import Button from '@/components/ui/Button.vue'
import { useSmoothScroll } from '@/composables/useSmoothScroll'

const { t } = useI18n()
const { scrollToSection } = useSmoothScroll()

const locationInfo = [
  {
    icon: 'map-pin',
    title: 'Oficina Principal',
    description: 'Torre El Rosal, Piso 6, Of. 6, Chacao, Caracas, Venezuela'
  },
  {
    icon: 'mail',
    title: 'Cobertura Operativa',
    description: 'Nacional e Internacional — Cuencas: Faja Petrolífera, Lago de Maracaibo, Oriente, Paraguaná'
  },
  {
    icon: 'phone',
    title: 'Disponibilidad',
    description: '24/7 — Respuesta en menos de 24 horas para cotizaciones y licitaciones'
  }
]
</script>

<template>
  <Section id="ubicacion" background="surface" class="relative overflow-hidden">
    <Container>
      <AnimatedSection variant="fade-up" :delay="0" :duration="700" tag="div">
        <div class="text-center max-w-3xl mx-auto mb-16">
          <div class="industrial-badge mb-4 inline-flex">
            <span class="w-2 h-2 rounded-full bg-accent animate-pulse mr-2"></span>
            {{ t('location.badge') }}
          </div>
          <h2 class="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-primary mb-4">
            {{ t('location.title') }}
          </h2>
          <p class="text-lg text-text-secondary leading-relaxed">
            {{ t('location.subtitle') }}
          </p>
        </div>
      </AnimatedSection>

      <div class="grid lg:grid-cols-2 gap-12 items-start">
        <!-- Info Panel - Left -->
        <AnimatedSection variant="fade-up" :delay="100" :duration="700" tag="div">
          <div class="space-y-8">
            <div v-for="(item, index) in locationInfo" :key="index" class="flex gap-4 p-6 industrial-card rounded-xl hover:border-accent/30 transition-all duration-300">
              <div class="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-accent flex-shrink-0 group-hover:bg-accent group-hover:text-white transition-all duration-300">
                <Icon :name="item.icon" class="w-6 h-6" />
              </div>
              <div>
                <h3 class="font-heading font-semibold text-xl text-primary mb-2">
                  {{ item.title }}
                </h3>
                <p class="text-text-secondary leading-relaxed">
                  {{ item.description }}
                </p>
              </div>
            </div>

            <!-- CTA Buttons -->
            <div class="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                size="lg"
                @click="scrollToSection('#contacto')"
                class="w-full sm:w-auto shadow-2xl hover:shadow-orange-500/20 transition-all duration-300 font-semibold"
              >
                {{ t('location.ctaPrimary') }}
              </Button>
              <Button
                variant="outline"
                size="lg"
                @click="scrollToSection('#servicios')"
                class="w-full sm:w-auto shadow-xl transition-all duration-300 font-semibold"
              >
                {{ t('location.ctaSecondary') }}
              </Button>
            </div>
          </div>
        </AnimatedSection>

        <!-- Map - Right -->
        <AnimatedSection variant="fade-up" :delay="200" :duration="700" tag="div">
          <div class="relative rounded-2xl overflow-hidden shadow-2xl border border-primary/10 h-full min-h-[450px] lg:min-h-[550px]">
            <iframe
              :title="t('location.mapTitle')"
              src="https://maps.google.com/maps?q=10.49051523599662,-66.86566104925306&hl=es&z=16&output=embed"
              class="absolute inset-0 w-full h-full"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              allowfullscreen
              style="border: 0;"
            />
          </div>
        </AnimatedSection>
      </div>
    </Container>
  </Section>
</template>