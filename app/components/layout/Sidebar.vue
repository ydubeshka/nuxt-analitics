<script setup lang="ts">
const links = [
  { label: 'Dashboard', icon: 'i-heroicons-squares-2x2', to: '/' },
  { label: 'Price alerts', icon: 'i-heroicons-bell', to: '/alerts' },
  { label: 'Profile', icon: 'i-heroicons-user-circle', to: '/profile' }
]

const isSidebarOpen = useState('sidebar-open')
</script>

<template>
  <aside
    class="border-panel-border bg-panel-bg/60 flex h-screen w-64 flex-col border-r backdrop-blur-md"
  >
    <!-- Brand Header -->
    <div class="border-panel-border flex h-16 items-center gap-3 border-b px-6">
      <div
        class="from-primary-500 to-primary-400 shadow-primary-500/20 flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr shadow-md"
      >
        <span class="text-lg leading-none font-bold text-gray-950">N</span>
      </div>
      <div>
        <h1 class="text-sm font-semibold tracking-wide text-gray-100">Nuxt Platform</h1>
        <span class="text-primary-400 font-mono text-[10px] font-medium tracking-widest uppercase"
          >Fintech Suite</span
        >
      </div>
    </div>

    <!-- Navigation Links -->
    <nav class="flex-1 space-y-1.5 overflow-y-auto px-4 py-6">
      <NuxtLink
        v-for="link in links"
        :key="link.to"
        :to="link.to"
        class="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200"
        exact-active-class="bg-primary-500/10 text-primary-400 border-l-2 border-primary-500 pl-2.5"
        inactive-class="text-gray-400 hover:text-gray-200 hover:bg-panel-card/50"
        @click="isSidebarOpen = false"
      >
        <UIcon :name="link.icon" class="h-5 w-5 flex-shrink-0" />
        <span>{{ link.label }}</span>
      </NuxtLink>
    </nav>

    <!-- Sidebar Footer / Wallet Widget -->
    <div class="border-panel-border bg-panel-card/20 border-t p-4">
      <div
        class="bg-panel-card border-panel-border hover:bg-panel-card/85 flex cursor-pointer items-center gap-3 rounded-xl border p-2.5 transition-colors duration-200"
      >
        <div class="relative">
          <div
            class="bg-panel-bg border-panel-border flex h-9 w-9 items-center justify-center rounded-lg border font-mono text-sm text-gray-300"
          >
            0x
          </div>
          <span
            class="bg-primary-500 ring-panel-bg absolute right-0 bottom-0 h-2.5 w-2.5 rounded-full ring-2"
          ></span>
        </div>
        <div class="min-w-0 flex-1">
          <p class="truncate text-xs font-semibold text-gray-200">Demo Wallet</p>
          <p class="truncate font-mono text-[10px] text-gray-500">0x71C...39ec</p>
        </div>
        <UIcon
          name="i-heroicons-arrow-right-on-rectangle"
          class="h-4 w-4 text-gray-500 transition-colors hover:text-gray-300"
        />
      </div>
    </div>
  </aside>
</template>
