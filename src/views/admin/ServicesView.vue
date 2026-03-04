<template>
  <div>
    <div class="flex items-center justify-between mb-8">
      <h1 class="text-2xl font-display font-bold text-slate-800">Service Management</h1>
      <button @click="showModal = true" class="btn-primary">+ Add Service</button>
    </div>
    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-for="s in services" :key="s.id" class="card">
        <span class="text-3xl mb-3 block">{{ s.icon }}</span>
        <h3 class="text-lg font-semibold text-slate-800">{{ s.name }}</h3>
        <p class="text-slate-600 text-sm mb-4">{{ s.description }}</p>
        <div class="flex justify-between text-sm">
          <span class="text-primary-600 font-semibold">${{ s.price }}</span>
          <span class="text-slate-500">{{ s.duration }} min</span>
        </div>
        <div class="mt-4 flex gap-2">
          <button class="flex-1 py-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-sm">Edit</button>
          <button class="flex-1 py-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 text-sm">Delete</button>
        </div>
      </div>
    </div>
    <!-- Add Service Modal -->
    <Teleport to="body">
      <div v-if="showModal" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" @click.self="showModal = false">
        <div class="bg-white rounded-2xl shadow-soft-lg w-full max-w-md p-6">
          <h2 class="text-xl font-semibold text-slate-800 mb-6">Add Service</h2>
          <form @submit.prevent="addService" class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-1">Name</label>
              <input v-model="form.name" class="input-field" required />
            </div>
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-1">Description</label>
              <textarea v-model="form.description" class="input-field" rows="2"></textarea>
            </div>
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-slate-700 mb-1">Price ($)</label>
                <input v-model.number="form.price" type="number" class="input-field" required />
              </div>
              <div>
                <label class="block text-sm font-medium text-slate-700 mb-1">Duration (min)</label>
                <input v-model.number="form.duration" type="number" class="input-field" required />
              </div>
            </div>
            <div class="flex gap-3 pt-4">
              <button type="button" @click="showModal = false" class="btn-secondary flex-1">Cancel</button>
              <button type="submit" class="btn-primary flex-1">Add</button>
            </div>
          </form>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { services } from '../../stores/mockData'

const showModal = ref(false)
const form = reactive({ name: '', description: '', price: 0, duration: 30 })

function addService() {
  services.push({ id: Date.now(), ...form, icon: '🩺' })
  showModal.value = false
  Object.assign(form, { name: '', description: '', price: 0, duration: 30 })
}
</script>
