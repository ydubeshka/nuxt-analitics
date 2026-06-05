<script setup lang="ts">
// Page SEO Metadata
useSeoMeta({
  title: 'Profile & Billing | Crypto Dash',
  description: 'Manage your Web3 profile, email notifications, and PRO subscriptions.'
})

// Simulated active user state
const user = ref({
  walletAddress: '0x71C2496B824B7530263638c4d27581D29f8f39ec',
  displayName: 'Alex Trader',
  email: 'alex.trader@example.com',
  avatarUrl: '',
  isPro: true,
  createdAt: 'June 2026'
})

// Edit state
const isSaving = ref(false)
const notification = ref<{ show: boolean; message: string; type: 'success' | 'error' } | null>(null)

const saveProfile = async () => {
  isSaving.value = true
  // Mock API call delay
  await new Promise((resolve) => setTimeout(resolve, 800))
  isSaving.value = false
  notification.value = {
    show: true,
    message: 'Profile settings saved successfully!',
    type: 'success'
  }
  setTimeout(() => {
    notification.value = null
  }, 4000)
}

// Mock Transactions / Billing History matching database schema
const transactions = [
  {
    id: 'tx_01',
    date: '2026-06-01',
    amount: 2900,
    currency: 'USD',
    status: 'success',
    invoiceId: 'in_1NjhY42eZvKYlo2C84q7w9'
  },
  {
    id: 'tx_02',
    date: '2026-05-01',
    amount: 2900,
    currency: 'USD',
    status: 'success',
    invoiceId: 'in_1NfhY42eZvKYlo2C74a6p2'
  },
  {
    id: 'tx_03',
    date: '2026-04-01',
    amount: 2900,
    currency: 'USD',
    status: 'success',
    invoiceId: 'in_1NdhY42eZvKYlo2C54g3q1'
  }
]

// Formatting helper for currency
const formatAmount = (cents: number, currency: string) => {
  const amount = cents / 100
  return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount)
}
</script>

