import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { FiHome, FiMessageSquare, FiCamera, FiCalendar, FiFileText } from 'react-icons/fi';
import { AuthProvider } from './context/AuthContext';

import PublicLayout from './components/layout/PublicLayout';
import DashboardLayout from './components/layout/DashboardLayout';
import ProtectedRoute from './components/layout/ProtectedRoute';

import LandingPage from './pages/LandingPage';
import PatientLogin from './pages/PatientLogin';
import PatientRegister from './pages/PatientRegister';
import DoctorLogin from './pages/DoctorLogin';
import NotFound from './pages/NotFound';
import VideoConsultation from './pages/VideoConsultation';

import PatientDashboard from './pages/patient/PatientDashboard';
import AIAssistant from './pages/patient/AIAssistant';
import ImageUpload from './pages/patient/ImageUpload';
import AppointmentBooking from './pages/patient/AppointmentBooking';
import MyPrescriptions from './pages/patient/MyPrescriptions';
import PrescriptionView from './pages/patient/PrescriptionView';

import DoctorDashboard from './pages/doctor/DoctorDashboard';
import WritePrescription from './pages/doctor/WritePrescription';

const patientLinks = [
  { to: '/patient/dashboard', label: 'Dashboard', icon: FiHome, end: true },
  { to: '/patient/ai-assistant', label: 'AI Health Assistant', icon: FiMessageSquare },
  { to: '/patient/image-upload', label: 'Upload Image', icon: FiCamera },
  { to: '/patient/appointments', label: 'Appointments', icon: FiCalendar },
  { to: '/patient/prescriptions', label: 'My Prescriptions', icon: FiFileText },
];

const doctorLinks = [
  { to: '/doctor/dashboard', label: 'Dashboard', icon: FiHome, end: true },
];

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<LandingPage />} />
          </Route>
          <Route path="/login" element={<PatientLogin />} />
          <Route path="/register" element={<PatientRegister />} />
          <Route path="/doctor/login" element={<DoctorLogin />} />

          {/* Patient */}
          <Route element={<ProtectedRoute allowedRole="patient" />}>
            <Route element={<DashboardLayout links={patientLinks} roleLabel="Patient" />}>
              <Route path="/patient/dashboard" element={<PatientDashboard />} />
              <Route path="/patient/ai-assistant" element={<AIAssistant />} />
              <Route path="/patient/image-upload" element={<ImageUpload />} />
              <Route path="/patient/appointments" element={<AppointmentBooking />} />
              <Route path="/patient/prescriptions" element={<MyPrescriptions />} />
              <Route path="/patient/prescriptions/:id" element={<PrescriptionView />} />
            </Route>
            <Route path="/consultation/:id" element={<VideoConsultation />} />
          </Route>

          {/* Doctor */}
          <Route element={<ProtectedRoute allowedRole="doctor" />}>
            <Route element={<DashboardLayout links={doctorLinks} roleLabel="Doctor" />}>
              <Route path="/doctor/dashboard" element={<DoctorDashboard />} />
              <Route path="/doctor/prescription/:id" element={<WritePrescription />} />
            </Route>
            <Route path="/doctor/consultation/:id" element={<VideoConsultation />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
