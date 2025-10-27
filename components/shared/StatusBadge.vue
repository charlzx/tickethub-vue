<script setup lang="ts">
import { type HTMLAttributes } from 'vue'
import { cn } from '@/utils/cn'
import type { TicketStatus } from '@/utils/types'

interface Props {
  status: TicketStatus
  class?: HTMLAttributes['class']
}

const props = defineProps<Props>()

const statusStyles: Record<TicketStatus, string> = {
  open: 'bg-green-100 text-green-800 border-green-200 hover:bg-green-100',
  in_progress: 'bg-amber-100 text-amber-800 border-amber-200 hover:bg-amber-100',
  closed: 'bg-gray-100 text-gray-800 border-gray-200 hover:bg-gray-100',
}

const displayText = computed(() => props.status.replace('_', ' '))
</script>

<template>
  <Badge 
    variant="outline" 
    :class="cn('capitalize', statusStyles[status], props.class)"
  >
    {{ displayText }}
  </Badge>
</template>
