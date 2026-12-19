<script setup lang="ts">
import Hero from '@/components/Hero.vue'
import StatsSection from '@/components/StatsSection.vue'
import About from '@/components/About.vue'
import Services from '@/components/Services.vue'
import CTASection from '@/components/CTASection.vue'
import LocationSection from '@/components/LocationSection.vue'
import SafetySection from '@/components/SafetySection.vue'
</script>

<template>
  <div class="min-h-screen">
    <Hero />
    <About />
    <StatsSection />
    <Services />
    <CTASection />
    <LocationSection />
    <SafetySection />
  </div>
</template>