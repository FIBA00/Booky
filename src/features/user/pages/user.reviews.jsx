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

export default function ReviewsPage() {
  const { id } = useParams();
  const { isLoading } = useQuery({
    queryKey: ["reviews", id || "all"],
    queryFn: () => reviewsApi.list(id || "all"),
  });
  if (isLoading) return <LoadingState />;
  return (
    <div className="enter">
      <PageHeader
        eyebrow="Reader voices"
        title={id ? "Reviews for this book" : "Thoughtful review space"}
        description="Booky keeps ratings and reviews earned—nothing appears until a real reader chooses to share it."
        action={
          id && (
            <Link to={`/books/${id}`}>
              <SecondaryButton>Back to book</SecondaryButton>
            </Link>
          )
        }
      />
      <EmptyState
        title="No reader reviews yet"
        text="Real reader feedback will appear here after it is submitted and returned by the connected review service."
        icon={MessageCircle}
        action={
          id ? (
            <PrimaryButton
              onClick={() =>
                toast.message(
                  "The review form will submit to POST /books/:id/reviews when the Booky backend is connected.",
                )
              }
              icon={null}
            >
              Write a review
            </PrimaryButton>
          ) : (
            <Link to="/books">
              <PrimaryButton icon={null}>Find a book to review</PrimaryButton>
            </Link>
          )
        }
      />
    </div>
  );
}
