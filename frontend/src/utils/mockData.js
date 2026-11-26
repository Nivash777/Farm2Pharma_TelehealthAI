export const specialties = [
  'General Physician', 'Dermatologist', 'Cardiologist', 'Pediatrician',
  'Orthopedic', 'Gynecologist', 'ENT Specialist', 'Psychiatrist',
];

export const doctors = [
  { id: 'doc1', name: 'Dr. Ananya Sharma', specialty: 'General Physician', experience: 9, rating: 4.8, fee: 300, avatarColor: 'bg-brand-blue-500', available: ['10:00 AM', '11:30 AM', '3:00 PM', '5:30 PM'] },
  { id: 'doc2', name: 'Dr. Rajesh Kumar', specialty: 'Cardiologist', experience: 14, rating: 4.9, fee: 600, avatarColor: 'bg-brand-green-600', available: ['9:00 AM', '1:00 PM', '4:00 PM'] },
  { id: 'doc3', name: 'Dr. Priya Menon', specialty: 'Dermatologist', experience: 7, rating: 4.7, fee: 400, avatarColor: 'bg-brand-blue-600', available: ['10:30 AM', '2:00 PM', '6:00 PM'] },
  { id: 'doc4', name: 'Dr. Vikram Nair', specialty: 'Pediatrician', experience: 11, rating: 4.9, fee: 350, avatarColor: 'bg-brand-green-500', available: ['9:30 AM', '12:00 PM', '5:00 PM'] },
  { id: 'doc5', name: 'Dr. Fatima Sheikh', specialty: 'Gynecologist', experience: 12, rating: 4.8, fee: 500, avatarColor: 'bg-brand-blue-500', available: ['11:00 AM', '3:30 PM'] },
  { id: 'doc6', name: 'Dr. Arjun Reddy', specialty: 'Orthopedic', experience: 8, rating: 4.6, fee: 450, avatarColor: 'bg-brand-green-600', available: ['10:00 AM', '4:30 PM'] },
];

export const aiResponses = [
  {
    keywords: ['fever', 'temperature', 'chills'],
    reply: "Based on your symptoms, this could indicate a viral infection or common flu. I recommend monitoring your temperature, staying hydrated, and resting. If fever persists beyond 3 days or exceeds 102°F (39°C), please consult a doctor.",
    risk: 'Moderate',
    recommend: 'General Physician',
  },
  {
    keywords: ['headache', 'migraine'],
    reply: "Headaches can stem from stress, dehydration, or eye strain. Try resting in a dark room, drinking water, and avoiding screens. If the headache is severe, sudden, or recurring frequently, a specialist consultation is recommended.",
    risk: 'Low',
    recommend: 'General Physician',
  },
  {
    keywords: ['rash', 'skin', 'itch', 'itching'],
    reply: "Skin irritation or rashes can result from allergies, infections, or environmental exposure — common among farming communities. Avoid scratching and keep the area clean. Uploading a photo will help our AI and doctors assess it more accurately.",
    risk: 'Low',
    recommend: 'Dermatologist',
  },
  {
    keywords: ['chest pain', 'breath', 'breathing', 'heart'],
    reply: "Chest discomfort or breathing difficulty can be serious. While it may be minor, it's important to rule out cardiac or respiratory issues. I strongly recommend booking an urgent consultation with a Cardiologist.",
    risk: 'High',
    recommend: 'Cardiologist',
  },
  {
    keywords: ['stomach', 'nausea', 'vomit', 'diarrhea'],
    reply: "Digestive symptoms are often linked to food, water quality, or mild infections — common in agricultural regions. Stay hydrated with oral rehydration solutions. If symptoms persist over 48 hours, please consult a physician.",
    risk: 'Moderate',
    recommend: 'General Physician',
  },
  {
    keywords: ['child', 'baby', 'kid'],
    reply: "For pediatric symptoms, careful monitoring is important. Keep track of temperature, appetite, and activity levels. I'd recommend a consultation with a Pediatrician for a proper evaluation.",
    risk: 'Moderate',
    recommend: 'Pediatrician',
  },
];

export const defaultAiReply = {
  reply: "Thank you for sharing that. Based on the information provided, I recommend monitoring your symptoms closely. For a more accurate assessment, consider booking a consultation with one of our specialists.",
  risk: 'Low',
  recommend: 'General Physician',
};

export function getAiResponse(message) {
  const lower = message.toLowerCase();
  const match = aiResponses.find((r) => r.keywords.some((k) => lower.includes(k)));
  return match || defaultAiReply;
}

export const dummyAppointments = [
  { id: 'apt1', doctorName: 'Dr. Ananya Sharma', specialty: 'General Physician', date: '2026-08-06', time: '10:00 AM', status: 'Upcoming', mode: 'Video Call' },
  { id: 'apt2', doctorName: 'Dr. Priya Menon', specialty: 'Dermatologist', date: '2026-07-28', time: '2:00 PM', status: 'Completed', mode: 'Video Call' },
];

export const dummyPrescriptions = [
  {
    id: 'rx1001',
    patientName: 'John Doe',
    doctorName: 'Dr. Priya Menon',
    specialty: 'Dermatologist',
    date: '2026-07-28',
    diagnosis: 'Contact Dermatitis (mild allergic skin reaction)',
    medicines: [
      { name: 'Cetirizine 10mg', dosage: '1 tablet', frequency: 'Once daily at night', duration: '5 days' },
      { name: 'Calamine Lotion', dosage: 'Apply thin layer', frequency: 'Twice daily', duration: '7 days' },
    ],
    advice: 'Avoid known allergens, keep skin moisturized, wear breathable cotton clothing. Return if symptoms worsen.',
    followUp: '2026-08-05',
  },
  {
    id: 'rx1002',
    patientName: 'John Doe',
    doctorName: 'Dr. Ananya Sharma',
    specialty: 'General Physician',
    date: '2026-07-10',
    diagnosis: 'Viral Fever',
    medicines: [
      { name: 'Paracetamol 650mg', dosage: '1 tablet', frequency: 'Every 6 hours as needed', duration: '3 days' },
      { name: 'ORS Sachets', dosage: '1 sachet in 1L water', frequency: 'Throughout the day', duration: '3 days' },
    ],
    advice: 'Complete bed rest, adequate hydration, light diet. Consult again if fever persists beyond 3 days.',
    followUp: '2026-07-14',
  },
];

export const dummyDoctorAppointments = [
  { id: 'apt1', patientName: 'John Doe', age: 32, gender: 'Male', date: '2026-08-04', time: '11:30 AM', status: 'Pending', symptoms: 'Mild fever, body ache, fatigue since 2 days.', aiRisk: 'Moderate' },
  { id: 'apt2', patientName: 'Meera Patel', age: 27, gender: 'Female', date: '2026-08-04', time: '3:00 PM', status: 'Pending', symptoms: 'Skin rash on forearm with itching, started after farm work.', aiRisk: 'Low' },
  { id: 'apt3', patientName: 'Suresh Iyer', age: 45, gender: 'Male', date: '2026-08-05', time: '10:00 AM', status: 'Confirmed', symptoms: 'Occasional chest tightness during physical work.', aiRisk: 'High' },
  { id: 'apt4', patientName: 'Lakshmi Rao', age: 60, gender: 'Female', date: '2026-08-01', time: '9:30 AM', status: 'Completed', symptoms: 'Joint pain in knees, difficulty walking long distances.', aiRisk: 'Moderate' },
];
