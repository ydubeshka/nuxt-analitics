<script setup lang="ts">
// Page SEO Metadata
useSeoMeta({
  title: 'Price Alerts | Crypto Dash',
  description: 'Set custom price triggers for your favorite crypto coins and receive notifications.'
})

// Mock Coin Options
const coins = [
  { id: 'btc', name: 'Bitcoin', symbol: 'BTC', price: 67420 },
  { id: 'eth', name: 'Ethereum', symbol: 'ETH', price: 3450 },
  { id: 'sol', name: 'Solana', symbol: 'SOL', price: 145.8 }
]

const selectedCoin = ref(coins[0])

// Form States
const condition = ref('above') // 'above' | 'below'
const targetPrice = ref('72000')
const channels = ref({
  browser: true,
  email: false
})

// Price hint calculated based on selected coin
const currentPriceHint = computed(() => {
  return `Current price: $${selectedCoin.value.price.toLocaleString('en-US')}`
})

// Radio options for condition
const conditionOptions = [
  { value: 'above', label: 'Price goes above 📈' },
  { value: 'below', label: 'Price goes below 📉' }
]

// Mock Alerts State (incorporating requirements)
const alerts = ref([
  {
    id: 1,
    coin: 'BTC',
    condition: 'above',
    targetPrice: 72000,
    createdAt: '2026-06-02 14:30',
    status: 'active'
  },
  {
    id: 2,
    coin: 'ETH',
    condition: 'below',
    targetPrice: 3100,
    createdAt: '2026-06-03 09:15',
    status: 'active'
  },
  {
    id: 3,
    coin: 'SOL',
    condition: 'above',
    targetPrice: 150,
    createdAt: '2026-06-01 18:22',
    status: 'triggered',
    triggeredAt: '2026-06-01 19:05'
  }
])

// Simulated Alert Submission
const handleCreateAlert = () => {
  alerts.value.unshift({
    id: Date.now(),
    coin: selectedCoin.value.symbol,
    condition: condition.value,
    targetPrice: parseFloat(targetPrice.value) || 0,
    createdAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
    status: 'active'
  })
}

// Delete alert simulated action
const deleteAlert = (id: number) => {
  alerts.value = alerts.value.filter((a) => a.id !== id)
}
</script>

