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

export default function OrderDetailsPage() {
  const { id } = useParams();
  return (
    <div className="enter">
      <BackLink to="/orders" label="All orders" />
      <PageHeader
        eyebrow={`Order ${id}`}
        title="Your order is in motion"
        description="We’ll keep this order updated from seller confirmation through collection or delivery."
      />
      <div className="grid gap-7 lg:grid-cols-[1.4fr_.8fr]">
        <section className="rounded-2xl border border-ink/10 bg-white/65 p-6">
          <div className="flex items-center justify-between">
            <h2 className="display text-3xl">Order timeline</h2>
            <StatusBadge status="Processing" />
          </div>
          <div className="mt-7 space-y-0">
            {[
              ["Order confirmed", "28 Aug · 09:21", true],
              ["Preparing your books", "Addis Books · Current stage", true],
              ["Ready for collection", "We’ll notify you", false],
            ].map(([title, detail, current], index) => (
              <div key={title} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-full ${current ? "bg-library text-white" : "bg-paper-deep text-ink/45"}`}
                  >
                    {current ? "✓" : index + 1}
                  </span>
                  {index < 2 && <span className="h-10 w-px bg-ink/12" />}
                </div>
                <div className="pb-5">
                  <p className="text-sm font-extrabold">{title}</p>
                  <p className="mt-1 text-xs text-ink/55">{detail}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
        <aside className="rounded-2xl border border-ink/10 bg-ink p-6 text-white">
          <p className="text-[10px] font-extrabold uppercase tracking-[.16em] text-white/45">
            Order total
          </p>
          <p className="display mt-3 text-5xl">$34.50</p>
          <div className="my-6 h-px bg-white/10" />
          <p className="text-sm font-bold">Sold by Addis Books</p>
          <p className="mt-1 text-xs leading-5 text-white/55">
            Pickup details and final confirmation will arrive as a live
            notification.
          </p>
        </aside>
      </div>
    </div>
  );
}
