<script setup lang="ts">
interface Props {
  name: string
  class?: string
}

const props = withDefaults(defineProps<Props>(), {
  class: '',
})

const icons: Record<string, string> = {
  shield: `<svg class="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>`,
  droplet: `<svg class="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19.429 15.429a12.108 12.108 0 01-1.587 4.305A11.958 11.958 0 0112 23.476a11.958 11.958 0 01-5.842-3.742 12.11 12.11 0 01-1.587-4.305 14.855 14.855 0 0110.027 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>`,
  truck: `<svg class="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16.5 18a4.5 4.5 0 01-9 0m0 0H6.75m9 0H4.5m12 0a4.5 4.5 0 00-9 0m0 0h2.25m9 0H19.5m-12-7.5V7.5m-3 0V6m-3 0V4.5m13.5 13.5h-7.5a1.5 1.5 0 000 3H21a3 3 0 003-3V12a3 3 0 00-3-3H7.5a1.5 1.5 0 000 3H15v4.5" /></svg>`,
  box: `<svg class="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>`,
  building: `<svg class="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4.5 21l1.5-5.25M21 12a9 9 0 00-9-9 9.75 9.75 0 00-6.74 2.74L3 8" /></svg>`,
  shirt: `<svg class="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" /></svg>`,
  tools: `<svg class="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>`,
  'arrow-right': `<svg class="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>`,
}

function getIcon(name: string) {
  return icons[name] || icons.shield
}
</script>

<template>
  <span v-html="getIcon(props.name)" :class="['inline-flex items-center justify-center [&>svg]:w-full [&>svg]:h-full [&>svg]:text-current', props.class]" />
</template>