<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { getTickets, createTicket, updateTicket, deleteTicket } from '@/utils/tickets'
import type { Ticket, TicketStatus, TicketPriority } from '@/utils/types'
import type { z } from 'zod'
import type { ticketSchema } from '@/utils/schemas'
import { Loader2, Ticket as TicketIcon } from 'lucide-vue-next'
import { useToast } from '@/composables/useToast'

interface Props {
  searchTerm: string
  statusFilter: TicketStatus | 'all'
  priorityFilter: TicketPriority | 'all'
}

const props = defineProps<Props>()

const { toast } = useToast()
const tickets = ref<Ticket[]>([])
const isLoading = ref(true)
const isDialogOpen = ref(false)
const isDeleteDialogOpen = ref(false)
const isDeleting = ref(false)
const selectedTicket = ref<Ticket | null>(null)

const loadTickets = async () => {
  isLoading.value = true
  try {
    tickets.value = await getTickets()
  } catch (error) {
    console.error('Failed to load tickets:', error)
    toast({
      variant: 'destructive',
      title: 'Error',
      description: 'Failed to load tickets.'
    })
  } finally {
    isLoading.value = false
  }
}

onMounted(() => {
  loadTickets()
})

const activeTickets = computed(() => {
  return tickets.value.filter(ticket => {
    const searchMatch = ticket.title.toLowerCase().includes(props.searchTerm.toLowerCase()) ||
      ticket.description?.toLowerCase().includes(props.searchTerm.toLowerCase())
    const statusMatch = props.statusFilter === 'all' || ticket.status === props.statusFilter
    const priorityMatch = props.priorityFilter === 'all' || ticket.priority === props.priorityFilter
    return searchMatch && statusMatch && priorityMatch && ticket.status !== 'closed'
  })
})

const closedTickets = computed(() => {
  return tickets.value.filter(ticket => {
    const searchMatch = ticket.title.toLowerCase().includes(props.searchTerm.toLowerCase()) ||
      ticket.description?.toLowerCase().includes(props.searchTerm.toLowerCase())
    const statusMatch = props.statusFilter === 'all' || ticket.status === props.statusFilter
    const priorityMatch = props.priorityFilter === 'all' || ticket.priority === props.priorityFilter
    return searchMatch && statusMatch && priorityMatch && ticket.status === 'closed'
  })
})

const handleOpenDialog = (ticket: Ticket | null = null) => {
  selectedTicket.value = ticket
  isDialogOpen.value = true
}

const handleCloseDialog = () => {
  isDialogOpen.value = false
  selectedTicket.value = null
}

const handleFormSubmit = async (values: z.infer<typeof ticketSchema>) => {
  try {
    if (selectedTicket.value) {
      await updateTicket(selectedTicket.value.id, values)
      toast({
        title: 'Success',
        description: 'Ticket updated successfully.'
      })
    } else {
      await createTicket(values)
      toast({
        title: 'Success',
        description: 'Ticket created successfully.'
      })
    }
    handleCloseDialog()
    await loadTickets()
  } catch (error) {
    console.error('Failed to save ticket:', error)
    toast({
      variant: 'destructive',
      title: 'Error',
      description: 'Failed to save ticket.'
    })
  }
}

const handleOpenDeleteDialog = (ticket: Ticket) => {
  selectedTicket.value = ticket
  isDeleteDialogOpen.value = true
}

const handleCloseDeleteDialog = () => {
  isDeleteDialogOpen.value = false
  selectedTicket.value = null
}

const handleDeleteConfirm = async () => {
  if (!selectedTicket.value) return
  isDeleting.value = true
  try {
    await deleteTicket(selectedTicket.value.id)
    toast({
      title: 'Success',
      description: 'Ticket deleted successfully.'
    })
    handleCloseDeleteDialog()
    await loadTickets()
  } catch (error) {
    console.error('Failed to delete ticket:', error)
    toast({
      variant: 'destructive',
      title: 'Error',
      description: 'Failed to delete ticket.'
    })
  } finally {
    isDeleting.value = false
  }
}

// Expose method for parent to open create dialog
defineExpose({
  openCreateDialog: () => handleOpenDialog(null)
})
</script>

<template>
  <div>
    <div v-if="isLoading" class="flex justify-center items-center h-64">
      <Loader2 class="h-8 w-8 animate-spin text-primary" />
    </div>

    <template v-else>
      <div v-if="activeTickets.length > 0" class="custom-grid grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        <TicketCard
          v-for="ticket in activeTickets"
          :key="ticket.id"
          :ticket="ticket"
          @edit="handleOpenDialog(ticket)"
          @delete="handleOpenDeleteDialog(ticket)"
        />
      </div>

      <div v-if="activeTickets.length > 0 && closedTickets.length > 0" class="relative my-8">
        <div class="absolute inset-0 flex items-center" aria-hidden="true">
          <div class="w-full border-t border-dashed" />
        </div>
        <div class="relative flex justify-center">
          <span class="bg-muted/40 px-3 text-sm font-medium text-muted-foreground">Closed Tickets</span>
        </div>
      </div>

      <div v-if="closedTickets.length > 0" class="custom-grid grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        <TicketCard
          v-for="ticket in closedTickets"
          :key="ticket.id"
          :ticket="ticket"
          @edit="handleOpenDialog(ticket)"
          @delete="handleOpenDeleteDialog(ticket)"
        />
      </div>

      <div v-if="activeTickets.length === 0 && closedTickets.length === 0" class="text-center py-16 border-2 border-dashed rounded-lg">
        <TicketIcon class="mx-auto h-12 w-12 text-muted-foreground" />
        <h3 class="mt-4 text-lg font-medium">No tickets found</h3>
        <p class="mt-1 text-sm text-muted-foreground">
          Adjust your filters or create a new ticket.
        </p>
      </div>
    </template>

    <TicketDialog
      :open="isDialogOpen"
      :ticket="selectedTicket"
      @update:open="(val) => isDialogOpen = val"
      @submit="handleFormSubmit"
    />
    
    <DeleteTicketDialog
      :open="isDeleteDialogOpen"
      :is-deleting="isDeleting"
      @update:open="(val) => isDeleteDialogOpen = val"
      @confirm="handleDeleteConfirm"
    />
  </div>
</template>
