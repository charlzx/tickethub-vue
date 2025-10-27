<template>
  <div class="flex flex-col min-h-screen font-body antialiased bg-background">
    <Header />
    <main class="flex-1">
      <slot />
    </main>
    <Footer />
  </div>
</template>
