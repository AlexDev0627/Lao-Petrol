<script setup lang="ts">
interface Props {
  modelValue: string
  label?: string
  type?: 'text' | 'email' | 'tel' | 'password' | 'number'
  placeholder?: string
  error?: string
  required?: boolean
  disabled?: boolean
  autocomplete?: string
  id?: string
  name?: string
}

const props = withDefaults(defineProps<Props>(), {
  type: 'text',
  required: false,
  disabled: false,
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  blur: [event: FocusEvent]
}>()

const inputId = props.id || `input-${Math.random().toString(36).slice(2, 9)}`
const errorId = props.error ? `${inputId}-error` : undefined

function handleInput(event: Event) {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.value)
}

function handleBlur(event: FocusEvent) {
  emit('blur', event)
}
</script>

<template>
  <div class="w-full">
    <label v-if="props.label" :for="inputId" class="block text-sm font-medium text-text-secondary mb-2">
      {{ props.label }}
      <span v-if="props.required" class="text-accent ml-1" aria-hidden="true">*</span>
    </label>
    <input
      :id="inputId"
      :name="props.name"
      :type="props.type"
      :value="props.modelValue"
      :placeholder="props.placeholder"
      :required="props.required"
      :disabled="props.disabled"
      :autocomplete="props.autocomplete"
      :aria-invalid="!!props.error"
      :aria-describedby="errorId"
      @input="handleInput"
      @blur="handleBlur"
      class="w-full px-4 py-3 bg-white border rounded-lg text-text-primary placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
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