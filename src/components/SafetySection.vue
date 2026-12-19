<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import Section from '@/components/ui/Section.vue'
import Container from '@/components/ui/Container.vue'
import AnimatedSection from '@/components/ui/AnimatedSection.vue'
import Icon from '@/components/ui/Icon.vue'

const { t } = useI18n()

const safetyPillars = [
  {
    icon: 'shield',
    title: 'Cero Accidentes (HSE)',
    description: 'Protocolos estrictos de seguridad industrial y salud ocupacional en cada locación petrolera.'
  },
  {
    icon: 'droplet',
    title: 'Remediación Ambiental',
    description: 'Gestión segura y ecológica de fluidos, lodos de perforación y aguas de producción bajo normas ambientales.'
  },
  {
    icon: 'tools',
    title: 'Certificación y Mantenimiento',
    description: 'Inspección rigurosa de equipos de alta presión, válvulas y unidades vacuum antes de cada operación.'
  }
]
</script>

<template>
  <Section id="seguridad" background="default" class="relative overflow-hidden">
    <Container>
      <AnimatedSection variant="fade-up" :delay="0" :duration="700" tag="div">
        <div class="text-center max-w-3xl mx-auto mb-16">
          <div class="industrial-badge mb-4">
            <span class="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
            Normativa y Control SIHO
          </div>
          <h2 class="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-primary mb-6">
            Compromiso Absoluto con la Seguridad e Higiene
          </h2>
          <p class="text-lg text-text-secondary leading-relaxed">
            La seguridad industrial, ambiente y ocupación (SIHO) es el núcleo de nuestra operación. Garantizamos estándares internacionales en cada proyecto energético.
          </p>
        </div>
      </AnimatedSection>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <AnimatedSection
          v-for="(pillar, index) in safetyPillars"
          :key="index"
          variant="fade-up"
          :delay="150 + index * 150"
          :duration="700"
          tag="div"
        >
          <div class="industrial-card p-8 rounded-xl h-full flex flex-col relative group">
            <div class="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div class="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center text-accent mb-6 group-hover:bg-accent group-hover:text-white transition-all duration-300">
              <Icon :name="pillar.icon" class="w-7 h-7" />
            </div>
            <h3 class="font-heading font-semibold text-xl text-primary mb-3">
              {{ pillar.title }}
            </h3>
            <p class="text-text-secondary leading-relaxed text-sm sm:text-base">
              {{ pillar.description }}
            </p>
          </div>
        </AnimatedSection>
      </div>
    </Container>
  </Section>
</template>
