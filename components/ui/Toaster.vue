<script setup lang="ts">
import { X } from 'lucide-vue-next'
import { useToast } from '@/composables/useToast'
import { cn } from '@/utils/cn'

const { toasts, removeToast } = useToast()
</script>

<template>
  <div class="fixed top-4 right-4 z-50 flex flex-col gap-2 max-w-md">
    <TransitionGroup name="toast">
      <div
        v-for="toast in toasts"
        :key="toast.id"
        :class="cn(
          'flex items-start gap-3 p-4 rounded-lg shadow-lg border',
          toast.variant === 'destructive' 
            ? 'bg-destructive text-destructive-foreground border-destructive' 
            : 'bg-background border-border'
        )"
      >
        <div class="flex-1 space-y-1">
          <p class="font-semibold text-sm">{{ toast.title }}</p>
          <p v-if="toast.description" class="text-sm opacity-90">{{ toast.description }}</p>
        </div>
        <button
          @click="removeToast(toast.id)"
          :class="cn(
            'rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100',
            'focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2'
          )"
        >
          <X class="h-4 w-4" />
          <span class="sr-only">Close</span>
        </button>
      </div>
    </TransitionGroup>
  </div>
</template>

<style scoped>
.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s ease;
}

.toast-enter-from {
  opacity: 0;
  transform: translateX(100%);
}

.toast-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}
</style>
