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

export default function DiscussionsPage() {
  return (
    <div className="enter">
      <PageHeader
        eyebrow="Discussion rooms"
        title="Talk about the part that stayed with you"
        description="Join a room around the book in front of you, or discover what readers are opening together."
        action={
          <PrimaryButton
            onClick={() =>
              toast.message(
                "Room creation will POST to the Booky discussion service.",
              )
            }
            icon={null}
          >
            Start a room
          </PrimaryButton>
        }
      />
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {books.slice(0, 3).map((book, index) => (
          <Link
            key={book.id}
            to={`/discussions/${book.id}`}
            className="card-lift overflow-hidden rounded-2xl border border-ink/10 bg-white/65"
          >
            <img
              className="h-36 w-full object-cover"
              src={
                index === 0
                  ? "/manus-storage/booky-discussion-room_b206a3fc.jpg"
                  : book.cover
              }
              alt=""
            />
            <div className="p-5">
              <p className="text-[10px] font-extrabold uppercase tracking-[.16em] text-library">
                Live discussion
              </p>
              <h2 className="display mt-2 text-3xl">{book.title}</h2>
              <p className="mt-2 text-sm text-ink/55">
                {index === 0
                  ? "Chapter 3 · Identity"
                  : "Reader room · Opening soon"}
              </p>
              <div className="mt-5 flex items-center justify-between">
                <span className="flex items-center gap-1 text-xs font-bold text-ink/55">
                  <UserRound size={14} />
                  {index === 0 ? "127 readers" : "Room forming"}
                </span>
                <span className="text-xs font-extrabold text-library">
                  Enter →
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
