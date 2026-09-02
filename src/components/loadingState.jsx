import { LoaderCircle } from "lucide-react";

export default function LoadingState() {
    return (
      <div className="flex min-h-60 items-center justify-center text-library">
        <LoaderCircle className="animate-spin" size={26} />
        <span className="ml-3 text-sm font-bold">Opening your next chapter…</span>
      </div>
    );
  }