<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { Ticket, LayoutDashboard, LogOut } from 'lucide-vue-next'
import { useToast } from '@/composables/useToast'

const authStore = useAuthStore()
const { user, isLoading } = storeToRefs(authStore)
const router = useRouter()
const route = useRoute()
const { toast } = useToast()

const isProfileOpen = ref(false)

const handleLogout = () => {
  authStore.logout()
  
  toast({
    title: 'Logged out',
    description: 'You have been successfully logged out.',
  })
  
  router.push('/')
  isProfileOpen.value = false
}

// Close dropdown when clicking outside
if (process.client) {
  onMounted(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement
      if (!target.closest('button') && !target.closest('.absolute')) {
        isProfileOpen.value = false
      }
    }
    document.addEventListener('click', handleClickOutside)
    onUnmounted(() => {
      document.removeEventListener('click', handleClickOutside)
    })
  })
}
</script>

<template>
  <div class="flex min-h-screen w-full bg-background">
    <!-- Desktop Sidebar - Fixed -->
    <aside class="hidden md:flex md:w-64 md:flex-col bg-background border-r fixed left-0 top-0 h-screen">
      <!-- Logo -->
      <div class="p-4 flex items-center gap-2 border-b">
        <NuxtLink to="/dashboard" class="flex items-center gap-2">
          <Ticket class="h-6 w-6 text-primary" />
          <span class="font-bold text-lg font-headline">TicketHub</span>
        </NuxtLink>
      </div>

      <!-- Navigation -->
      <nav class="flex-1 mt-4 space-y-2 px-2">
        <NuxtLink
          to="/dashboard"
          :class="[
            'flex items-center gap-3 px-4 py-3 rounded-md transition-colors text-sm',
            route.path === '/dashboard' 
              ? 'bg-primary/10 text-primary font-medium' 
              : 'text-muted-foreground hover:bg-muted hover:text-foreground'
          ]"
        >
          <LayoutDashboard class="h-5 w-5" />
          <span>Dashboard</span>
        </NuxtLink>
        
        <NuxtLink
          to="/tickets"
          :class="[
            'flex items-center gap-3 px-4 py-3 rounded-md transition-colors text-sm',
            route.path === '/tickets' 
              ? 'bg-primary/10 text-primary font-medium' 
              : 'text-muted-foreground hover:bg-muted hover:text-foreground'
          ]"
        >
          <Ticket class="h-5 w-5" />
          <span>Tickets</span>
        </NuxtLink>
      </nav>

      <!-- User Info -->
      <div class="mt-auto p-4 flex flex-col gap-2 border-t">
        <div class="flex items-center gap-3">
          <div class="h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold">
            <template v-if="user?.name">
              {{ user.name[0]?.toUpperCase() }}
            </template>
            <template v-else>
              <span class="sr-only">Loading...</span>
            </template>
          </div>
          <div class="flex flex-col flex-1 min-w-0">
            <template v-if="user">
              <p class="text-sm font-medium leading-none truncate">{{ user.name }}</p>
              <p class="text-xs leading-none text-muted-foreground truncate">{{ user.email }}</p>
            </template>
            <template v-else>
              <p class="text-sm font-medium leading-none truncate" :class="{ 'text-muted-foreground': !isLoading }">Loading...</p>
              <p class="text-xs leading-none text-muted-foreground truncate">...</p>
            </template>
          </div>
        </div>
        <Button variant="ghost" @click="handleLogout" class="w-full justify-start mt-2">
          <LogOut class="mr-2 h-4 w-4" />
          Logout
        </Button>
      </div>
    </aside>

    <!-- Main Content - Add left margin to account for fixed sidebar -->
    <div class="flex-1 flex flex-col w-full md:ml-64">
      <!-- Mobile Header -->
      <header class="sticky top-0 z-40 flex h-16 items-center gap-4 border-b bg-background px-4 md:hidden justify-between">
        <NuxtLink to="/dashboard" class="flex items-center gap-2">
          <Ticket class="h-6 w-6 text-primary" />
          <span class="font-bold text-lg font-headline">TicketHub</span>
        </NuxtLink>
        <button @click="isProfileOpen = !isProfileOpen" class="relative">
          <div class="h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold">
            <template v-if="user?.name">
              {{ user.name[0]?.toUpperCase() }}
            </template>
            <template v-else>
              <span class="sr-only">Loading...</span>
            </template>
          </div>
        </button>
        
        <!-- Mobile Profile Dropdown -->
        <div 
          v-if="isProfileOpen" 
          class="absolute top-14 right-4 w-56 bg-background border rounded-lg shadow-lg p-2 z-50"
        >
          <div class="px-3 py-2 border-b">
            <template v-if="user">
              <p class="text-sm font-medium">{{ user.name }}</p>
              <p class="text-xs text-muted-foreground">{{ user.email }}</p>
            </template>
            <template v-else>
              <p class="text-sm font-medium text-muted-foreground">Loading...</p>
              <p class="text-xs text-muted-foreground">...</p>
            </template>
          </div>
          <button 
            @click="handleLogout" 
            class="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-muted rounded-md mt-1 text-left"
          >
            <LogOut class="h-4 w-4" />
            <span>Log out</span>
          </button>
        </div>
      </header>

      <!-- Page Content -->
      <main class="flex-1 p-4 sm:p-6 lg:p-8 bg-muted/40 pb-20 md:pb-8">
        <slot />
      </main>
    </div>

    <!-- Mobile Bottom Navigation -->
    <div class="md:hidden fixed bottom-0 left-0 z-50 w-full h-16 bg-background border-t border-border">
      <div class="grid h-full max-w-lg grid-cols-2 mx-auto font-medium">
        <NuxtLink
          to="/dashboard"
          :class="[
            'inline-flex flex-col items-center justify-center px-5 hover:bg-muted',
            route.path === '/dashboard' ? 'text-primary' : 'text-muted-foreground'
          ]"
        >
          <LayoutDashboard class="w-5 h-5 mb-1" />
          <span class="text-sm">Dashboard</span>
        </NuxtLink>
        
        <NuxtLink
          to="/tickets"
          :class="[
            'inline-flex flex-col items-center justify-center px-5 hover:bg-muted',
            route.path === '/tickets' ? 'text-primary' : 'text-muted-foreground'
          ]"
        >
          <Ticket class="w-5 h-5 mb-1" />
          <span class="text-sm">Tickets</span>
        </NuxtLink>
      </div>
    </div>
  </div>
</template>
