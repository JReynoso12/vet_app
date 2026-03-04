<template>
  <div>
    <div class="flex items-center justify-between mb-8">
      <h1 class="text-2xl font-display font-bold text-slate-800">User Management</h1>
      <button class="btn-primary">+ Add User</button>
    </div>
    <div class="card">
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead>
            <tr class="text-left text-slate-500 text-sm border-b border-slate-200">
              <th class="pb-3 font-medium">Name</th>
              <th class="pb-3 font-medium">Email</th>
              <th class="pb-3 font-medium">Role</th>
              <th class="pb-3 font-medium">Status</th>
              <th class="pb-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="u in users" :key="u.id" class="border-b border-slate-100 hover:bg-slate-50/50">
              <td class="py-4 font-medium">{{ u.name }}</td>
              <td class="py-4 text-slate-600">{{ u.email }}</td>
              <td><span :class="roleClass(u.role)">{{ u.role }}</span></td>
              <td><span class="text-green-600">Active</span></td>
              <td class="py-4">
                <button class="text-primary-600 hover:underline text-sm mr-2">Edit</button>
                <button class="text-slate-500 hover:text-slate-700 text-sm">Assign Role</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const users = ref([
  { id: 1, name: 'Admin User', email: 'admin@vet.com', role: 'admin' },
  { id: 2, name: 'Dr. Sarah Smith', email: 'vet@vet.com', role: 'vet' },
  { id: 3, name: 'John Doe', email: 'owner@vet.com', role: 'pet_owner' },
  { id: 4, name: 'Jane Smith', email: 'jane@vet.com', role: 'pet_owner' },
])

function roleClass(role) {
  const c = { admin: 'bg-purple-100 text-purple-700', vet: 'bg-primary-100 text-primary-700', pet_owner: 'bg-slate-100 text-slate-700' }
  return 'px-3 py-1 rounded-full text-xs font-medium ' + (c[role] || '')
}
</script>
