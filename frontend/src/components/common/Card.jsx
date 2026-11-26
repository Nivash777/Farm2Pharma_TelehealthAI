export default function Card({ children, className = '', hover = false, ...props }) {
  return (
    <div
      className={`card p-6 ${hover ? 'transition-all duration-300 hover:shadow-lg hover:-translate-y-1' : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
