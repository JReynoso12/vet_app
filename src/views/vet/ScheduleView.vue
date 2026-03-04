<template>
  <div>
    <div class="flex items-center justify-between mb-6">
      <h1 class="text-2xl font-display font-bold text-slate-800">Appointment Schedule</h1>
      <div class="flex gap-2">
        <button v-for="s in statusFilters" :key="s" @click="filter = s"
          class="px-4 py-2 rounded-xl text-sm font-medium transition-colors"
          :class="filter === s ? 'bg-primary-500 text-white' : 'bg-white border border-slate-200 hover:bg-slate-50'">
          {{ s }}
        </button>
      </div>
    </div>
    <div class="grid lg:grid-cols-3 gap-8">
      <div class="lg:col-span-2 card">
        <h2 class="text-lg font-semibold text-slate-800 mb-4">Today's Schedule</h2>
        <div class="space-y-3">
          <div v-for="apt in filteredAppointments" :key="apt.id" 
            class="flex items-center justify-between p-4 rounded-xl border transition-all hover:shadow-soft"
            :class="apt.status === 'pending' ? 'border-amber-200 bg-amber-50/50' : 'border-slate-100 bg-slate-50/50'">
            <div class="flex gap-4">
              <div class="text-center">
                <p class="font-bold text-primary-600">{{ apt.time }}</p>
                <p class="text-xs text-slate-500">{{ getServiceName(apt.serviceId) }}</p>
              </div>
              <div>
                <p class="font-medium text-slate-800">{{ getPetName(apt.petId) }}</p>
                <p class="text-sm text-slate-500">With {{ getVetName(apt.vetId) }}</p>
              </div>
            </div>
            <div class="flex items-center gap-2">
              <span :class="statusClass(apt.status)">{{ apt.status }}</span>
              <template v-if="apt.status === 'pending'">
                <button class="p-2 rounded-lg bg-green-100 text-green-700 hover:bg-green-200">✓</button>
                <button class="p-2 rounded-lg bg-red-100 text-red-700 hover:bg-red-200">✕</button>
              </template>
              <button class="p-2 rounded-lg hover:bg-slate-200 text-slate-600">↻</button>
            </div>
          </div>
        </div>
      </div>
      <div class="card">
        <h2 class="text-lg font-semibold text-slate-800 mb-4">Quick Stats</h2>
        <div class="space-y-3">
          <div class="flex justify-between p-3 bg-slate-50 rounded-lg">
            <span>Pending</span>
            <span class="font-semibold text-amber-600">{{ pendingCount }}</span>
          </div>
          <div class="flex justify-between p-3 bg-slate-50 rounded-lg">
            <span>Approved</span>
            <span class="font-semibold text-green-600">{{ approvedCount }}</span>
          </div>
          <div class="flex justify-between p-3 bg-slate-50 rounded-lg">
            <span>Completed</span>
            <span class="font-semibold text-slate-600">{{ completedCount }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import dayjs from 'dayjs'
import { appointments, pets, services, vets } from '../../stores/mockData'

const filter = ref('all')
const statusFilters = ['all', 'pending', 'approved', 'completed']
const today = dayjs().format('YYYY-MM-DD')

const filteredAppointments = computed(() => {
  let list = appointments.filter(a => a.date === today)
  if (filter.value !== 'all') list = list.filter(a => a.status === filter.value)
  return list
})
const pendingCount = computed(() => appointments.filter(a => a.date === today && a.status === 'pending').length)
const approvedCount = computed(() => appointments.filter(a => a.date === today && a.status === 'approved').length)
const completedCount = computed(() => appointments.filter(a => a.date === today && a.status === 'completed').length)

function getPetName(id) { return pets.find(p => p.id === id)?.name || '-' }
function getServiceName(id) { return services.find(s => s.id === id)?.name || '-' }
function getVetName(id) { return vets.find(v => v.id === id)?.name || '-' }
function statusClass(s) {
  const c = { approved: 'bg-green-100 text-green-700', pending: 'bg-amber-100 text-amber-700', completed: 'bg-slate-100 text-slate-600' }
  return 'px-3 py-1 rounded-full text-xs font-medium ' + (c[s] || '')
}
</script>
