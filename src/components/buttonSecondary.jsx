export default function SecondaryButton({
  children,
  className = "",
  ...props
}) {
  return (
    <button
      className={`button-press inline-flex items-center justify-center gap-2 rounded-xl border border-ink/15 bg-white/60 px-4 py-3 text-sm font-extrabold text-ink transition hover:border-library/40 hover:bg-moss/45 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
