/* Booky — Modern Library Atelier realtime page: a focused room protects conversation from dashboard clutter. */
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Info, UsersRound } from "lucide-react";

// ! Internal imports
import DiscussionRoom from "../components/chat/DiscussionRoom";
import { books } from "../lib/mockData.js";

export default function Rooms() {
  const { roomId, bookId } = useParams();
  const id = roomId || bookId || "atomic-habits";
  const book = books.find((item) => item.id === id) || books[0];
  return (
    <div className="enter">
      <Link
        to="/discussions"
        className="mb-5 inline-flex items-center gap-1.5 text-xs font-extrabold text-ink/60 hover:text-library"
      >
        <ArrowLeft size={15} />
        All discussion rooms
      </Link>
      <div className="grid gap-7 xl:grid-cols-[1fr_310px]">
        <DiscussionRoom roomId={id} />
        <aside className="space-y-5">
          <section className="rounded-2xl border border-ink/10 bg-white/65 p-5">
            <div className="flex gap-4">
              <img
                src={book.cover}
                className="h-24 w-16 rounded-lg object-cover"
                alt={`Cover of ${book.title}`}
              />
              <div>
                <p className="display text-2xl leading-none">{book.title}</p>
                <p className="mt-2 text-xs text-ink/55">{book.author}</p>
                <Link
                  className="mt-4 inline-flex text-xs font-extrabold text-library"
                  to={`/books/${book.id}`}
                >
                  Book details →
                </Link>
              </div>
            </div>
          </section>
          <section className="rounded-2xl bg-ink p-5 text-white">
            <p className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[.15em] text-gold">
              <UsersRound size={14} />
              Room activity
            </p>
            <p className="display mt-3 text-4xl">127</p>
            <p className="mt-1 text-sm text-white/60">
              readers in this conversation
            </p>
            <div className="my-5 h-px bg-white/10" />
            <p className="text-xs leading-6 text-white/65">
              This client is ready to listen for presence, typing, reactions,
              reconnects, and messages through a single authenticated socket.
            </p>
          </section>
          <section className="rounded-2xl border border-ink/10 bg-mist p-5">
            <p className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[.15em] text-[#2c6370]">
              <Info size={14} />
              Room guidance
            </p>
            <p className="mt-3 text-sm leading-6 text-ink/65">
              Keep spoilers clearly marked, follow the chapter in focus, and
              make space for different readings.
            </p>
          </section>
        </aside>
      </div>
    </div>
  );
}
