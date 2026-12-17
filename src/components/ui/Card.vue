<script setup lang="ts">
interface Props {
  class?: string
  hover?: boolean
  padded?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  class: '',
  hover: true,
  padded: true,
})
</script>

<template>
  <div
    :class="[
      'card',
      props.hover && 'card-hover',
      props.padded && 'p-6',
      props.class,
    ]"
  >
    <slot />
  </div>
</template>