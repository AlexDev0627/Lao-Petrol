<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { computed } from 'vue'
import Section from '@/components/ui/Section.vue'
import Container from '@/components/ui/Container.vue'
import ServiceCard from './ServiceCard.vue'
import AnimatedSection from '@/components/ui/AnimatedSection.vue'

const { t, locale } = useI18n()

// Import locale messages
import es from '@/i18n/locales/es.json'
import en from '@/i18n/locales/en.json'

const currentServices = computed(() => {
  return locale.value === 'en' ? en.services.items : es.services.items
})
</script>

<template>
  <Section id="servicios" background="default">
    <Container>
      <AnimatedSection variant="fade-up" :delay="0" :duration="700" tag="div">
        <div class="text-center max-w-3xl mx-auto mb-16">
          <h2 class="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-primary mb-4">
            {{ t('services.title') }}
          </h2>
          <p class="text-lg text-text-secondary leading-relaxed">
            {{ t('services.subtitle') }}
          </p>
        </div>
      </AnimatedSection>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatedSection
          v-for="(service, index) in currentServices"
          :key="service.id"
          variant="fade-up"
          :delay="150 + (index % 3) * 100"
          :duration="600"
          tag="div"
        >
          <ServiceCard :service="service" :index="index" />
        </AnimatedSection>
      </div>
    </Container>
  </Section>
</template>