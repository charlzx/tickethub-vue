<script setup lang="ts">
import { DialogTrigger } from 'radix-vue'
import { type HTMLAttributes } from 'vue'

interface Props {
  asChild?: boolean
  class?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<Props>(), {
  asChild: false
})
</script>

<template>
  <DialogTrigger :as-child="asChild">
    <slot />
  </DialogTrigger>
</template>
