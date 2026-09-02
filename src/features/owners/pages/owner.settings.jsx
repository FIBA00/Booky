/* Booky — Modern Library Atelier tenant surfaces: operational clarity with a bookstore’s tactile character. */

import { toast } from "sonner";

// ! internal imports
import PrimaryButton from "../../../components/buttonPrimary.jsx";
import PageHeader from "../../../components/pageHeader.jsx";

export function SettingsPage() {
  return (
    <div className="enter">
      <PageHeader
        eyebrow="Tenant settings"
        title="How Addis Books appears in Booky"
        description="Tenant identity, operational defaults, and member access are ready to be managed by the connected tenant service."
      />
      <div className="grid gap-7 lg:grid-cols-[1fr_.7fr]">
        <form
          onSubmit={(event) => {
            event.preventDefault();
            toast.success("Tenant settings are ready to save to the backend.");
          }}
          className="rounded-2xl border border-ink/10 bg-white/65 p-6"
        >
          <h2 className="display text-3xl">Store identity</h2>
          <div className="mt-6 grid gap-5">
            {[
              ["Store name", "Addis Books"],
              ["Public email", "hello@addisbooks.example"],
              ["Collection address", "Bole, Addis Ababa"],
            ].map(([label, value]) => (
              <label key={label}>
                <span className="mb-2 block text-xs font-extrabold">
                  {label}
                </span>
                <input
                  defaultValue={value}
                  className="w-full rounded-xl border border-ink/12 bg-paper px-3 py-3 text-sm outline-none focus:border-library"
                />
              </label>
            ))}
          </div>
          <PrimaryButton icon={null} className="mt-6">
            Save changes
          </PrimaryButton>
        </form>
        <section className="rounded-2xl bg-ink p-6 text-white">
          <p className="text-[10px] font-extrabold uppercase tracking-[.16em] text-gold">
            Current tenant
          </p>
          <h2 className="display mt-3 text-4xl">Addis Books</h2>
          <p className="mt-4 text-sm leading-7 text-white/60">
            Tenant isolation is maintained by the server. The frontend keeps the
            active tenant visible and scopes every management route accordingly.
          </p>
          <button
            onClick={() =>
              toast.message(
                "Tenant switching will request the user’s available tenant memberships.",
              )
            }
            className="mt-7 rounded-xl border border-white/15 px-4 py-3 text-sm font-extrabold"
          >
            Switch tenant
          </button>
        </section>
      </div>
    </div>
  );
}
