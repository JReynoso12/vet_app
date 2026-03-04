<template>
  <div class="min-h-screen bg-slate-50 flex">
    <!-- Sidebar -->
    <aside class="w-64 bg-white border-r border-slate-200 shadow-soft flex flex-col fixed h-full">
      <div class="p-6 border-b border-slate-100">
        <router-link to="/" class="text-xl font-display font-bold text-primary-600">PawCare</router-link>
        <p class="text-xs text-slate-500 mt-1">Pet Owner Portal</p>
      </div>
      <nav class="flex-1 p-4 space-y-1">
        <router-link v-for="item in navItems" :key="item.to" :to="item.to"
          class="flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200"
          :class="isActive(item.to) ? 'bg-primary-50 text-primary-700 font-medium' : 'text-slate-600 hover:bg-slate-50'">
          <span class="text-xl">{{ item.icon }}</span>
          <span>{{ item.label }}</span>
        </router-link>
      </nav>
    </aside>
    <!-- Main -->
    <main class="flex-1 ml-64">
      <!-- Top Bar -->
      <header class="bg-white border-b border-slate-200 px-8 py-4 flex items-center justify-between sticky top-0 z-10">
        <div class="relative flex-1 max-w-xl">
          <input type="search" placeholder="Search..." 
            class="input-field pl-10" />
          <span class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">🔍</span>
        </div>
        <div class="flex items-center gap-4">
          <!-- Notifications -->
          <button class="relative p-2 rounded-lg hover:bg-slate-50 transition-colors">
            <span class="text-xl">🔔</span>
            <span v-if="notificationCount" class="absolute -top-1 -right-1 w-5 h-5 bg-accent-500 text-white text-xs rounded-full flex items-center justify-center">{{ notificationCount }}</span>
          </button>
          <!-- Profile -->
          <div class="flex items-center gap-3 pl-4 border-l border-slate-200">
            <div class="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 font-medium">{{ userInitials }}</div>
            <div>
              <p class="font-medium text-slate-800">{{ auth.user?.name }}</p>
              <p class="text-xs text-slate-500">Pet Owner</p>
            </div>
            <button @click="logout" class="p-2 text-slate-400 hover:text-slate-600">Logout</button>
          </div>
        </div>
      </header>
      <div class="p-8">
        <router-view />
      </div>
    </main>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const route = useRoute()
const auth = useAuthStore()

const navItems = [
  { to: '/portal/dashboard', label: 'Dashboard', icon: '📊' },
  { to: '/portal/pets', label: 'My Pets', icon: '🐶' },
  { to: '/portal/appointments', label: 'Appointments', icon: '📅' },
  { to: '/portal/records', label: 'Medical Records', icon: '💉' },
  { to: '/portal/billing', label: 'Billing', icon: '💳' },
]

const notificationCount = 2
const userInitials = computed(() => auth.user?.name?.split(' ').map(n => n[0]).join('') || 'PO')

function isActive(path) {
  return route.path.startsWith(path)
}

function logout() {
  auth.logout()
  router.push('/')
}
</script>
