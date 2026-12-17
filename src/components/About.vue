<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import Section from '@/components/ui/Section.vue'
import Container from '@/components/ui/Container.vue'
import Card from '@/components/ui/Card.vue'
import Icon from '@/components/ui/Icon.vue'
import AnimatedSection from '@/components/ui/AnimatedSection.vue'

const { t } = useI18n()

const highlights = [
  { icon: 'shield', textKey: 'about.highlights.0' },
  { icon: 'droplet', textKey: 'about.highlights.1' },
  { icon: 'truck', textKey: 'about.highlights.2' },
]
</script>

<template>
  <Section id="nosotros" background="surface" class="relative bg-industrial-grid">
    <Container>
      <AnimatedSection variant="fade-up" :delay="0" :duration="700" tag="div">
        <div class="text-center max-w-3xl mx-auto mb-16">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent font-semibold text-xs tracking-wider uppercase mb-4">
            <span class="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
            Excelencia Operativa
          </div>
          <h2 class="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-primary mb-6">
            {{ t('about.title') }}
          </h2>
          <p class="text-lg text-text-secondary leading-relaxed">
            {{ t('about.description') }}
          </p>
        </div>
      </AnimatedSection>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <AnimatedSection
          v-for="(highlight, index) in highlights"
          :key="index"
          variant="fade-up"
          :delay="150 + index * 150"
          :duration="700"
          tag="div"
          customClass="col-span-1"
        >
          <div class="industrial-card p-8 rounded-xl h-full flex flex-col items-center text-center relative overflow-hidden group">
            <div class="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div class="w-16 h-16 rounded-xl bg-primary/5 flex items-center justify-center text-accent mb-6 group-hover:bg-accent group-hover:text-white transition-all duration-300 shadow-inner">
              <Icon :name="highlight.icon" class="w-8 h-8" />
            </div>
            <p class="text-text-secondary leading-relaxed font-medium">
              {{ t(highlight.textKey) }}
            </p>
          </div>
        </AnimatedSection>
      </div>
    </Container>
  </Section>
</template>