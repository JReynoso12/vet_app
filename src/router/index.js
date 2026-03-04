import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const routes = [
  // Public
  { path: '/', name: 'Home', component: () => import('../views/HomeView.vue') },
  { path: '/login', name: 'Login', component: () => import('../views/LoginView.vue') },
  
  // Pet Owner Portal
  { 
    path: '/portal', 
    component: () => import('../layouts/PortalLayout.vue'),
    meta: { requiresAuth: true, role: ['pet_owner'] },
    children: [
      { path: '', name: 'Portal', redirect: '/portal/dashboard' },
      { path: 'dashboard', name: 'PortalDashboard', component: () => import('../views/portal/DashboardView.vue') },
      { path: 'pets', name: 'MyPets', component: () => import('../views/portal/PetsView.vue') },
      { path: 'appointments', name: 'Appointments', component: () => import('../views/portal/AppointmentsView.vue') },
      { path: 'records', name: 'MedicalRecords', component: () => import('../views/portal/RecordsView.vue') },
      { path: 'billing', name: 'Billing', component: () => import('../views/portal/BillingView.vue') },
    ]
  },
  
  // Vet Dashboard
  { 
    path: '/vet', 
    component: () => import('../layouts/VetLayout.vue'),
    meta: { requiresAuth: true, role: ['vet', 'staff', 'admin'] },
    children: [
      { path: '', name: 'VetDashboard', redirect: '/vet/schedule' },
      { path: 'schedule', name: 'VetSchedule', component: () => import('../views/vet/ScheduleView.vue') },
      { path: 'patients', name: 'Patients', component: () => import('../views/vet/PatientsView.vue') },
      { path: 'prescriptions', name: 'Prescriptions', component: () => import('../views/vet/PrescriptionsView.vue') },
      { path: 'dashboard', name: 'VetOverview', component: () => import('../views/vet/DashboardView.vue') },
    ]
  },
  
  // Admin Panel
  { 
    path: '/admin', 
    component: () => import('../layouts/AdminLayout.vue'),
    meta: { requiresAuth: true, role: ['admin'] },
    children: [
      { path: '', name: 'Admin', redirect: '/admin/users' },
      { path: 'users', name: 'UserManagement', component: () => import('../views/admin/UsersView.vue') },
      { path: 'services', name: 'ServiceManagement', component: () => import('../views/admin/ServicesView.vue') },
      { path: 'reports', name: 'FinancialReports', component: () => import('../views/admin/ReportsView.vue') },
      { path: 'settings', name: 'ClinicSettings', component: () => import('../views/admin/SettingsView.vue') },
    ]
  },
]

const router = createRouter({ history: createWebHistory(), routes })

router.beforeEach((to, from, next) => {
  const auth = useAuthStore()
  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    next({ name: 'Login', query: { redirect: to.fullPath } })
  } else if (to.meta.role && !to.meta.role.includes(auth.userRole)) {
    if (auth.isPetOwner) next({ name: 'PortalDashboard' })
    else if (auth.isVet || auth.isStaff) next({ name: 'VetSchedule' })
    else next({ name: 'Home' })
  } else {
    next()
  }
})

export default router
