<template>
  <div class="min-h-screen bg-slate-50 flex">
    <aside class="w-64 bg-white border-r border-slate-200 shadow-soft flex flex-col fixed h-full">
      <div class="p-6 border-b border-slate-100">
        <router-link to="/" class="text-xl font-display font-bold text-primary-600">PawCare</router-link>
        <p class="text-xs text-slate-500 mt-1">Vet Dashboard</p>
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
    <main class="flex-1 ml-64">
      <header class="bg-white border-b border-slate-200 px-8 py-4 flex items-center justify-between sticky top-0 z-10">
        <h1 class="text-lg font-medium text-slate-800">{{ pageTitle }}</h1>
        <div class="flex items-center gap-4">
          <button class="relative p-2 rounded-lg hover:bg-slate-50">🔔</button>
          <div class="flex items-center gap-3 pl-4 border-l border-slate-200">
            <div class="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 font-medium">{{ userInitials }}</div>
            <div>
              <p class="font-medium text-slate-800">{{ auth.user?.name }}</p>
              <p class="text-xs text-slate-500">Veterinarian</p>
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

const navItems = computed(() => {
  const items = [
    { to: '/vet/dashboard', label: 'Overview', icon: '📊' },
    { to: '/vet/schedule', label: 'Schedule', icon: '📅' },
    { to: '/vet/patients', label: 'Patients', icon: '🐾' },
    { to: '/vet/prescriptions', label: 'Prescriptions', icon: '💊' },
  ]
  if (auth.isAdmin) items.push({ to: '/admin/users', label: 'Admin', icon: '⚙️' })
  return items
})

const pageTitle = computed(() => {
  const map = { '/vet/dashboard': 'Dashboard', '/vet/schedule': 'Appointments', '/vet/patients': 'Patients', '/vet/prescriptions': 'Prescriptions' }
  return map[route.path] || 'Vet Dashboard'
})
const userInitials = computed(() => auth.user?.name?.split(' ').map(n => n[0]).join('') || 'V')

function isActive(path) { return path === '/admin/users' ? route.path.startsWith('/admin') : route.path.startsWith(path) }
function logout() { auth.logout(); router.push('/') }
</script>
