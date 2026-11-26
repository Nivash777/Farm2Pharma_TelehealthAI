import mongoose from 'mongoose';

const doctorSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    phone: { type: String, required: true },
    password: { type: String, required: true, minlength: 6 },
    specialty: { type: String, required: true },
    experience: { type: Number, default: 0 },
    fee: { type: Number, default: 300 },
    rating: { type: Number, default: 4.5 },
    bio: { type: String, default: '' },
    availableSlots: [{ type: String }],
    isVerified: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model('Doctor', doctorSchema);
