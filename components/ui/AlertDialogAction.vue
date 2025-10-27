<script setup lang="ts">
import { AlertDialogAction } from 'radix-vue'

interface Props {
  asChild?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  asChild: false
})
</script>

<template>
  <AlertDialogAction :as-child="asChild">
    <slot />
  </AlertDialogAction>
</template>
