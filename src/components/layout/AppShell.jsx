/* Booky — Modern Library Atelier shell: the ink navigation spine holds an expansive editorial workspace. */
import { useState } from "react";
import {
  Bell,
  BookOpen,
  Building2,
  ChartNoAxesCombined,
  ChevronDown,
  Compass,
  CreditCard,
  LayoutDashboard,
  Menu,
  MessageCircle,
  PackageSearch,
  ReceiptText,
  Search,
  Settings,
  ShoppingBag,
  X,
} from "lucide-react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useAuth, useCart } from "../../context/cartContext";
import { notifications } from "../../lib/mockData";

const readerNav = [
  ["/dashboard", "Dashboard", LayoutDashboard],
  ["/books", "Discover", Compass],
  ["/library", "My books", BookOpen],
  ["/rentals", "Rentals", ReceiptText],
  ["/orders", "Orders", ShoppingBag],
  ["/reviews", "Reviews", MessageCircle],
  ["/discussions", "Discussions", MessageCircle],
];
const tenantNav = [
  ["/tenant/dashboard", "Tenant overview", Building2],
  ["/tenant/books", "Catalog", PackageSearch],
  ["/tenant/inventory", "Inventory", LayoutDashboard],
  ["/tenant/analytics", "Analytics", ChartNoAxesCombined],
  ["/tenant/finance", "Finance", CreditCard],
  ["/tenant/settings", "Settings", Settings],
];


export default function AppShell({ children }) {
  const [open, setOpen] = useState(false);
  const [noticeOpen, setNoticeOpen] = useState(false);
  const { count } = useCart();
  const location = useLocation();
  const isTenant = location.pathname.startsWith("/tenant");
  return (
    <div className="min-h-screen bg-paper">
      <div className="fixed inset-y-0 left-0 z-40 hidden w-64 lg:block">
        <SideNav />
      </div>
      <div
        className={`fixed inset-0 z-50 lg:hidden ${open ? "" : "pointer-events-none"}`}
      >
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-ink/45 transition-opacity ${open ? "opacity-100" : "opacity-0"}`}
        />
        <div
          className={`absolute inset-y-0 left-0 w-72 transition-transform duration-300 ${open ? "translate-x-0" : "-translate-x-full"}`}
        >
          <button
            onClick={() => setOpen(false)}
            className="absolute right-4 top-5 z-10 rounded-lg bg-white/10 p-2 text-white"
          >
            <X size={17} />
          </button>
          <SideNav close={() => setOpen(false)} />
        </div>
      </div>
      <main className="min-h-screen lg:pl-64">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-ink/10 bg-paper/94 px-4 backdrop-blur sm:px-7">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setOpen(true)}
              className="rounded-lg p-2 text-ink lg:hidden"
              aria-label="Open navigation"
            >
              <Menu size={21} />
            </button>
            <div className="hidden items-center gap-2 text-[10px] font-extrabold uppercase tracking-[.16em] text-ink/45 sm:flex">
              <span>{isTenant ? "Addis Books" : "Reader workspace"}</span>
              <span className="h-1 w-1 rounded-full bg-library" />
              <span>{isTenant ? "Tenant view" : "Booky"}</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link
              to="/books"
              className="hidden items-center gap-2 rounded-xl border border-ink/12 bg-white/55 px-3 py-2 text-xs font-bold text-ink/55 transition hover:border-library/35 sm:flex"
            >
              <Search size={14} />
              Search titles, authors, people{" "}
              <kbd className="ml-4 rounded bg-paper-deep px-1.5 py-0.5 text-[9px]">
                ⌘ K
              </kbd>
            </Link>
            <Link
              to="/cart"
              className="relative rounded-xl p-2 text-ink/70 transition hover:bg-moss"
            >
              <ShoppingBag size={19} />
              {count > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-sienna px-1 text-[9px] font-extrabold text-white">
                  {count}
                </span>
              )}
            </Link>
            <div className="relative">
              <button
                onClick={() => setNoticeOpen(state => !state)}
                className="relative rounded-xl p-2 text-ink/70 transition hover:bg-moss"
                aria-label="Open notifications"
              >
                <Bell size={19} />
                <span className="pulse-live absolute right-2 top-2 h-2 w-2 rounded-full bg-sienna" />
              </button>
              {noticeOpen && (
                <div className="absolute right-0 top-11 w-80 overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-xl">
                  <div className="flex items-center justify-between border-b border-ink/8 px-4 py-3">
                    <p className="font-extrabold">Notifications</p>
                    <Link
                      onClick={() => setNoticeOpen(false)}
                      className="text-xs font-bold text-library"
                      to="/notifications"
                    >
                      See all
                    </Link>
                  </div>
                  {notifications.map(notice => (
                    <Link
                      key={notice.id}
                      onClick={() => setNoticeOpen(false)}
                      to="/notifications"
                      className="block border-b border-ink/6 px-4 py-3 last:border-0 hover:bg-paper"
                    >
                      <p className="text-sm font-bold">{notice.title}</p>
                      <p className="mt-1 text-xs leading-5 text-ink/55">
                        {notice.detail}
                      </p>
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <Link
              to="/profile/asterreads"
              className="hidden items-center gap-2 rounded-xl border border-ink/10 bg-white/55 px-2 py-1.5 sm:flex"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ink text-[9px] font-extrabold text-white">
                AM
              </span>
              <ChevronDown size={14} className="text-ink/45" />
            </Link>
          </div>
        </header>
        <div className="mobile-safe mx-auto max-w-[1540px] px-4 py-7 sm:px-7 lg:px-10">
          {children}
        </div>
      </main>
      <nav className="fixed inset-x-0 bottom-0 z-40 flex h-[68px] items-center justify-around border-t border-ink/10 bg-paper/95 px-2 backdrop-blur lg:hidden">
        {[
          ["/dashboard", LayoutDashboard, "Desk"],
          ["/books", Compass, "Discover"],
          ["/discussions", MessageCircle, "Talk"],
          ["/cart", ShoppingBag, "Cart"],
        ].map(([path, Icon, label]) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 rounded-lg px-3 py-1.5 text-[10px] font-extrabold ${isActive ? "text-library" : "text-ink/45"}`
            }
          >
            <Icon size={19} />
            {label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
