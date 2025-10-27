<script setup lang="ts">
import { Loader2 } from 'lucide-vue-next'
import { loginSchema } from '@/utils/schemas'
import { useToast } from '@/composables/useToast'

const authStore = useAuthStore()
const router = useRouter()
const { toast } = useToast()

const email = ref('')
const password = ref('')
const isLoading = ref(false)
const error = ref('')

const handleSubmit = async () => {
  error.value = ''
  
  // Basic validation
  try {
    loginSchema.parse({ email: email.value, password: password.value })
  } catch (e: any) {
    error.value = e.errors[0]?.message || 'Invalid input'
    return
  }
  
  isLoading.value = true
  
  try {
    const user = await authStore.login({
      email: email.value,
      password: password.value
    })
    
    toast({
      title: 'Welcome back!',
      description: `Logged in as ${user.email}`,
    })
    
    router.push('/dashboard')
  } catch (e: any) {
    error.value = e.message || 'Login failed'
    
    toast({
      title: 'Login failed',
      description: e.message || 'Please check your credentials and try again.',
      variant: 'destructive',
    })
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <Card class="w-full max-w-sm shadow-lg font-body">
    <CardHeader>
      <CardTitle class="text-2xl font-headline">Login</CardTitle>
      <CardDescription>
        Enter your email below to login to your account.
      </CardDescription>
    </CardHeader>
    <CardContent>
      <form @submit.prevent="handleSubmit" class="space-y-4">
        <div class="space-y-2">
          <Label for="email">Email</Label>
          <Input
            id="email"
            type="email"
            v-model="email"
            placeholder="m@example.com"
            autocomplete="email"
            required
          />
        </div>
        
        <div class="space-y-2">
          <Label for="password">Password</Label>
          <Input
            id="password"
            type="password"
            v-model="password"
            placeholder="••••••••"
            autocomplete="current-password"
            required
          />
        </div>
        
        <div v-if="error" class="text-sm text-destructive">
          {{ error }}
        </div>
        
        <Button type="submit" class="w-full" :disabled="isLoading">
          <Loader2 v-if="isLoading" class="mr-2 h-4 w-4 animate-spin" />
          Login
        </Button>
      </form>
      
      <div class="mt-4 text-center text-sm">
        Don't have an account?
        <NuxtLink to="/auth/signup" class="underline text-primary">
          Sign up
        </NuxtLink>
      </div>
    </CardContent>
  </Card>
</template>
