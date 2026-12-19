
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import {
  ISSUE_STATUSES,
  STATUS_CHART_COLORS,
} from "../../utils/constants";

export default function StatusChart({ byStatus = {} }) {
  const data = ISSUE_STATUSES.map((status) => ({
    name: status.label,
    value: byStatus[status.value] || 0,
    color: STATUS_CHART_COLORS[status.value],
  }));

  const total = data.reduce(
    (sum, item) => sum + item.value,
    0
  );

  return (
    <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="font-semibold text-slate-900">
        Issue status
      </h2>

      <p className="mt-1 text-sm text-slate-500">
        Distribution of issues by current status
      </p>

      {total === 0 ? (
        <div className="flex h-64 items-center justify-center text-sm text-slate-400">
          No issues available
        </div>
      ) : (
        <div className="relative mt-4 h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                innerRadius={65}
                outerRadius={95}
                paddingAngle={3}
                stroke="none"
              >
                {data.map((item) => (
                  <Cell
                    key={item.name}
                    fill={item.color}
                  />
                ))}
              </Pie>

              <Tooltip />
            </PieChart>
          </ResponsiveContainer>

          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold text-slate-900">
              {total}
            </span>

            <span className="text-xs text-slate-500">
              Total issues
            </span>
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3">
        {data.map((item) => (
          <div
            key={item.name}
            className="flex items-center justify-between gap-2 rounded-lg bg-slate-50 px-3 py-2"
          >
            <div className="flex items-center gap-2">
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: item.color }}
              />

              <span className="text-xs text-slate-600">
                {item.name}
              </span>
            </div>

            <span className="text-sm font-semibold">
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
