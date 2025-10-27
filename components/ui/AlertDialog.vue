<script setup lang="ts">
import { AlertDialogRoot } from 'radix-vue'

interface Props {
  open?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  open: undefined
})

const emit = defineEmits<{
  'update:open': [value: boolean]
}>()
</script>

<template>
  <AlertDialogRoot :open="open" @update:open="emit('update:open', $event)">
    <slot />
  </AlertDialogRoot>
</template>
