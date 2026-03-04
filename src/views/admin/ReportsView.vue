<template>
  <div>
    <h1 class="text-2xl font-display font-bold text-slate-800 mb-8">Financial Reports</h1>
    <div class="grid md:grid-cols-3 gap-6 mb-8">
      <div class="card">
        <p class="text-slate-600 text-sm mb-1">Monthly Revenue</p>
        <p class="text-3xl font-bold text-green-600">$24,500</p>
        <p class="text-sm text-slate-500 mt-1">↑ 12% vs last month</p>
      </div>
      <div class="card">
        <p class="text-slate-600 text-sm mb-1">Services Performance</p>
        <p class="text-3xl font-bold text-primary-600">156</p>
        <p class="text-sm text-slate-500 mt-1">Appointments this month</p>
      </div>
      <div class="card">
        <p class="text-slate-600 text-sm mb-1">Payment Collection</p>
        <p class="text-3xl font-bold text-accent-600">98%</p>
        <p class="text-sm text-slate-500 mt-1">On-time payment rate</p>
      </div>
    </div>
    <div class="grid lg:grid-cols-2 gap-8">
      <div class="card">
        <h2 class="text-lg font-semibold text-slate-800 mb-4">Monthly Revenue Trend</h2>
        <div class="h-64">
          <Bar :data="revenueData" :options="{ responsive: true, maintainAspectRatio: false }" />
        </div>
      </div>
      <div class="card">
        <h2 class="text-lg font-semibold text-slate-800 mb-4">Service Revenue Breakdown</h2>
        <div class="h-64">
          <Doughnut :data="serviceData" :options="{ responsive: true, maintainAspectRatio: false }" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, ArcElement, Title, Tooltip, Legend } from 'chart.js'
import { Bar, Doughnut } from 'vue-chartjs'

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Title, Tooltip, Legend)

const revenueData = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
  datasets: [{ label: 'Revenue ($)', data: [18200, 22100, 24500, 23800, 25200, 26100], backgroundColor: '#0ea5e9' }],
}

const serviceData = {
  labels: ['Vaccination', 'Checkup', 'Surgery', 'Grooming', 'Dental'],
  datasets: [{ data: [35, 28, 20, 10, 7], backgroundColor: ['#0ea5e9', '#38bdf8', '#7dd3fc', '#bae6fd', '#e0f2fe'] }],
}
</script>
