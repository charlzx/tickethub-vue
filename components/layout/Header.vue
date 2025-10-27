<script setup lang="ts">
import { Ticket, LayoutDashboard, LogOut, Menu, X } from 'lucide-vue-next'
import { storeToRefs } from 'pinia'
import { useToast } from '@/composables/useToast'

const authStore = useAuthStore()
const { user } = storeToRefs(authStore)
const router = useRouter()
const route = useRoute()
const { toast } = useToast()

const isSheetOpen = ref(false)

const closeSheet = () => {
  isSheetOpen.value = false
}

const handleLogout = () => {
  authStore.logout()
  
  toast({
    title: 'Logged out',
    description: 'You have been successfully logged out.',
  })
  
  router.push('/')
  closeSheet()
}

// Check if on protected route (for mobile visibility)
const isProtectedRoute = computed(() => 
  route.path.startsWith('/dashboard') || route.path.startsWith('/tickets')
)
</script>

<template>
  <header class="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
    <div class="container flex h-16 max-w-7xl items-center justify-between">
      <NuxtLink :to="user ? '/dashboard' : '/'" class="flex items-center gap-2">
        <Ticket class="h-6 w-6 text-primary" />
        <span class="font-bold text-lg font-headline">TicketHub</span>
      </NuxtLink>
      
      <!-- Desktop Navigation -->
      <div class="hidden md:flex items-center gap-2">
        <template v-if="user">
          <Button variant="secondary" as-child>
            <NuxtLink to="/dashboard">
              <LayoutDashboard class="mr-2 h-4 w-4" />
              Dashboard
            </NuxtLink>
          </Button>
          <Button variant="secondary" as-child>
            <NuxtLink to="/tickets">
              <Ticket class="mr-2 h-4 w-4" />
              Tickets
            </NuxtLink>
          </Button>
          <Button variant="outline" @click="handleLogout" class="items-center gap-2">
            <LogOut class="h-4 w-4" />
            Logout
          </Button>
        </template>
        <template v-else>
          <Button variant="ghost" as-child>
            <NuxtLink to="/auth/login">Login</NuxtLink>
          </Button>
          <Button as-child>
            <NuxtLink to="/auth/signup">Get Started</NuxtLink>
          </Button>
        </template>
      </div>

      <!-- Mobile Menu Button -->
      <div class="md:hidden">
        <Button variant="ghost" size="icon" @click="isSheetOpen = true">
          <Menu class="h-6 w-6" />
          <span class="sr-only">Open menu</span>
        </Button>
      </div>
    </div>

    <!-- Mobile Menu Sheet -->
    <Teleport to="body">
      <Transition
        enter-active-class="transition-opacity duration-300"
        leave-active-class="transition-opacity duration-300"
        enter-from-class="opacity-0"
        leave-to-class="opacity-0"
      >
        <div
          v-if="isSheetOpen"
          class="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm md:hidden"
          @click="closeSheet"
        >
        </div>
      </Transition>
      
      <Transition
        enter-active-class="transition-transform duration-300"
        leave-active-class="transition-transform duration-300"
        enter-from-class="translate-x-full"
        leave-to-class="translate-x-full"
      >
        <div
          v-if="isSheetOpen"
          class="fixed right-0 top-0 z-50 h-full w-[80%] max-w-sm bg-background border-l shadow-lg md:hidden"
          @click.stop
        >
          <!-- Close Button -->
          <div class="flex items-center justify-between p-4 border-b">
            <span class="font-bold text-lg font-headline">Menu</span>
            <Button variant="ghost" size="icon" @click="closeSheet">
              <X class="h-6 w-6" />
              <span class="sr-only">Close menu</span>
            </Button>
          </div>

          <!-- Navigation -->
          <nav class="flex flex-col gap-2 p-4">
            <template v-if="user">
              <Button variant="ghost" as-child class="w-full justify-start">
                <NuxtLink to="/dashboard" @click="closeSheet">
                  <LayoutDashboard class="mr-2 h-4 w-4" />
                  Dashboard
                </NuxtLink>
              </Button>
              <Button variant="ghost" as-child class="w-full justify-start">
                <NuxtLink to="/tickets" @click="closeSheet">
                  <Ticket class="mr-2 h-4 w-4" />
                  Tickets
                </NuxtLink>
              </Button>
              <div class="pt-4 mt-4 border-t border-border">
                <Button variant="ghost" @click="handleLogout" class="w-full justify-start">
                  <LogOut class="mr-2 h-4 w-4" />
                  Logout
                </Button>
              </div>
            </template>
            <template v-else>
              <Button variant="ghost" as-child class="w-full justify-start">
                <NuxtLink to="/auth/login" @click="closeSheet">Login</NuxtLink>
              </Button>
              <Button as-child class="w-full">
                <NuxtLink to="/auth/signup" @click="closeSheet">Get Started</NuxtLink>
              </Button>
            </template>
          </nav>
        </div>
      </Transition>
    </Teleport>
  </header>
</template>
