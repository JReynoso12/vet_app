<template>
  <div>
    <div class="flex items-center justify-between mb-8">
      <h1 class="text-2xl font-display font-bold text-slate-800">My Pets</h1>
      <button @click="showModal = true" class="btn-primary">+ Add Pet</button>
    </div>
    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-for="pet in pets" :key="pet.id" class="card group">
        <div class="flex items-start gap-4">
          <div class="w-20 h-20 rounded-xl bg-primary-100 flex items-center justify-center text-4xl flex-shrink-0">🐕</div>
          <div class="flex-1 min-w-0">
            <h3 class="text-lg font-semibold text-slate-800">{{ pet.name }}</h3>
            <p class="text-slate-600">{{ pet.breed }}</p>
            <p class="text-sm text-slate-500 mt-1">{{ pet.age }} years • {{ pet.weight }} kg</p>
            <p v-if="pet.medicalNotes" class="text-xs text-slate-500 mt-2">{{ pet.medicalNotes }}</p>
          </div>
        </div>
        <div class="mt-4 flex gap-2">
          <button @click="editPet(pet)" class="flex-1 py-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-sm">Edit</button>
          <router-link :to="`/portal/records?pet=${pet.id}`" class="flex-1 py-2 rounded-lg bg-primary-50 text-primary-600 hover:bg-primary-100 text-sm text-center">Records</router-link>
        </div>
      </div>
    </div>
    <!-- Empty State -->
    <div v-if="!pets.length" class="card text-center py-16">
      <span class="text-6xl block mb-4">🐾</span>
      <h3 class="text-xl font-semibold text-slate-800 mb-2">No pets yet</h3>
      <p class="text-slate-600 mb-6">Add your first pet to get started</p>
      <button @click="showModal = true" class="btn-primary">Add Pet</button>
    </div>
    <!-- Add Pet Modal -->
    <Teleport to="body">
      <div v-if="showModal" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" @click.self="showModal = false">
        <div class="bg-white rounded-2xl shadow-soft-lg w-full max-w-md p-6" @click.stop>
          <h2 class="text-xl font-semibold text-slate-800 mb-6">{{ editingPet ? 'Edit Pet' : 'Add Pet' }}</h2>
          <form @submit.prevent="savePet" class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-1">Name</label>
              <input v-model="form.name" class="input-field" required placeholder="Pet name" />
            </div>
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-1">Breed</label>
              <input v-model="form.breed" class="input-field" placeholder="e.g. Golden Retriever" />
            </div>
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-slate-700 mb-1">Age (years)</label>
                <input v-model.number="form.age" type="number" class="input-field" min="0" />
              </div>
              <div>
                <label class="block text-sm font-medium text-slate-700 mb-1">Weight (kg)</label>
                <input v-model.number="form.weight" type="number" class="input-field" step="0.1" min="0" />
              </div>
            </div>
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-1">Medical Notes</label>
              <textarea v-model="form.medicalNotes" class="input-field" rows="2" placeholder="Allergies, conditions..."></textarea>
            </div>
            <div class="flex gap-3 pt-4">
              <button type="button" @click="showModal = false" class="btn-secondary flex-1">Cancel</button>
              <button type="submit" class="btn-primary flex-1">Save</button>
            </div>
          </form>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { pets } from '../../stores/mockData'

const showModal = ref(false)
const editingPet = ref(null)
const form = reactive({ name: '', breed: '', age: 0, weight: 0, medicalNotes: '' })

function editPet(pet) {
  editingPet.value = pet
  Object.assign(form, pet)
  showModal.value = true
}

function savePet() {
  if (editingPet.value) {
    Object.assign(editingPet.value, form)
  } else {
    pets.push({ ...form, id: Date.now() })
  }
  showModal.value = false
  editingPet.value = null
  Object.assign(form, { name: '', breed: '', age: 0, weight: 0, medicalNotes: '' })
}
</script>
