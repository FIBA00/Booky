import { NavLink } from "react-router-dom";

// ! internal imports
import Brand from "./brand.jsx";


export default function SideNav({ close }) {
  const { user } = useAuth();
  return (
    <aside className="flex h-full flex-col bg-ink px-4 py-5 text-white">
      <Brand inverse />
      <div className="mt-9 flex-1 overflow-y-auto thin-scrollbar">
        <p className="px-3 text-[9px] font-extrabold uppercase tracking-[.18em] text-white/40">
          Reader’s desk
        </p>
        <nav className="mt-3 space-y-1">
          {readerNav.map(([path, label, Icon]) => (
            <NavLink
              key={path}
              onClick={close}
              to={path}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold transition ${isActive ? "bg-white/12 text-white" : "text-white/58 hover:bg-white/8 hover:text-white"}`
              }
            >
              <Icon size={17} />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="my-7 h-px bg-white/10" />
        <p className="px-3 text-[9px] font-extrabold uppercase tracking-[.18em] text-white/40">
          Addis Books
        </p>
        <nav className="mt-3 space-y-1">
          {tenantNav.map(([path, label, Icon]) => (
            <NavLink
              key={path}
              onClick={close}
              to={path}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold transition ${isActive ? "bg-library text-white" : "text-white/58 hover:bg-white/8 hover:text-white"}`
              }
            >
              <Icon size={17} />
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
      <div className="mt-4 rounded-xl border border-white/10 bg-white/5 p-3">
        <p className="text-[9px] font-extrabold uppercase tracking-[.14em] text-white/40">
          Signed in as
        </p>
        <div className="mt-2 flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gold text-[10px] font-extrabold text-ink">
            {user?.name?.slice(0, 2).toUpperCase() || "GU"}
          </span>
          <div className="min-w-0">
            <p className="truncate text-xs font-extrabold">
              {user?.name || "Guest reader"}
            </p>
            <p className="text-[10px] text-white/45">
              {user?.role?.replace("_", " ") || "Explore Booky"}
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
