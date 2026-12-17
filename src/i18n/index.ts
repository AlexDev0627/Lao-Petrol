import { createI18n } from 'vue-i18n'
import es from './locales/es.json'
import en from './locales/en.json'

const messages = {
  es,
  en,
}

const savedLocale = localStorage.getItem('locale') || 'es'

export const i18n = createI18n({
  legacy: false,
  locale: savedLocale,
  fallbackLocale: 'es',
  messages,
  globalInjection: true,
})

export function setLocale(locale: 'es' | 'en') {
  i18n.global.locale.value = locale
  localStorage.setItem('locale', locale)
}

export function getCurrentLocale(): 'es' | 'en' {
  return i18n.global.locale.value as 'es' | 'en'
}