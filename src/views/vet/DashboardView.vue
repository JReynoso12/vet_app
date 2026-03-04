<template>
  <div>
    <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <div class="card">
        <span class="text-3xl mb-2 block">📅</span>
        <p class="text-2xl font-bold text-slate-800">{{ todayAppointments }}</p>
        <p class="text-slate-600">Today's Appointments</p>
      </div>
      <div class="card">
        <span class="text-3xl mb-2 block">🐾</span>
        <p class="text-2xl font-bold text-slate-800">124</p>
        <p class="text-slate-600">Total Patients</p>
      </div>
      <div class="card">
        <span class="text-3xl mb-2 block">👥</span>
        <p class="text-2xl font-bold text-slate-800">89</p>
        <p class="text-slate-600">Total Clients</p>
      </div>
      <div class="card">
        <span class="text-3xl mb-2 block">💰</span>
        <p class="text-2xl font-bold text-green-600">$1,240</p>
        <p class="text-slate-600">Revenue Today</p>
      </div>
    </div>
    <div class="grid lg:grid-cols-2 gap-8">
      <div class="card">
        <h2 class="text-lg font-semibold text-slate-800 mb-4">Revenue (Last 7 Days)</h2>
        <div class="h-64 flex items-center justify-center bg-slate-50 rounded-xl">
          <Line :data="revenueChartData" :options="{ responsive: true, maintainAspectRatio: false }" />
        </div>
      </div>
      <div class="card">
        <h2 class="text-lg font-semibold text-slate-800 mb-4">Services Breakdown</h2>
        <div class="h-64 flex items-center justify-center">
          <Doughnut :data="servicesChartData" :options="{ responsive: true, maintainAspectRatio: false }" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, ArcElement, Title, Tooltip, Legend } from 'chart.js'
import { Line, Doughnut } from 'vue-chartjs'
import { appointments } from '../../stores/mockData'
import dayjs from 'dayjs'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, ArcElement, Title, Tooltip, Legend)

const today = dayjs().format('YYYY-MM-DD')
const todayAppointments = computed(() => appointments.filter(a => a.date === today).length)

const revenueChartData = {
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  datasets: [{ label: 'Revenue ($)', data: [820, 950, 1100, 890, 1240, 780, 920], borderColor: '#0ea5e9', backgroundColor: 'rgba(14, 165, 233, 0.1)', fill: true }],
}

const servicesChartData = {
  labels: ['Vaccination', 'Checkup', 'Surgery', 'Grooming', 'Dental'],
  datasets: [{ data: [35, 25, 20, 12, 8], backgroundColor: ['#0ea5e9', '#38bdf8', '#7dd3fc', '#bae6fd', '#e0f2fe'] }],
}
</script>
