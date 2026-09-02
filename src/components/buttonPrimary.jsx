export default function PrimaryButton({
  children,
  className = "",
  icon: Icon = ArrowRight,
  ...props
}) {
  return (
    <button
      className={`button-press inline-flex items-center justify-center gap-2 rounded-xl bg-library px-4 py-3 text-sm font-extrabold text-white shadow-sm transition hover:bg-library-dark disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
      {...props}
    >
      {children}
      {Icon && <Icon size={16} strokeWidth={2.3} />}
    </button>
  );
}
