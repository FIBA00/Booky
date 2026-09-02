import { Link } from "react-router-dom";

export default function Brand({ inverse = false }) {
  return (
    <Link
      to="/"
      className={`group flex items-center gap-3 ${inverse ? "text-white" : "text-ink"}`}
      aria-label="Booky home"
    >
      <span className="relative flex h-10 w-10 shrink-0 items-center justify-center">
        <img
          onError={(event) => {
            event.currentTarget.style.display = "none";
            event.currentTarget.nextElementSibling.style.display = "flex";
          }}
          className="h-10 w-10 rounded-xl object-contain transition-transform duration-200 group-hover:rotate-[-5deg]"
          src="/manus-storage/booky-logo-mark_cd17ee68.png"
          alt="Booky open-book mark"
        />
        <span className="hidden h-10 w-10 items-center justify-center rounded-xl bg-library text-sm font-extrabold text-white">
          B
        </span>
      </span>
      <span className="display text-[1.75rem] leading-none tracking-tight">
        Booky
      </span>
    </Link>
  );
}
