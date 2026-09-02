import { Download } from "lucide-react";
import { toast } from "sonner";

// ? missing imports
// import { GenreChart, TrendChart } from "../components/dashboard/Charts";

// ! internal imports
import MetricCard from "../../../components/metricCard.jsx";
import SectionMarker from "../../../components/sectionMarker.jsx";
import PageHeader from "../../../components/pageHeader.jsx";
import SecondaryButton from "../../../components/buttonSecondary.jsx";
import StatusBadge from "../../../components/badge.jsx";

export default function FinancePage() {
  return (
    <div className="enter">
      <PageHeader
        eyebrow="Finance"
        title="Revenue without the fog"
        description="Separate sales, rentals, refunds, and fees while keeping the operational story in view."
        action={
          <SecondaryButton
            onClick={() =>
              toast.message(
                "Financial exports will connect to the tenant finance endpoint.",
              )
            }
          >
            <Download size={16} />
            Export report
          </SecondaryButton>
        }
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Total revenue"
          value="$15,620"
          delta="+11.7%"
          tone="green"
        />
        <MetricCard
          label="Sales revenue"
          value="$12,130"
          delta="77.7% of total"
        />
        <MetricCard
          label="Rental revenue"
          value="$3,490"
          delta="+9.2%"
          tone="ink"
        />
        <MetricCard label="Net revenue" value="$13,140" delta="After fees" />
      </div>
      <div className="mt-7 grid gap-7 lg:grid-cols-[1.45fr_.8fr]">
        <section className="rounded-2xl border border-ink/10 bg-white/65 p-6">
          <SectionMarker number="01">Revenue by month</SectionMarker>
          {/* Fix: TrendChart is missing */}
          {/* <TrendChart
						data={revenueMonths}
						dataKey="revenue"
						valuePrefix="$"
					/> */}
        </section>
        <section className="rounded-2xl border border-ink/10 bg-white/65 p-6">
          <SectionMarker number="02">Income mix</SectionMarker>
          {/* Fix: GenreChart is missing */}
          {/* <GenreChart
						data={[
							{ name: "Sales", value: 78, color: "#1F6B59" },
							{ name: "Rentals", value: 22, color: "#D8B578" },
						]}
					/> */}
          <div className="flex justify-center gap-4 text-xs font-bold">
            <span className="text-library">● Sales 78%</span>
            <span className="text-ink/55">● Rentals 22%</span>
          </div>
        </section>
      </div>
      <section className="mt-7 overflow-x-auto rounded-2xl border border-ink/10 bg-white/65">
        <table className="min-w-175 w-full text-left">
          <thead className="border-b border-ink/10 text-[10px] font-extrabold uppercase tracking-[.14em] text-ink/45">
            <tr>
              <th className="px-5 py-4">Date</th>
              <th className="px-5 py-4">Type</th>
              <th className="px-5 py-4">Reference</th>
              <th className="px-5 py-4">Customer</th>
              <th className="px-5 py-4">Amount</th>
              <th className="px-5 py-4">Status</th>
            </tr>
          </thead>
          <tbody>
            {[
              [
                "28 Aug",
                "Sale",
                "BKY-10482",
                "Customer record",
                "$34.50",
                "Processing",
              ],
              [
                "27 Aug",
                "Rental",
                "RNT-0408",
                "Customer record",
                "$3.20",
                "Completed",
              ],
              [
                "26 Aug",
                "Sale",
                "BKY-10477",
                "Customer record",
                "$19.00",
                "Completed",
              ],
            ].map((row) => (
              <tr key={row[2]} className="border-b border-ink/7 last:border-0">
                {row.slice(0, 5).map((cell, index) => (
                  <td key={index} className="px-5 py-4 text-sm">
                    {cell}
                  </td>
                ))}
                <td className="px-5 py-4">
                  <StatusBadge status={row[5]} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
