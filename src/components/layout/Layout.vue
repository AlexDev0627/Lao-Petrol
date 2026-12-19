<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import { gsap } from '@/plugins/gsap'
import { ScrollSmoother } from '@/plugins/gsap'
import Navbar from './Navbar.vue'
import Footer from './Footer.vue'

let smoother: any = null

onMounted(() => {
  // Use timeout to ensure DOM is fully ready
  setTimeout(() => {
    smoother = ScrollSmoother.create({
      wrapper: '#smooth-wrapper',
      content: '#smooth-content',
      smooth: 0.7, // Smoothness factor (higher = smoother but more lag)
      effects: true, // Enable parallax effects
    })
  }, 100)
})

onUnmounted(() => {
  if (smoother) smoother.kill()
})
</script>

<template>
  <div id="smooth-wrapper">
    <Navbar />
    <div id="smooth-content">
      <div class="min-h-screen flex flex-col">
        <main class="flex-grow" id="main-content">
          <slot />
        </main>
        <Footer />
      </div>
    </div>
  </div>
</template>