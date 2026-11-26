import mongoose from 'mongoose';

const medicineSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    dosage: { type: String, required: true },
    frequency: { type: String, required: true },
    duration: { type: String, required: true },
  },
  { _id: false }
);

const prescriptionSchema = new mongoose.Schema(
  {
    appointment: { type: mongoose.Schema.Types.ObjectId, ref: 'Appointment' },
    patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
    doctor: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor', required: true },
    diagnosis: { type: String, required: true },
    medicines: [medicineSchema],
    advice: { type: String, default: '' },
    followUpDate: { type: String, default: '' },
    status: { type: String, enum: ['Active', 'Completed'], default: 'Active' },
  },
  { timestamps: true }
);

export default mongoose.model('Prescription', prescriptionSchema);
