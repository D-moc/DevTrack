
import { Link } from "react-router-dom";
import { ArrowRight, ListTodo } from "lucide-react";

import Badge from "../common/Badge";
import { formatDate } from "../../utils/formatters";

export default function RecentIssues({ issues = [] }) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between gap-3 border-b border-slate-200 p-5">
        <div>
          <h2 className="font-semibold text-slate-900">
            Recent issues
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Your latest reported issues
          </p>
        </div>

        <Link
          to="/issues"
          className="flex shrink-0 items-center gap-1 text-sm font-medium text-brand-600 hover:text-brand-700"
        >
          View all
          <ArrowRight size={16} />
        </Link>
      </div>

      {issues.length === 0 ? (
        <div className="flex flex-col items-center px-6 py-12 text-center">
          <ListTodo
            size={32}
            className="text-slate-300"
          />

          <p className="mt-3 font-medium text-slate-700">
            No recent issues
          </p>

          <p className="mt-1 text-sm text-slate-500">
            Issues will appear here once you create them.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-3 font-medium">
                  Issue
                </th>

                <th className="px-5 py-3 font-medium">
                  Type
                </th>

                <th className="px-5 py-3 font-medium">
                  Priority
                </th>

                <th className="px-5 py-3 font-medium">
                  Status
                </th>

                <th className="whitespace-nowrap px-5 py-3 font-medium">
                  Created
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {issues.map((issue) => (
                <tr
                  key={issue._id}
                  className="hover:bg-slate-50"
                >
                  <td className="min-w-48 px-5 py-4">
                    <p className="font-medium text-slate-900">
                      {issue.title}
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      {issue.project?.name ||
                        "Unknown project"}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <Badge
                      value={issue.type}
                      variant="type"
                    />
                  </td>

                  <td className="px-5 py-4">
                    <Badge
                      value={issue.priority}
                      variant="priority"
                    />
                  </td>

                  <td className="px-5 py-4">
                    <Badge value={issue.status} />
                  </td>

                  <td className="whitespace-nowrap px-5 py-4 text-slate-500">
                    {formatDate(issue.createdAt)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
