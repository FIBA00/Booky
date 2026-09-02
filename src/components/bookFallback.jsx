/* Booky — Modern Library Atelier primitives: warm paper, clear hierarchy, restrained rounded geometry. */
import { BookOpen } from "lucide-react";

export default function BookFallback({ title, author, className = "" }) {
  return (
    <div
      className={`flex flex-col justify-between bg-linear-to from-[#184e42] via-[#2c7261] to-[#d8b578] p-4 text-white ${className}`}
    >
      <BookOpen size={20} />
      <div>
        <p className="display text-xl leading-none">{title}</p>
        <p className="mt-2 text-[9px] font-bold uppercase tracking-[.12em] text-white/70">
          {author}
        </p>
      </div>
    </div>
  );
}
