import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import { i18n } from '@/i18n'
import './style.css'
import App from './App.vue'
import router from '@/router'

createApp(App).use(i18n).use(router).mount('#app')