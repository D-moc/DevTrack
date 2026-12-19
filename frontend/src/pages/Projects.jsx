
import { FolderKanban } from "lucide-react";

export default function Projects() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Projects
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Organize and manage your development projects.
        </p>
      </div>

      <div className="flex flex-col items-center rounded-xl border border-slate-200 bg-white py-20 text-center">
        <FolderKanban
          size={36}
          className="text-slate-300"
        />

        <h2 className="mt-4 font-semibold">
          Project management
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          Project management interface coming in Phase 6.
        </p>
      </div>
    </div>
  );
}
