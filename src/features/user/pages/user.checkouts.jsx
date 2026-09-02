import { toast } from "sonner";

// ! internal imports
import { useCart } from "../../../context/cartContext";

// ? missing imports
import { BookGrid } from "../components/books/BookCard";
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

export function CheckoutPage() {
  const { items } = useCart();
  return (
    <div className="enter">
      <BackLink to="/cart" label="Back to cart" />
      <PageHeader
        eyebrow="Secure checkout"
        title="Finish your next reading stack"
        description="This checkout is structured for the connected Booky commerce endpoint."
      />
      <form
        onSubmit={(event) => {
          event.preventDefault();
          toast.success(
            "Checkout request is ready to submit to the Booky order API.",
          );
        }}
        className="grid gap-7 lg:grid-cols-[1fr_340px]"
      >
        <div className="space-y-6">
          <section className="rounded-2xl border border-ink/10 bg-white/65 p-6">
            <h2 className="display text-3xl">Customer information</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {["First name", "Last name", "Email address", "Phone number"].map(
                (label) => (
                  <label key={label} className="block">
                    <span className="mb-2 block text-xs font-extrabold">
                      {label}
                    </span>
                    <input
                      required
                      className="w-full rounded-xl border border-ink/12 bg-paper px-3 py-3 text-sm outline-none focus:border-library"
                    />
                  </label>
                ),
              )}
            </div>
          </section>
          <section className="rounded-2xl border border-ink/10 bg-white/65 p-6">
            <h2 className="display text-3xl">Payment</h2>
            <p className="mt-2 text-sm leading-6 text-ink/60">
              Payment capture belongs to the connected backend and its secure
              payment provider. This interface does not process card data
              locally.
            </p>
            <div className="mt-5 rounded-xl bg-paper p-4 text-sm font-bold text-ink/55">
              Secure payment method will appear here when checkout is
              configured.
            </div>
          </section>
        </div>
        <aside className="h-fit rounded-2xl bg-ink p-6 text-white">
          <p className="text-[10px] font-extrabold uppercase tracking-[.15em] text-white/45">
            Your order
          </p>
          {items.length ? (
            items.map((item) => (
              <div
                key={item.id}
                className="mt-4 flex justify-between gap-4 text-sm"
              >
                <span className="text-white/65">{item.title}</span>
                <b>${item.price.toFixed(2)}</b>
              </div>
            ))
          ) : (
            <p className="mt-5 text-sm text-white/60">
              Your cart is empty. You can still connect checkout to a saved cart
              server-side.
            </p>
          )}
          <PrimaryButton
            icon={null}
            className="mt-7 w-full bg-gold text-ink hover:bg-white"
          >
            Place secure order
          </PrimaryButton>
        </aside>
      </form>
    </div>
  );
}
