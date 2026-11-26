import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiMail, FiLock, FiArrowRight } from 'react-icons/fi';
import AuthLayout from '../components/layout/AuthLayout';
import Button from '../components/common/Button';
import { useAuth } from '../context/AuthContext';

export default function DoctorLogin() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login('/doctors/login', form, 'doctor');
      navigate('/doctor/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid email or password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Doctor Login"
      subtitle="Access your consultations and patient records."
      side={{ title: 'Care for patients, anywhere.', desc: 'Review AI-assisted symptom reports, run video consultations, and issue digital prescriptions in one place.' }}
      footer={<>Not a doctor? <Link to="/login" className="text-brand-blue-600 font-semibold">Go to Patient Login</Link></>}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && <p className="text-sm text-red-600 bg-red-50 rounded-lg px-4 py-2">{error}</p>}
        <div>
          <label className="text-sm font-medium text-slate-700">Email Address</label>
          <div className="relative mt-1.5">
            <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="email" required placeholder="doctor@example.com"
              className="input-field pl-11"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>
        </div>
        <div>
          <label className="text-sm font-medium text-slate-700">Password</label>
          <div className="relative mt-1.5">
            <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="password" required placeholder="••••••••"
              className="input-field pl-11"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
          </div>
        </div>
        <p className="text-xs text-slate-400">Demo: doctor@demo.com / password123</p>
        <Button type="submit" className="w-full" icon={FiArrowRight} loading={loading}>Login</Button>
      </form>
    </AuthLayout>
  );
}
