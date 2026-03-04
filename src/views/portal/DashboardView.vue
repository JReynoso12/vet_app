<template>
  <div>
    <h1 class="text-2xl font-display font-bold text-slate-800 mb-8">Welcome back, {{ auth.user?.name }}!</h1>
    <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <div class="card">
        <span class="text-3xl mb-2 block">🐶</span>
        <p class="text-2xl font-bold text-slate-800">{{ pets.length }}</p>
        <p class="text-slate-600">My Pets</p>
      </div>
      <div class="card">
        <span class="text-3xl mb-2 block">📅</span>
        <p class="text-2xl font-bold text-slate-800">{{ upcomingAppointments }}</p>
        <p class="text-slate-600">Upcoming Appointments</p>
      </div>
      <div class="card">
        <span class="text-3xl mb-2 block">💉</span>
        <p class="text-2xl font-bold text-slate-800">{{ medicalRecords.length }}</p>
        <p class="text-slate-600">Medical Records</p>
      </div>
      <div class="card">
        <span class="text-3xl mb-2 block">🔔</span>
        <p class="text-2xl font-bold text-accent-600">{{ alertsCount }}</p>
        <p class="text-slate-600">Alerts</p>
      </div>
    </div>
    <div class="grid lg:grid-cols-2 gap-8">
      <div class="card">
        <h2 class="text-lg font-semibold text-slate-800 mb-4">Upcoming Appointments</h2>
        <div v-if="nextAppointments.length" class="space-y-3">
          <div v-for="apt in nextAppointments" :key="apt.id" class="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
            <div>
              <p class="font-medium text-slate-800">{{ getPetName(apt.petId) }} - {{ getServiceName(apt.serviceId) }}</p>
              <p class="text-sm text-slate-500">{{ apt.date }} at {{ apt.time }}</p>
            </div>
            <span :class="statusClass(apt.status)">{{ apt.status }}</span>
          </div>
        </div>
        <div v-else class="text-center py-12 text-slate-500">
          <span class="text-5xl block mb-2">📅</span>
          <p>No upcoming appointments</p>
          <router-link to="/portal/appointments" class="text-primary-600 hover:underline mt-2 inline-block">Book one</router-link>
        </div>
      </div>
      <div class="card">
        <h2 class="text-lg font-semibold text-slate-800 mb-4">Vaccination Reminders</h2>
        <div class="space-y-3">
          <div class="p-4 bg-amber-50 rounded-xl border border-amber-200">
            <p class="font-medium text-amber-800">Max - Rabies vaccine due</p>
            <p class="text-sm text-amber-600">Due in 14 days</p>
          </div>
          <div class="p-4 bg-slate-50 rounded-xl">
            <p class="font-medium text-slate-800">Luna - All up to date ✓</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useAuthStore } from '../../stores/auth'
import { pets, appointments, medicalRecords, services } from '../../stores/mockData'

const auth = useAuthStore()
const nextAppointments = computed(() => appointments.slice(0, 3))
const upcomingAppointments = computed(() => appointments.filter(a => a.status === 'approved' || a.status === 'pending').length)
const alertsCount = 1

function getPetName(id) { return pets.find(p => p.id === id)?.name || 'Pet' }
function getServiceName(id) { return services.find(s => s.id === id)?.name || 'Service' }
function statusClass(s) {
  const c = { approved: 'bg-green-100 text-green-700', pending: 'bg-amber-100 text-amber-700', completed: 'bg-slate-100 text-slate-600', cancelled: 'bg-red-100 text-red-700' }
  return 'px-3 py-1 rounded-full text-xs font-medium ' + (c[s] || 'bg-slate-100')
}
</script>
