import { useMemo, useState } from 'react';
import { FiSearch, FiStar, FiClock, FiCheckCircle, FiVideo } from 'react-icons/fi';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import { doctors, specialties, dummyAppointments } from '../../utils/mockData';

export default function AppointmentBooking() {
  const [query, setQuery] = useState('');
  const [specialty, setSpecialty] = useState('All');
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [confirmed, setConfirmed] = useState(false);

  const filtered = useMemo(() => {
    return doctors.filter((d) =>
      (specialty === 'All' || d.specialty === specialty) &&
      d.name.toLowerCase().includes(query.toLowerCase())
    );
  }, [query, specialty]);

  const handleBook = () => {
    setConfirmed(true);
  };

  if (confirmed && selectedDoctor && selectedSlot) {
    return (
      <div className="max-w-lg mx-auto animate-fade-in">
        <Card className="text-center py-12">
          <div className="h-16 w-16 mx-auto rounded-full bg-brand-green-50 text-brand-green-600 flex items-center justify-center mb-4">
            <FiCheckCircle className="h-8 w-8" />
          </div>
          <h2 className="text-xl font-bold text-slate-900">Appointment Booked!</h2>
          <p className="text-slate-500 mt-2">Your video consultation request has been sent to the doctor.</p>
          <div className="mt-6 rounded-xl bg-slate-50 p-5 text-left space-y-2">
            <p className="text-sm"><span className="text-slate-400">Doctor:</span> <span className="font-medium text-slate-800">{selectedDoctor.name}</span></p>
            <p className="text-sm"><span className="text-slate-400">Specialty:</span> <span className="font-medium text-slate-800">{selectedDoctor.specialty}</span></p>
            <p className="text-sm"><span className="text-slate-400">Time Slot:</span> <span className="font-medium text-slate-800">{selectedSlot}</span></p>
            <p className="text-sm"><span className="text-slate-400">Mode:</span> <span className="font-medium text-slate-800">Video Consultation</span></p>
          </div>
          <Button className="mt-6" onClick={() => { setConfirmed(false); setSelectedDoctor(null); setSelectedSlot(null); }}>
            Book Another
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Book an Appointment</h1>
        <p className="text-slate-500 mt-1">Choose a specialist and schedule your video consultation.</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input className="input-field pl-11" placeholder="Search doctor by name..." value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <select className="input-field sm:w-64" value={specialty} onChange={(e) => setSpecialty(e.target.value)}>
          <option>All</option>
          {specialties.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {filtered.map((doc) => (
          <Card key={doc.id} hover className={selectedDoctor?.id === doc.id ? 'ring-2 ring-brand-blue-400' : ''}>
            <div className="flex items-start gap-4">
              <div className={`h-14 w-14 rounded-full ${doc.avatarColor} text-white flex items-center justify-center font-bold text-lg shrink-0`}>
                {doc.name.split(' ').map((n) => n[0]).slice(-2).join('')}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-semibold text-slate-800">{doc.name}</p>
                    <p className="text-sm text-slate-500">{doc.specialty}</p>
                  </div>
                  <Badge color="amber" icon={FiStar}>{doc.rating}</Badge>
                </div>
                <p className="text-sm text-slate-400 mt-1">{doc.experience} yrs experience • ₹{doc.fee} consultation</p>

                <div className="mt-3 flex flex-wrap gap-2">
                  {doc.available.map((slot) => (
                    <button
                      key={slot}
                      onClick={() => { setSelectedDoctor(doc); setSelectedSlot(slot); }}
                      className={`text-xs rounded-full px-3 py-1.5 border transition-colors flex items-center gap-1 ${
                        selectedDoctor?.id === doc.id && selectedSlot === slot
                          ? 'gradient-brand text-white border-transparent'
                          : 'border-slate-200 text-slate-600 hover:border-brand-blue-300'
                      }`}
                    >
                      <FiClock className="h-3 w-3" /> {slot}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {selectedDoctor && selectedSlot && (
        <div className="sticky bottom-4 z-10">
          <Card className="flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl border-brand-blue-100">
            <div className="flex items-center gap-3">
              <FiVideo className="text-brand-blue-600 h-5 w-5" />
              <p className="text-sm text-slate-600">
                Booking <span className="font-semibold text-slate-800">{selectedDoctor.name}</span> at{' '}
                <span className="font-semibold text-slate-800">{selectedSlot}</span>
              </p>
            </div>
            <Button onClick={handleBook}>Confirm Booking</Button>
          </Card>
        </div>
      )}

      <div>
        <h2 className="text-lg font-semibold text-slate-800 mb-4">Your Appointments</h2>
        <div className="space-y-3">
          {dummyAppointments.map((apt) => (
            <Card key={apt.id} className="flex items-center justify-between">
              <div>
                <p className="font-medium text-slate-800">{apt.doctorName}</p>
                <p className="text-sm text-slate-500">{apt.specialty} • {apt.date} at {apt.time}</p>
              </div>
              <Badge color={apt.status === 'Upcoming' ? 'blue' : 'green'}>{apt.status}</Badge>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
