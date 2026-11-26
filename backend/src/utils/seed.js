import 'dotenv/config';
import bcrypt from 'bcryptjs';
import connectDB from '../config/db.js';
import Patient from '../models/Patient.js';
import Doctor from '../models/Doctor.js';
import mongoose from 'mongoose';

const specialties = [
  { name: 'Dr. Ananya Sharma', specialty: 'General Physician', experience: 9, fee: 300, rating: 4.8, slots: ['10:00 AM', '11:30 AM', '3:00 PM', '5:30 PM'] },
  { name: 'Dr. Rajesh Kumar', specialty: 'Cardiologist', experience: 14, fee: 600, rating: 4.9, slots: ['9:00 AM', '1:00 PM', '4:00 PM'] },
  { name: 'Dr. Priya Menon', specialty: 'Dermatologist', experience: 7, fee: 400, rating: 4.7, slots: ['10:30 AM', '2:00 PM', '6:00 PM'] },
  { name: 'Dr. Vikram Nair', specialty: 'Pediatrician', experience: 11, fee: 350, rating: 4.9, slots: ['9:30 AM', '12:00 PM', '5:00 PM'] },
];

const run = async () => {
  await connectDB();
  const hashed = await bcrypt.hash('password123', 10);

  const existingPatient = await Patient.findOne({ email: 'patient@demo.com' });
  if (!existingPatient) {
    await Patient.create({
      name: 'John Doe', email: 'patient@demo.com', phone: '+91 90000 00001',
      password: hashed, age: 32, gender: 'Male',
    });
    console.log('✅ Demo patient created: patient@demo.com / password123');
  } else {
    console.log('ℹ️  Demo patient already exists.');
  }

  for (const [i, doc] of specialties.entries()) {
    const email = i === 0 ? 'doctor@demo.com' : `doctor${i + 1}@demo.com`;
    const existing = await Doctor.findOne({ email });
    if (!existing) {
      await Doctor.create({
        name: doc.name, email, phone: `+91 90000 0000${i + 2}`,
        password: hashed, specialty: doc.specialty, experience: doc.experience,
        fee: doc.fee, rating: doc.rating, availableSlots: doc.slots,
      });
      console.log(`✅ Demo doctor created: ${email} / password123`);
    }
  }

  console.log('🌱 Seeding complete.');
  await mongoose.connection.close();
  process.exit(0);
};

run().catch((err) => {
  console.error('Seed error:', err);
  process.exit(1);
});
