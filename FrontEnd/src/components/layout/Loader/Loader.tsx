import { Loader2 } from "lucide-react";

export function Loader() {
  return (
    <div
      className="flex min-h-[60vh] w-full items-center justify-center"
      role="status"
      aria-label="Loading"
    >
      <Loader2 className="h-10 w-10 animate-spin text-primary" />
    </div>
  );
}
