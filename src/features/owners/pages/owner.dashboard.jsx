import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";

// ! internal imports
import { books } from "../lib/mockData.js";
import LoadingState from "../../../components/loadingState.jsx";
import ErrorState from "../../../components/errorState.jsx";
import PrimaryButton from "../../../components/buttonPrimary.jsx";
import MetricCard from "../../../components/metricCard.jsx";
import SectionMarker from "../../../components/sectionMarker.jsx";

// ? this imports are missing
import { TrendChart } from "../components/dashboard/Charts.js";
import { tenantApi } from "../services/api/bookyApi.js";

export default function TenantDashboardPage() {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["tenant-dashboard"],
    queryFn: tenantApi.dashboard,
  });
  if (isLoading) return <LoadingState />;
  if (isError) return <ErrorState retry={refetch} />;
  return (
    <div className="enter">
      <PageHeader
        eyebrow="Addis Books · Tenant overview"
        title="A good day at the shop"
        description="An operational view of revenue, rentals, customers, and the books currently moving through your business."
        action={
          <Link to="/tenant/books/new">
            <PrimaryButton icon={Plus}>Add a title</PrimaryButton>
          </Link>
        }
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Revenue this month"
          value={`$${data.revenue.toLocaleString()}`}
          delta="+11.7%"
          tone="green"
        />
        <MetricCard label="Orders" value={data.orders} delta="+8.4%" />
        <MetricCard
          label="Active rentals"
          value={data.rentals}
          delta="14 due soon"
          tone="ink"
        />
        <MetricCard
          label="Customers"
          value={data.customers.toLocaleString()}
          delta="+6.2%"
        />
      </div>
      <div className="mt-7 grid gap-7 xl:grid-cols-[1.45fr_.8fr]">
        <section className="rounded-2xl border border-ink/10 bg-white/65 p-6">
          <SectionMarker number="01">Commercial rhythm</SectionMarker>
          <div className="flex items-end justify-between">
            <h2 className="display text-3xl">Revenue over time</h2>
            <span className="rounded-full bg-moss px-3 py-1 text-xs font-extrabold text-library-dark">
              +$5,200 since Jan
            </span>
          </div>
          {/* FIX: this is missing  */}
          {/* <div className="mt-5">
						<TrendChart
							data={revenueMonths}
							dataKey="revenue"
							color="#1F6B59"
							valuePrefix="$"
						/>
					</div> */}
        </section>
        <section className="rounded-2xl border border-ink/10 bg-ink p-6 text-white">
          <SectionMarker number="02">Store pulse</SectionMarker>
          <div className="mt-5 space-y-5">
            {[
              ["12", "Books below preferred inventory"],
              ["14", "Rentals due in the next 48 hours"],
              ["03", "Catalog edits needing attention"],
            ].map(([value, label]) => (
              <div
                key={label}
                className="flex items-end justify-between border-b border-white/10 pb-4 last:border-0"
              >
                <p className="display text-4xl text-gold">{value}</p>
                <p className="max-w-38 text-right text-xs leading-5 text-white/60">
                  {label}
                </p>
              </div>
            ))}
          </div>
          <Link
            to="/tenant/inventory"
            className="mt-6 inline-flex text-xs font-extrabold text-gold"
          >
            Review inventory →
          </Link>
        </section>
      </div>
      <section className="mt-7 rounded-2xl border border-ink/10 bg-white/65 p-6">
        <SectionMarker number="03">Catalog at a glance</SectionMarker>
        <div className="grid gap-4 md:grid-cols-3">
          {books.slice(0, 3).map((book, index) => (
            <div key={book.id} className="rounded-xl bg-paper p-4">
              <p className="text-[10px] font-extrabold uppercase tracking-[.14em] text-library">
                {index + 14} sold this week
              </p>
              <p className="display mt-2 text-2xl">{book.title}</p>
              <p className="mt-1 text-xs text-ink/55">{book.author}</p>
              <div className="mt-5 flex items-center justify-between">
                <span className="text-xs font-bold text-ink/55">
                  ${book.price.toFixed(2)}
                </span>
                <Link
                  to={`/tenant/books/${book.id}/edit`}
                  className="text-xs font-extrabold text-library"
                >
                  Edit
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
