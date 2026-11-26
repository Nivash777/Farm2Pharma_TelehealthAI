import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiSend, FiCpu, FiUser, FiCamera, FiCalendar } from 'react-icons/fi';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import { getAiResponse } from '../../utils/mockData';

const riskColor = { Low: 'green', Moderate: 'amber', High: 'red' };

export default function AIAssistant() {
  const [messages, setMessages] = useState([
    { from: 'ai', text: "Hi! I'm your AI Health Assistant. Please describe your symptoms in detail — how long have you had them, and how severe are they?" },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [lastAssessment, setLastAssessment] = useState(null);
  const bottomRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  const send = (text) => {
    const msg = text ?? input;
    if (!msg.trim()) return;
    setMessages((m) => [...m, { from: 'user', text: msg }]);
    setInput('');
    setTyping(true);
    setTimeout(() => {
      const res = getAiResponse(msg);
      setLastAssessment(res);
      setMessages((m) => [...m, { from: 'ai', text: res.reply, meta: res }]);
      setTyping(false);
    }, 1200);
  };

  const quickChips = ['Fever and body ache', 'Headache since morning', 'Skin rash and itching', 'Stomach pain and nausea'];

  return (
    <div className="grid lg:grid-cols-3 gap-6 animate-fade-in">
      <Card className="lg:col-span-2 flex flex-col h-[75vh]">
        <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
          <div className="h-11 w-11 rounded-full gradient-brand flex items-center justify-center text-white">
            <FiCpu className="h-5 w-5" />
          </div>
          <div>
            <p className="font-semibold text-slate-800">AI Health Assistant</p>
            <p className="text-xs text-brand-green-600 flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-brand-green-500 animate-pulse" /> Online — Preliminary Guidance Only
            </p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto py-4 space-y-4 pr-1">
          {messages.map((m, i) => (
            <div key={i} className={`flex items-end gap-2 ${m.from === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}>
              {m.from === 'ai' && (
                <div className="h-8 w-8 shrink-0 rounded-full gradient-brand flex items-center justify-center text-white text-xs"><FiCpu /></div>
              )}
              <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm ${
                m.from === 'user' ? 'gradient-brand text-white rounded-br-sm' : 'bg-slate-100 text-slate-700 rounded-bl-sm'
              }`}>
                {m.text}
                {m.meta && (
                  <div className="flex flex-wrap gap-2 mt-3">
                    <Badge color={riskColor[m.meta.risk]}>{m.meta.risk} Risk</Badge>
                    <Badge color="blue">Suggested: {m.meta.recommend}</Badge>
                  </div>
                )}
              </div>
              {m.from === 'user' && (
                <div className="h-8 w-8 shrink-0 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 text-xs"><FiUser /></div>
              )}
            </div>
          ))}
          {typing && (
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 shrink-0 rounded-full gradient-brand flex items-center justify-center text-white text-xs"><FiCpu /></div>
              <div className="bg-slate-100 rounded-2xl rounded-bl-sm px-4 py-3 flex gap-1">
                <span className="h-2 w-2 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
                <span className="h-2 w-2 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
                <span className="h-2 w-2 bg-slate-400 rounded-full animate-bounce" />
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {messages.length < 3 && (
          <div className="flex flex-wrap gap-2 py-2">
            {quickChips.map((c) => (
              <button key={c} onClick={() => send(c)} className="text-xs rounded-full border border-slate-200 px-3 py-1.5 text-slate-600 hover:border-brand-blue-300 hover:text-brand-blue-700 transition-colors">
                {c}
              </button>
            ))}
          </div>
        )}

        <form onSubmit={(e) => { e.preventDefault(); send(); }} className="flex items-center gap-2 pt-3 border-t border-slate-100">
          <input
            className="input-field"
            placeholder="Describe your symptoms..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button type="submit" className="h-12 w-12 shrink-0 rounded-xl gradient-brand text-white flex items-center justify-center shadow-md hover:-translate-y-0.5 transition-transform">
            <FiSend />
          </button>
        </form>
      </Card>

      <div className="space-y-6">
        <Card>
          <h3 className="font-semibold text-slate-800 mb-2">Preliminary Assessment</h3>
          {lastAssessment ? (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="text-sm text-slate-500">Risk Level:</span>
                <Badge color={riskColor[lastAssessment.risk]}>{lastAssessment.risk}</Badge>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-slate-500">Suggested Specialist:</span>
                <Badge color="blue">{lastAssessment.recommend}</Badge>
              </div>
              <p className="text-xs text-slate-400 pt-2 border-t border-slate-100">
                This is AI-generated preliminary guidance and not a medical diagnosis. Please consult a licensed doctor for confirmation.
              </p>
            </div>
          ) : (
            <p className="text-sm text-slate-400">Start chatting to receive an AI-powered preliminary health assessment.</p>
          )}
        </Card>

        <Card className="space-y-3">
          <h3 className="font-semibold text-slate-800">Next Steps</h3>
          <Button variant="secondary" className="w-full" icon={FiCamera} onClick={() => navigate('/patient/image-upload')}>
            Upload Medical Image
          </Button>
          <Button className="w-full" icon={FiCalendar} onClick={() => navigate('/patient/appointments')}>
            Book Specialist Appointment
          </Button>
        </Card>
      </div>
    </div>
  );
}
