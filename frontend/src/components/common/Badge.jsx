const styles = {
  green: 'bg-brand-green-100 text-brand-green-700',
  blue: 'bg-brand-blue-100 text-brand-blue-700',
  amber: 'bg-amber-100 text-amber-700',
  red: 'bg-red-100 text-red-700',
  slate: 'bg-slate-100 text-slate-600',
};

export default function Badge({ children, color = 'slate', icon: Icon }) {
  return (
    <span className={`badge ${styles[color]}`}>
      {Icon && <Icon className="h-3.5 w-3.5" />}
      {children}
    </span>
  );
}
