import { AlertCircle } from "lucide-react";

// ! Internal imports
import SecondaryButton from "./buttonSecondary.jsx";

export default function ErrorState({ retry }) {
  return (
    <div className="rounded-2xl border border-sienna/20 bg-[#fbf1ed] p-7 text-center">
      <AlertCircle className="mx-auto text-sienna" />
      <h3 className="mt-3 font-bold">That page could not be reached.</h3>
      <p className="mt-1 text-sm text-ink/60">
        Please check your connection and try again.
      </p>
      {retry && (
        <SecondaryButton className="mt-4" onClick={retry}>
          Try again
        </SecondaryButton>
      )}
    </div>
  );
}
