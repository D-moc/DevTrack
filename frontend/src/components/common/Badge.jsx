
import {
  STATUS_COLORS,
  PRIORITY_COLORS,
  TYPE_COLORS,
} from "../../utils/constants";

import { formatLabel } from "../../utils/formatters";

const colorMaps = {
  status: STATUS_COLORS,
  priority: PRIORITY_COLORS,
  type: TYPE_COLORS,
};

export default function Badge({ value, variant = "status" }) {
  const color =
    colorMaps[variant]?.[value] ||
    "bg-slate-100 text-slate-600";

  return (
    <span
      className={`inline-flex items-center whitespace-nowrap
        rounded-full px-2.5 py-1 text-xs font-medium ${color}`}
    >
      {formatLabel(value)}
    </span>
  );
}
