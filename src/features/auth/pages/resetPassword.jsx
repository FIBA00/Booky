/* Booky — Modern Library Atelier auth: clear, calm forms give account actions a reliable home. */

import { toast } from "sonner";

// ! internal imports
import AuthLayout from "./authLayout.jsx";
import PrimaryButton from "../../../components/buttonPrimary.jsx";

export default function ResetPasswordPage() {
  return (
    <AuthLayout quote="A new page starts with a new key.">
      <p className="text-[10px] font-extrabold uppercase tracking-[.18em] text-library">
        Set a password
      </p>
      <h1 className="display mt-3 text-5xl">Choose a strong return.</h1>
      <p className="mt-3 text-sm leading-6 text-ink/60">
        Use the secure link from your email to set a new password.
      </p>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          toast.success("Password reset endpoint is ready to connect.");
        }}
        className="mt-8 space-y-5"
      >
        <label className="block">
          <span className="mb-2 block text-xs font-extrabold">
            New password
          </span>
          <input
            type="password"
            minLength="8"
            required
            className="w-full rounded-xl border border-ink/14 bg-white/70 px-4 py-3 text-sm outline-none focus:border-library"
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-xs font-extrabold">
            Confirm password
          </span>
          <input
            type="password"
            minLength="8"
            required
            className="w-full rounded-xl border border-ink/14 bg-white/70 px-4 py-3 text-sm outline-none focus:border-library"
          />
        </label>
        <PrimaryButton icon={null} className="w-full">
          Save new password
        </PrimaryButton>
      </form>
    </AuthLayout>
  );
}
