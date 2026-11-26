import { useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiDownload, FiArrowLeft, FiCheckCircle } from 'react-icons/fi';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Logo from '../../components/common/Logo';
import { dummyPrescriptions } from '../../utils/mockData';

export default function PrescriptionView() {
  const { id } = useParams();
  const rx = dummyPrescriptions.find((p) => p.id === id) || dummyPrescriptions[0];
  const printRef = useRef(null);

  const downloadPDF = async () => {
    const el = printRef.current;
    const canvas = await html2canvas(el, { scale: 2, backgroundColor: '#ffffff' });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pageWidth = pdf.internal.pageSize.getWidth();
    const imgHeight = (canvas.height * pageWidth) / canvas.width;
    pdf.addImage(imgData, 'PNG', 0, 0, pageWidth, imgHeight);
    pdf.save(`Prescription-${rx.id}.pdf`);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <Link to="/patient/prescriptions" className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-brand-blue-600">
          <FiArrowLeft /> Back to Prescriptions
        </Link>
        <Button icon={FiDownload} onClick={downloadPDF}>Download PDF</Button>
      </div>

      <Card className="p-0 overflow-hidden">
        <div ref={printRef} className="bg-white p-8 sm:p-10">
          <div className="flex items-center justify-between border-b border-slate-100 pb-6">
            <Logo size="md" textClass="text-base" />
            <div className="text-right">
              <p className="text-sm font-semibold text-slate-700">Prescription ID</p>
              <p className="text-xs text-slate-400">{rx.id.toUpperCase()}</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 py-6 border-b border-slate-100">
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-400 font-semibold">Patient</p>
              <p className="font-semibold text-slate-800 mt-1">{rx.patientName}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-400 font-semibold">Consulting Doctor</p>
              <p className="font-semibold text-slate-800 mt-1">{rx.doctorName}</p>
              <p className="text-sm text-slate-500">{rx.specialty}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-400 font-semibold">Date Issued</p>
              <p className="font-semibold text-slate-800 mt-1">{rx.date}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-400 font-semibold">Follow-up Date</p>
              <p className="font-semibold text-slate-800 mt-1">{rx.followUp}</p>
            </div>
          </div>

          <div className="py-6 border-b border-slate-100">
            <p className="text-xs uppercase tracking-wide text-slate-400 font-semibold mb-2">Diagnosis</p>
            <p className="text-slate-700">{rx.diagnosis}</p>
          </div>

          <div className="py-6 border-b border-slate-100">
            <p className="text-xs uppercase tracking-wide text-slate-400 font-semibold mb-3">Medicines Prescribed</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-slate-400 border-b border-slate-100">
                    <th className="pb-2 font-medium">Medicine</th>
                    <th className="pb-2 font-medium">Dosage</th>
                    <th className="pb-2 font-medium">Frequency</th>
                    <th className="pb-2 font-medium">Duration</th>
                  </tr>
                </thead>
                <tbody>
                  {rx.medicines.map((m, i) => (
                    <tr key={i} className="border-b border-slate-50 last:border-0">
                      <td className="py-2.5 font-medium text-slate-800">{m.name}</td>
                      <td className="py-2.5 text-slate-600">{m.dosage}</td>
                      <td className="py-2.5 text-slate-600">{m.frequency}</td>
                      <td className="py-2.5 text-slate-600">{m.duration}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="py-6">
            <p className="text-xs uppercase tracking-wide text-slate-400 font-semibold mb-2">Doctor's Advice</p>
            <p className="text-slate-700 leading-relaxed">{rx.advice}</p>
          </div>

          <div className="flex items-center gap-2 text-brand-green-600 text-sm font-medium pt-4 border-t border-slate-100">
            <FiCheckCircle /> Digitally verified prescription — Farm2Pharma & TeleHealth AI
          </div>
        </div>
      </Card>
    </div>
  );
}
