<template>
  <div class="min-h-screen bg-gradient-to-br from-primary-50 via-white to-accent-50 flex items-center justify-center p-6">
    <div class="w-full max-w-md">
      <div class="text-center mb-8">
        <router-link to="/" class="text-2xl font-display font-bold text-primary-600">PawCare Vet</router-link>
        <h1 class="text-2xl font-semibold text-slate-800 mt-4">Sign In</h1>
        <p class="text-slate-600 mt-2">Select a role to enter the portal (demo)</p>
      </div>
      <div class="card space-y-6">
        <div>
          <label class="block text-sm font-medium text-slate-700 mb-2">Email</label>
          <input v-model="email" type="email" class="input-field" placeholder="you@example.com" />
        </div>
        <div>
          <label class="block text-sm font-medium text-slate-700 mb-2">Password</label>
          <input v-model="password" type="password" class="input-field" placeholder="••••••••" />
        </div>
        <div>
          <label class="block text-sm font-medium text-slate-700 mb-2">Login as</label>
          <div class="grid grid-cols-3 gap-2">
            <button v-for="role in roles" :key="role.value" @click="loginAs(role.value)"
              class="py-3 px-4 rounded-xl border-2 transition-all text-sm font-medium"
              :class="selectedRole === role.value ? 'border-primary-500 bg-primary-50 text-primary-700' : 'border-slate-200 hover:border-primary-300'">
              {{ role.label }}
            </button>
          </div>
        </div>
        <button @click="handleLogin" class="btn-primary w-full">Sign In</button>
      </div>
      <p class="text-center text-slate-500 text-sm mt-6">
        Don't have an account? <router-link to="/" class="text-primary-600 hover:underline">Register</router-link>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const route = useRoute()
const auth = useAuthStore()

const email = ref('demo@vet.com')
const password = ref('demo')
const selectedRole = ref('owner')

const roles = [
  { value: 'owner', label: 'Pet Owner' },
  { value: 'vet', label: 'Vet' },
  { value: 'admin', label: 'Admin' },
]

function loginAs(role) {
  selectedRole.value = role
}

function handleLogin() {
  auth.login({ email: email.value, password: password.value, role: selectedRole.value })
  const redirect = route.query.redirect || (selectedRole.value === 'owner' ? '/portal/dashboard' : selectedRole.value === 'vet' ? '/vet/schedule' : '/admin/users')
  router.push(redirect)
}
</script>
