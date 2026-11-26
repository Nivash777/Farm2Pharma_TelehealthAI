import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiUploadCloud, FiImage, FiX, FiCpu, FiCalendar } from 'react-icons/fi';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';

export default function ImageUpload() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  const handleFile = (f) => {
    if (!f) return;
    setFile(f);
    setPreview(URL.createObjectURL(f));
    setResult(null);
  };

  const analyze = () => {
    setAnalyzing(true);
    setTimeout(() => {
      setResult({
        finding: 'Mild skin inflammation detected with signs consistent with contact dermatitis or minor allergic reaction.',
        confidence: 87,
        recommend: 'Dermatologist',
        risk: 'Low',
      });
      setAnalyzing(false);
    }, 2000);
  };

  const reset = () => { setFile(null); setPreview(null); setResult(null); };

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Upload Medical Image</h1>
        <p className="text-slate-500 mt-1">Optional — helps our AI and doctors better understand visible symptoms like rashes, wounds, or swelling.</p>
      </div>

      <Card>
        {!preview ? (
          <div
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => { e.preventDefault(); setDragOver(false); handleFile(e.dataTransfer.files[0]); }}
            onClick={() => inputRef.current.click()}
            className={`rounded-2xl border-2 border-dashed p-12 text-center cursor-pointer transition-colors ${
              dragOver ? 'border-brand-blue-400 bg-brand-blue-50' : 'border-slate-200 hover:border-brand-blue-300'
            }`}
          >
            <input ref={inputRef} type="file" accept="image/*" hidden onChange={(e) => handleFile(e.target.files[0])} />
            <div className="h-16 w-16 mx-auto rounded-2xl bg-brand-blue-50 text-brand-blue-600 flex items-center justify-center mb-4">
              <FiUploadCloud className="h-8 w-8" />
            </div>
            <p className="font-semibold text-slate-700">Drag & drop your image here</p>
            <p className="text-sm text-slate-400 mt-1">or click to browse — JPG, PNG up to 10MB</p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="relative rounded-2xl overflow-hidden border border-slate-100">
              <img src={preview} alt="Uploaded preview" className="w-full max-h-96 object-contain bg-slate-50" />
              <button onClick={reset} className="absolute top-3 right-3 h-9 w-9 rounded-full bg-white/90 shadow flex items-center justify-center text-slate-600 hover:text-red-500">
                <FiX />
              </button>
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <FiImage /> {file?.name}
            </div>

            {!result && (
              <Button icon={FiCpu} loading={analyzing} onClick={analyze} className="w-full">
                {analyzing ? 'Analyzing Image...' : 'Analyze with AI'}
              </Button>
            )}

            {result && (
              <div className="rounded-xl bg-brand-blue-50 border border-brand-blue-100 p-5 space-y-3 animate-fade-in">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-slate-800">AI Image Analysis</h3>
                  <Badge color="blue">{result.confidence}% Confidence</Badge>
                </div>
                <p className="text-sm text-slate-600">{result.finding}</p>
                <div className="flex flex-wrap gap-2">
                  <Badge color="green">{result.risk} Risk</Badge>
                  <Badge color="blue">Suggested: {result.recommend}</Badge>
                </div>
                <p className="text-xs text-slate-400">This is an AI-generated preliminary observation, not a clinical diagnosis.</p>
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <Button variant="secondary" className="w-full" onClick={() => navigate('/patient/ai-assistant')}>
                    Back to AI Chat
                  </Button>
                  <Button icon={FiCalendar} className="w-full" onClick={() => navigate('/patient/appointments')}>
                    Book {result.recommend}
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}
      </Card>
    </div>
  );
}
