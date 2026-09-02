export default function Field({
  label,
  icon: Icon,
  error,
  type = "text",
  register,
  name,
  children,
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-extrabold text-ink/70">
        {label}
      </span>
      <div className="flex items-center gap-2 rounded-xl border border-ink/14 bg-white/70 px-3 transition focus-within:border-library">
        <Icon size={17} className="text-ink/40" />
        <input
          type={type}
          {...register(name)}
          className="min-w-0 flex-1 bg-transparent py-3 text-sm outline-none"
        />
        {children}
      </div>
      {error && (
        <span className="mt-1.5 block text-xs font-semibold text-sienna">
          {error.message}
        </span>
      )}
    </label>
  );
}
