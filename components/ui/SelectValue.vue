<script setup lang="ts">
import { SelectValue } from 'radix-vue'
import { type HTMLAttributes } from 'vue'

interface Props {
  class?: HTMLAttributes['class']
  placeholder?: string
}

defineProps<Props>()
</script>

<template>
  <SelectValue :placeholder="placeholder" :class="class">
    <slot />
  </SelectValue>
</template>
