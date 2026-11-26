import { Link } from 'react-router-dom';
import { FiMessageSquare, FiCalendar, FiFileText, FiCamera, FiArrowRight, FiClock, FiCheckCircle } from 'react-icons/fi';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import { useAuth } from '../../context/AuthContext';
import { dummyAppointments, dummyPrescriptions } from '../../utils/mockData';

const quickActions = [
  { to: '/patient/ai-assistant', icon: FiMessageSquare, title: 'AI Health Assistant', desc: 'Describe your symptoms and get instant guidance.', color: 'blue' },
  { to: '/patient/appointments', icon: FiCalendar, title: 'Book Appointment', desc: 'Find and book a specialist consultation.', color: 'green' },
  { to: '/patient/image-upload', icon: FiCamera, title: 'Upload Medical Image', desc: 'Share a photo for AI-assisted analysis.', color: 'blue' },
  { to: '/patient/prescriptions', icon: FiFileText, title: 'My Prescriptions', desc: 'View and download past prescriptions.', color: 'green' },
];

export default function PatientDashboard() {
  const { user } = useAuth();

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="rounded-2xl gradient-brand p-8 text-white relative overflow-hidden">
        <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
        <h1 className="text-2xl sm:text-3xl font-bold relative z-10">Welcome back, {user?.name?.split(' ')[0] || 'Patient'} 👋</h1>
        <p className="mt-2 text-white/85 relative z-10 max-w-xl">
          Your health, simplified. Check your symptoms with AI, book a specialist, or review your prescriptions below.
        </p>
      </div>

      <div>
        <h2 className="text-lg font-semibold text-slate-800 mb-4">Quick Actions</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {quickActions.map((a) => (
            <Link key={a.to} to={a.to}>
              <Card hover className="h-full">
                <div className={`h-12 w-12 rounded-xl flex items-center justify-center mb-4 ${a.color === 'blue' ? 'bg-brand-blue-50 text-brand-blue-600' : 'bg-brand-green-50 text-brand-green-600'}`}>
                  <a.icon className="h-6 w-6" />
                </div>
                <h3 className="font-semibold text-slate-800">{a.title}</h3>
                <p className="text-sm text-slate-500 mt-1.5">{a.desc}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-blue-600">
                  Open <FiArrowRight className="h-3.5 w-3.5" />
                </span>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-slate-800">Upcoming Appointments</h2>
            <Link to="/patient/appointments" className="text-sm font-semibold text-brand-blue-600">View all</Link>
          </div>
          <div className="space-y-3">
            {dummyAppointments.map((apt) => (
              <div key={apt.id} className="flex items-center justify-between rounded-xl border border-slate-100 p-4">
                <div>
                  <p className="font-medium text-slate-800">{apt.doctorName}</p>
                  <p className="text-sm text-slate-500">{apt.specialty}</p>
                  <p className="text-xs text-slate-400 mt-1 flex items-center gap-1"><FiClock /> {apt.date} • {apt.time}</p>
                </div>
                <Badge color={apt.status === 'Upcoming' ? 'blue' : 'green'} icon={apt.status === 'Upcoming' ? FiClock : FiCheckCircle}>
                  {apt.status}
                </Badge>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-slate-800">Recent Prescriptions</h2>
            <Link to="/patient/prescriptions" className="text-sm font-semibold text-brand-blue-600">View all</Link>
          </div>
          <div className="space-y-3">
            {dummyPrescriptions.map((rx) => (
              <div key={rx.id} className="flex items-center justify-between rounded-xl border border-slate-100 p-4">
                <div>
                  <p className="font-medium text-slate-800">{rx.diagnosis}</p>
                  <p className="text-sm text-slate-500">{rx.doctorName} • {rx.specialty}</p>
                  <p className="text-xs text-slate-400 mt-1">{rx.date}</p>
                </div>
                <Link to={`/patient/prescriptions/${rx.id}`} className="text-sm font-semibold text-brand-blue-600">View</Link>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
