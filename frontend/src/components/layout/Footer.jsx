import { FiHeart, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';
import Logo from '../common/Logo';

export default function Footer() {
  return (
    <footer className="bg-brand-blue-950 text-slate-200 mt-24">
      <div className="container-app py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <Logo size="sm" textClass="text-base text-white" />
          <p className="mt-4 text-sm text-slate-400 leading-relaxed">
            Bringing AI-powered preliminary diagnosis and specialist teleconsultation to rural and
            underserved communities — from the farm to the pharmacy.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-white mb-4">Platform</h4>
          <ul className="space-y-2 text-sm text-slate-400">
            <li>AI Health Assistant</li>
            <li>Video Consultation</li>
            <li>Digital Prescriptions</li>
            <li>Appointment Booking</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-white mb-4">Company</h4>
          <ul className="space-y-2 text-sm text-slate-400">
            <li>About Us</li>
            <li>Our Doctors</li>
            <li>Privacy Policy</li>
            <li>Terms of Service</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-white mb-4">Contact</h4>
          <ul className="space-y-3 text-sm text-slate-400">
            <li className="flex items-center gap-2"><FiMail /> support@farm2pharma.ai</li>
            <li className="flex items-center gap-2"><FiPhone /> +91 98765 43210</li>
            <li className="flex items-center gap-2"><FiMapPin /> Tiruchengode, Tamil Nadu, India</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-slate-400 flex items-center justify-center gap-1">
        Built with <FiHeart className="text-red-400" /> for the Hackathon &copy; {new Date().getFullYear()} Farm2Pharma & TeleHealth AI
      </div>
    </footer>
  );
}
