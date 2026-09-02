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

export default function OrdersPage() {
  const { data, isLoading } = useQuery({
    queryKey: ["orders"],
    queryFn: commerceApi.orders,
  });
  if (isLoading) return <LoadingState />;
  return (
    <div className="enter">
      <PageHeader
        eyebrow="Orders"
        title="Every copy, accounted for"
        description="Track your purchases from confirmation to collection or delivery."
      />
      <div className="grid gap-4">
        {data.items.map((order) => (
          <Link
            key={order.id}
            to={`/orders/${order.id}`}
            className="card-lift flex flex-wrap items-center gap-5 rounded-2xl border border-ink/10 bg-white/65 p-5"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-moss text-library">
              <BookCopy size={20} />
            </div>
            <div className="min-w-40 flex-1">
              <p className="text-sm font-extrabold">Order {order.id}</p>
              <p className="mt-1 text-xs text-ink/55">
                {order.date} · {order.books} book
                {order.books > 1 ? "s" : ""}
              </p>
            </div>
            <p className="font-extrabold">{order.total}</p>
            <StatusBadge status={order.status} />
            <span className="text-xs font-extrabold text-library">
              View order →
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
