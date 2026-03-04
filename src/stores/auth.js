import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const token = ref(localStorage.getItem('vet_token') || null)

  const isAuthenticated = computed(() => !!token.value)
  const userRole = computed(() => user.value?.role || null)
  
  const isAdmin = computed(() => userRole.value === 'admin')
  const isVet = computed(() => userRole.value === 'vet')
  const isStaff = computed(() => userRole.value === 'staff')
  const isPetOwner = computed(() => userRole.value === 'pet_owner')

  function login(credentials) {
    // Mock login - in real app would call API
    const mockUsers = {
      admin: { id: 1, name: 'Admin User', email: 'admin@vet.com', role: 'admin' },
      vet: { id: 2, name: 'Dr. Sarah Smith', email: 'vet@vet.com', role: 'vet' },
      owner: { id: 3, name: 'John Doe', email: 'owner@vet.com', role: 'pet_owner' },
      staff: { id: 4, name: 'Jane Staff', email: 'staff@vet.com', role: 'staff' },
    }
    const role = credentials.role || 'owner'
    user.value = mockUsers[role] || mockUsers.owner
    token.value = 'mock-jwt-token-' + Date.now()
    localStorage.setItem('vet_token', token.value)
  }

  function logout() {
    user.value = null
    token.value = null
    localStorage.removeItem('vet_token')
  }

  return { user, token, isAuthenticated, userRole, isAdmin, isVet, isStaff, isPetOwner, login, logout }
})
