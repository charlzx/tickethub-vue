import { ref } from 'vue'

interface Toast {
  id: string
  title: string
  description?: string
  variant?: 'default' | 'destructive'
  duration?: number
}

// Global state - shared across all components
const toasts = ref<Toast[]>([])
let toastId = 0

export function useToast() {
  const toast = ({ title, description, variant = 'default', duration = 3000 }: Omit<Toast, 'id'>) => {
    const id = `toast-${toastId++}`
    const newToast: Toast = { id, title, description, variant, duration }
    
    toasts.value.push(newToast)
    
    // Auto remove after duration
    if (duration > 0) {
      setTimeout(() => {
        removeToast(id)
      }, duration)
    }
    
    return id
  }

  const removeToast = (id: string) => {
    const index = toasts.value.findIndex(t => t.id === id)
    if (index > -1) {
      toasts.value.splice(index, 1)
    }
  }

  return {
    toast,
    toasts,
    removeToast
  }
}
