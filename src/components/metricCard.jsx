export default function MetricCard({ label, value, delta, tone = "paper" }) {
  const toneStyle =
    tone === "ink"
      ? "bg-ink text-white border-ink"
      : tone === "green"
        ? "bg-library text-white border-library"
        : "bg-white/70 text-ink border-ink/10";
  return (
    <section className={`card-lift rounded-2xl border p-5 ${toneStyle}`}>
      <p
        className={`text-[10px] font-extrabold uppercase tracking-[.16em] ${tone === "paper" ? "text-ink/50" : "text-white/55"}`}
      >
        {label}
      </p>
      <div className="mt-4 flex items-end justify-between gap-4">
        <p className="display text-4xl leading-none">{value}</p>
        {delta && (
          <span
            className={`rounded-full px-2 py-1 text-[10px] font-extrabold ${tone === "paper" ? "bg-moss text-library-dark" : "bg-white/12 text-white"}`}
          >
            {delta}
          </span>
        )}
      </div>
    </section>
  );
}
