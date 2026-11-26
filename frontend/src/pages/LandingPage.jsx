import { Link } from 'react-router-dom';
import {
  FiActivity, FiVideo, FiFileText, FiCalendar, FiCpu, FiShield,
  FiArrowRight, FiCheckCircle, FiUserPlus, FiMessageSquare, FiCamera,
  FiUsers, FiStar,
} from 'react-icons/fi';
import Logo from '../components/common/Logo';
import Card from '../components/common/Card';
import Button from '../components/common/Button';

const steps = [
  { icon: FiUserPlus, title: 'Register / Login', desc: 'Create your patient account in seconds.' },
  { icon: FiMessageSquare, title: 'Describe Symptoms', desc: 'Chat with our AI Health Assistant about how you feel.' },
  { icon: FiCamera, title: 'Upload Image (Optional)', desc: 'Add a photo of a rash, wound, or report for better analysis.' },
  { icon: FiCpu, title: 'AI Preliminary Guidance', desc: 'Get instant AI-powered insights and next-step recommendations.' },
  { icon: FiCalendar, title: 'Book a Specialist', desc: 'Schedule an online appointment with a verified doctor.' },
  { icon: FiVideo, title: 'Video Consultation', desc: 'Meet your doctor face-to-face from anywhere.' },
  { icon: FiFileText, title: 'Digital Prescription', desc: 'Receive and download your prescription as a PDF.' },
];

const features = [
  { icon: FiCpu, title: 'AI Health Assistant', desc: 'Symptom analysis powered by AI to give preliminary guidance in seconds, 24/7.', color: 'blue' },
  { icon: FiVideo, title: 'Video Consultations', desc: 'Secure, real-time video calls connecting rural patients directly to specialists.', color: 'green' },
  { icon: FiFileText, title: 'Digital Prescriptions', desc: 'Doctors issue prescriptions instantly, stored securely and downloadable as PDF.', color: 'blue' },
  { icon: FiCalendar, title: 'Easy Appointment Booking', desc: 'Book, reschedule, and track specialist appointments in a few taps.', color: 'green' },
  { icon: FiShield, title: 'Secure & Private', desc: 'End-to-end data protection for every patient record and consultation.', color: 'blue' },
  { icon: FiUsers, title: 'Farm-to-Pharma Network', desc: 'Bridging agricultural communities with modern pharmaceutical & medical care.', color: 'green' },
];

const stats = [
  { value: '10K+', label: 'Patients Served' },
  { value: '250+', label: 'Verified Doctors' },
  { value: '98%', label: 'Satisfaction Rate' },
  { value: '24/7', label: 'AI Availability' },
];

