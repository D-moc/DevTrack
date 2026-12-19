
import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import Button from "./Button";

export default function Pagination({
  pagination,
  onPageChange,
  onLimitChange,
  loading = false,
}) {
  const {
    total = 0,
    page = 1,
    limit = 10,
    totalPages = 0,
  } = pagination;

  const start =
    total === 0 ? 0 : (page - 1) * limit + 1;

  const end = Math.min(page * limit, total);

  return (
    <div className="flex flex-col items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row">
      <p className="text-sm text-slate-500">
        Showing{" "}
        <span className="font-medium text-slate-700">
          {start}–{end}
        </span>{" "}
        of{" "}
        <span className="font-medium text-slate-700">
          {total}
        </span>{" "}
        issues
      </p>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <select
          aria-label="Issues per page"
          value={limit}
          disabled={loading}
          onChange={(event) =>
            onLimitChange(Number(event.target.value))
          }
          className="rounded-lg border border-slate-300 bg-white px-2 py-2 text-sm text-slate-600"
        >
          {[5, 10, 20, 50].map((size) => (
            <option key={size} value={size}>
              {size} / page
            </option>
          ))}
        </select>

        <Button
          variant="secondary"
          disabled={loading || page <= 1}
          onClick={() => onPageChange(page - 1)}
          aria-label="Previous page"
        >
          <ChevronLeft size={16} />
        </Button>

        <span className="text-sm font-medium text-slate-600">
          {page} / {Math.max(1, totalPages)}
        </span>

        <Button
          variant="secondary"
          disabled={
            loading ||
            totalPages === 0 ||
            page >= totalPages
          }
          onClick={() => onPageChange(page + 1)}
          aria-label="Next page"
        >
          <ChevronRight size={16} />
        </Button>
      </div>
    </div>
  );
}
