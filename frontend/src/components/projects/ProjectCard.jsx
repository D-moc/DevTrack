
import {
  FolderKanban,
  Pencil,
  Trash2,
  CalendarDays,
  ArrowRight,
} from "lucide-react";

import { Link } from "react-router-dom";
import { formatDate } from "../../utils/formatters";

export default function ProjectCard({
  project,
  onEdit,
  onDelete,
}) {
  return (
    <div className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex items-center justify-between">
        <div className="rounded-xl bg-brand-50 p-3 text-brand-600">
          <FolderKanban size={24} />
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            title="Edit project"
            aria-label={`Edit ${project.name}`}
            onClick={() => onEdit(project)}
            className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-brand-600"
          >
            <Pencil size={16} />
          </button>

          <button
            type="button"
            title="Delete project"
            aria-label={`Delete ${project.name}`}
            onClick={() => onDelete(project)}
            className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      <div className="mt-5 flex-1">
        <h3 className="break-words text-lg font-semibold text-slate-900">
          {project.name}
        </h3>

        <p className="mt-2 line-clamp-3 break-words text-sm leading-relaxed text-slate-500">
          {project.description || "No description provided."}
        </p>
      </div>

      <div className="mt-5 flex items-center gap-2 text-xs text-slate-400">
        <CalendarDays size={14} />
        Created {formatDate(project.createdAt)}
      </div>

      <div className="mt-5 border-t border-slate-100 pt-4">
        <Link
          to={`/issues?project=${project._id}`}
          className="flex items-center justify-between text-sm font-medium text-brand-600 transition-colors hover:text-brand-700"
        >
          View issues
          <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}
