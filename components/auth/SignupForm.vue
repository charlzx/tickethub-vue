<script setup lang="ts">
import { Loader2 } from 'lucide-vue-next'
import { signupSchema } from '@/utils/schemas'
import { useToast } from '@/composables/useToast'

const authStore = useAuthStore()
const router = useRouter()
const { toast } = useToast()

const name = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const isLoading = ref(false)
const error = ref('')

const handleSubmit = async () => {
  error.value = ''
  
  // Basic validation
  try {
    signupSchema.parse({
      name: name.value,
      email: email.value,
      password: password.value,
      confirmPassword: confirmPassword.value
    })
  } catch (e: any) {
    error.value = e.errors[0]?.message || 'Invalid input'
    return
  }
  
  isLoading.value = true
  
  try {
    const user = await authStore.signup({
      name: name.value,
      email: email.value,
      password: password.value,
      confirmPassword: confirmPassword.value
    })
    
    toast({
      title: 'Account created!',
      description: `Welcome, ${user.name}!`,
    })
    
    router.push('/dashboard')
  } catch (e: any) {
    error.value = e.message || 'Signup failed'
    
    toast({
      title: 'Signup failed',
      description: e.message || 'Please try again.',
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
      <CardTitle class="text-2xl font-headline">Create an account</CardTitle>
      <CardDescription>
        Enter your information to create an account.
      </CardDescription>
    </CardHeader>
    <CardContent>
      <form @submit.prevent="handleSubmit" class="space-y-4">
        <div class="space-y-2">
          <Label for="name">Name</Label>
          <Input
            id="name"
            type="text"
            v-model="name"
            placeholder="John Doe"
            autocomplete="name"
            required
          />
        </div>
        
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
            autocomplete="new-password"
            required
          />
        </div>
        
        <div class="space-y-2">
          <Label for="confirmPassword">Confirm Password</Label>
          <Input
            id="confirmPassword"
            type="password"
            v-model="confirmPassword"
            placeholder="••••••••"
            autocomplete="new-password"
            required
          />
        </div>
        
        <div v-if="error" class="text-sm text-destructive">
          {{ error }}
        </div>
        
        <Button type="submit" class="w-full" :disabled="isLoading">
          <Loader2 v-if="isLoading" class="mr-2 h-4 w-4 animate-spin" />
          Sign Up
        </Button>
      </form>
      
      <div class="mt-4 text-center text-sm">
        Already have an account?
        <NuxtLink to="/auth/login" class="underline text-primary">
          Login
        </NuxtLink>
      </div>
    </CardContent>
  </Card>
</template>
