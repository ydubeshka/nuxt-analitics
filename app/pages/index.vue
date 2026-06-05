<script setup lang="ts">
// Page details
useSeoMeta({
  title: 'Dashboard | Nuxt Platform',
  description: 'Manage your real-time alerts and financial operations.'
})

// Sample dashboard data
const metrics = [
  { label: 'Total Balance', value: '$124,532.89', change: '+12.3%', isPositive: true },
  { label: 'Active Alerts', value: '7 Coins', change: '2 triggered today', isPositive: true },
  { label: 'Gas Price', value: '28 Gwei', change: '-4.1%', isPositive: false }
]
</script>

<template>
  <div class="space-y-8">
    <!-- Welcome banner -->
    <div>
      <h1 class="text-2xl font-bold tracking-tight text-gray-100">Welcome Back</h1>
      <p class="mt-1 text-sm text-gray-400">
        Here is a summary of your automated triggers and assets.
      </p>
    </div>

    <!-- Metrics Grid -->
    <div class="grid grid-cols-1 gap-6 md:grid-cols-3">
      <div
        v-for="item in metrics"
        :key="item.label"
        class="border-panel-border bg-panel-card rounded-xl border p-6"
      >
        <p class="font-mono text-xs tracking-wider text-gray-500 uppercase">{{ item.label }}</p>
        <p class="mt-2 font-mono text-2xl font-semibold text-gray-100">{{ item.value }}</p>
        <div class="mt-2 flex items-center gap-1.5">
          <span
            class="font-mono text-xs"
            :class="item.isPositive ? 'text-primary-400' : 'text-rose-400'"
          >
            {{ item.change }}
          </span>
          <span class="font-sans text-[10px] text-gray-600">since last hour</span>
        </div>
      </div>
    </div>

    <!-- Quick info card -->
    <div
      class="border-panel-border bg-panel-card flex flex-col items-start justify-between gap-4 rounded-xl border p-6 md:flex-row md:items-center"
    >
      <div>
        <h3 class="text-sm font-semibold text-gray-200">Start Tracking Price Movements</h3>
        <p class="mt-1 text-xs text-gray-400">
          Configure price alerts and receive real-time notifications on-chain or via webhooks.
        </p>
      </div>
      <UButton color="primary" variant="solid" size="md" to="/alerts" icon="i-heroicons-bell-alert">
        Configure Alerts
      </UButton>
    </div>
  </div>
</template>
