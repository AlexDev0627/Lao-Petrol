<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter, useRoute } from 'vue-router'
import { ScrollTrigger } from '@/plugins/gsap'
import LanguageSwitcher from './LanguageSwitcher.vue'
import Button from '@/components/ui/Button.vue'

const { t } = useI18n()
const router = useRouter()
const route = useRoute()
const isMenuOpen = ref(false)
const isScrolled = ref(false)

const navLinks = [
  { key: 'home', href: '/', hash: '' },
  { key: 'about', href: '/', hash: '#nosotros' },
  { key: 'services', href: '/', hash: '#servicios' },
  { key: 'safety', href: '/', hash: '#seguridad' },
]

const isHomePage = computed(() => route.path === '/')

function scrollToSection(hash: string) {
  const id = hash.replace('#', '')
  const element = document.getElementById(id)
  if (element) {
    const navbarHeight = 80

    // Use GSAP's ScrollTrigger to get the correct scroll target
    // This works better with ScrollSmoother
    const st = ScrollTrigger.create({
      trigger: element,
      start: `top ${navbarHeight}px`,
    })

    const targetScroll = st.start
    st.kill()

    // Find the smoother instance if it exists
    const smoother = (window as any).ScrollSmoother?.get()
    if (smoother) {
      smoother.scrollTo(targetScroll, true)
    } else {
      window.scrollTo({
        top: targetScroll,
        behavior: 'smooth',
      })
    }
  }
  isMenuOpen.value = false
}

function navigateTo(link: { href: string; hash: string }) {
  if (isHomePage.value && link.hash) {
    // On home page, scroll to section
    scrollToSection(link.hash)
  } else if (link.hash) {
    // On other pages, navigate to home with hash
    router.push({ path: link.href, hash: link.hash.replace('#', '') })
    isMenuOpen.value = false
  } else {
    // Home link
    router.push(link.href)
    isMenuOpen.value = false
  }
}

function navigateToContact() {
  router.push('/contacto')
  isMenuOpen.value = false
}

let scrollTriggerInstance: any = null

onMounted(() => {
  scrollTriggerInstance = ScrollTrigger.create({
    start: 0,
    onUpdate: (self) => {
      isScrolled.value = self.scroll() > 20
    }
  })
})

onUnmounted(() => {
  if (scrollTriggerInstance) scrollTriggerInstance.kill()
})

// Handle hash navigation when returning to home page
import { watch } from 'vue'
watch(() => route.path, (newPath) => {
  if (newPath === '/' && route.hash) {
    // Small delay to ensure DOM is ready
    setTimeout(() => scrollToSection(route.hash), 100)
  }
})
</script>

<template>
  <header
    :class="[
      'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
      isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-sm' : 'bg-transparent',
    ]"
  >
    <nav class="container" aria-label="Navegación principal">
        <div class="flex items-center justify-between transition-all duration-300" :class="isScrolled ? 'h-16' : 'h-20'">
          <!-- Logo -->
          <a :href="isHomePage ? '#inicio' : '/'" @click.prevent="isHomePage ? scrollToSection('#inicio') : router.push('/')" class="flex items-center gap-3" aria-label="LAO PETROL 13 - Inicio">
            <div class="w-9 h-9 rounded-lg bg-accent flex items-center justify-center transition-all duration-300">
              <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            </div>
            <span class="font-heading font-bold text-lg sm:text-xl hidden sm:block transition-colors duration-300"
                  :class="isScrolled ? 'text-primary' : 'text-white'">
              LAO PETROL 13
            </span>
          </a>

        <!-- Desktop Navigation -->
        <div class="hidden md:flex items-center gap-8">
          <ul class="flex items-center gap-4 md:gap-6" role="menubar">
            <li v-for="link in navLinks" :key="link.key" role="none">
              <a
                :href="link.href + link.hash"
                @click.prevent="navigateTo(link)"
                role="menuitem"
                class="font-medium text-sm transition-all duration-300 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-accent after:transition-all hover:after:w-full"
                :class="isScrolled
                  ? 'text-text-secondary hover:text-primary px-2 py-1.5'
                  : 'text-white hover:text-accent px-3 py-2'
              ">
                {{ t(`nav.${link.key}`) }}
              </a>
            </li>
          </ul>
          <LanguageSwitcher :isScrolled="isScrolled" />
          <Button
            variant="primary"
            size="sm"
            @click="navigateToContact"
            class="ml-4"
          >
            {{ t('nav.contact') }}
          </Button>
        </div>

        <!-- Mobile Menu Button & Language Switcher -->
        <div class="flex items-center gap-4 md:hidden">
          <LanguageSwitcher :isScrolled="isScrolled" />
          <button
            @click="isMenuOpen = !isMenuOpen"
            class="p-2 rounded-md transition-colors duration-300"
            :class="isScrolled
              ? 'text-text-secondary hover:text-primary hover:bg-gray-100'
              : 'text-white hover:text-accent hover:bg-white/10'
            "
            aria-label="Abrir menú"
            :aria-expanded="isMenuOpen"
          >
            <svg v-if="!isMenuOpen" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Mobile Menu -->
      <Transition enter-active-class="transition ease-out duration-200" enter-from-class="opacity-0 -translate-y-4" leave-active-class="transition ease-in duration-150" leave-to-class="opacity-0 -translate-y-4">
        <div v-if="isMenuOpen" class="md:hidden py-6 border-t border-gray-100 bg-white">
          <ul class="flex flex-col gap-4" role="menu">
            <li v-for="link in navLinks" :key="link.key" role="none">
              <a
                :href="link.href + link.hash"
                @click.prevent="navigateTo(link)"
                role="menuitem"
                class="text-text-primary hover:text-primary font-medium text-base py-2 px-3 rounded-md hover:bg-gray-50 transition-colors"
              >
                {{ t(`nav.${link.key}`) }}
              </a>
            </li>
            <li class="pt-4 border-t border-gray-100">
              <LanguageSwitcher :isScrolled="true" />
            </li>
            <li class="pt-4">
              <Button
                variant="primary"
                size="lg"
                class="w-full"
                @click="navigateToContact"
              >
                {{ t('nav.contact') }}
              </Button>
            </li>
          </ul>
        </div>
      </Transition>
    </nav>
  </header>
</template>