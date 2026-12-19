
import { Loader2 } from "lucide-react";

export default function Loader({
  fullScreen = false,
  message = "Loading...",
}) {
  return (
    <div
      role="status"
      className={`flex flex-col items-center justify-center gap-3 ${
        fullScreen ? "min-h-screen" : "py-16"
      }`}
    >
      <Loader2
        size={28}
        className="animate-spin text-brand-600"
      />

      <p className="text-sm text-slate-500">
        {message}
      </p>
    </div>
  );
}
