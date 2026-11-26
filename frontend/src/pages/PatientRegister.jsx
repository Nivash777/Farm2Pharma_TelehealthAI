import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiUser, FiMail, FiLock, FiPhone, FiArrowRight } from 'react-icons/fi';
import AuthLayout from '../components/layout/AuthLayout';
import Button from '../components/common/Button';
import { useAuth } from '../context/AuthContext';

export default function PatientRegister() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', age: '', gender: 'Male' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register('/patients/register', form, 'patient');
      navigate('/patient/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Create your patient account"
      subtitle="Join thousands accessing AI-powered healthcare."
      footer={<>Already have an account? <Link to="/login" className="text-brand-blue-600 font-semibold">Login here</Link></>}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && <p className="text-sm text-red-600 bg-red-50 rounded-lg px-4 py-2">{error}</p>}
        <div>
          <label className="text-sm font-medium text-slate-700">Full Name</label>
          <div className="relative mt-1.5">
            <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input required placeholder="John Doe" className="input-field pl-11" value={form.name} onChange={update('name')} />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-slate-700">Age</label>
            <input required type="number" min="0" placeholder="28" className="input-field mt-1.5" value={form.age} onChange={update('age')} />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700">Gender</label>
            <select className="input-field mt-1.5" value={form.gender} onChange={update('gender')}>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
          </div>
        </div>
        <div>
          <label className="text-sm font-medium text-slate-700">Email Address</label>
          <div className="relative mt-1.5">
            <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input type="email" required placeholder="you@example.com" className="input-field pl-11" value={form.email} onChange={update('email')} />
          </div>
        </div>
        <div>
          <label className="text-sm font-medium text-slate-700">Phone Number</label>
          <div className="relative mt-1.5">
            <FiPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input required placeholder="+91 98765 43210" className="input-field pl-11" value={form.phone} onChange={update('phone')} />
          </div>
        </div>
        <div>
          <label className="text-sm font-medium text-slate-700">Password</label>
          <div className="relative mt-1.5">
            <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input type="password" required minLength={6} placeholder="Minimum 6 characters" className="input-field pl-11" value={form.password} onChange={update('password')} />
          </div>
        </div>
        <Button type="submit" className="w-full" icon={FiArrowRight} loading={loading}>Create Account</Button>
      </form>
    </AuthLayout>
  );
}
