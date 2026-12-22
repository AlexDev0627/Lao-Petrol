<script setup lang="ts">
import Hero from '@/components/Hero.vue'
import StatsSection from '@/components/StatsSection.vue'
import About from '@/components/About.vue'
import Services from '@/components/Services.vue'
import CTASection from '@/components/CTASection.vue'
import LocationSection from '@/components/LocationSection.vue'
import SafetySection from '@/components/SafetySection.vue'
import FAQ from '@/components/FAQ.vue'
import Diferenciadores from '@/components/Diferenciadores.vue'
import ParallaxDivider from '@/components/ui/ParallaxDivider.vue'
import FleetCapabilities from '@/components/ui/FleetCapabilities.vue'
import CertificationsMarquee from '@/components/ui/CertificationsMarquee.vue'
import WhatsAppFab from '@/components/ui/WhatsAppFab.vue'
</script>

<template>
  <div class="min-h-screen">
    <Hero />
    <About />
    <StatsSection />
    <Services />
    <CTASection />
    <!-- <FleetCapabilities /> -->
    <LocationSection />
    <!-- <CertificationsMarquee /> -->
    <!-- <ParallaxDivider /> -->
    <SafetySection />
    <FAQ />
    <Diferenciadores />
    <WhatsAppFab trigger-selector="#inicio" />
  </div>
</template>