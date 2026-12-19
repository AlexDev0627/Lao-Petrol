<script setup lang="ts">
interface Props {
  modelValue: string
  label?: string
  placeholder?: string
  error?: string
  required?: boolean
  disabled?: boolean
  rows?: number
  id?: string
  name?: string
}

const props = withDefaults(defineProps<Props>(), {
  required: false,
  disabled: false,
  rows: 4,
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  blur: [event: FocusEvent]
}>()

const textareaId = props.id || `textarea-${Math.random().toString(36).slice(2, 9)}`
const errorId = props.error ? `${textareaId}-error` : undefined

function handleInput(event: Event) {
  const target = event.target as HTMLTextAreaElement
  emit('update:modelValue', target.value)
}

function handleBlur(event: FocusEvent) {
  emit('blur', event)
}
</script>

<template>
  <div class="w-full">
    <label v-if="props.label" :for="textareaId" class="block text-sm font-medium text-text-secondary mb-2">
      {{ props.label }}
      <span v-if="props.required" class="text-accent ml-1" aria-hidden="true">*</span>
    </label>
    <textarea
      :id="textareaId"
      :name="props.name"
      :value="props.modelValue"
      :placeholder="props.placeholder"
      :required="props.required"
      :disabled="props.disabled"
      :rows="props.rows"
      :aria-invalid="!!props.error"
      :aria-describedby="errorId"
      @input="handleInput"
      @blur="handleBlur"
      class="w-full px-4 py-3 bg-white border rounded-lg text-text-primary placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 resize-y min-h-[120px]"
      :class="[
        props.error
          ? 'border-red-300 focus:ring-red-500 focus:border-red-300'
          : 'border-gray-200 hover:border-gray-300',
      ]"
    />
    <p v-if="props.error" :id="errorId" class="mt-1.5 text-sm text-red-600" role="alert">
      {{ props.error }}
    </p>
  </div>
</template>