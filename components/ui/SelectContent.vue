<script setup lang="ts">
import { SelectPortal, SelectContent } from 'radix-vue'
import { type HTMLAttributes, computed } from 'vue'
import { cn } from '@/utils/cn'

interface Props {
  class?: HTMLAttributes['class']
  position?: 'item-aligned' | 'popper'
}

const props = withDefaults(defineProps<Props>(), {
  position: 'popper'
})

const delegatedProps = computed(() => {
  const { class: _, position: __, ...delegated } = props
  return delegated
})
</script>

<template>
  <SelectPortal>
    <SelectContent
      :class="cn(
        'relative z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95',
        position === 'popper' && 'data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1',
        props.class
      )"
      :position="position"
      v-bind="delegatedProps"
    >
      <div class="p-1">
        <slot />
      </div>
    </SelectContent>
  </SelectPortal>
</template>
