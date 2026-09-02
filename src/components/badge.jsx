export default function StatusBadge({ status }) {
  const styles = {
    "In stock": "bg-moss text-library-dark",
    Active: "bg-moss text-library-dark",
    Completed: "bg-moss text-library-dark",
    Processing: "bg-mist text-[#2c6370]",
    "Due soon": "bg-[#fbecdc] text-[#a45136]",
    "Due back soon": "bg-[#fbecdc] text-[#a45136]",
    Limited: "bg-[#fbecdc] text-[#a45136]",
    Overdue: "bg-[#f4dddd] text-[#ad3d3d]",
    Returned: "bg-paper-deep text-ink/65",
  };
  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[.08em] ${styles[status] || "bg-paper-deep text-ink/65"}`}
    >
      {status}
    </span>
  );
}
