<script setup lang="ts">
// Simple mock notification count and network name
const network = ref('Ethereum')
const isConnected = ref(true)

const isSidebarOpen = useState('sidebar-open')
</script>

<template>
  <header
    class="border-panel-border bg-panel-bg/40 flex h-16 items-center justify-between border-b px-4 backdrop-blur-md sm:px-8"
  >
    <!-- Left Area: Hamburger (mobile) + Breadcrumbs -->
    <div class="flex items-center gap-3">
      <!-- Mobile menu trigger -->
      <UButton
        color="gray"
        variant="ghost"
        icon="i-heroicons-bars-3"
        class="text-gray-400 hover:text-gray-200 md:hidden"
        @click="isSidebarOpen = !isSidebarOpen"
      />

      <!-- Breadcrumbs / Page Title -->
      <div class="flex items-center gap-2">
        <span class="hidden font-mono text-xs text-gray-500 sm:inline">WORKSPACE</span>
        <span class="hidden text-xs text-gray-700 sm:inline">/</span>
        <span class="text-primary-400 font-mono text-xs font-medium tracking-wider uppercase"
          >Console</span
        >
      </div>
    </div>

    <!-- Actions Area -->
    <div class="flex items-center gap-4">
      <!-- Network Badge -->
      <div
        v-if="isConnected"
        class="bg-panel-card border-panel-border flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11px] text-gray-300 sm:gap-2"
      >
        <span class="bg-primary-500 h-1.5 w-1.5 animate-pulse rounded-full"></span>
        <span class="hidden sm:inline">{{ network }}</span>
      </div>

      <!-- Search Trigger (Visual placeholder matching fintech input preset) -->
      <div class="relative hidden md:block">
        <span class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
          <UIcon name="i-heroicons-magnifying-glass" class="h-4 w-4 text-gray-500" />
        </span>
        <input
          type="text"
          placeholder="Search coins, alerts..."
          class="bg-panel-bg border-panel-border focus:border-primary-500 w-64 rounded-lg border py-1.5 pr-3 pl-9 text-xs text-gray-200 placeholder-gray-600 transition-colors focus:outline-none"
        />
      </div>

      <!-- Action Buttons -->
      <div class="flex items-center gap-2">
        <!-- Notifications button -->
        <UButton
          color="gray"
          variant="ghost"
          icon="i-heroicons-bell"
          class="relative text-gray-400 hover:text-gray-200"
        >
          <span class="bg-primary-500 absolute top-1 right-1 h-2 w-2 rounded-full"></span>
        </UButton>

        <!-- Settings button -->
        <UButton
          color="gray"
          variant="ghost"
          icon="i-heroicons-cog-6-tooth"
          class="text-gray-400 hover:text-gray-200"
        />

        <!-- Wallet status / Button -->
        <UButton
          v-if="!isConnected"
          color="primary"
          variant="solid"
          size="sm"
          icon="i-heroicons-wallet"
        >
          Connect Wallet
        </UButton>
      </div>
    </div>
  </header>
</template>
