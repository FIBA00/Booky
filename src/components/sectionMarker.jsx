export default function SectionMarker({ number, children }) {
  return (
    <div className="mb-4 flex items-center gap-3">
      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-library text-[10px] font-extrabold text-white">
        {number}
      </span>
      <span className="text-[10px] font-extrabold uppercase tracking-[.18em] text-ink/55">
        {children}
      </span>
      <span className="h-px flex-1 bg-ink/12" />
    </div>
  );
}
