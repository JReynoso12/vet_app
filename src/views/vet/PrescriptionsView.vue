<template>
  <div>
    <div class="flex items-center justify-between mb-8">
      <h1 class="text-2xl font-display font-bold text-slate-800">Prescription Management</h1>
      <button @click="showForm = true" class="btn-primary">+ New Prescription</button>
    </div>
    <div class="card">
      <h2 class="text-lg font-semibold text-slate-800 mb-4">Recent Prescriptions</h2>
      <div class="space-y-4">
        <div v-for="rx in prescriptions" :key="rx.id" class="p-4 border border-slate-200 rounded-xl flex items-center justify-between">
          <div>
            <p class="font-medium text-slate-800">{{ rx.medication }}</p>
            <p class="text-sm text-slate-500">{{ getPetName(rx.petId) }} • {{ rx.date }}</p>
            <p class="text-sm text-slate-600 mt-1">Dosage: {{ rx.dosage }}</p>
          </div>
          <div class="flex gap-2">
            <button class="p-2 rounded-lg bg-slate-100 hover:bg-slate-200">📄 Print</button>
          </div>
        </div>
      </div>
    </div>
    <!-- New Prescription Modal -->
    <Teleport to="body">
      <div v-if="showForm" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" @click.self="showForm = false">
        <div class="bg-white rounded-2xl shadow-soft-lg w-full max-w-lg p-6">
          <h2 class="text-xl font-semibold text-slate-800 mb-6">Create Prescription</h2>
          <form @submit.prevent="addPrescription" class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-1">Patient</label>
              <select v-model="form.petId" class="input-field" required>
                <option v-for="p in pets" :key="p.id" :value="p.id">{{ p.name }}</option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-1">Medication</label>
              <select v-model="form.medication" class="input-field" required>
                <option>Amoxicillin</option>
                <option>Metacam</option>
                <option>Probiotics</option>
                <option>Other</option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-1">Dosage</label>
              <input v-model="form.dosage" class="input-field" required placeholder="e.g. 5mg twice daily" />
            </div>
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-1">Duration</label>
              <input v-model="form.duration" class="input-field" placeholder="e.g. 7 days" />
            </div>
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-1">Notes</label>
              <textarea v-model="form.notes" class="input-field" rows="2"></textarea>
            </div>
            <div class="flex gap-3 pt-4">
              <button type="button" @click="showForm = false" class="btn-secondary flex-1">Cancel</button>
              <button type="submit" class="btn-primary flex-1">Create & Print</button>
            </div>
          </form>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import dayjs from 'dayjs'
import { pets, medicalRecords } from '../../stores/mockData'

const showForm = ref(false)
const prescriptions = ref([
  { id: 1, petId: 2, medication: 'Probiotics', dosage: '1 sachet daily', date: '2025-02-20' },
])
const form = reactive({ petId: null, medication: '', dosage: '', duration: '', notes: '' })

function getPetName(id) { return pets.find(p => p.id === id)?.name || '-' }

function addPrescription() {
  prescriptions.value.push({ id: Date.now(), petId: form.petId, medication: form.medication, dosage: form.dosage, date: dayjs().format('YYYY-MM-DD') })
  medicalRecords.push({ id: Date.now(), petId: form.petId, type: 'prescription', title: form.medication, date: dayjs().format('YYYY-MM-DD'), details: form.dosage })
  showForm.value = false
  Object.assign(form, { petId: null, medication: '', dosage: '', duration: '', notes: '' })
}
</script>
