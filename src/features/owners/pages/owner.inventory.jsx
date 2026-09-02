import { useQuery } from "@tanstack/react-query";
import { Download, MoreHorizontal } from "lucide-react";
import { toast } from "sonner";

// ? missing imports

import { tenantApi } from "../services/api/bookyApi";

// ! internal imports
import LoadingState from "../../../components/loadingState.jsx";
import PageHeader from "../../../components/pageHeader.jsx";
import SecondaryButton from "../../../components/buttonSecondary.jsx";

export default function InventoryPage() {
  const { data, isLoading } = useQuery({
    queryKey: ["inventory"],
    queryFn: tenantApi.inventory,
  });
  if (isLoading) return <LoadingState />;
  return (
    <div className="enter">
      <PageHeader
        eyebrow="Inventory"
        title="Know what is on the shelf"
        description="A working view of stock, rentals, and availability across the current tenant."
        action={
          <SecondaryButton
            onClick={() =>
              toast.message(
                "Inventory export will use the tenant reporting endpoint.",
              )
            }
          >
            <Download size={16} />
            Export
          </SecondaryButton>
        }
      />
      <div className="overflow-x-auto rounded-2xl border border-ink/10 bg-white/65">
        <table className="min-w-195 w-full text-left">
          <thead className="border-b border-ink/10 text-[10px] font-extrabold uppercase tracking-[.14em] text-ink/45">
            <tr>
              <th className="px-5 py-4">Book</th>
              <th className="px-5 py-4">ISBN</th>
              <th className="px-5 py-4">Total</th>
              <th className="px-5 py-4">Available</th>
              <th className="px-5 py-4">Rented</th>
              <th className="px-5 py-4">Status</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {data.items.map((item) => (
              <tr key={item.id} className="border-b border-ink/7 last:border-0">
                <td className="px-5 py-4 font-extrabold">{item.title}</td>
                <td className="px-5 py-4 text-sm text-ink/60">{item.isbn}</td>
                <td className="px-5 py-4 text-sm">{item.total}</td>
                <td className="px-5 py-4 text-sm font-bold">
                  {item.available}
                </td>
                <td className="px-5 py-4 text-sm">{item.rented}</td>
                <td className="px-5 py-4">
                  <StatusBadge
                    status={item.available < 10 ? "Limited" : "In stock"}
                  />
                </td>
                <td className="px-5 py-4">
                  <button
                    onClick={() =>
                      toast.message(
                        `Bulk actions for ${item.title} are ready for the inventory API.`,
                      )
                    }
                  >
                    <MoreHorizontal size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
