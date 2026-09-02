import { toast } from "sonner";

// ! internal imports
import PrimaryButton from "../../../components/buttonPrimary.jsx";
import PageHeader from "../../../components/pageHeader.jsx";

export default function TenantBookEditorPage() {
  return (
    <div className="enter">
      <PageHeader
        eyebrow="Tenant catalog"
        title="Add a book"
        description="Create a complete listing with pricing, availability, and inventory controls."
      />
      <form
        onSubmit={(event) => {
          event.preventDefault();
          toast.success(
            "Book data is ready to submit to the tenant catalog service.",
          );
        }}
        className="grid gap-7 lg:grid-cols-[1fr_320px]"
      >
        <section className="rounded-2xl border border-ink/10 bg-white/65 p-6">
          <div className="grid gap-5 sm:grid-cols-2">
            {[
              ["Title", "text"],
              ["Author", "text"],
              ["ISBN", "text"],
              ["Publisher", "text"],
              ["Sale price", "number"],
              ["Rental price", "number"],
            ].map(([label, type]) => (
              <label key={label}>
                <span className="mb-2 block text-xs font-extrabold">
                  {label}
                </span>
                <input
                  required
                  type={type}
                  className="w-full rounded-xl border border-ink/12 bg-paper px-3 py-3 text-sm outline-none focus:border-library"
                />
              </label>
            ))}
            <label className="sm:col-span-2">
              <span className="mb-2 block text-xs font-extrabold">
                Description
              </span>
              <textarea
                rows="5"
                className="w-full resize-none rounded-xl border border-ink/12 bg-paper px-3 py-3 text-sm outline-none focus:border-library"
              />
            </label>
          </div>
        </section>
        <aside className="h-fit rounded-2xl border border-ink/10 bg-ink p-6 text-white">
          <p className="text-[10px] font-extrabold uppercase tracking-[.15em] text-white/45">
            Availability
          </p>
          <label className="mt-5 flex items-center justify-between text-sm font-bold">
            Offer for sale{" "}
            <input type="checkbox" defaultChecked className="accent-gold" />
          </label>
          <label className="mt-4 flex items-center justify-between text-sm font-bold">
            Offer for rental{" "}
            <input type="checkbox" defaultChecked className="accent-gold" />
          </label>
          <label className="mt-5 block">
            <span className="text-xs text-white/60">Initial inventory</span>
            <input
              type="number"
              min="0"
              defaultValue="12"
              className="mt-2 w-full rounded-xl border border-white/15 bg-white/8 px-3 py-3 text-sm outline-none"
            />
          </label>
          <PrimaryButton
            icon={null}
            className="mt-7 w-full bg-gold text-ink hover:bg-white"
          >
            Save book
          </PrimaryButton>
        </aside>
      </form>
    </div>
  );
}
