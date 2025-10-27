export default defineNuxtRouteMiddleware((to, from) => {
  const authStore = useAuthStore()
  
  // Wait for auth to be initialized
  if (authStore.isLoading) {
    return
  }
  
  // If not authenticated, redirect to login
  if (!authStore.isAuthenticated) {
    return navigateTo('/auth/login')
  }
})
