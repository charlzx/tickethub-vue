<script setup lang="ts">
import { DialogTitle } from 'radix-vue'
import { type HTMLAttributes } from 'vue'
import { cn } from '@/utils/cn'

interface Props {
  class?: HTMLAttributes['class']
}

const props = defineProps<Props>()
</script>

<template>
  <DialogTitle
    :class="cn('text-lg font-semibold leading-none tracking-tight', props.class)"
  >
    <slot />
  </DialogTitle>
</template>
