<template>
  <div>
    <div class="flex items-center justify-between mb-8">
      <h1 class="text-2xl font-display font-bold text-slate-800">Appointments</h1>
      <button @click="showBookModal = true" class="btn-primary">Book Appointment</button>
    </div>
    <div class="card mb-6">
      <h2 class="text-lg font-semibold text-slate-800 mb-4">Calendar</h2>
      <div class="grid grid-cols-7 gap-2 mb-4">
        <div v-for="d in weekDays" :key="d" class="text-center text-sm text-slate-500 font-medium">{{ d }}</div>
        <div v-for="d in calendarDays" :key="d.date" 
          @click="selectedDate = d.date"
          class="aspect-square flex items-center justify-center rounded-lg text-sm cursor-pointer transition-colors"
          :class="[
            d.isCurrentMonth ? 'text-slate-800' : 'text-slate-300',
            d.date === selectedDate ? 'bg-primary-500 text-white' : 'hover:bg-slate-100'
          ]">
          {{ d.day }}
        </div>
      </div>
    </div>
    <div class="card">
      <h2 class="text-lg font-semibold text-slate-800 mb-4">Appointment History</h2>
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead>
            <tr class="text-left text-slate-500 text-sm border-b border-slate-200">
              <th class="pb-3 font-medium">Pet</th>
              <th class="pb-3 font-medium">Service</th>
              <th class="pb-3 font-medium">Date & Time</th>
              <th class="pb-3 font-medium">Vet</th>
              <th class="pb-3 font-medium">Status</th>
              <th class="pb-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="apt in filteredAppointments" :key="apt.id" class="border-b border-slate-100 hover:bg-slate-50/50">
              <td class="py-4">{{ getPetName(apt.petId) }}</td>
              <td class="py-4">{{ getServiceName(apt.serviceId) }}</td>
              <td class="py-4">{{ apt.date }} {{ apt.time }}</td>
              <td class="py-4">{{ getVetName(apt.vetId) }}</td>
              <td><span :class="statusClass(apt.status)">{{ apt.status }}</span></td>
              <td class="py-4">
                <button v-if="apt.status === 'pending'" class="text-red-600 hover:underline text-sm">Cancel</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
    <!-- Book Modal -->
    <Teleport to="body">
      <div v-if="showBookModal" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" @click.self="showBookModal = false">
        <div class="bg-white rounded-2xl shadow-soft-lg w-full max-w-lg p-6 max-h-[90vh] overflow-y-auto">
          <h2 class="text-xl font-semibold text-slate-800 mb-6">Book Appointment</h2>
          <form @submit.prevent="bookAppointment" class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-1">Pet</label>
              <select v-model="booking.petId" class="input-field" required>
                <option v-for="p in pets" :key="p.id" :value="p.id">{{ p.name }}</option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-1">Service</label>
              <select v-model="booking.serviceId" class="input-field" required>
                <option v-for="s in services" :key="s.id" :value="s.id">{{ s.name }} - ${{ s.price }}</option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-1">Vet</label>
              <select v-model="booking.vetId" class="input-field" required>
                <option v-for="v in vets" :key="v.id" :value="v.id">{{ v.name }}</option>
              </select>
            </div>
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-slate-700 mb-1">Date</label>
                <input v-model="booking.date" type="date" class="input-field" required />
              </div>
              <div>
                <label class="block text-sm font-medium text-slate-700 mb-1">Time</label>
                <select v-model="booking.time" class="input-field" required>
                  <option>09:00</option>
                  <option>10:00</option>
                  <option>11:00</option>
                  <option>14:00</option>
                  <option>15:00</option>
                  <option>16:00</option>
                </select>
              </div>
            </div>
            <div class="flex gap-3 pt-4">
              <button type="button" @click="showBookModal = false" class="btn-secondary flex-1">Cancel</button>
              <button type="submit" class="btn-primary flex-1">Book</button>
            </div>
          </form>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import dayjs from 'dayjs'
import { pets, appointments, services, vets } from '../../stores/mockData'

const showBookModal = ref(false)
const selectedDate = ref(dayjs().format('YYYY-MM-DD'))
const booking = reactive({ petId: pets[0]?.id || null, serviceId: services[0]?.id || null, vetId: vets[0]?.id || null, date: dayjs().format('YYYY-MM-DD'), time: '10:00' })

const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const calendarDays = computed(() => {
  const start = dayjs(selectedDate.value).startOf('month').startOf('week')
  const end = dayjs(selectedDate.value).endOf('month').endOf('week')
  const days = []
  let d = start
  while (d.isBefore(end) || d.isSame(end, 'day')) {
    days.push({
      date: d.format('YYYY-MM-DD'),
      day: d.date(),
      isCurrentMonth: d.month() === dayjs(selectedDate.value).month(),
    })
    d = d.add(1, 'day')
  }
  return days
})

const filteredAppointments = computed(() => 
  appointments.filter(a => a.date === selectedDate.value || !selectedDate.value)
)

function getPetName(id) { return pets.find(p => p.id === id)?.name || '-' }
function getServiceName(id) { return services.find(s => s.id === id)?.name || '-' }
function getVetName(id) { return vets.find(v => v.id === id)?.name || '-' }
function statusClass(s) {
  const c = { approved: 'bg-green-100 text-green-700', pending: 'bg-amber-100 text-amber-700', completed: 'bg-slate-100 text-slate-600', cancelled: 'bg-red-100 text-red-700' }
  return 'px-3 py-1 rounded-full text-xs font-medium ' + (c[s] || 'bg-slate-100')
}

function bookAppointment() {
  appointments.push({ ...booking, id: Date.now(), status: 'pending' })
  showBookModal.value = false
}
</script>
