import { Link } from 'react-router-dom';
import { FiFileText, FiCalendar, FiArrowRight } from 'react-icons/fi';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import { dummyPrescriptions } from '../../utils/mockData';

export default function MyPrescriptions() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">My Prescriptions</h1>
        <p className="text-slate-500 mt-1">View and download prescriptions issued by your doctors.</p>
      </div>

      <div className="space-y-4">
        {dummyPrescriptions.map((rx) => (
          <Card key={rx.id} hover>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-xl bg-brand-blue-50 text-brand-blue-600 flex items-center justify-center shrink-0">
                  <FiFileText className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-semibold text-slate-800">{rx.diagnosis}</p>
                  <p className="text-sm text-slate-500">{rx.doctorName} • {rx.specialty}</p>
                  <p className="text-xs text-slate-400 mt-1 flex items-center gap-1"><FiCalendar /> {rx.date}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Badge color="green">{rx.medicines.length} Medicines</Badge>
                <Link to={`/patient/prescriptions/${rx.id}`} className="btn-secondary">
                  View <FiArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
