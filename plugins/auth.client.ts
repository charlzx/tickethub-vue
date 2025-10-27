// Initialize auth store on app mount (client-side only)
export default defineNuxtPlugin((nuxtApp) => {
  if (import.meta.client) {
    const authStore = useAuthStore()
    nuxtApp.hook('app:mounted', () => {
      authStore.initializeAuth()
    })
  }
})
