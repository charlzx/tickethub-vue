import { defineStore } from 'pinia'
import type { z } from 'zod'
import type { User } from '@/utils/types'
import { getSession, logIn, logOut, signUp } from '@/utils/auth'
import type { loginSchema, signupSchema } from '@/utils/schemas'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)
  const isLoading = ref(true)
  
  const isAuthenticated = computed(() => !!user.value)
  
  // Initialize auth state from session (client-only)
  const initializeAuth = () => {
    if (process.server) {
      isLoading.value = false
      return
    }
    
    try {
      const session = getSession()
      if (session) {
        user.value = session.user
      }
    } catch (error) {
      console.error("Failed to load session:", error)
      // If session is corrupt, clear it
      logOut()
    } finally {
      isLoading.value = false
    }
  }
  
  const login = async (credentials: z.infer<typeof loginSchema>): Promise<User> => {
    try {
      const loggedInUser = await logIn(credentials)
      user.value = loggedInUser
      return loggedInUser
    } catch (error) {
      throw error
    }
  }
  
  const signup = async (details: z.infer<typeof signupSchema>): Promise<User> => {
    try {
      const newUser = await signUp(details)
      user.value = newUser
      return newUser
    } catch (error) {
      throw error
    }
  }
  
  const logout = () => {
    logOut()
    user.value = null
  }
  
  return {
    user,
    isLoading,
    isAuthenticated,
    initializeAuth,
    login,
    signup,
    logout,
  }
})
