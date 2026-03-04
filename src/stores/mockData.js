// Mock data for the application - replace with API calls in production
export const services = [
  { id: 1, name: 'Vaccination', description: 'Regular vaccinations and booster shots', price: 45, duration: 30, icon: '💉' },
  { id: 2, name: 'Surgery', description: 'General and specialized surgery', price: 200, duration: 60, icon: '🏥' },
  { id: 3, name: 'Grooming', description: 'Professional pet grooming services', price: 35, duration: 45, icon: '✂️' },
  { id: 4, name: 'Dental Care', description: 'Teeth cleaning and dental procedures', price: 85, duration: 45, icon: '🦷' },
  { id: 5, name: 'Checkup', description: 'General health examination', price: 55, duration: 30, icon: '🩺' },
  { id: 6, name: 'Emergency', description: '24/7 emergency care', price: 150, duration: 60, icon: '🚨' },
]

export const vets = [
  { id: 1, name: 'Dr. Sarah Smith', specialty: 'General Practice', image: null, rating: 4.9 },
  { id: 2, name: 'Dr. Michael Johnson', specialty: 'Surgery', image: null, rating: 4.8 },
  { id: 3, name: 'Dr. Emily Davis', specialty: 'Dermatology', image: null, rating: 4.95 },
]

export const testimonials = [
  { id: 1, text: 'Amazing care for my dog Max! The staff is incredibly professional.', author: 'Jane Wilson', pet: 'Dog owner' },
  { id: 2, text: 'Best vet clinic in town. My cat Luna always gets the best treatment.', author: 'Robert Brown', pet: 'Cat owner' },
  { id: 3, text: 'Emergency service saved my pet\'s life. Forever grateful!', author: 'Maria Garcia', pet: 'Pet owner' },
]

export const pets = [
  { id: 1, name: 'Max', breed: 'Golden Retriever', age: 4, weight: 28, photo: null, medicalNotes: 'No allergies' },
  { id: 2, name: 'Luna', breed: 'Persian Cat', age: 2, weight: 4.5, photo: null, medicalNotes: 'Sensitive stomach' },
]

export const appointments = [
  { id: 1, petId: 1, serviceId: 1, vetId: 1, date: '2025-03-04', time: '10:00', status: 'approved' },
  { id: 2, petId: 2, serviceId: 2, vetId: 2, date: '2025-03-04', time: '14:30', status: 'pending' },
  { id: 3, petId: 1, serviceId: 1, vetId: 1, date: '2025-03-05', time: '11:00', status: 'approved' },
]

export const medicalRecords = [
  { id: 1, petId: 1, type: 'vaccination', title: 'Rabies Vaccine', date: '2025-01-15', details: 'Annual booster' },
  { id: 2, petId: 1, type: 'diagnosis', title: 'Checkup', date: '2025-02-01', details: 'Healthy, no issues' },
  { id: 3, petId: 2, type: 'prescription', title: 'Digestive Support', date: '2025-02-20', details: 'Prescribed probiotics' },
]

export const invoices = [
  { id: 1, date: '2025-02-15', amount: 45, status: 'paid', description: 'Vaccination - Max' },
  { id: 2, date: '2025-03-01', amount: 55, status: 'pending', description: 'Checkup - Luna' },
]
