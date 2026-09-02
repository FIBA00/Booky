// ? Missing internal imports
import { GenreChart, TrendChart } from "../components/dashboard/Charts";

// ! internal imports
import { books, genreData, revenueMonths } from "../lib/mockData";
import MetricCard from "../../../components/metricCard.jsx";
import SectionMarker from "../../../components/sectionMarker.jsx";

export default function AnalyticsPage() {
  return (
    <div className="enter">
      <PageHeader
        eyebrow="Business analytics"
        title="The patterns behind the shelf"
        description="Understand discovery, customer return, catalog performance, and the reading community around your store."
      />
      <div className="grid gap-7 lg:grid-cols-[1.4fr_.8fr]">
        <section className="rounded-2xl border border-ink/10 bg-white/65 p-6">
          <SectionMarker number="01">Sales and rentals</SectionMarker>
          <TrendChart data={revenueMonths} dataKey="rentals" color="#C86B4A" />
        </section>
        <section className="rounded-2xl border border-ink/10 bg-white/65 p-6">
          <SectionMarker number="02">Catalog interest</SectionMarker>
          <GenreChart data={genreData} />
          <div className="grid grid-cols-2 gap-3 text-center text-xs font-bold text-ink/60">
            {genreData.slice(0, 4).map((item) => (
              <span key={item.name}>
                {item.name}
                <b className="ml-1 text-library">{item.value}%</b>
              </span>
            ))}
          </div>
        </section>
      </div>
      <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Conversion" value="4.8%" delta="+0.6 pts" />
        <MetricCard
          label="Returning users"
          value="38%"
          delta="+4.1 pts"
          tone="ink"
        />
        <MetricCard
          label="New readers"
          value="318"
          delta="This month"
          tone="green"
        />
        <MetricCard label="Active discussions" value="8" delta="2 live now" />
      </div>
      <section className="mt-7 rounded-2xl border border-ink/10 bg-white/65 p-6">
        <SectionMarker number="03">Most discovered books</SectionMarker>
        <div className="grid gap-4 md:grid-cols-3">
          {books.slice(0, 3).map((book, index) => (
            <div key={book.id} className="flex gap-3 rounded-xl bg-paper p-3">
              <img
                src={book.cover}
                className="h-18 w-12 rounded object-cover"
                alt=""
              />
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-[.13em] text-library">
                  #{index + 1} this month
                </p>
                <p className="mt-1 text-sm font-extrabold">{book.title}</p>
                <p className="mt-1 text-xs text-ink/55">
                  Discovery data ready from analytics API
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