export default function LandingPage() {
  return (
    <div className="overflow-hidden">
      {/* HERO */}
      <section className="relative bg-gradient-to-br from-brand-blue-50 via-white to-brand-green-50">
        <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-brand-blue-200/40 blur-3xl animate-pulse-slow" />
        <div className="absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-brand-green-200/40 blur-3xl animate-pulse-slow" />

        <div className="container-app relative py-20 lg:py-28 grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-up">
            <span className="badge bg-white border border-brand-blue-100 text-brand-blue-700 shadow-sm mb-6">
              <FiActivity className="h-3.5 w-3.5" /> AI-Powered Healthcare for Everyone
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight text-slate-900">
              Healthcare that travels from the
              <span className="text-gradient-brand"> Farm to the Pharmacy</span>
            </h1>
            <p className="mt-6 text-lg text-slate-600 max-w-xl">
              Farm2Pharma & TeleHealth AI connects rural and underserved patients to AI-driven
              symptom analysis and real specialist doctors — all in one seamless platform.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/register"><Button icon={FiArrowRight}>Get Started as Patient</Button></Link>
              <Link to="/doctor/login"><Button variant="secondary">Doctor Login</Button></Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-6">
              {['AI Symptom Checker', 'Video Consultation', 'Digital Prescriptions'].map((t) => (
                <div key={t} className="flex items-center gap-2 text-sm text-slate-600">
                  <FiCheckCircle className="text-brand-green-600" /> {t}
                </div>
              ))}
            </div>
          </div>

          <div className="relative animate-fade-up hidden lg:flex justify-center" style={{ animationDelay: '0.15s' }}>
            <div className="relative animate-float">
              <div className="absolute inset-0 gradient-brand rounded-[3rem] blur-2xl opacity-20 scale-105" />
              <div className="relative bg-white rounded-[2.5rem] shadow-2xl p-8 w-96 border border-slate-100">
                <div className="flex items-center gap-3 mb-6">
                  <Logo size="md" showText={false} />
                  <div>
                    <p className="font-semibold text-slate-800">AI Health Assistant</p>
                    <p className="text-xs text-brand-green-600 flex items-center gap-1">
                      <span className="h-2 w-2 rounded-full bg-brand-green-500 animate-pulse" /> Online
                    </p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="bg-slate-100 rounded-2xl rounded-tl-sm px-4 py-3 text-sm text-slate-600 max-w-[85%]">
                    I have a mild fever and body ache since yesterday.
                  </div>
                  <div className="gradient-brand rounded-2xl rounded-tr-sm px-4 py-3 text-sm text-white max-w-[85%] ml-auto">
                    Based on your symptoms, this could be a viral infection. I recommend rest,
                    fluids, and monitoring your temperature. Would you like to consult a doctor?
                  </div>
                  <div className="flex gap-2 pt-2">
                    <span className="badge bg-brand-blue-50 text-brand-blue-700">Low Risk</span>
                    <span className="badge bg-amber-50 text-amber-700">Monitor Symptoms</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="container-app -mt-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s) => (
            <Card key={s.label} className="text-center py-6">
              <p className="text-3xl font-extrabold text-gradient-brand">{s.value}</p>
              <p className="text-sm text-slate-500 mt-1">{s.label}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="container-app py-24">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="badge bg-brand-green-50 text-brand-green-700 mb-4">Workflow</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">How It Works</h2>
          <p className="mt-4 text-slate-600">From your first symptom to a completed consultation — here's your journey.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s, i) => (
            <Card key={s.title} hover className="relative">
              <div className="absolute -top-3 -left-3 h-8 w-8 rounded-full gradient-brand text-white text-sm font-bold flex items-center justify-center shadow-md">
                {i + 1}
              </div>
              <div className="h-12 w-12 rounded-xl bg-brand-blue-50 text-brand-blue-600 flex items-center justify-center mb-4">
                <s.icon className="h-6 w-6" />
              </div>
              <h3 className="font-semibold text-slate-800">{s.title}</h3>
              <p className="text-sm text-slate-500 mt-2">{s.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="bg-white py-24 border-y border-slate-100">
        <div className="container-app">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="badge bg-brand-blue-50 text-brand-blue-700 mb-4">Features</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">Everything You Need for Better Health</h2>
            <p className="mt-4 text-slate-600">A complete, modern healthcare platform bridging technology and human care.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <Card key={f.title} hover>
                <div className={`h-12 w-12 rounded-xl flex items-center justify-center mb-4 ${f.color === 'blue' ? 'bg-brand-blue-50 text-brand-blue-600' : 'bg-brand-green-50 text-brand-green-600'}`}>
                  <f.icon className="h-6 w-6" />
                </div>
                <h3 className="font-semibold text-slate-800 text-lg">{f.title}</h3>
                <p className="text-sm text-slate-500 mt-2">{f.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT / CTA */}
      <section id="about" className="container-app py-24 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="badge bg-brand-green-50 text-brand-green-700 mb-4">Our Mission</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">Rooted in Community, Powered by AI</h2>
          <p className="mt-4 text-slate-600 leading-relaxed">
            Farm2Pharma & TeleHealth AI was built to close the healthcare gap for rural and
            agricultural communities. By combining artificial intelligence with real specialist
            care, we make quality healthcare accessible — no matter where you live.
          </p>
          <div className="mt-6 flex items-center gap-2 text-amber-500">
            {[...Array(5)].map((_, i) => <FiStar key={i} className="fill-current" />)}
            <span className="text-slate-500 text-sm ml-2">Rated 4.9/5 by our patients</span>
          </div>
          <div className="mt-8">
            <Link to="/register"><Button icon={FiArrowRight}>Start Your Health Journey</Button></Link>
          </div>
        </div>
        <Card className="p-10 gradient-brand text-white">
          <h3 className="text-2xl font-bold">Are you a doctor?</h3>
          <p className="mt-3 text-white/90">
            Join our network of specialists to provide teleconsultations, review AI-assisted
            symptom reports, and expand your reach to patients who need you most.
          </p>
          <Link to="/doctor/login" className="mt-6 inline-block">
            <button className="rounded-xl px-5 py-3 font-semibold bg-white text-brand-blue-700 shadow-md hover:-translate-y-0.5 transition-transform">
              Join as a Doctor
            </button>
          </Link>
        </Card>
      </section>
    </div>
  );
}
