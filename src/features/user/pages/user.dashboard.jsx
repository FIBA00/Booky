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

import { TrendChart } from "../components/dashboard/Charts";

export default function DashboardPage() {
  return (
    <div className="enter">
      <PageHeader
        eyebrow="Reader dashboard · Aug 2026"
        title="Your reading desk"
        description="A calm view of the stories in progress and the patterns taking shape around them."
        action={
          <Link
            className="button-press inline-flex items-center gap-2 rounded-xl bg-ink px-4 py-3 text-sm font-extrabold text-white"
            to="/books"
          >
            <Search size={16} />
            Find a book
          </Link>
        }
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Books completed" value="19" delta="+3 this month" />
        <MetricCard label="Pages read" value="5,049" delta="+14%" tone="ink" />
        <MetricCard
          label="Reading streak"
          value="12 days"
          delta="Personal best"
          tone="green"
        />
        <MetricCard label="Average rating" value="—" delta="Awaiting reviews" />
      </div>
      <div className="mt-7 grid gap-7 xl:grid-cols-[1.5fr_.9fr]">
        <section className="rounded-2xl border border-ink/10 bg-white/65 p-5 sm:p-6">
          <SectionMarker number="01">Reading cadence</SectionMarker>
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="display text-3xl">Pages, month to month</h2>
            <span className="text-xs font-bold text-library">
              +75% from January
            </span>
          </div>
          <div className="mt-5">
            <TrendChart data={readingMonths} dataKey="pages" color="#1F6B59" />
          </div>
        </section>
        <section className="rounded-2xl border border-ink/10 bg-ink p-6 text-white">
          <SectionMarker number="02">In focus</SectionMarker>
          <img
            className="mt-2 h-36 w-full rounded-xl object-cover opacity-80"
            src="/manus-storage/booky-tenant-atelier_54cef38d.jpg"
            alt="Books and a reading journal"
          />
          <p className="mt-5 text-[10px] font-extrabold uppercase tracking-[.16em] text-gold">
            Currently reading
          </p>
          <h2 className="display mt-2 text-3xl">Braiding Sweetgrass</h2>
          <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/15">
            <div className="h-full w-[58%] rounded-full bg-gold" />
          </div>
          <p className="mt-2 text-xs text-white/60">236 of 408 pages · 58%</p>
          <Link
            className="mt-5 inline-flex text-sm font-extrabold text-gold"
            to="/books/braiding-sweetgrass"
          >
            Open book →
          </Link>
        </section>
      </div>
      <div className="mt-7 grid gap-7 lg:grid-cols-2">
        <section className="rounded-2xl border border-ink/10 bg-white/65 p-5 sm:p-6">
          <SectionMarker number="03">Your next moves</SectionMarker>
          <div className="space-y-3">
            <div className="flex items-center gap-4 rounded-xl bg-paper p-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#fae3dc] text-sienna">
                <Clock3 size={19} />
              </span>
              <div className="flex-1">
                <p className="text-sm font-extrabold">
                  Return a rental tomorrow
                </p>
                <p className="text-xs text-ink/55">
                  The Song of Achilles · Due by 18:00
                </p>
              </div>
              <Link
                className="text-xs font-extrabold text-library"
                to="/rentals"
              >
                View
              </Link>
            </div>
            <div className="flex items-center gap-4 rounded-xl bg-paper p-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-moss text-library">
                <MessageCircle size={19} />
              </span>
              <div className="flex-1">
                <p className="text-sm font-extrabold">
                  Atomic Habits room is active
                </p>
                <p className="text-xs text-ink/55">Chapter 3 · Identity</p>
              </div>
              <Link
                className="text-xs font-extrabold text-library"
                to="/discussions/atomic-habits"
              >
                Join
              </Link>
            </div>
          </div>
        </section>
        <section className="rounded-2xl border border-ink/10 bg-white/65 p-5 sm:p-6">
          <SectionMarker number="04">Library shelf</SectionMarker>
          <div className="grid grid-cols-3 gap-3">
            {books.slice(0, 3).map((book) => (
              <Link key={book.id} to={`/books/${book.id}`} className="group">
                <img
                  src={book.cover}
                  className="h-32 w-full rounded-xl object-cover shadow-sm transition group-hover:-translate-y-1"
                  alt={`Cover of ${book.title}`}
                />
                <p className="mt-2 line-clamp-1 text-xs font-extrabold">
                  {book.title}
                </p>
                <p className="text-[10px] text-ink/50">{book.author}</p>
              </Link>
            ))}
          </div>
          <Link
            to="/library"
            className="mt-5 inline-flex text-xs font-extrabold text-library"
          >
            Open your library →
          </Link>
        </section>
      </div>
    </div>
  );
}
