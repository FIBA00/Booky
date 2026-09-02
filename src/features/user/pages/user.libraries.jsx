/* Booky — Modern Library Atelier reader extras: working commerce, rooms, and personal context. */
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

export default function LibraryPage() {
  return (
    <div className="enter">
      <PageHeader
        eyebrow="My books"
        title="Your private shelf"
        description="The books you own, are borrowing, and want to return to—all in one place."
        action={
          <Link to="/books">
            <PrimaryButton icon={null}>Add a book</PrimaryButton>
          </Link>
        }
      />
      <BookGrid books={books.slice(0, 4)} />
    </div>
  );
}
