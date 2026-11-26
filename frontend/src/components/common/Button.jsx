export default function Button({
  children,
  variant = 'primary',
  className = '',
  type = 'button',
  icon: Icon,
  loading = false,
  ...props
}) {
  const base = variant === 'primary' ? 'btn-primary' : variant === 'secondary' ? 'btn-secondary' : '';
  return (
    <button type={type} className={`${base} ${className}`} disabled={loading || props.disabled} {...props}>
      {loading ? (
        <span className="h-4 w-4 rounded-full border-2 border-white/60 border-t-white animate-spin" />
      ) : (
        Icon && <Icon className="h-4 w-4" />
      )}
      {children}
    </button>
  );
}
