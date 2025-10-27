<script setup lang="ts">
import { type HTMLAttributes, computed } from 'vue'
import { cn } from '@/utils/cn'
import type { TicketPriority } from '@/utils/types'
import { ArrowUp, ArrowRight, ArrowDown, HelpCircle } from 'lucide-vue-next'

interface Props {
  priority: TicketPriority
  class?: HTMLAttributes['class']
}

const props = defineProps<Props>()

const priorityStyles: Record<TicketPriority, { icon: any, className: string }> = {
  high: {
    icon: ArrowUp,
    className: 'bg-red-100 text-red-800 border-red-200 hover:bg-red-100',
  },
  medium: {
    icon: ArrowRight,
    className: 'bg-yellow-100 text-yellow-800 border-yellow-200 hover:bg-yellow-100',
  },
  low: {
    icon: ArrowDown,
    className: 'bg-blue-100 text-blue-800 border-blue-200 hover:bg-blue-100',
  },
}

const style = computed(() => {
  if (!props.priority || !priorityStyles[props.priority]) {
    return {
      icon: HelpCircle,
      className: 'bg-gray-100 text-gray-800 border-gray-200',
      text: 'Unknown'
    }
  }
  return {
    ...priorityStyles[props.priority],
    text: props.priority
  }
})
</script>

<template>
  <Badge 
    variant="outline" 
    :class="cn('capitalize', style.className, props.class)"
  >
    <component :is="style.icon" class="h-3 w-3 mr-1" />
    {{ style.text }}
  </Badge>
</template>
