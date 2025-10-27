<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useAuthStore } from '@/stores/auth'
import { getTickets } from '@/utils/tickets'
import type { Ticket } from '@/utils/types'
import { Ticket as TicketIcon, BookOpenCheck, BarChart, Loader2 } from 'lucide-vue-next'

definePageMeta({
  layout: 'protected',
  middleware: 'auth'
})

const authStore = useAuthStore()
const { user } = storeToRefs(authStore)

const tickets = ref<Ticket[]>([])
const isLoading = ref(true)

const stats = computed(() => {
  const total = tickets.value.length
  const open = tickets.value.filter(t => t.status === 'open' || t.status === 'in_progress').length
  const resolved = tickets.value.filter(t => t.status === 'closed').length
  
  return { total, open, resolved }
})

const chartData = computed(() => {
  const openCount = tickets.value.filter(t => t.status === 'open').length
  const inProgressCount = tickets.value.filter(t => t.status === 'in_progress').length
  const closedCount = tickets.value.filter(t => t.status === 'closed').length
  const maxCount = Math.max(openCount, inProgressCount, closedCount, 1)
  
  return [
    { 
      name: 'Open', 
      count: openCount,
      percentage: (openCount / maxCount) * 100,
      color: 'hsl(var(--chart-2))'
    },
    { 
      name: 'In Progress', 
      count: inProgressCount,
      percentage: (inProgressCount / maxCount) * 100,
      color: 'hsl(var(--chart-4))'
    },
    { 
      name: 'Closed', 
      count: closedCount,
      percentage: (closedCount / maxCount) * 100,
      color: 'hsl(var(--chart-1))'
    },
  ]
})

onMounted(async () => {
  try {
    tickets.value = await getTickets()
  } catch (error) {
    console.error('Failed to load tickets:', error)
  } finally {
    isLoading.value = false
  }
})
</script>

<template>
  <div class="container max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
    <div v-if="isLoading" class="flex items-center justify-center h-[calc(100vh-8rem)]">
      <Loader2 class="h-8 w-8 animate-spin text-primary" />
    </div>

    <div v-else>
      <div class="custom-dashboard-header flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 class="text-3xl font-bold font-headline">Welcome back, {{ user?.name?.split(' ')[0] }}!</h1>
          <p class="text-muted-foreground">Here's a summary of your support tickets.</p>
        </div>
        <Button as-child class="shadow-sm w-full sm:w-auto">
          <NuxtLink to="/tickets">Manage Tickets</NuxtLink>
        </Button>
      </div>

      <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <Card class="shadow-sm border-l-4 border-l-primary">
          <CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle class="text-sm font-medium">Total Tickets</CardTitle>
            <TicketIcon class="h-5 w-5 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div class="text-3xl font-bold">{{ stats.total }}</div>
            <p class="text-xs text-muted-foreground">All tickets submitted</p>
          </CardContent>
        </Card>

        <Card class="shadow-sm border-l-4 border-l-amber-500">
          <CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle class="text-sm font-medium">Open Tickets</CardTitle>
            <BookOpenCheck class="h-5 w-5 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div class="text-3xl font-bold">{{ stats.open }}</div>
            <p class="text-xs text-muted-foreground">Tickets needing attention</p>
          </CardContent>
        </Card>

        <Card class="shadow-sm border-l-4 border-l-green-500">
          <CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle class="text-sm font-medium">Resolved Tickets</CardTitle>
            <BarChart class="h-5 w-5 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div class="text-3xl font-bold">{{ stats.resolved }}</div>
            <p class="text-xs text-muted-foreground">Successfully closed tickets</p>
          </CardContent>
        </Card>
      </div>

      <div class="grid grid-cols-1 mt-8">
        <Card class="shadow-sm">
          <CardHeader>
            <CardTitle class="font-headline">Ticket Status Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div class="h-[350px] flex items-end justify-around gap-8 px-4 pb-8">
              <div 
                v-for="item in chartData" 
                :key="item.name"
                class="flex flex-col items-center flex-1 max-w-[150px]"
              >
                <div class="w-full flex flex-col items-center justify-end h-[280px]">
                  <div class="relative w-full group">
                    <div 
                      class="w-full rounded-t-md transition-all duration-300 hover:opacity-80"
                      :style="{ 
                        height: `${item.percentage * 2.5}px`,
                        backgroundColor: item.color,
                        minHeight: item.count > 0 ? '20px' : '0px'
                      }"
                    ></div>
                    <!-- Tooltip on hover -->
                    <div class="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-background border rounded-lg p-2 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                      <div class="text-xs text-muted-foreground">{{ item.name }}</div>
                      <div class="font-bold">{{ item.count }} tickets</div>
                    </div>
                  </div>
                </div>
                <div class="mt-3 text-center">
                  <div class="text-sm font-medium">{{ item.name }}</div>
                  <div class="text-2xl font-bold mt-1">{{ item.count }}</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  </div>
</template>
