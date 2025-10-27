<script setup lang="ts">
import { Ticket } from 'lucide-vue-next'

const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="bg-muted/40">
    <div class="container max-w-7xl py-8">
      <div class="flex flex-col md:flex-row justify-between items-center gap-4">
        <div class="flex items-center gap-2">
          <Ticket class="h-6 w-6 text-primary" />
          <span class="font-bold text-lg font-headline">TicketHub</span>
        </div>
        <p class="text-sm text-muted-foreground">
          © {{ currentYear }} TicketHub. All rights reserved.
        </p>
        <div class="flex items-center gap-4">
          <NuxtLink to="#" class="text-sm text-muted-foreground hover:text-foreground">
            Privacy Policy
          </NuxtLink>
          <NuxtLink to="#" class="text-sm text-muted-foreground hover:text-foreground">
            Terms of Service
          </NuxtLink>
        </div>
      </div>
    </div>
  </footer>
</template>
