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

export default function BooksPage() {
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("All genres");
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["books"],
    queryFn: () => booksApi.list(),
  });
  const visible = useMemo(
    () =>
      (data?.items || []).filter(
        (book) =>
          `${book.title} ${book.author}`
            .toLowerCase()
            .includes(search.toLowerCase()) &&
          (genre === "All genres" || book.genre === genre),
      ),
    [data, search, genre],
  );
  if (isLoading) return <LoadingState />;
  if (isError) return <ErrorState retry={refetch} />;
  return (
    <div className="enter">
      <PageHeader
        eyebrow="Catalog"
        title="Books worth finding"
        description="Browse titles from Booky’s connected bookstores. Search, filter, reserve, or take a conversation with you."
      />
      <div className="mb-7 rounded-2xl border border-ink/10 bg-white/65 p-4">
        <div className="flex flex-col gap-3 lg:flex-row">
          <label className="flex flex-1 items-center gap-2 rounded-xl border border-ink/12 bg-paper px-3">
            <Search size={17} className="text-ink/45" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="min-w-0 flex-1 bg-transparent py-3 text-sm outline-none"
              placeholder="Search titles or authors"
            />
          </label>
          <select
            value={genre}
            onChange={(event) => setGenre(event.target.value)}
            className="rounded-xl border border-ink/12 bg-white px-4 py-3 text-sm font-bold outline-none"
          >
            <option>All genres</option>
            {[...new Set(books.map((book) => book.genre))].map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
          <button
            onClick={() =>
              toast.message(
                "Advanced filters are ready to connect to the book query endpoint.",
              )
            }
            className="button-press flex items-center justify-center gap-2 rounded-xl border border-ink/12 px-4 py-3 text-sm font-extrabold"
          >
            <SlidersHorizontal size={16} />
            Filters
          </button>
        </div>
      </div>
      <div className="mb-5 flex items-center justify-between">
        <p className="text-sm text-ink/60">
          <b className="text-ink">{visible.length}</b> books found
        </p>
        <button className="flex items-center gap-2 text-xs font-extrabold text-ink/55">
          <ListFilter size={15} />
          Sort: Featured
        </button>
      </div>
      {visible.length ? (
        <BookGrid books={visible} />
      ) : (
        <EmptyState
          title="No books match that search"
          text="Try a title, author, or a different shelf filter."
          action={
            <SecondaryButton
              onClick={() => {
                setSearch("");
                setGenre("All genres");
              }}
            >
              Clear search
            </SecondaryButton>
          }
        />
      )}
    </div>
  );
}
