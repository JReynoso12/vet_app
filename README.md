# PawCare Vet Clinic - Veterinary Web Application

A modern, comprehensive veterinary clinic management system built with **Vue 3**, **Vite**, **Tailwind CSS**, **Vue Router**, and **Pinia**.

## Features

### 1️⃣ Public Website (Landing Page)
- Hero section with clinic branding and Book Appointment CTA
- Services section (Vaccination, Surgery, Grooming, Dental, Checkup, Emergency)
- About the clinic
- Meet the Vets
- Testimonials
- Clinic hours & location (map placeholder)
- Contact form
- Login / Register buttons

### 2️⃣ Pet Owner Portal
- **My Pets**: Add/edit pet profiles, breed, age, weight, medical notes, pet cards
- **Appointments**: Book appointments, calendar view, time slots, status badges (Pending/Approved/Completed/Cancelled)
- **Medical Records**: Vaccination history, prescriptions, diagnoses, timeline view, PDF download
- **Billing**: Invoice table, payment status, download receipts
- **Notifications**: Alert cards, upcoming reminders

### 3️⃣ Vet / Staff Dashboard
- **Schedule**: Daily appointments, approve/reject bookings, quick actions
- **Patients**: Pet profiles, add diagnosis, prescriptions, lab results
- **Prescriptions**: Digital prescriptions, drug selector, print PDF
- **Overview**: Stats (appointments, patients, revenue), charts

### 4️⃣ Admin Panel
- **User Management**: Manage pet owners, vets, assign roles
- **Service Management**: Add/edit services, pricing, duration
- **Financial Reports**: Revenue charts, service performance
- **Clinic Settings**: Working hours, slot limits, holidays, email templates

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Demo Login

Use the Login page and select a role to access different portals:

| Role | Redirects To |
|------|--------------|
| Pet Owner | `/portal/dashboard` |
| Vet | `/vet/schedule` |
| Admin | `/admin/users` |

Credentials: Any email/password (demo mode - no validation)

## Tech Stack

- **Vue 3** - Composition API, `<script setup>`
- **Vite** - Build tool
- **Tailwind CSS** - Utility-first styling
- **Vue Router** - Client-side routing with role-based guards
- **Pinia** - State management (auth)
- **Chart.js** - Revenue & analytics charts
- **Day.js** - Date handling

## Project Structure

```
src/
├── layouts/          # PortalLayout, VetLayout, AdminLayout
├── views/            # Home, Login, portal/*, vet/*, admin/*
├── stores/           # auth, mockData
├── router/           # Route definitions with auth guards
└── main.js
```

## Next Steps (Backend Integration)

Replace mock data in `src/stores/mockData.js` with API calls for:

- JWT Authentication
- CRUD operations (pets, appointments, records)
- File upload (pet photos, lab results)
- Email notifications
- Payment gateway integration
