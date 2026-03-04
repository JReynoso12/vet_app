<template>
  <div>
    <div class="flex items-center justify-between mb-8">
      <h1 class="text-2xl font-display font-bold text-slate-800">Medical Records</h1>
      <div class="flex gap-4">
        <select v-model="filterPet" class="input-field w-48">
          <option value="">All Pets</option>
          <option v-for="p in pets" :key="p.id" :value="p.id">{{ p.name }}</option>
        </select>
        <input v-model="filterDate" type="date" class="input-field w-40" placeholder="Filter by date" />
        <button class="btn-secondary">Download PDF</button>
      </div>
    </div>
    <div class="space-y-6">
      <div v-for="record in filteredRecords" :key="record.id" class="card">
        <div class="flex items-start justify-between gap-4">
          <div class="flex gap-4">
            <span class="text-3xl">{{ recordIcon(record.type) }}</span>
            <div>
              <h3 class="font-semibold text-slate-800">{{ record.title }}</h3>
              <p class="text-slate-600 text-sm mt-1">{{ record.details }}</p>
              <p class="text-slate-500 text-xs mt-2">{{ getPetName(record.petId) }} • {{ record.date }}</p>
            </div>
          </div>
          <button class="p-2 rounded-lg hover:bg-slate-100 text-slate-500">📥</button>
        </div>
      </div>
    </div>
    <div v-if="!filteredRecords.length" class="card text-center py-16">
      <span class="text-6xl block mb-4">📋</span>
      <h3 class="text-xl font-semibold text-slate-800 mb-2">No records found</h3>
      <p class="text-slate-600">Medical records will appear here once visits are completed</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { pets, medicalRecords } from '../../stores/mockData'

const filterPet = ref('')
const filterDate = ref('')

const filteredRecords = computed(() => {
  let r = medicalRecords
  if (filterPet.value) r = r.filter(x => x.petId === parseInt(filterPet.value))
  if (filterDate.value) r = r.filter(x => x.date === filterDate.value)
  return r.sort((a, b) => new Date(b.date) - new Date(a.date))
})

function recordIcon(type) {
  const icons = { vaccination: '💉', diagnosis: '🩺', prescription: '💊', lab: '🔬' }
  return icons[type] || '📄'
}
function getPetName(id) { return pets.find(p => p.id === id)?.name || '' }
</script>
