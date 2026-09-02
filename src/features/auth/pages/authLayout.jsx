import Brand from "../../../components/brand.jsx";

export default function AuthLayout({ children, quote }) {
  return (
    <div className="grid min-h-screen bg-paper lg:grid-cols-[.9fr_1.1fr]">
      <aside className="relative hidden overflow-hidden bg-ink p-12 lg:block">
        <img
          src="/manus-storage/booky-hero-library_4fd499e5.jpg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-ink/70" />
        <div className="relative z-10 flex h-full flex-col justify-between">
          <Brand inverse />
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[.18em] text-gold">
              Your Booky desk
            </p>
            <h1 className="display mt-4 max-w-md text-6xl leading-[.92] text-white">
              {quote}
            </h1>
            <p className="mt-6 max-w-sm text-sm leading-7 text-white/65">
              Keep the books you want to find, the conversations you want to
              have, and the places you buy from in one focused workspace.
            </p>
          </div>
          <p className="text-xs text-white/45">Booky · Read in good company</p>
        </div>
      </aside>
      <main className="flex items-center justify-center px-5 py-12 sm:px-8">
        <div className="w-full max-w-md">
          <div className="mb-12 lg:hidden">
            <Brand />
          </div>
          {children}
        </div>
      </main>
    </div>
  );
}
