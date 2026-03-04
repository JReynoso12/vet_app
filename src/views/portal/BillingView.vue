<template>
  <div>
    <h1 class="text-2xl font-display font-bold text-slate-800 mb-8">Billing & Payments</h1>
    <div class="card">
      <h2 class="text-lg font-semibold text-slate-800 mb-4">Invoice History</h2>
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead>
            <tr class="text-left text-slate-500 text-sm border-b border-slate-200">
              <th class="pb-3 font-medium">Date</th>
              <th class="pb-3 font-medium">Description</th>
              <th class="pb-3 font-medium">Amount</th>
              <th class="pb-3 font-medium">Status</th>
              <th class="pb-3 font-medium">Action</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="inv in invoices" :key="inv.id" class="border-b border-slate-100 hover:bg-slate-50/50">
              <td class="py-4">{{ inv.date }}</td>
              <td class="py-4">{{ inv.description }}</td>
              <td class="py-4 font-medium">${{ inv.amount }}</td>
              <td>
                <span :class="inv.status === 'paid' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'"
                  class="px-3 py-1 rounded-full text-xs font-medium">
                  {{ inv.status }}
                </span>
              </td>
              <td class="py-4">
                <button class="text-primary-600 hover:underline text-sm">Download Receipt</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { invoices } from '../../stores/mockData'
</script>
