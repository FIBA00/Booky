import { ChevronLeft } from "lucide-react";

export default function BackLink({ to = -1, label = "Back" }) {
  const navigate = useNavigate();
  return (
    <button
      onClick={() => (typeof to === "number" ? navigate(to) : navigate(to))}
      className="mb-5 inline-flex items-center gap-1.5 text-xs font-extrabold text-ink/60 transition hover:text-library"
    >
      <ChevronLeft size={15} />
      {label}
    </button>
  );
}
