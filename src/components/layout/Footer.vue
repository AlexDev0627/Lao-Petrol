<script setup lang="ts">
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const currentYear = new Date().getFullYear()

const footerLinks = [
  { key: 'home', href: '#inicio' },
  { key: 'about', href: '#nosotros' },
  { key: 'services', href: '#servicios' },
  { key: 'safety', href: '#seguridad' },
  { key: 'contact', href: '#contacto' },
]
</script>

<template>
  <footer class="bg-primary text-white" role="contentinfo">
    <div class="container">
      <div class="section py-12 lg:py-16">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <!-- Brand -->
          <div class="lg:col-span-1">
            <div class="flex items-center gap-3 mb-6">
              <div class="w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
                <svg class="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
              </div>
              <span class="font-heading font-bold text-xl">LAO PETROL 13</span>
            </div>
            <p class="text-gray-300 text-sm leading-relaxed mb-6">
              {{ t('footer.legal') }}
            </p>
            <address class="not-italic text-gray-300 text-sm leading-relaxed">
              {{ t('footer.address') }}
              <br />
              {{ t('footer.coverage') }}
            </address>
          </div>

          <!-- Quick Links -->
          <div>
            <h3 class="font-heading font-semibold text-lg mb-4">Navegación</h3>
            <nav aria-label="Enlaces del pie de página">
              <ul class="space-y-3">
                <li v-for="link in footerLinks" :key="link.key">
                  <a
                    :href="link.href"
                    class="text-gray-300 hover:text-accent transition-colors text-sm"
                  >
                    {{ t(`nav.${link.key}`) }}
                  </a>
                </li>
              </ul>
            </nav>
          </div>

          <!-- Services -->
          <div>
            <h3 class="font-heading font-semibold text-lg mb-4">Servicios</h3>
            <ul class="space-y-3 text-sm text-gray-300">
              <li>Ingeniería y Mantenimiento Industrial</li>
              <li>Manejo de Fluidos y Servicios Vacuum</li>
              <li>Transporte Pesado y Logística</li>
              <li>Procura e Insumos Especializados</li>
              <li>Obras Civiles y Eléctricas</li>
              <li>Uniformes y Equipos EPP (SIHO)</li>
            </ul>
          </div>

          <!-- Contact -->
          <div>
            <h3 class="font-heading font-semibold text-lg mb-4">Contacto</h3>
            <address class="not-italic text-gray-300 text-sm leading-relaxed space-y-2">
              <p>Av. Francisco de Miranda</p>
              <p>Torre El Rosal, Piso 6, Of. 6</p>
              <p>Chacao, Caracas, Venezuela</p>
              <div class="pt-4 flex gap-4">
                <a href="#" class="text-gray-300 hover:text-accent transition-colors" aria-label="LinkedIn">
                  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                </a>
                <a href="#" class="text-gray-300 hover:text-accent transition-colors" aria-label="Twitter">
                  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/></svg>
                </a>
                <a href="#" class="text-gray-300 hover:text-accent transition-colors" aria-label="Email">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                </a>
              </div>
            </address>
          </div>
        </div>

        <!-- Bottom Bar -->
        <div class="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p class="text-gray-400 text-sm">
            © {{ currentYear }} LAO PETROL 13, C.A. {{ t('footer.legal') }}
          </p>
          <p class="text-gray-400 text-sm">
            Desarrollado con Vue 3 + Tailwind CSS
          </p>
        </div>
      </div>
    </div>
  </footer>
</template>