<script setup lang="ts">
import { format } from 'date-fns'
import { Pencil, Trash2 } from 'lucide-vue-next'
import type { Ticket } from '@/utils/types'
import { cn } from '@/utils/cn'

interface Props {
  ticket: Ticket
}

const props = defineProps<Props>()

const emit = defineEmits<{
  edit: [ticket: Ticket]
  delete: [ticket: Ticket]
}>()
</script>

<template>
  <Card
    :class="cn(
      'shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col',
      ticket.status === 'closed' && 'opacity-60 hover:opacity-100'
    )"
  >
    <CardHeader>
      <div class="flex justify-between items-start gap-4">
        <CardTitle class="font-headline text-lg">{{ ticket.title }}</CardTitle>
      </div>
      <div class="flex items-center gap-2 pt-1">
        <StatusBadge :status="ticket.status" />
        <PriorityBadge :priority="ticket.priority" />
      </div>
      <CardDescription class="!mt-4">
        Last updated: {{ format(new Date(ticket.updatedAt), 'PPP p') }}
      </CardDescription>
    </CardHeader>
    <CardContent class="flex-grow">
      <p class="text-sm text-muted-foreground line-clamp-3">
        {{ ticket.description || 'No description provided.' }}
      </p>
    </CardContent>
    <CardFooter class="flex justify-end gap-2">
      <Button variant="outline" size="icon" @click="emit('edit', ticket)">
        <Pencil class="h-4 w-4" />
        <span class="sr-only">Edit Ticket</span>
      </Button>
      <Button variant="destructive" size="icon" @click="emit('delete', ticket)">
        <Trash2 class="h-4 w-4" />
        <span class="sr-only">Delete Ticket</span>
      </Button>
    </CardFooter>
  </Card>
</template>
