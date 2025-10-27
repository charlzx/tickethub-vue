<script setup lang="ts">
import { AlertDialogCancel } from 'radix-vue'
import { type HTMLAttributes } from 'vue'
import { cn } from '@/utils/cn'

interface Props {
  class?: HTMLAttributes['class']
  disabled?: boolean
}

const props = defineProps<Props>()
</script>

<template>
  <AlertDialogCancel
    :class="cn(
      'inline-flex h-10 items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium ring-offset-background transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
      props.class
    )"
    :disabled="disabled"
  >
    <slot />
  </AlertDialogCancel>
</template>
