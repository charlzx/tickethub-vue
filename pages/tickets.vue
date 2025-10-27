<script setup lang="ts">
import { Plus } from 'lucide-vue-next'
import type { TicketStatus, TicketPriority } from '@/utils/types'
import type TicketList from '@/components/tickets/TicketList.vue'

definePageMeta({
  middleware: 'auth',
  layout: 'protected'
})

const searchTerm = ref('')
const statusFilter = ref<TicketStatus | 'all'>('all')
const priorityFilter = ref<TicketPriority | 'all'>('all')
const ticketListRef = ref<InstanceType<typeof TicketList>>()

const handleCreateTicket = () => {
  ticketListRef.value?.openCreateDialog()
}
</script>

<template>
  <div class="container mx-auto py-8">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
      <div>
        <h1 class="text-3xl font-headline font-bold">Tickets</h1>
        <p class="text-muted-foreground">Manage and track your support tickets.</p>
      </div>
      <Button @click="handleCreateTicket">
        Create New Ticket
      </Button>
    </div>

    <div class="flex flex-col sm:flex-row gap-4 mb-6">
      <Input
        v-model="searchTerm"
        placeholder="Search tickets..."
        class="sm:max-w-xs"
      />
      <Select v-model="statusFilter">
        <SelectTrigger class="sm:w-[180px]">
          <SelectValue placeholder="Filter by status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Status</SelectItem>
          <SelectItem value="open">Open</SelectItem>
          <SelectItem value="in_progress">In Progress</SelectItem>
          <SelectItem value="closed">Closed</SelectItem>
        </SelectContent>
      </Select>
      <Select v-model="priorityFilter">
        <SelectTrigger class="sm:w-[180px]">
          <SelectValue placeholder="Filter by priority" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Priorities</SelectItem>
          <SelectItem value="low">Low</SelectItem>
          <SelectItem value="medium">Medium</SelectItem>
          <SelectItem value="high">High</SelectItem>
        </SelectContent>
      </Select>
    </div>

    <TicketList
      ref="ticketListRef"
      :search-term="searchTerm"
      :status-filter="statusFilter"
      :priority-filter="priorityFilter"
    />
  </div>
</template>
