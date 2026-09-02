import { useState } from "react";
import { Plus, Search } from "lucide-react";
import { Link } from "react-router-dom";

// ! internal imports
import { books } from "../lib/mockData.js";

import PrimaryButton from "../../../components/buttonPrimary.jsx";
import PageHeader from "../../../components/pageHeader.jsx";
import StatusBadge from "../../../components/badge.jsx";

export default function TenantBooksPage() {
  const [search, setSearch] = useState("");
  const visible = books.filter((book) =>
    `${book.title} ${book.author}`.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <div className="enter">
      <PageHeader
        eyebrow="Tenant catalog"
        title="The shelf your customers see"
        description="Add, update, price, and prepare every book from one catalog workspace."
        action={
          <Link to="/tenant/books/new">
            <PrimaryButton icon={Plus}>Add a book</PrimaryButton>
          </Link>
        }
      />
      <div className="mb-6 flex max-w-xl items-center gap-2 rounded-xl border border-ink/12 bg-white/65 px-3">
        <Search size={17} className="text-ink/45" />
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className="flex-1 bg-transparent py-3 text-sm outline-none"
          placeholder="Search your catalog"
        />
      </div>
      <div className="overflow-x-auto rounded-2xl border border-ink/10 bg-white/65">
        <table className="min-w-195 w-full text-left">
          <thead className="border-b border-ink/10 text-[10px] font-extrabold uppercase tracking-[.14em] text-ink/45">
            <tr>
              <th className="px-5 py-4">Title</th>
              <th className="px-5 py-4">Format</th>
              <th className="px-5 py-4">Price</th>
              <th className="px-5 py-4">Rental</th>
              <th className="px-5 py-4">Inventory</th>
              <th className="px-5 py-4">Status</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {visible.map((book, index) => (
              <tr key={book.id} className="border-b border-ink/7 last:border-0">
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={book.cover}
                      className="h-12 w-8 rounded object-cover"
                      alt=""
                    />
                    <div>
                      <p className="font-extrabold">{book.title}</p>
                      <p className="text-xs text-ink/50">{book.author}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-4 text-sm">Hardcover</td>
                <td className="px-5 py-4 text-sm font-bold">
                  ${book.price.toFixed(2)}
                </td>
                <td className="px-5 py-4 text-sm">
                  ${book.rentalPrice.toFixed(2)}
                </td>
                <td className="px-5 py-4 text-sm">{8 + index * 3} available</td>
                <td className="px-5 py-4">
                  <StatusBadge status={book.availability} />
                </td>
                <td className="px-5 py-4 text-right">
                  <Link
                    className="text-xs font-extrabold text-library"
                    to={`/tenant/books/${book.id}/edit`}
                  >
                    Edit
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
