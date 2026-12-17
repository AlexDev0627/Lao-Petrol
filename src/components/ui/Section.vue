<script setup lang="ts">
interface Props {
  class?: string
  id?: string
  background?: 'default' | 'surface' | 'primary' | 'pattern'
}

const props = withDefaults(defineProps<Props>(), {
  class: '',
  background: 'default',
})

const backgroundClasses = {
  default: 'bg-background',
  surface: 'bg-surface',
  primary: 'bg-primary text-white',
  pattern: 'bg-surface bg-grid-pattern',
}
</script>

<template>
  <section
    :id="props.id"
    :class="[
      'section',
      backgroundClasses[props.background],
      props.class,
    ]"
  >
    <slot />
  </section>
</template>