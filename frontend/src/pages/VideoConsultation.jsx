import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  FiMic, FiMicOff, FiVideo, FiVideoOff, FiPhoneOff, FiMessageSquare,
  FiFileText, FiUser, FiClock,
} from 'react-icons/fi';
import Card from '../components/common/Card';
import Badge from '../components/common/Badge';
import { useAuth } from '../context/AuthContext';
import { dummyDoctorAppointments } from '../utils/mockData';

export default function VideoConsultation() {
  const { id } = useParams();
  const { role } = useAuth();
  const navigate = useNavigate();
  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(true);
  const [seconds, setSeconds] = useState(0);
  const [ended, setEnded] = useState(false);

  const appointment = dummyDoctorAppointments.find((a) => a.id === id) || dummyDoctorAppointments[0];

  useEffect(() => {
    if (ended) return;
    const t = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [ended]);

  const format = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  const handleEnd = () => {
    setEnded(true);
    setTimeout(() => {
      if (role === 'doctor') navigate(`/doctor/prescription/${appointment.id}`);
      else navigate('/patient/dashboard');
    }, 1200);
  };

  if (ended) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center animate-fade-in">
        <Card className="text-center py-12 px-10">
          <div className="h-14 w-14 mx-auto rounded-full bg-brand-green-50 text-brand-green-600 flex items-center justify-center mb-4">
            <FiPhoneOff className="h-6 w-6" />
          </div>
          <h2 className="text-xl font-bold text-slate-900">Call Ended</h2>
          <p className="text-slate-500 mt-2">Duration: {format(seconds)}</p>
          <p className="text-sm text-slate-400 mt-1">Redirecting...</p>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col animate-fade-in">
      <div className="flex items-center justify-between px-6 py-4 text-white">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-full bg-white/10 flex items-center justify-center"><FiUser /></div>
          <div>
            <p className="font-medium">{role === 'doctor' ? appointment.patientName : 'Dr. Ananya Sharma'}</p>
            <p className="text-xs text-white/50 flex items-center gap-1"><FiClock className="h-3 w-3" /> {format(seconds)}</p>
          </div>
        </div>
        <Badge color="green">Live Consultation</Badge>
      </div>

      <div className="flex-1 grid lg:grid-cols-3 gap-4 px-6 pb-6">
        <div className="lg:col-span-2 relative rounded-2xl overflow-hidden bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center min-h-[50vh]">
          <div className="text-center text-white/60">
            <div className="h-24 w-24 mx-auto rounded-full gradient-brand flex items-center justify-center text-3xl font-bold text-white mb-4">
              {(role === 'doctor' ? appointment.patientName : 'Dr. Ananya Sharma').split(' ').map((n) => n[0]).join('')}
            </div>
            <p className="font-medium">{camOn ? 'Video feed active (simulated)' : 'Camera is off'}</p>
          </div>

          <div className="absolute bottom-4 right-4 w-36 h-24 sm:w-44 sm:h-28 rounded-xl bg-slate-700 border-2 border-white/20 flex items-center justify-center text-white/70 text-sm">
            You {camOn ? '' : '(camera off)'}
          </div>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-3 bg-black/40 backdrop-blur rounded-2xl px-4 py-3">
            <button onClick={() => setMicOn(!micOn)} className={`h-11 w-11 rounded-full flex items-center justify-center transition-colors ${micOn ? 'bg-white/10 text-white' : 'bg-red-500 text-white'}`}>
              {micOn ? <FiMic /> : <FiMicOff />}
            </button>
            <button onClick={() => setCamOn(!camOn)} className={`h-11 w-11 rounded-full flex items-center justify-center transition-colors ${camOn ? 'bg-white/10 text-white' : 'bg-red-500 text-white'}`}>
              {camOn ? <FiVideo /> : <FiVideoOff />}
            </button>
            <button onClick={handleEnd} className="h-11 w-11 rounded-full bg-red-600 text-white flex items-center justify-center hover:bg-red-700 transition-colors">
              <FiPhoneOff />
            </button>
          </div>
        </div>

        <div className="space-y-4">
          <Card className="bg-white/5 border-white/10 text-white">
            <h3 className="font-semibold flex items-center gap-2"><FiFileText /> Patient Summary</h3>
            <div className="mt-3 space-y-2 text-sm text-white/70">
              <p><span className="text-white/40">Name:</span> {appointment.patientName}</p>
              <p><span className="text-white/40">Age / Gender:</span> {appointment.age}, {appointment.gender}</p>
              <p><span className="text-white/40">Symptoms:</span> {appointment.symptoms}</p>
              <p><span className="text-white/40">AI Risk Level:</span> {appointment.aiRisk}</p>
            </div>
          </Card>
          <Card className="bg-white/5 border-white/10 text-white">
            <h3 className="font-semibold flex items-center gap-2"><FiMessageSquare /> Chat</h3>
            <div className="mt-3 h-40 rounded-lg bg-black/20 flex items-center justify-center text-white/40 text-sm">
              In-call chat coming soon
            </div>
          </Card>
          {role === 'doctor' && (
            <button onClick={() => navigate(`/doctor/prescription/${appointment.id}`)} className="btn-primary w-full">
              <FiFileText className="h-4 w-4" /> Write Prescription
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
