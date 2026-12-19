
import { Layers3 } from "lucide-react";

export default function Logo() {
  return (
    <div className="flex items-center gap-2.5">
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white">
        <Layers3 size={21} strokeWidth={2.2} />
      </div>

      <span className="text-xl font-bold tracking-tight text-slate-900">
        DevTrack
      </span>
    </div>
  );
}
