import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiUsers, FiCalendar, FiCheckCircle, FiClock, FiVideo, FiFileText, FiAlertTriangle } from 'react-icons/fi';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import { useAuth } from '../../context/AuthContext';
import { dummyDoctorAppointments } from '../../utils/mockData';

const riskColor = { Low: 'green', Moderate: 'amber', High: 'red' };
const statusColor = { Pending: 'amber', Confirmed: 'blue', Completed: 'green' };

export default function DoctorDashboard() {
  const { user } = useAuth();
  const [filter, setFilter] = useState('All');

  const stats = [
    { label: 'Total Patients Today', value: 4, icon: FiUsers, color: 'blue' },
    { label: 'Pending Requests', value: dummyDoctorAppointments.filter((a) => a.status === 'Pending').length, icon: FiClock, color: 'amber' },
    { label: 'Confirmed', value: dummyDoctorAppointments.filter((a) => a.status === 'Confirmed').length, icon: FiCheckCircle, color: 'blue' },
    { label: 'Completed', value: dummyDoctorAppointments.filter((a) => a.status === 'Completed').length, icon: FiCheckCircle, color: 'green' },
  ];

  const filtered = filter === 'All' ? dummyDoctorAppointments : dummyDoctorAppointments.filter((a) => a.status === filter);

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="rounded-2xl gradient-brand p-8 text-white relative overflow-hidden">
        <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
        <h1 className="text-2xl sm:text-3xl font-bold relative z-10">Welcome, {user?.name || 'Doctor'} 🩺</h1>
        <p className="mt-2 text-white/85 relative z-10 max-w-xl">
          Here's your patient queue and today's consultations at a glance.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((s) => (
          <Card key={s.label}>
            <div className={`h-11 w-11 rounded-xl flex items-center justify-center mb-3 ${s.color === 'blue' ? 'bg-brand-blue-50 text-brand-blue-600' : s.color === 'amber' ? 'bg-amber-50 text-amber-600' : 'bg-brand-green-50 text-brand-green-600'}`}>
              <s.icon className="h-5 w-5" />
            </div>
            <p className="text-2xl font-bold text-slate-800">{s.value}</p>
            <p className="text-sm text-slate-500">{s.label}</p>
          </Card>
        ))}
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-slate-800">Appointment Requests</h2>
          <div className="flex gap-2">
            {['All', 'Pending', 'Confirmed', 'Completed'].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`text-xs rounded-full px-3 py-1.5 font-medium transition-colors ${
                  filter === f ? 'gradient-brand text-white' : 'bg-white border border-slate-200 text-slate-500 hover:border-brand-blue-300'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {filtered.map((apt) => (
            <Card key={apt.id} hover>
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-full gradient-brand text-white flex items-center justify-center font-bold shrink-0">
                    {apt.patientName.split(' ').map((n) => n[0]).join('')}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="font-semibold text-slate-800">{apt.patientName}</p>
                      <span className="text-xs text-slate-400">({apt.age}, {apt.gender})</span>
                    </div>
                    <p className="text-sm text-slate-500 mt-1 flex items-center gap-1"><FiCalendar className="h-3.5 w-3.5" /> {apt.date} • {apt.time}</p>
                    <p className="text-sm text-slate-600 mt-2 max-w-lg">{apt.symptoms}</p>
                    <div className="flex flex-wrap gap-2 mt-2">
                      <Badge color={riskColor[apt.aiRisk]} icon={FiAlertTriangle}>AI Risk: {apt.aiRisk}</Badge>
                      <Badge color={statusColor[apt.status]}>{apt.status}</Badge>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 shrink-0">
                  {apt.status !== 'Completed' && (
                    <Link to={`/doctor/consultation/${apt.id}`} className="btn-secondary">
                      <FiVideo className="h-4 w-4" /> Start Call
                    </Link>
                  )}
                  <Link to={`/doctor/prescription/${apt.id}`} className="btn-primary">
                    <FiFileText className="h-4 w-4" /> Prescription
                  </Link>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
