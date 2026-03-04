<template>
  <div class="min-h-screen">
    <!-- Navbar -->
    <nav class="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200">
      <div class="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <router-link to="/" class="text-xl font-display font-bold text-primary-600">PawCare Vet</router-link>
        <div class="hidden md:flex items-center gap-8">
          <a href="#services" class="text-slate-600 hover:text-primary-600 transition-colors">Services</a>
          <a href="#about" class="text-slate-600 hover:text-primary-600 transition-colors">About</a>
          <a href="#vets" class="text-slate-600 hover:text-primary-600 transition-colors">Our Vets</a>
          <a href="#testimonials" class="text-slate-600 hover:text-primary-600 transition-colors">Testimonials</a>
          <a href="#contact" class="text-slate-600 hover:text-primary-600 transition-colors">Contact</a>
        </div>
        <div class="flex items-center gap-4">
          <router-link to="/login" class="text-slate-600 hover:text-primary-600 font-medium">Login</router-link>
          <router-link to="/login" class="btn-primary">Book Appointment</router-link>
        </div>
      </div>
    </nav>

    <!-- Hero Section -->
    <section class="pt-32 pb-20 px-6 bg-gradient-to-br from-primary-50 via-white to-accent-50">
      <div class="max-w-7xl mx-auto text-center">
        <h1 class="text-5xl md:text-6xl font-display font-bold text-slate-800 mb-6">
          <span class="text-primary-600">PawCare</span> Vet Clinic
        </h1>
        <p class="text-xl text-slate-600 max-w-2xl mx-auto mb-10">
          Your trusted partner in pet healthcare. Expert care, compassionate service, and a commitment to keeping your furry family members healthy and happy.
        </p>
        <router-link to="/login" class="btn-primary inline-flex items-center gap-2">
          Book Appointment
          <span>→</span>
        </router-link>
      </div>
    </section>

    <!-- Services Section -->
    <section id="services" class="py-20 px-6 bg-white">
      <div class="max-w-7xl mx-auto">
        <h2 class="text-3xl font-display font-bold text-slate-800 text-center mb-4">Our Services</h2>
        <p class="text-slate-600 text-center max-w-2xl mx-auto mb-12">Comprehensive care for your beloved pets</p>
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div v-for="s in services" :key="s.id" class="card group hover:border-primary-200">
            <span class="text-4xl mb-4 block">{{ s.icon }}</span>
            <h3 class="text-xl font-semibold text-slate-800 mb-2">{{ s.name }}</h3>
            <p class="text-slate-600">{{ s.description }}</p>
            <p class="mt-4 text-primary-600 font-semibold">From ${{ s.price }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- About Section -->
    <section id="about" class="py-20 px-6 bg-slate-50">
      <div class="max-w-7xl mx-auto flex flex-col md:flex-row gap-12 items-center">
        <div class="flex-1">
          <h2 class="text-3xl font-display font-bold text-slate-800 mb-6">About Our Clinic</h2>
          <p class="text-slate-600 mb-4">PawCare Vet Clinic has been serving the community for over 15 years. We believe every pet deserves the best care.</p>
          <p class="text-slate-600">Our state-of-the-art facility is equipped with the latest technology, and our team of certified veterinarians is dedicated to providing compassionate, comprehensive care.</p>
        </div>
        <div class="flex-1 bg-primary-100 rounded-2xl h-64 flex items-center justify-center text-primary-600 text-6xl">🏥</div>
      </div>
    </section>

    <!-- Meet the Vets -->
    <section id="vets" class="py-20 px-6 bg-white">
      <div class="max-w-7xl mx-auto">
        <h2 class="text-3xl font-display font-bold text-slate-800 text-center mb-4">Meet Our Vets</h2>
        <p class="text-slate-600 text-center mb-12">Experienced professionals dedicated to pet health</p>
        <div class="grid md:grid-cols-3 gap-8">
          <div v-for="v in vets" :key="v.id" class="card text-center">
            <div class="w-24 h-24 rounded-full bg-primary-100 mx-auto flex items-center justify-center text-4xl mb-4">👩‍⚕️</div>
            <h3 class="text-lg font-semibold text-slate-800">{{ v.name }}</h3>
            <p class="text-primary-600 text-sm">{{ v.specialty }}</p>
            <p class="text-slate-500 text-sm mt-2">★ {{ v.rating }} Rating</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials -->
    <section id="testimonials" class="py-20 px-6 bg-slate-50">
      <div class="max-w-7xl mx-auto">
        <h2 class="text-3xl font-display font-bold text-slate-800 text-center mb-4">What Pet Owners Say</h2>
        <p class="text-slate-600 text-center mb-12">Real experiences from our happy clients</p>
        <div class="grid md:grid-cols-3 gap-6">
          <div v-for="t in testimonials" :key="t.id" class="card">
            <p class="text-slate-700 italic mb-4">"{{ t.text }}"</p>
            <p class="font-semibold text-slate-800">{{ t.author }}</p>
            <p class="text-sm text-slate-500">{{ t.pet }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Hours & Location -->
    <section id="contact" class="py-20 px-6 bg-white">
      <div class="max-w-7xl mx-auto grid md:grid-cols-2 gap-12">
        <div>
          <h2 class="text-3xl font-display font-bold text-slate-800 mb-6">Hours & Location</h2>
          <div class="space-y-2 text-slate-600">
            <p><strong>Monday - Friday:</strong> 8:00 AM - 7:00 PM</p>
            <p><strong>Saturday:</strong> 9:00 AM - 4:00 PM</p>
            <p><strong>Sunday:</strong> Emergency only</p>
          </div>
          <p class="mt-4 text-slate-600">123 Pet Care Ave, City, ST 12345</p>
          <div class="mt-6 h-48 bg-slate-200 rounded-xl flex items-center justify-center text-slate-500">📍 Map placeholder</div>
        </div>
        <div>
          <h2 class="text-2xl font-display font-bold text-slate-800 mb-4">Contact Us</h2>
          <form class="space-y-4">
            <input type="text" placeholder="Your Name" class="input-field" />
            <input type="email" placeholder="Email" class="input-field" />
            <textarea placeholder="Message" rows="4" class="input-field"></textarea>
            <button type="submit" class="btn-primary w-full">Send Message</button>
          </form>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="bg-slate-800 text-slate-300 py-12 px-6">
      <div class="max-w-7xl mx-auto text-center">
        <p class="font-display font-bold text-white text-xl mb-2">PawCare Vet Clinic</p>
        <p class="text-sm mb-4">Professional Pet Healthcare Since 2010</p>
        <p class="text-sm">© 2025 PawCare. All rights reserved.</p>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { services, vets, testimonials } from '../stores/mockData'
</script>
