<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import Section from '@/components/ui/Section.vue'
import Container from '@/components/ui/Container.vue'
import Icon from '@/components/ui/Icon.vue'
import AnimatedSection from '@/components/ui/AnimatedSection.vue'

const { t } = useI18n()

const highlights = [
  { icon: 'shield', textKey: 'about.highlights.0' },
  { icon: 'droplet', textKey: 'about.highlights.1' },
  { icon: 'truck', textKey: 'about.highlights.2' },
]

const videoRef = ref<HTMLVideoElement | null>(null)
const videoLoaded = ref(false)
const reduceMotion = ref(false)

onMounted(() => {
  reduceMotion.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduceMotion.value && videoRef.value) {
    videoRef.value.pause()
    videoRef.value.removeAttribute('autoplay')
    videoLoaded.value = true
  }
})

function onVideoLoaded() {
  videoLoaded.value = true
}
</script>

<template>
  <Section id="nosotros" background="surface" class="relative bg-industrial-grid">
    <Container class="py-12 lg:py-24">
      <div class="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
        <!-- IZQUIERDA: Video -->
        <AnimatedSection variant="slide-right" :delay="0" :duration="800" tag="div">
          <div class="relative aspect-[4/3] lg:aspect-[5/4] rounded-2xl overflow-hidden bg-primary/5 group">
            <!-- Poster mientras carga / fallback reduced-motion -->
            <img
              src="/assets/images/about-plant-poster.svg"
              alt="Planta LAO PETROL 13 - vista aérea de tanques de almacenamiento"
              class="absolute inset-0 w-full h-full object-cover transition-opacity duration-500"
              :class="videoLoaded ? 'opacity-0' : 'opacity-100'"
              aria-hidden="true"
            />

            <video
              ref="videoRef"
              class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
              autoplay
              muted
              loop
              playsinline
              preload="metadata"
              @loadeddata="onVideoLoaded"
              poster="/assets/images/about-plant-poster.svg"
              aria-hidden="true"
            >
              <source src="/assets/video/about-plant.mp4" type="video/mp4" />
            </video>

            <!-- Badge flotante ISO 9001 -->
            <div class="absolute bottom-6 left-6 z-10 flex items-center gap-4">
              <img
                src="/assets/images/iso-9001.png"
                alt="ISO 9001:2015 Certified Company"
                class="w-20 h-20 sm:w-24 sm:h-24 object-contain drop-shadow-2xl"
              />
              <div class="drop-shadow-md">
                <p class="font-heading font-semibold text-white text-base sm:text-lg">Certificado ISO 9001</p>
                <p class="text-white/90 text-xs sm:text-sm">Normativa internacional de calidad</p>
              </div>
            </div>

            <!-- Overlay sutil para legibilidad badge + unificar tono video -->
            <div class="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent pointer-events-none" />
          </div>
        </AnimatedSection>

        <!-- DERECHA: Contenido -->
        <AnimatedSection variant="slide-left" :delay="150" :duration="800" tag="div">
          <div class="pr-4 lg:pr-8">
            <!-- Eyebrow badge -->
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent font-semibold text-xs tracking-wider uppercase mb-6">
              <span class="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
              Excelencia Operativa
            </div>

            <h2 class="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-primary mb-6 leading-tight">
              {{ t('about.title') }}
            </h2>

            <p class="text-lg text-text-secondary leading-relaxed mb-8 max-w-xl">
              {{ t('about.description') }}
            </p>

            <!-- Highlights en lista vertical -->
            <div class="flex flex-col gap-4">
              <AnimatedSection
                v-for="(highlight, index) in highlights"
                :key="index"
                variant="fade-up"
                :delay="300 + index * 100"
                :duration="600"
                tag="div"
              >
                <div class="flex items-start gap-4 p-4 rounded-xl bg-white/50 backdrop-blur-sm border border-gray-100 hover:border-accent/30 transition-colors">
                  <div class="w-12 h-12 rounded-lg bg-primary/5 flex items-center justify-center text-accent flex-shrink-0">
                    <Icon :name="highlight.icon" class="w-6 h-6" />
                  </div>
                  <p class="text-text-secondary leading-relaxed font-medium pt-1">
                    {{ t(highlight.textKey) }}
                  </p>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </Container>
  </Section>
</template>