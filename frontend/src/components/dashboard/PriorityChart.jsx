
import {
  BarChart,
  Bar,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import {
  ISSUE_PRIORITIES,
  PRIORITY_CHART_COLORS,
} from "../../utils/constants";

export default function PriorityChart({ byPriority = {} }) {
  const data = ISSUE_PRIORITIES.map((priority) => ({
    name: priority.label,
    value: byPriority[priority.value] || 0,
    color: PRIORITY_CHART_COLORS[priority.value],
  }));

  const total = data.reduce(
    (sum, item) => sum + item.value,
    0
  );

  return (
    <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="font-semibold text-slate-900">
        Issue priority
      </h2>

      <p className="mt-1 text-sm text-slate-500">
        Distribution of issues by priority level
      </p>

      {total === 0 ? (
        <div className="flex h-80 items-center justify-center text-sm text-slate-400">
          No issues available
        </div>
      ) : (
        <div className="mt-6 h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{
                top: 10,
                right: 5,
                left: -20,
                bottom: 5,
              }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#e2e8f0"
              />

              <XAxis
                dataKey="name"
                tickLine={false}
                axisLine={false}
                tick={{
                  fontSize: 12,
                  fill: "#64748b",
                }}
              />

              <YAxis
                allowDecimals={false}
                tickLine={false}
                axisLine={false}
                tick={{
                  fontSize: 12,
                  fill: "#64748b",
                }}
              />

              <Tooltip
                cursor={{ fill: "#f8fafc" }}
                formatter={(value) => [
                  value,
                  "Issues",
                ]}
              />

              <Bar
                dataKey="value"
                radius={[6, 6, 0, 0]}
                maxBarSize={55}
              >
                {data.map((item) => (
                  <Cell
                    key={item.name}
                    fill={item.color}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
