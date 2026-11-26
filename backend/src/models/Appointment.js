import mongoose from 'mongoose';

const appointmentSchema = new mongoose.Schema(
  {
    patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
    doctor: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor', required: true },
    date: { type: String, required: true },
    time: { type: String, required: true },
    mode: { type: String, enum: ['Video Call', 'In-Person'], default: 'Video Call' },
    status: { type: String, enum: ['Pending', 'Confirmed', 'Completed', 'Cancelled'], default: 'Pending' },
    symptoms: { type: String, default: '' },
    aiAssessment: {
      reply: { type: String, default: '' },
      risk: { type: String, enum: ['Low', 'Moderate', 'High'], default: 'Low' },
      recommendedSpecialty: { type: String, default: '' },
    },
    imageUrl: { type: String, default: '' },
  },
  { timestamps: true }
);

export default mongoose.model('Appointment', appointmentSchema);
