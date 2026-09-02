/* Booky — Modern Library Atelier reader surfaces: personal collections, clear next actions, living context. */
import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  BookCopy,
  BookOpen,
  Clock3,
  Heart,
  ListFilter,
  MessageCircle,
  Search,
  SlidersHorizontal,
  Star,
  UserRound,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { toast } from "sonner";
import { books, notifications, readingMonths } from "../../../lib/mockData";
import { booksApi, commerceApi, reviewsApi } from "../services/api/bookyApi";
import { useCart } from "../../../context/cartContext";
import { BookGrid } from "../components/books/BookCard";

export function BookDetailsPage() {
  const { id } = useParams();
  const { addItem } = useCart();
  const { data: book, isLoading } = useQuery({
    queryKey: ["book", id],
    queryFn: () => booksApi.get(id),
  });
  if (isLoading) return <LoadingState />;
  return (
    <div className="enter">
      <BackLink to="/books" label="Back to catalog" />
      <div className="grid gap-8 lg:grid-cols-[300px_1fr_280px]">
        <div>
          <img
            src={book.cover}
            className="mx-auto w-full max-w-[300px] rounded-2xl object-cover shadow-[0_22px_45px_rgba(29,43,41,.18)]"
            alt={`Cover of ${book.title}`}
          />
        </div>
        <div>
          <p className="text-[10px] font-extrabold uppercase tracking-[.18em] text-library">
            {book.genre}
          </p>
          <h1 className="display mt-3 text-5xl leading-[.93] sm:text-6xl">
            {book.title}
          </h1>
          <p className="mt-3 text-lg text-ink/65">by {book.author}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            <StatusBadge status={book.availability} />
            <span className="rounded-full bg-paper-deep px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[.08em] text-ink/55">
              No reader ratings yet
            </span>
          </div>
          <p className="mt-7 max-w-2xl text-sm leading-7 text-ink/70">
            {book.description}
          </p>
          <div className="mt-7 grid grid-cols-2 gap-x-5 gap-y-4 border-y border-ink/10 py-6 sm:grid-cols-4">
            {[
              ["Publisher", book.publisher],
              ["Published", book.published],
              ["Pages", book.pages],
              ["ISBN", book.isbn],
            ].map(([label, value]) => (
              <div key={label}>
                <p className="text-[9px] font-extrabold uppercase tracking-[.15em] text-ink/45">
                  {label}
                </p>
                <p className="mt-1 text-sm font-bold">{value}</p>
              </div>
            ))}
          </div>
          <section className="mt-8">
            <SectionMarker number="01">Reader reviews</SectionMarker>
            <EmptyState
              title="This book is awaiting its first reader review"
              text="When readers contribute, Booky will show verified ratings and thoughtful reviews here."
              icon={Star}
              action={
                <Link
                  className="inline-flex items-center gap-2 rounded-xl bg-library px-4 py-3 text-sm font-extrabold text-white"
                  to={`/books/${book.id}/reviews`}
                >
                  Write the first review
                </Link>
              }
            />
          </section>
        </div>
        <aside className="h-fit rounded-2xl border border-ink/10 bg-white/70 p-5">
          <p className="text-[10px] font-extrabold uppercase tracking-[.16em] text-ink/45">
            Choose your copy
          </p>
          <div className="mt-5 flex items-end justify-between">
            <div>
              <p className="text-xs text-ink/55">Buy</p>
              <p className="display text-4xl">${book.price.toFixed(2)}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-ink/55">or rent</p>
              <p className="font-extrabold text-library">
                ${book.rentalPrice.toFixed(2)}
              </p>
            </div>
          </div>
          <PrimaryButton
            onClick={() => {
              addItem(book);
              toast.success(`${book.title} added to cart.`);
            }}
            className="mt-5 w-full"
            icon={null}
          >
            Add to cart
          </PrimaryButton>
          <SecondaryButton
            onClick={() =>
              toast.success(
                "Rental request is queued for the rentals endpoint.",
              )
            }
            className="mt-3 w-full"
          >
            Reserve rental
          </SecondaryButton>
          <button
            onClick={() => toast.message("Saved to your reading wishlist.")}
            className="mt-4 flex w-full items-center justify-center gap-2 text-xs font-extrabold text-ink/60"
          >
            <Heart size={15} />
            Add to wishlist
          </button>
          <div className="mt-6 rounded-xl bg-ink p-4 text-white">
            <p className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[.14em] text-gold">
              <span className="pulse-live h-2 w-2 rounded-full bg-sienna" />
              Live room
            </p>
            <p className="mt-2 display text-xl">127 readers discussing now</p>
            <Link
              className="mt-4 inline-flex text-xs font-extrabold text-gold"
              to={`/books/${book.id}/discussion`}
            >
              Join live discussion →
            </Link>
          </div>
        </aside>
      </div>
      <section className="mt-14">
        <SectionMarker number="02">Readers also find</SectionMarker>
        <BookGrid
          books={books.filter((item) => item.id !== book.id).slice(0, 4)}
        />
      </section>
    </div>
  );
}
