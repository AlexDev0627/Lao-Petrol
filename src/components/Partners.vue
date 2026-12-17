<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import Section from '@/components/ui/Section.vue'
import Container from '@/components/ui/Container.vue'
import AnimatedSection from '@/components/ui/AnimatedSection.vue'

const { t } = useI18n()

const partners = [
  { name: 'PETROVENERGY', badge: 'ENERGY CORP' },
  { name: 'ORINOCO DRILLING', badge: 'OFFSHORE' },
  { name: 'VALLEY PIPELINE', badge: 'INFRASTRUCTURE' },
  { name: 'CARIBBEAN FUELS', badge: 'LOGISTICS' },
  { name: 'VENEZUELA PETROCHEM', badge: 'CHEMICALS' },
  { name: 'ANDES SERVICES', badge: 'INDUSTRIAL' },
  { name: 'DELTA OIL & GAS', badge: 'EXPLORATION' },
]
</script>

<template>
  <Section background="surface" class="py-16 overflow-hidden border-y border-gray-200/60">
    <Container>
      <AnimatedSection variant="fade-up" :delay="0" :duration="700" tag="div">
        <div class="text-center max-w-2xl mx-auto mb-12">
          <h2 class="font-heading text-2xl sm:text-3xl font-bold text-primary mb-3">
            {{ t('partners.title') }}
          </h2>
          <p class="text-text-secondary text-sm sm:text-base">
            {{ t('partners.subtitle') }}
          </p>
        </div>
      </AnimatedSection>

      <!-- Infinite Marquee Slider -->
      <AnimatedSection variant="fade-in" :delay="200" :duration="800" tag="div">
        <div class="relative w-full overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-128px),transparent_100%)]">
          <div class="flex animate-marquee gap-8 py-4 w-max">
            <!-- First set -->
            <div
              v-for="(partner, index) in partners"
              :key="`partner-1-${index}`"
              class="flex items-center gap-3 px-6 py-4 rounded-xl bg-white shadow-sm border border-gray-100 hover:border-accent/40 hover:shadow-md transition-all duration-300 group min-w-[220px]"
            >
              <div class="w-10 h-10 rounded-lg bg-primary/5 flex items-center justify-center text-primary group-hover:bg-accent group-hover:text-white transition-colors duration-300 font-heading font-bold text-sm">
                {{ partner.name.charAt(0) }}
              </div>
              <div>
                <h3 class="font-heading font-bold text-sm text-primary tracking-wide">
                  {{ partner.name }}
                </h3>
                <span class="text-[10px] uppercase tracking-wider text-text-secondary/70 font-medium">
                  {{ partner.badge }}
                </span>
              </div>
            </div>

            <!-- Duplicate set for infinite smooth loop -->
            <div
              v-for="(partner, index) in partners"
              :key="`partner-2-${index}`"
              class="flex items-center gap-3 px-6 py-4 rounded-xl bg-white shadow-sm border border-gray-100 hover:border-accent/40 hover:shadow-md transition-all duration-300 group min-w-[220px]"
            >
              <div class="w-10 h-10 rounded-lg bg-primary/5 flex items-center justify-center text-primary group-hover:bg-accent group-hover:text-white transition-colors duration-300 font-heading font-bold text-sm">
                {{ partner.name.charAt(0) }}
              </div>
              <div>
                <h3 class="font-heading font-bold text-sm text-primary tracking-wide">
                  {{ partner.name }}
                </h3>
                <span class="text-[10px] uppercase tracking-wider text-text-secondary/70 font-medium">
                  {{ partner.badge }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </Container>
  </Section>
</template>