<script setup lang="ts">
import { ref, watch } from 'vue'
import { z } from 'zod'
import { ticketSchema } from '@/utils/schemas'
import type { Ticket, TicketStatus, TicketPriority } from '@/utils/types'
import { Loader2 } from 'lucide-vue-next'

interface Props {
  open: boolean
  ticket?: Ticket | null
}

const props = withDefaults(defineProps<Props>(), {
  ticket: null
})

const emit = defineEmits<{
  'update:open': [value: boolean]
  submit: [values: z.infer<typeof ticketSchema>]
}>()

const isSubmitting = ref(false)
const formData = ref<{
  title: string
  description: string
  status: TicketStatus
  priority: TicketPriority
}>({
  title: '',
  description: '',
  status: 'open',
  priority: 'medium',
})
const errors = ref<Record<string, string>>({})

// Reset form when ticket or dialog state changes
watch([() => props.ticket, () => props.open], () => {
  if (props.ticket) {
    formData.value = {
      title: props.ticket.title,
      description: props.ticket.description || '',
      status: props.ticket.status,
      priority: props.ticket.priority,
    }
  } else {
    formData.value = {
      title: '',
      description: '',
      status: 'open',
      priority: 'medium',
    }
  }
  errors.value = {}
})

const handleSubmit = async () => {
  try {
    // Validate with Zod
    const values = ticketSchema.parse(formData.value)
    
    isSubmitting.value = true
    emit('submit', values)
    isSubmitting.value = false
  } catch (error) {
    if (error instanceof z.ZodError) {
      errors.value = {}
      error.errors.forEach((err) => {
        if (err.path[0]) {
          errors.value[err.path[0] as string] = err.message
        }
      })
    }
    isSubmitting.value = false
  }
}
</script>

<template>
  <Dialog :open="open" @update:open="emit('update:open', $event)">
    <DialogContent class="sm:max-w-[425px]">
      <DialogHeader>
        <DialogTitle class="font-headline">
          {{ ticket ? 'Edit Ticket' : 'Create New Ticket' }}
        </DialogTitle>
        <DialogDescription>
          {{ ticket ? 'Update the details of your ticket.' : 'Fill in the details below to create a new ticket.' }}
        </DialogDescription>
      </DialogHeader>
      <form @submit.prevent="handleSubmit" class="space-y-4 py-4">
        <div class="space-y-2">
          <Label for="title">Title</Label>
          <Input
            id="title"
            v-model="formData.title"
            placeholder="e.g., Website is down"
            :class="{ 'border-destructive': errors.title }"
          />
          <p v-if="errors.title" class="text-sm text-destructive">{{ errors.title }}</p>
        </div>

        <div class="space-y-2">
          <Label for="description">Description (Optional)</Label>
          <Textarea
            id="description"
            v-model="formData.description"
            placeholder="Provide more details about the issue"
            :class="{ 'border-destructive': errors.description }"
          />
          <p v-if="errors.description" class="text-sm text-destructive">{{ errors.description }}</p>
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div class="space-y-2">
            <Label for="status">Status</Label>
            <Select v-model="formData.status">
              <SelectTrigger id="status">
                <SelectValue placeholder="Select a status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="open">Open</SelectItem>
                <SelectItem value="in_progress">In Progress</SelectItem>
                <SelectItem value="closed">Closed</SelectItem>
              </SelectContent>
            </Select>
            <p v-if="errors.status" class="text-sm text-destructive">{{ errors.status }}</p>
          </div>

          <div class="space-y-2">
            <Label for="priority">Priority</Label>
            <Select v-model="formData.priority">
              <SelectTrigger id="priority">
                <SelectValue placeholder="Select a priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="high">High</SelectItem>
              </SelectContent>
            </Select>
            <p v-if="errors.priority" class="text-sm text-destructive">{{ errors.priority }}</p>
          </div>
        </div>

        <div class="flex justify-end pt-4">
          <Button type="submit" :disabled="isSubmitting">
            <Loader2 v-if="isSubmitting" class="mr-2 h-4 w-4 animate-spin" />
            {{ ticket ? 'Save Changes' : 'Create Ticket' }}
          </Button>
        </div>
      </form>
    </DialogContent>
  </Dialog>
</template>
