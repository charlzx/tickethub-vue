<script setup lang="ts">
import { AlertDialogDescription } from 'radix-vue'
import { type HTMLAttributes } from 'vue'
import { cn } from '@/utils/cn'

interface Props {
  class?: HTMLAttributes['class']
}

const props = defineProps<Props>()
</script>

<template>
  <AlertDialogDescription
    :class="cn('text-sm text-muted-foreground', props.class)"
  >
    <slot />
  </AlertDialogDescription>
</template>
