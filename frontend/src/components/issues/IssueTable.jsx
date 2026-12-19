
import {
  Pencil,
  Trash2,
  Eye,
  Bug,
  Sparkles,
  ListTodo,
  Wrench,
} from "lucide-react";

import Badge from "../common/Badge";
import { formatDate } from "../../utils/formatters";

const typeIcons = {
  BUG: Bug,
  FEATURE: Sparkles,
  IMPROVEMENT: Wrench,
  TASK: ListTodo,
};

export default function IssueTable({
  issues,
  onView,
  onEdit,
  onDelete,
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              {[
                "Issue",
                "Project",
                "Type",
                "Priority",
                "Status",
                "Created",
                "Actions",
              ].map((heading) => (
                <th
                  key={heading}
                  scope="col"
                  className="whitespace-nowrap px-4 py-3.5 font-medium"
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {issues.map((issue) => {
              const Icon =
                typeIcons[issue.type] || ListTodo;

              return (
                <tr
                  key={issue._id}
                  className="transition-colors hover:bg-slate-50"
                >
                  <td className="min-w-64 px-4 py-4">
                    <div className="flex items-start gap-3">
                      <div className="rounded-lg bg-slate-100 p-2 text-slate-500">
                        <Icon size={16} />
                      </div>

                      <div className="min-w-0">
                        <button
                          type="button"
                          onClick={() => onView(issue)}
                          className="text-left font-medium text-slate-900 hover:text-brand-600"
                        >
                          {issue.title}
                        </button>

                        <p className="mt-1 max-w-64 truncate text-xs text-slate-500">
                          {issue.description ||
                            "No description"}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="whitespace-nowrap px-4 py-4 text-slate-600">
                    {issue.project?.name ||
                      "Unknown project"}
                  </td>

                  <td className="px-4 py-4">
                    <Badge
                      value={issue.type}
                      variant="type"
                    />
                  </td>

                  <td className="px-4 py-4">
                    <Badge
                      value={issue.priority}
                      variant="priority"
                    />
                  </td>

                  <td className="px-4 py-4">
                    <Badge value={issue.status} />
                  </td>

                  <td className="whitespace-nowrap px-4 py-4 text-slate-500">
                    {formatDate(issue.createdAt)}
                  </td>

                  <td className="px-4 py-4">
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        title="View issue"
                        aria-label={`View ${issue.title}`}
                        onClick={() => onView(issue)}
                        className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-brand-600"
                      >
                        <Eye size={16} />
                      </button>

                      <button
                        type="button"
                        title="Edit issue"
                        aria-label={`Edit ${issue.title}`}
                        onClick={() => onEdit(issue)}
                        className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-brand-600"
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        type="button"
                        title="Delete issue"
                        aria-label={`Delete ${issue.title}`}
                        onClick={() => onDelete(issue)}
                        className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
