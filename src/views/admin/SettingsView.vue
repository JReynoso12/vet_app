<template>
  <div>
    <h1 class="text-2xl font-display font-bold text-slate-800 mb-8">Clinic Settings</h1>
    <div class="space-y-6 max-w-2xl">
      <div class="card">
        <h2 class="text-lg font-semibold text-slate-800 mb-4">Working Hours</h2>
        <div class="space-y-3">
          <div v-for="day in weekdays" :key="day" class="flex items-center gap-4">
            <span class="w-24">{{ day }}</span>
            <input type="time" class="input-field w-32" :value="day === 'Sunday' ? '' : '08:00'" />
            <span class="text-slate-400">to</span>
            <input type="time" class="input-field w-32" :value="day === 'Sunday' ? '' : '19:00'" />
            <span v-if="day === 'Sunday'" class="text-sm text-slate-500">Closed</span>
          </div>
        </div>
      </div>
      <div class="card">
        <h2 class="text-lg font-semibold text-slate-800 mb-4">Appointment Settings</h2>
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1">Slot Duration (minutes)</label>
            <input type="number" value="30" class="input-field w-32" />
          </div>
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1">Max Appointments per Slot</label>
            <input type="number" value="1" class="input-field w-32" />
          </div>
        </div>
      </div>
      <div class="card">
        <h2 class="text-lg font-semibold text-slate-800 mb-4">Holidays</h2>
        <p class="text-slate-600 text-sm mb-4">Add dates when the clinic will be closed</p>
        <div class="flex gap-2">
          <input type="date" class="input-field flex-1" />
          <button class="btn-secondary">Add</button>
        </div>
      </div>
      <div class="card">
        <h2 class="text-lg font-semibold text-slate-800 mb-4">Email Templates</h2>
        <select class="input-field">
          <option>Appointment Confirmation</option>
          <option>Appointment Reminder</option>
          <option>Vaccination Reminder</option>
        </select>
        <textarea class="input-field mt-4" rows="4" placeholder="Email template content..."></textarea>
        <button class="btn-primary mt-4">Save Template</button>
      </div>
    </div>
  </div>
</template>

<script setup>
const weekdays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
</script>
