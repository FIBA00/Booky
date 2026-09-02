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

export function NotificationsPage() {
  return (
    <div className="enter">
      <PageHeader
        eyebrow="Notifications"
        title="The moments that need you"
        description="Orders, rentals, conversations, and connections arrive here without losing their context."
        action={
          <SecondaryButton
            onClick={() => toast.success("All notifications marked as read.")}
          >
            Mark all read
          </SecondaryButton>
        }
      />
      <div className="rounded-2xl border border-ink/10 bg-white/65">
        {notifications.map((notice) => (
          <div
            key={notice.id}
            className="flex gap-4 border-b border-ink/8 p-5 last:border-0"
          >
            <span
              className={`mt-1 h-2.5 w-2.5 rounded-full ${notice.unread ? "bg-sienna" : "bg-ink/15"}`}
            />
            <div className="flex-1">
              <p className="text-sm font-extrabold">{notice.title}</p>
              <p className="mt-1 text-sm text-ink/60">{notice.detail}</p>
            </div>
            <span className="text-[10px] font-bold text-ink/45">Today</span>
          </div>
        ))}
      </div>
    </div>
  );
}
