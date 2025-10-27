<script setup lang="ts">
import { Zap, BarChart3, ShieldCheck } from 'lucide-vue-next'

const features = [
  {
    icon: Zap,
    title: 'Fast Ticket Resolution',
    description: 'Create, assign, and track tickets in seconds with our intuitive interface.',
  },
  {
    icon: BarChart3,
    title: 'Insightful Analytics',
    description: 'Gain valuable insights with a dashboard summarizing your support performance.',
  },
  {
    icon: ShieldCheck,
    title: 'Secure & Reliable',
    description: 'Your data is safe with our robust security and reliable infrastructure.',
  },
]
</script>

<template>
  <section class="py-20 md:py-24 bg-background">
    <div class="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
      <!-- Decorative blobs -->
      <div class="absolute -top-16 left-0 w-72 h-72 bg-accent/5 rounded-full filter blur-3xl -z-10 animate-pulse" style="animation-delay: 4s"></div>
      <div class="absolute -bottom-16 right-0 w-72 h-72 bg-primary/5 rounded-full filter blur-3xl -z-10 animate-pulse" style="animation-delay: 2s"></div>
      
      <div class="text-center max-w-3xl mx-auto">
        <h2 class="text-3xl md:text-4xl font-bold font-headline">Why TicketHub?</h2>
        <p class="mt-4 text-muted-foreground md:text-lg">
          Everything you need to deliver exceptional customer support.
        </p>
      </div>
      
      <div class="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <Card
          v-for="(feature, index) in features"
          :key="index"
          class="shadow-md hover:shadow-lg transition-shadow duration-300 border-t-4 border-t-primary"
        >
          <CardHeader class="pt-8">
            <div class="mb-4 bg-primary/10 p-3 rounded-full w-fit">
              <component :is="feature.icon" class="w-8 h-8 text-primary" />
            </div>
            <CardTitle class="font-headline text-xl">{{ feature.title }}</CardTitle>
            <CardDescription class="pt-2">{{ feature.description }}</CardDescription>
          </CardHeader>
        </Card>
      </div>
    </div>
  </section>
</template>