<template>
  <div class="max-w-4xl space-y-8">
    <!-- Header -->
    <div>
      <h1 class="text-2xl font-bold tracking-tight text-gray-100">Profile & Billing</h1>
      <p class="mt-1 text-sm text-gray-400">
        Manage your account information, webhook email alerts, and subscription details.
      </p>
    </div>

    <!-- Alert Notifications -->
    <Transition name="fade">
      <div
        v-if="notification"
        class="border-panel-border bg-panel-card flex items-center justify-between rounded-xl border p-4 backdrop-blur-md"
      >
        <div class="flex items-center gap-2">
          <UIcon name="i-heroicons-check-circle" class="text-primary-400 h-5 w-5" />
          <span class="text-sm text-gray-200">{{ notification.message }}</span>
        </div>
      </div>
    </Transition>

    <div class="grid grid-cols-1 gap-8 md:grid-cols-3">
      <!-- Left Column: User details inputs -->
      <div class="space-y-6 md:col-span-2">
        <div
          class="border-panel-border bg-panel-card space-y-6 rounded-xl border p-6 backdrop-blur-md"
        >
          <h2 class="border-panel-border border-b pb-3 text-base font-semibold text-gray-100">
            Personal Details
          </h2>

          <div class="space-y-4">
            <!-- Connected Wallet Address (Read-only) -->
            <div>
              <label class="mb-1.5 block font-mono text-xs tracking-wider text-gray-500 uppercase"
                >Connected Wallet</label
              >
              <div
                class="bg-panel-bg border-panel-border flex items-center gap-2 rounded-lg border px-3 py-2"
              >
                <UIcon name="i-heroicons-wallet" class="h-5 w-5 text-gray-500" />
                <span class="font-mono text-xs text-gray-300 select-all">{{
                  user.walletAddress
                }}</span>
                <span
                  class="bg-primary-500/10 text-primary-400 ml-auto rounded px-2 py-0.5 font-mono text-[10px]"
                  >Web3 Active</span
                >
              </div>
            </div>

            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <!-- Display Name -->
              <div>
                <label class="mb-1.5 block font-mono text-xs tracking-wider text-gray-500 uppercase"
                  >Display Name</label
                >
                <input
                  v-model="user.displayName"
                  type="text"
                  class="bg-panel-bg border-panel-border focus:border-primary-500 w-full rounded-lg border px-3 py-2 text-sm text-gray-200 transition-colors focus:outline-none"
                />
              </div>

              <!-- Email address for price alerts -->
              <div>
                <label class="mb-1.5 block font-mono text-xs tracking-wider text-gray-500 uppercase"
                  >Alert Email Destination</label
                >
                <input
                  v-model="user.email"
                  type="email"
                  placeholder="name@email.com"
                  class="bg-panel-bg border-panel-border focus:border-primary-500 w-full rounded-lg border px-3 py-2 text-sm text-gray-200 transition-colors focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div class="flex justify-end pt-2">
            <UButton
              color="primary"
              variant="solid"
              :loading="isSaving"
              icon="i-heroicons-document-check"
              @click="saveProfile"
            >
              Save Changes
            </UButton>
          </div>
        </div>
      </div>

      <!-- Right Column: Subscription & Plan Status -->
      <div class="space-y-6">
        <div
          class="border-panel-border bg-panel-card flex h-full flex-col justify-between rounded-xl border p-6 backdrop-blur-md"
        >
          <div class="space-y-4">
            <h2 class="border-panel-border border-b pb-3 text-base font-semibold text-gray-100">
              Subscription
            </h2>

            <!-- Plan status tag -->
            <div class="flex items-center justify-between">
              <span class="text-sm text-gray-400">Current Plan</span>
              <span
                class="rounded-full px-2.5 py-0.5 text-xs font-semibold tracking-wide"
                :class="
                  user.isPro
                    ? 'bg-primary-500/10 text-primary-400 border-primary-500/20 border'
                    : 'bg-gray-800 text-gray-400'
                "
              >
                {{ user.isPro ? 'PRO PLAN' : 'FREE' }}
              </span>
            </div>

            <!-- Pricing/Benefits display -->
            <div v-if="user.isPro" class="space-y-2">
              <p class="font-mono text-2xl font-bold text-gray-100">
                $29<span class="text-sm font-normal text-gray-500">/mo</span>
              </p>
              <p class="text-xs text-gray-400">
                Auto-renews next month. Includes unlimited active price triggers and instant Resend
                webhook emails.
              </p>
            </div>
            <div v-else class="space-y-2">
              <p class="font-mono text-2xl font-bold text-gray-100">$0</p>
              <p class="text-xs text-gray-400">
                Upgrade to unlock unlimited multi-coin price alert tracking and priority delivery.
              </p>
            </div>
          </div>

          <!-- Action buttons for Stripe integration -->
          <div class="pt-6">
            <UButton
              v-if="user.isPro"
              color="gray"
              variant="solid"
              block
              icon="i-heroicons-arrow-top-right-on-square"
            >
              Manage billing
            </UButton>
            <UButton v-else color="primary" variant="solid" block icon="i-heroicons-sparkles">
              Upgrade to PRO
            </UButton>
          </div>
        </div>
      </div>
    </div>

    <!-- Bottom Section: Transactions History -->
    <div class="border-panel-border bg-panel-card space-y-6 rounded-xl border p-6 backdrop-blur-md">
      <div>
        <h2 class="text-base font-semibold text-gray-100">Billing History</h2>
        <p class="mt-1 text-xs text-gray-400">
          Review all your successful premium plan invoice statements.
        </p>
      </div>

      <!-- Transaction Table -->
      <div class="border-panel-border bg-panel-bg/40 overflow-hidden rounded-xl border">
        <table class="w-full border-collapse text-left">
          <thead>
            <tr
              class="bg-panel-bg border-panel-border border-b text-xs font-medium tracking-wider text-gray-400 uppercase"
            >
              <th class="px-6 py-3.5">Invoice ID</th>
              <th class="px-6 py-3.5">Date</th>
              <th class="px-6 py-3.5">Amount</th>
              <th class="px-6 py-3.5">Status</th>
            </tr>
          </thead>
          <tbody class="divide-panel-border/40 divide-y font-mono text-sm text-gray-300">
            <tr
              v-for="tx in transactions"
              :key="tx.id"
              class="hover:bg-panel-card/30 transition-colors"
            >
              <td class="px-6 py-4 text-xs font-semibold text-gray-400">{{ tx.invoiceId }}</td>
              <td class="px-6 py-4 font-sans text-xs text-gray-400">{{ tx.date }}</td>
              <td class="px-6 py-4 font-semibold text-gray-200">
                {{ formatAmount(tx.amount, tx.currency) }}
              </td>
              <td class="px-6 py-4">
                <span
                  class="bg-primary-500/10 text-primary-400 inline-flex items-center gap-1.5 rounded px-2 py-0.5 text-[10px] font-bold"
                >
                  <span class="bg-primary-500 h-1 w-1 rounded-full"></span>
                  {{ tx.status.toUpperCase() }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
