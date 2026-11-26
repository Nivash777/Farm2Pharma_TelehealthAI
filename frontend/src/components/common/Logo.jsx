import logo from '../../assets/logo.png';

export default function Logo({ size = 'md', showText = true, textClass = '' }) {
  const sizes = {
    sm: 'h-8 w-8',
    md: 'h-10 w-10',
    lg: 'h-14 w-14',
    xl: 'h-20 w-20',
  };

  return (
    <div className="flex items-center gap-2.5 select-none">
      <img
        src={logo}
        alt="Farm2Pharma & TeleHealth AI logo"
        className={`${sizes[size]} rounded-full object-cover shadow-sm`}
      />
      {showText && (
        <span className={`font-bold leading-tight ${textClass || 'text-lg'}`}>
          <span className="text-brand-green-700">Farm2Pharma</span>
          <span className="text-slate-400 mx-1">&</span>
          <span className="text-brand-blue-700">TeleHealth AI</span>
        </span>
      )}
    </div>
  );
}
