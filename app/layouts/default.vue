<script setup lang="ts">
import Sidebar from '~/components/layout/Sidebar.vue'
import Header from '~/components/layout/Header.vue'

const isSidebarOpen = useState('sidebar-open', () => false)
</script>

<template>
  <div
    class="bg-panel-bg relative flex h-screen w-screen overflow-hidden font-sans text-gray-100 antialiased"
  >
    <!-- Sidebar Overlay (mobile only) -->
    <div
      v-if="isSidebarOpen"
      class="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity duration-300 md:hidden"
      @click="isSidebarOpen = false"
    />

    <!-- Sidebar -->
    <Sidebar
      class="fixed inset-y-0 left-0 z-50 transition-transform duration-300 ease-in-out md:static md:translate-x-0"
      :class="isSidebarOpen ? 'translate-x-0' : '-translate-x-full'"
    />

    <!-- Main Workspace Container -->
    <div class="flex h-full min-w-0 flex-1 flex-col">
      <!-- Header -->
      <Header />

      <!-- Main Scrollable Content -->
      <main class="from-panel-bg flex-1 overflow-y-auto bg-gradient-to-b to-gray-900/20 p-4 sm:p-8">
        <!-- Render page content here -->
        <slot />
      </main>
    </div>
  </div>
</template>
