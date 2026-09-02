import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  BookCopy,
  BookOpen,
  Clock3,
  MessageCircle,
  Search,
  Star,
  UserRound,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { toast } from "sonner";
import { books, notifications, readingMonths } from "../../../lib/mockData";
import { commerceApi, reviewsApi } from "../services/api/bookyApi";
import { useCart } from "../../../context/cartContext";
import { BookGrid } from "../components/books/BookCard";
import {
  BackLink,
  EmptyState,
  LoadingState,
  MetricCard,
  PageHeader,
  PrimaryButton,
  SectionMarker,
  SecondaryButton,
  StatusBadge,
} from "../components/common/UI";
import { TrendChart } from "../components/dashboard/Charts";

export default function CartPage() {
  const { items, removeItem } = useCart();
  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  return (
    <div className="enter">
      <PageHeader
        eyebrow="Cart"
        title="A small stack, ready when you are"
        description="Review the books you want to purchase before moving to secure checkout."
      />
      {items.length ? (
        <div className="grid gap-7 lg:grid-cols-[1fr_340px]">
          <section className="rounded-2xl border border-ink/10 bg-white/65">
            {items.map((book) => (
              <div
                key={book.id}
                className="flex gap-4 border-b border-ink/8 p-5 last:border-0"
              >
                <img
                  className="h-24 w-16 rounded-lg object-cover"
                  src={book.cover}
                  alt={`Cover of ${book.title}`}
                />
                <div className="flex-1">
                  <p className="display text-2xl">{book.title}</p>
                  <p className="mt-1 text-xs text-ink/55">{book.author}</p>
                  <p className="mt-5 text-sm font-extrabold">
                    ${book.price.toFixed(2)}
                  </p>
                </div>
                <button
                  onClick={() => removeItem(book.id)}
                  className="self-start text-xs font-extrabold text-sienna"
                >
                  Remove
                </button>
              </div>
            ))}
          </section>
          <aside className="h-fit rounded-2xl bg-ink p-6 text-white">
            <p className="text-[10px] font-extrabold uppercase tracking-[.15em] text-white/45">
              Order summary
            </p>
            <div className="mt-5 flex items-end justify-between">
              <p className="text-sm text-white/60">Subtotal</p>
              <p className="display text-4xl">${total.toFixed(2)}</p>
            </div>
            <p className="mt-3 text-xs leading-5 text-white/50">
              Tax and delivery options are calculated securely at checkout.
            </p>
            <Link
              className="button-press mt-6 flex justify-center rounded-xl bg-gold px-4 py-3 text-sm font-extrabold text-ink"
              to="/checkout"
            >
              Continue to checkout
            </Link>
          </aside>
        </div>
      ) : (
        <EmptyState
          title="Your cart is still open"
          text="A good stack starts with one title. Browse the catalog to add books you want to own."
          icon={BookOpen}
          action={
            <Link to="/books">
              <PrimaryButton icon={null}>Browse books</PrimaryButton>
            </Link>
          }
        />
      )}
    </div>
  );
}
