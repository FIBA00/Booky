/* Booky — Modern Library Atelier landing: asymmetric editorial bands turn discovery into a clear next chapter. */
import {
  ArrowRight,
  BarChart3,
  BookMarked,
  Building2,
  MessageCircle,
  Search,
  Sparkles,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

// ! internal imports
import { books } from "../lib/mockData.js";
import Brand from "../components/brand.jsx";
import SectionMarker from "../components/sectionMarker.jsx";

// ? missing import
// import  BookGrid  from "../components/BookCard";

export default function Home() {
  const navigate = useNavigate();
  return (
    <div className="overflow-hidden bg-paper">
      <header className="mx-auto flex max-w-355 items-center justify-between px-5 py-5 sm:px-8">
        <Brand />
        <nav className="hidden items-center gap-7 text-sm font-bold text-ink/60 md:flex">
          <a href="#discover">Discover</a>
          <a href="#rooms">Live rooms</a>
          <a href="#business">For bookshops</a>
        </nav>
        <div className="flex items-center gap-3">
          <Link
            to="/login"
            className="hidden text-sm font-extrabold text-ink/70 sm:block"
          >
            Sign in
          </Link>
          <Link
            className="button-press rounded-xl bg-ink px-4 py-2.5 text-sm font-extrabold text-white transition hover:bg-library"
            to="/register"
          >
            Create account
          </Link>
        </div>
      </header>
      <section className="relative mx-auto max-w-355 px-5 pb-14 pt-6 sm:px-8 lg:pb-20">
        <div className="relative overflow-hidden rounded-[2rem] bg-ink px-6 py-12 sm:px-12 lg:min-h-[600px] lg:px-16 lg:py-20">
          <img
            src="/manus-storage/booky-hero-library_4fd499e5.jpg"
            alt="Books gathered in a warm independent library"
            className="absolute inset-0 h-full w-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/92 to-ink/20" />
          <div className="relative z-10 max-w-2xl">
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-3 py-2 text-[10px] font-extrabold uppercase tracking-[.15em] text-white/75">
              <span className="pulse-live h-2 w-2 rounded-full bg-sienna" />
              One place for every reading life
            </div>
            <h1 className="display text-6xl leading-[.88] text-white sm:text-7xl lg:text-8xl">
              Discover.
              <br />
              <em className="text-gold">Read.</em> Discuss.
              <br />
              Trade.
            </h1>
            <p className="mt-7 max-w-md text-base leading-7 text-white/70">
              Your next good book, the people who want to talk about it, and the
              local businesses who keep it moving.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                className="button-press inline-flex items-center gap-2 rounded-xl bg-library px-5 py-3.5 text-sm font-extrabold text-white transition hover:bg-library-dark"
                to="/books"
              >
                Explore the catalog <ArrowRight size={16} />
              </Link>
              <Link
                className="button-press inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/8 px-5 py-3.5 text-sm font-extrabold text-white transition hover:bg-white/15"
                to="/discussions"
              >
                <MessageCircle size={16} />
                Join a room
              </Link>
            </div>
          </div>
          <div className="relative z-10 mt-12 max-w-xl rounded-2xl border border-white/15 bg-white/10 p-2 backdrop-blur sm:absolute sm:bottom-10 sm:right-10 sm:mt-0 sm:w-[390px]">
            <form
              onSubmit={(event) => {
                event.preventDefault();
                navigate("/books");
              }}
              className="flex items-center gap-2"
            >
              <Search className="ml-3 text-white/60" size={19} />
              <input
                aria-label="Search Booky"
                className="min-w-0 flex-1 bg-transparent py-3 text-sm text-white outline-none placeholder:text-white/45"
                placeholder="Search a title, author, or idea"
              />
              <button className="button-press rounded-xl bg-white px-4 py-2.5 text-xs font-extrabold text-ink">
                Search
              </button>
            </form>
          </div>
        </div>
      </section>
      <section
        id="discover"
        className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8"
      >
        <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <SectionMarker number="01">Shelf to begin with</SectionMarker>
            <h2 className="display max-w-sm text-5xl leading-[.95]">
              Find a book that keeps opening up.
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-7 text-ink/65">
              Browse availability across trusted local sellers, reserve a
              rental, or build a personal library that actually reflects your
              appetite.
            </p>
            <Link
              className="mt-7 inline-flex items-center gap-2 text-sm font-extrabold text-library"
              to="/books"
            >
              Browse all books <ArrowRight size={16} />
            </Link>
          </div>
          {/* <BookGrid books={books.slice(0, 3)} compact /> */}
        </div>
      </section>
      <section id="rooms" className="mx-auto max-w-[1420px] px-5 py-8 sm:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-[#dce8df] p-7 sm:p-12">
          <img
            src="/manus-storage/booky-discussion-room_b206a3fc.jpg"
            className="absolute inset-0 h-full w-full object-cover opacity-20"
            alt="People meeting in a warm bookstore"
          />
          <div className="relative grid gap-10 lg:grid-cols-[1fr_.85fr] lg:items-center">
            <div>
              <SectionMarker number="02">Live reading rooms</SectionMarker>
              <h2 className="display max-w-md text-5xl leading-[.95]">
                A quieter kind of social reading.
              </h2>
              <p className="mt-5 max-w-md text-sm leading-7 text-ink/70">
                Drop into a live chapter conversation, find a room before your
                next meeting, or keep an entire book club in one place.
              </p>
              <Link
                className="button-press mt-7 inline-flex items-center gap-2 rounded-xl bg-ink px-5 py-3 text-sm font-extrabold text-white transition hover:bg-library"
                to="/discussions"
              >
                See discussion rooms <ArrowRight size={16} />
              </Link>
            </div>
            <div className="rounded-2xl border border-ink/10 bg-white/85 p-5 shadow-[0_20px_40px_rgba(29,43,41,.10)]">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-[.16em] text-library">
                    Happening now
                  </p>
                  <h3 className="display mt-2 text-3xl">Atomic Habits</h3>
                  <p className="mt-1 text-sm text-ink/55">
                    Chapter 3 · Identity
                  </p>
                </div>
                <span className="rounded-full bg-[#fae3dc] px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[.08em] text-sienna">
                  127 live
                </span>
              </div>
              <div className="my-5 space-y-3 border-y border-ink/8 py-5">
                <p className="rounded-tr-xl bg-paper p-3 text-sm leading-6 text-ink/75">
                  <b>Marta</b> — “The identity idea landed differently for me on
                  a reread.”
                </p>
                <p className="ml-auto max-w-[80%] rounded-tl-xl bg-library p-3 text-sm leading-6 text-white">
                  “What is one small cue you want to change this week?”
                </p>
              </div>
              <Link
                className="inline-flex items-center gap-2 text-sm font-extrabold text-library"
                to="/discussions/atomic-habits"
              >
                Enter the room <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="mx-auto grid max-w-[1280px] gap-6 px-5 py-20 sm:px-8 lg:grid-cols-3">
        <div className="rounded-2xl border border-ink/10 bg-white/60 p-6">
          <BookMarked className="text-library" />
          <h3 className="display mt-5 text-3xl">Own it your way.</h3>
          <p className="mt-3 text-sm leading-6 text-ink/60">
            Buy a copy, borrow one for a season, and keep every reading decision
            visible in a single desk.
          </p>
        </div>
        <div className="rounded-2xl border border-ink/10 bg-ink p-6 text-white">
          <BarChart3 className="text-gold" />
          <h3 className="display mt-5 text-3xl">Notice your rhythm.</h3>
          <p className="mt-3 text-sm leading-6 text-white/60">
            A reading dashboard that makes your pace, genres, and goals
            beautifully legible.
          </p>
        </div>
        <div className="rounded-2xl border border-ink/10 bg-mist p-6">
          <Sparkles className="text-[#2c6370]" />
          <h3 className="display mt-5 text-3xl">Find the thread.</h3>
          <p className="mt-3 text-sm leading-6 text-ink/60">
            Search books, authors, discussion rooms, and your own reading
            history from one calm command center.
          </p>
        </div>
      </section>
      <section
        id="business"
        className="mx-auto max-w-[1420px] px-5 pb-20 sm:px-8"
      >
        <div className="grid overflow-hidden rounded-[2rem] bg-ink lg:grid-cols-2">
          <div className="relative min-h-[330px]">
            <img
              src="/manus-storage/booky-tenant-atelier_54cef38d.jpg"
              alt="Bookstore management desk with books and ledger"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <div className="p-8 text-white sm:p-12">
            <SectionMarker number="03">
              For independent book businesses
            </SectionMarker>
            <h2 className="display max-w-md text-5xl leading-[.95]">
              Keep your shop’s next chapter in view.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-white/65">
              Catalog, inventory, rentals, sales, community activity, and
              financial signals—all in a focused operating workspace your staff
              can learn quickly.
            </p>
            <Link
              className="button-press mt-8 inline-flex items-center gap-2 rounded-xl bg-gold px-5 py-3 text-sm font-extrabold text-ink transition hover:bg-white"
              to="/tenant/dashboard"
            >
              <Building2 size={17} />
              Open tenant preview
            </Link>
          </div>
        </div>
      </section>
      <footer className="border-t border-ink/10 px-5 py-10 sm:px-8">
        <div className="mx-auto flex max-w-[1280px] flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <Brand />
          <p className="text-xs text-ink/50">
            Built for readers, rooms, and the bookshops that bring them
            together.
          </p>
          <div className="flex gap-4 text-xs font-bold text-ink/55">
            <Link to="/login">Sign in</Link>
            <Link to="/register">Create account</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
