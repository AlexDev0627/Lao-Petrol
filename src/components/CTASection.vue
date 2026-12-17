<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import Section from '@/components/ui/Section.vue'
import Container from '@/components/ui/Container.vue'
import Button from '@/components/ui/Button.vue'
import AnimatedSection from '@/components/ui/AnimatedSection.vue'

const { t } = useI18n()

function scrollToContact() {
  const element = document.getElementById('contacto')
  if (element) {
    const navbarHeight = 80
    const elementPosition = element.getBoundingClientRect().top + window.scrollY
    window.scrollTo({
      top: elementPosition - navbarHeight,
      behavior: 'smooth',
    })
  }
}
</script>

<template>
  <Section id="contacto" background="primary" class="relative overflow-hidden">
    <!-- Pattern overlay -->
    <div class="absolute inset-0 bg-grid-pattern opacity-20" />

    <Container>
      <AnimatedSection variant="fade-up" :delay="0" :duration="700" tag="div">
        <div class="relative text-center max-w-3xl mx-auto">
          <h2 class="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            {{ t('cta.headline') }}
          </h2>
          <Button
            variant="secondary"
            size="lg"
            @click="scrollToContact"
            class="w-full sm:w-auto"
          >
            {{ t('cta.button') }}
          </Button>
        </div>
      </AnimatedSection>
    </Container>
  </Section>
</template>