<template>
  <div class="space-y-8">
    <!-- Header -->
    <div>
      <h1 class="text-2xl font-bold tracking-tight text-gray-100">Price Alerts</h1>
      <p class="mt-1 text-sm text-gray-400">
        Set custom price triggers for real-time notifications on Web3 token movements.
      </p>
    </div>

    <!-- Top Stats Row -->
    <div class="grid grid-cols-1 gap-6 md:grid-cols-3">
      <!-- Stat 1: Total Alerts -->
      <UCard>
        <div class="flex items-center justify-between">
          <span class="font-mono text-xs tracking-wider text-gray-500 uppercase">Total Alerts</span>
          <UIcon name="i-heroicons-bell" class="h-5 w-5 text-gray-400" />
        </div>
        <p class="mt-2 font-mono text-2xl font-semibold text-gray-100">12</p>
        <span class="text-[10px] text-gray-600">Active and historical triggers</span>
      </UCard>

      <!-- Stat 2: Triggered This Week -->
      <UCard>
        <div class="flex items-center justify-between">
          <span class="font-mono text-xs tracking-wider text-gray-500 uppercase"
            >Triggered This Week</span
          >
          <UIcon name="i-heroicons-bolt" class="text-primary-400 h-5 w-5" />
        </div>
        <p class="text-primary-400 mt-2 font-mono text-2xl font-semibold">4</p>
        <span class="text-[10px] text-gray-600">Successfully matched targets</span>
      </UCard>

      <!-- Stat 3: Limit Usage -->
      <UCard>
        <div class="flex items-center justify-between">
          <span class="font-mono text-xs tracking-wider text-gray-500 uppercase">Limit Usage</span>
          <span class="text-primary-400 font-mono text-xs">3 / 5 used</span>
        </div>
        <!-- Progress Indicator -->
        <div class="mt-3.5 h-1.5 w-full overflow-hidden rounded-full bg-gray-800">
          <div class="bg-primary-500 h-1.5 rounded-full" style="width: 60%"></div>
        </div>
        <div class="mt-2.5 flex items-center justify-between">
          <span class="text-[10px] text-gray-600">Free tier quota limit</span>
          <NuxtLink
            to="/profile"
            class="text-primary-400 hover:text-primary-300 text-[10px] font-medium transition-colors"
          >
            Upgrade to PRO for unlimited →
          </NuxtLink>
        </div>
      </UCard>
    </div>

    <!-- Main Content (Grid) -->
    <div class="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">
      <!-- Left Column: Creation Form -->
      <div class="lg:col-span-1">
        <UCard>
          <template #header>
            <h3 class="text-sm font-semibold text-gray-100">Create New Trigger</h3>
          </template>

          <form class="space-y-5" @submit.prevent="handleCreateAlert">
            <!-- Coin Selection -->
            <div>
              <label class="mb-1.5 block font-mono text-xs tracking-wider text-gray-500 uppercase"
                >Cryptocurrency</label
              >
              <USelectMenu
                v-model="selectedCoin"
                :options="coins"
                option-attribute="name"
                class="w-full"
              >
                <template #label>
                  <span class="font-mono text-xs">{{ selectedCoin.symbol }}</span>
                  <span class="text-xs text-gray-400">- {{ selectedCoin.name }}</span>
                </template>
                <template #option="{ option }">
                  <span class="font-mono text-xs font-semibold">{{ option.symbol }}</span>
                  <span class="ml-1 text-xs text-gray-400">{{ option.name }}</span>
                </template>
              </USelectMenu>
            </div>

            <!-- Condition Selection -->
            <div>
              <label class="mb-1.5 block font-mono text-xs tracking-wider text-gray-500 uppercase"
                >Trigger Condition</label
              >
              <URadioGroup v-model="condition" :options="conditionOptions" class="text-xs" />
            </div>

            <!-- Target Price -->
            <div>
              <label class="mb-1.5 block font-mono text-xs tracking-wider text-gray-500 uppercase"
                >Target Price (USD)</label
              >
              <UInput
                v-model="targetPrice"
                type="number"
                icon="i-heroicons-currency-dollar"
                placeholder="0.00"
                class="w-full"
              />
              <span class="mt-1.5 block font-mono text-[10px] text-gray-500">{{
                currentPriceHint
              }}</span>
            </div>

            <!-- Channels -->
            <div>
              <label class="mb-2 block font-mono text-xs tracking-wider text-gray-500 uppercase"
                >Delivery Channels</label
              >
              <div class="space-y-2">
                <UCheckbox v-model="channels.browser" label="In Browser Banner" />
                <UCheckbox v-model="channels.email" label="Send Email Notification" />
              </div>
            </div>

            <!-- Submit -->
            <UButton
              type="submit"
              color="primary"
              variant="solid"
              block
              icon="i-heroicons-plus"
              class="mt-2"
            >
              Set Price Alert
            </UButton>
          </form>
        </UCard>
      </div>

      <!-- Right Column: Active Alerts Table -->
      <div class="lg:col-span-2">
        <UCard>
          <template #header>
            <div class="flex items-center justify-between">
              <h3 class="text-sm font-semibold text-gray-100">Your Configurations</h3>
              <span class="font-mono text-xs text-gray-500">List of active price triggers</span>
            </div>
          </template>

          <div class="overflow-x-auto">
            <table class="w-full border-collapse text-left">
              <thead>
                <tr
                  class="bg-panel-bg border-panel-border border-b text-xs font-medium tracking-wider text-gray-400 uppercase"
                >
                  <th class="px-4 py-3.5">Coin</th>
                  <th class="px-4 py-3.5">Condition</th>
                  <th class="px-4 py-3.5">Target Price</th>
                  <th class="px-4 py-3.5">Created At</th>
                  <th class="px-4 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody class="divide-panel-border/40 divide-y font-mono text-sm text-gray-300">
                <tr
                  v-for="alert in alerts"
                  :key="alert.id"
                  :class="[
                    alert.status === 'triggered'
                      ? 'bg-gray-950/20 text-gray-500 opacity-40'
                      : 'hover:bg-panel-card/30 transition-colors'
                  ]"
                >
                  <!-- Coin -->
                  <td class="px-4 py-4">
                    <span class="font-semibold text-gray-200">{{ alert.coin }}</span>
                  </td>

                  <!-- Condition Badge -->
                  <td class="px-4 py-4">
                    <UBadge
                      :color="alert.condition === 'above' ? 'emerald' : 'rose'"
                      variant="soft"
                      size="xs"
                      class="font-sans text-[9px] font-bold tracking-wide uppercase"
                    >
                      {{ alert.condition === 'above' ? 'goes above ↑' : 'goes below ↓' }}
                    </UBadge>
                  </td>

                  <!-- Target Price -->
                  <td class="px-4 py-4 font-semibold text-gray-200">
                    ${{ alert.targetPrice.toLocaleString('en-US', { minimumFractionDigits: 2 }) }}
                  </td>

                  <!-- Created At / Status -->
                  <td class="px-4 py-4 font-sans text-xs text-gray-400">
                    <span v-if="alert.status === 'triggered'" class="font-medium text-emerald-400">
                      Triggered @ {{ alert.triggeredAt }}
                    </span>
                    <span v-else>
                      {{ alert.createdAt }}
                    </span>
                  </td>

                  <!-- Actions / Trigger Checkmark -->
                  <td class="px-4 py-4 text-right">
                    <div
                      v-if="alert.status === 'triggered'"
                      class="inline-flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/10"
                    >
                      <UIcon name="i-heroicons-check-circle" class="h-5 w-5 text-emerald-400" />
                    </div>
                    <div v-else class="flex items-center justify-end gap-1.5">
                      <UButton
                        color="gray"
                        variant="ghost"
                        icon="i-heroicons-pause"
                        size="xs"
                        square
                        class="hover:text-amber-500"
                      />
                      <UButton
                        color="gray"
                        variant="ghost"
                        icon="i-heroicons-trash"
                        size="xs"
                        square
                        class="hover:text-rose-500"
                        @click="deleteAlert(alert.id)"
                      />
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </UCard>
      </div>
    </div>
  </div>
</template>
