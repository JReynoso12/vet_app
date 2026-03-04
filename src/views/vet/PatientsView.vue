<template>
  <div>
    <div class="flex items-center justify-between mb-8">
      <h1 class="text-2xl font-display font-bold text-slate-800">Patient Management</h1>
      <input type="search" placeholder="Search patient..." class="input-field max-w-xs" v-model="search" />
    </div>
    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-for="pet in filteredPets" :key="pet.id" class="card cursor-pointer hover:border-primary-200" @click="selectedPet = pet">
        <div class="flex gap-4">
          <div class="w-16 h-16 rounded-xl bg-primary-100 flex items-center justify-center text-3xl flex-shrink-0">🐕</div>
          <div class="flex-1 min-w-0">
            <h3 class="font-semibold text-slate-800">{{ pet.name }}</h3>
            <p class="text-slate-600 text-sm">{{ pet.breed }}</p>
            <p class="text-slate-500 text-xs">{{ pet.age }}y • {{ pet.weight }}kg</p>
          </div>
        </div>
      </div>
    </div>
    <!-- Pet Detail Modal -->
    <Teleport to="body">
      <div v-if="selectedPet" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" @click.self="selectedPet = null">
        <div class="bg-white rounded-2xl shadow-soft-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
          <div class="p-6">
            <div class="flex items-start justify-between mb-6">
              <div class="flex gap-4">
                <div class="w-20 h-20 rounded-xl bg-primary-100 flex items-center justify-center text-4xl">🐕</div>
                <div>
                  <h2 class="text-xl font-semibold text-slate-800">{{ selectedPet.name }}</h2>
                  <p class="text-slate-600">{{ selectedPet.breed }} • {{ selectedPet.age }} years</p>
                  <p class="text-sm text-slate-500">Weight: {{ selectedPet.weight }} kg</p>
                </div>
              </div>
              <button @click="selectedPet = null" class="p-2 text-slate-400 hover:text-slate-600">✕</button>
            </div>
            <div class="space-y-4">
              <div>
                <h3 class="font-medium text-slate-700 mb-2">Add Diagnosis</h3>
                <textarea v-model="newDiagnosis" class="input-field" rows="2" placeholder="Enter diagnosis..."></textarea>
                <button class="mt-2 btn-secondary text-sm">Add</button>
              </div>
              <div>
                <h3 class="font-medium text-slate-700 mb-2">Prescription</h3>
                <input v-model="newPrescription" class="input-field mb-2" placeholder="Medication name" />
                <input v-model="newDosage" class="input-field mb-2" placeholder="Dosage" />
                <button class="btn-secondary text-sm">Add Prescription</button>
              </div>
              <div>
                <h3 class="font-medium text-slate-700 mb-2">Recent Records</h3>
                <div class="space-y-2">
                  <div v-for="r in petRecords" :key="r.id" class="p-3 bg-slate-50 rounded-lg text-sm">
                    <p class="font-medium">{{ r.title }}</p>
                    <p class="text-slate-500">{{ r.date }} - {{ r.details }}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { pets, medicalRecords } from '../../stores/mockData'

const search = ref('')
const selectedPet = ref(null)
const newDiagnosis = ref('')
const newPrescription = ref('')
const newDosage = ref('')

const filteredPets = computed(() => {
  if (!search.value) return pets
  const q = search.value.toLowerCase()
  return pets.filter(p => p.name.toLowerCase().includes(q) || p.breed?.toLowerCase().includes(q))
})

const petRecords = computed(() => {
  if (!selectedPet.value) return []
  return medicalRecords.filter(r => r.petId === selectedPet.value.id)
})
</script>
