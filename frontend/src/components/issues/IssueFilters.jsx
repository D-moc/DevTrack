
import { Search, RotateCcw } from "lucide-react";

import Button from "../common/Button";

import {
  ISSUE_STATUSES,
  ISSUE_PRIORITIES,
  ISSUE_TYPES,
  SORT_OPTIONS,
} from "../../utils/constants";

const selectClass =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100";

export default function IssueFilters({
  filters,
  projects,
  onChange,
  onReset,
}) {
  const fields = [
    {
      name: "project",
      label: "Project",
      placeholder: "All projects",
      options: projects.map((project) => ({
        value: project._id,
        label: project.name,
      })),
    },
    {
      name: "status",
      label: "Status",
      placeholder: "All statuses",
      options: ISSUE_STATUSES,
    },
    {
      name: "priority",
      label: "Priority",
      placeholder: "All priorities",
      options: ISSUE_PRIORITIES,
    },
    {
      name: "type",
      label: "Type",
      placeholder: "All types",
      options: ISSUE_TYPES,
    },
    {
      name: "sort",
      label: "Sort by",
      options: SORT_OPTIONS,
    },
  ];

  return (
    <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="search"
            aria-label="Search issues"
            placeholder="Search issues by title or description..."
            value={filters.search}
            maxLength={100}
            onChange={(event) =>
              onChange("search", event.target.value)
            }
            className="w-full rounded-lg border border-slate-300 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
          />
        </div>

        <Button variant="secondary" onClick={onReset}>
          <RotateCcw size={16} />
          Reset filters
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-5">
        {fields.map((field) => (
          <div key={field.name}>
            <label
              htmlFor={`filter-${field.name}`}
              className="mb-1.5 block text-xs font-medium text-slate-500"
            >
              {field.label}
            </label>

            <select
              id={`filter-${field.name}`}
              value={filters[field.name]}
              onChange={(event) =>
                onChange(field.name, event.target.value)
              }
              className={selectClass}
            >
              {field.placeholder && (
                <option value="">
                  {field.placeholder}
                </option>
              )}

              {field.options.map((option) => (
                <option
                  key={option.value}
                  value={option.value}
                >
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>
    </div>
  );
}
