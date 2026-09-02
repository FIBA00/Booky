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

export default function RentalsPage() {
  const { data, isLoading } = useQuery({
    queryKey: ["rentals"],
    queryFn: commerceApi.rentals,
  });
  if (isLoading) return <LoadingState />;
  return (
    <div className="enter">
      <PageHeader
        eyebrow="Your rentals"
        title="Books with a return date"
        description="Keep active loans visible and due dates gentle but impossible to miss."
        action={
          <Link to="/books">
            <PrimaryButton icon={null}>Find a rental</PrimaryButton>
          </Link>
        }
      />
      <div className="overflow-x-auto rounded-2xl border border-ink/10 bg-white/65">
        <table className="min-w-[680px] w-full text-left">
          <thead className="border-b border-ink/10 text-[10px] font-extrabold uppercase tracking-[.14em] text-ink/45">
            <tr>
              <th className="px-5 py-4">Rental</th>
              <th className="px-5 py-4">Book</th>
              <th className="px-5 py-4">Due</th>
              <th className="px-5 py-4">Late fee</th>
              <th className="px-5 py-4">Status</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {data.items.map((rental) => (
              <tr
                key={rental.id}
                className="border-b border-ink/7 last:border-0"
              >
                <td className="px-5 py-4 text-xs font-extrabold text-ink/60">
                  {rental.id}
                </td>
                <td className="px-5 py-4 font-extrabold">{rental.book}</td>
                <td className="px-5 py-4 text-sm">{rental.due}</td>
                <td className="px-5 py-4 text-sm">{rental.fee}</td>
                <td className="px-5 py-4">
                  <StatusBadge status={rental.status} />
                </td>
                <td className="px-5 py-4 text-right">
                  <Link
                    className="text-xs font-extrabold text-library"
                    to={`/rentals/${rental.id}`}
                  >
                    Details
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
