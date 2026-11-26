import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FiPlus, FiTrash2, FiSave, FiUser, FiCpu } from 'react-icons/fi';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import { dummyDoctorAppointments } from '../../utils/mockData';

const emptyMed = { name: '', dosage: '', frequency: '', duration: '' };
const riskColor = { Low: 'green', Moderate: 'amber', High: 'red' };

export default function WritePrescription() {
  const { id } = useParams();
  const navigate = useNavigate();
  const appointment = dummyDoctorAppointments.find((a) => a.id === id) || dummyDoctorAppointments[0];

  const [diagnosis, setDiagnosis] = useState('');
  const [medicines, setMedicines] = useState([{ ...emptyMed }]);
  const [advice, setAdvice] = useState('');
  const [followUp, setFollowUp] = useState('');
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  const updateMed = (i, key, val) => {
    setMedicines((meds) => meds.map((m, idx) => (idx === i ? { ...m, [key]: val } : m)));
  };
  const addMed = () => setMedicines((m) => [...m, { ...emptyMed }]);
  const removeMed = (i) => setMedicines((m) => m.filter((_, idx) => idx !== i));

  const handleSave = (e) => {
    e.preventDefault();
    setSaving(true);
    // In production: POST to /api/prescriptions to save in MongoDB
    setTimeout(() => {
      setSaving(false);
      setSaved(true);
    }, 1000);
  };

  if (saved) {
    return (
      <div className="max-w-lg mx-auto animate-fade-in">
        <Card className="text-center py-12">
          <div className="h-16 w-16 mx-auto rounded-full bg-brand-green-50 text-brand-green-600 flex items-center justify-center mb-4">
            <FiSave className="h-8 w-8" />
          </div>
          <h2 className="text-xl font-bold text-slate-900">Prescription Saved</h2>
          <p className="text-slate-500 mt-2">
            The prescription has been saved to MongoDB and the patient has been notified.
          </p>
          <Button className="mt-6" onClick={() => navigate('/doctor/dashboard')}>Back to Dashboard</Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="grid lg:grid-cols-3 gap-6 animate-fade-in">
      <div className="lg:col-span-2">
        <h1 className="text-2xl font-bold text-slate-900">Write Digital Prescription</h1>
        <p className="text-slate-500 mt-1 mb-6">For {appointment.patientName} • {appointment.date}</p>

        <form onSubmit={handleSave} className="space-y-6">
          <Card>
            <label className="text-sm font-semibold text-slate-700">Diagnosis</label>
            <textarea
              required rows={2} className="input-field mt-2" placeholder="e.g. Viral fever, Contact dermatitis..."
              value={diagnosis} onChange={(e) => setDiagnosis(e.target.value)}
            />
          </Card>

          <Card>
            <div className="flex items-center justify-between mb-3">
              <label className="text-sm font-semibold text-slate-700">Medicines</label>
              <button type="button" onClick={addMed} className="text-sm font-semibold text-brand-blue-600 flex items-center gap-1">
                <FiPlus className="h-4 w-4" /> Add Medicine
              </button>
            </div>
            <div className="space-y-4">
              {medicines.map((m, i) => (
                <div key={i} className="grid sm:grid-cols-4 gap-3 items-start border-b border-slate-50 pb-4 last:border-0">
                  <input required placeholder="Medicine name" className="input-field" value={m.name} onChange={(e) => updateMed(i, 'name', e.target.value)} />
                  <input required placeholder="Dosage" className="input-field" value={m.dosage} onChange={(e) => updateMed(i, 'dosage', e.target.value)} />
                  <input required placeholder="Frequency" className="input-field" value={m.frequency} onChange={(e) => updateMed(i, 'frequency', e.target.value)} />
                  <div className="flex gap-2">
                    <input required placeholder="Duration" className="input-field" value={m.duration} onChange={(e) => updateMed(i, 'duration', e.target.value)} />
                    {medicines.length > 1 && (
                      <button type="button" onClick={() => removeMed(i)} className="shrink-0 h-12 w-12 rounded-xl border border-slate-200 flex items-center justify-center text-red-500 hover:bg-red-50">
                        <FiTrash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <label className="text-sm font-semibold text-slate-700">Advice / Notes</label>
            <textarea rows={3} className="input-field mt-2" placeholder="Lifestyle advice, precautions..." value={advice} onChange={(e) => setAdvice(e.target.value)} />
          </Card>

          <Card>
            <label className="text-sm font-semibold text-slate-700">Follow-up Date</label>
            <input type="date" className="input-field mt-2" value={followUp} onChange={(e) => setFollowUp(e.target.value)} />
          </Card>

          <Button type="submit" icon={FiSave} loading={saving} className="w-full">
            {saving ? 'Saving Prescription...' : 'Save & Notify Patient'}
          </Button>
        </form>
      </div>

      <div className="space-y-6">
        <Card>
          <h3 className="font-semibold text-slate-800 flex items-center gap-2 mb-4"><FiUser /> Patient Details</h3>
          <div className="space-y-2 text-sm">
            <p><span className="text-slate-400">Name:</span> <span className="font-medium text-slate-700">{appointment.patientName}</span></p>
            <p><span className="text-slate-400">Age / Gender:</span> <span className="font-medium text-slate-700">{appointment.age}, {appointment.gender}</span></p>
            <p><span className="text-slate-400">Date:</span> <span className="font-medium text-slate-700">{appointment.date} • {appointment.time}</span></p>
          </div>
        </Card>
        <Card>
          <h3 className="font-semibold text-slate-800 flex items-center gap-2 mb-3"><FiCpu /> AI Assessment</h3>
          <p className="text-sm text-slate-600">{appointment.symptoms}</p>
          <div className="mt-3">
            <Badge color={riskColor[appointment.aiRisk]}>AI Risk: {appointment.aiRisk}</Badge>
          </div>
        </Card>
      </div>
    </div>
  );
}
