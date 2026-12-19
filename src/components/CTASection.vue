<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import Section from '@/components/ui/Section.vue'
import Container from '@/components/ui/Container.vue'
import Button from '@/components/ui/Button.vue'
import AnimatedSection from '@/components/ui/AnimatedSection.vue'
import { useSmoothScroll } from '@/composables/useSmoothScroll'

const { t } = useI18n()
const { scrollToSection } = useSmoothScroll()
</script>

<template>
  <Section id="contacto" background="primary" class="relative overflow-hidden">
    <!-- Pattern overlay -->
    <div class="absolute inset-0 bg-grid-pattern opacity-20" />

    <Container>
      <AnimatedSection variant="fade-up" :delay="0" :duration="700" tag="div">
        <div class="relative text-center max-w-3xl mx-auto">
          <h2 class="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            {{ t('cta.headline') }}
          </h2>
          <p class="text-lg sm:text-xl text-white/80 mb-8 max-w-2xl mx-auto leading-relaxed">
            {{ t('cta.subheadline') }}
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              @click="scrollToSection('#contacto')"
              class="w-full sm:w-auto shadow-2xl hover:shadow-orange-500/20 transition-all duration-300 font-semibold"
            >
              {{ t('cta.buttonPrimary') }}
            </Button>
            <Button
              variant="secondary"
              size="lg"
              @click="scrollToSection('#servicios')"
              class="w-full sm:w-auto shadow-xl hover:bg-white/20 transition-all duration-300 backdrop-blur-md border-white/30 text-white font-semibold"
            >
              {{ t('cta.buttonSecondary') }}
            </Button>
          </div>
        </div>
      </AnimatedSection>
    </Container>
  </Section>
</template>