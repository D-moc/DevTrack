
import { Pencil } from "lucide-react";

import Modal from "../common/Modal";
import Badge from "../common/Badge";
import Button from "../common/Button";

import { formatDate } from "../../utils/formatters";

export default function IssueDetails({
  issue,
  onClose,
  onEdit,
}) {
  return (
    <Modal
      open={true}
      onClose={onClose}
      title="Issue details"
      description={issue.project?.name || "Project"}
    >
      <div className="space-y-5">
        <h3 className="break-words text-xl font-semibold text-slate-900">
          {issue.title}
        </h3>

        <div className="flex flex-wrap gap-2">
          <Badge value={issue.type} variant="type" />
          <Badge
            value={issue.priority}
            variant="priority"
          />
          <Badge value={issue.status} />
        </div>

        <div>
          <h4 className="text-sm font-medium text-slate-700">
            Description
          </h4>

          <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-relaxed text-slate-600">
            {issue.description ||
              "No description provided."}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 rounded-lg bg-slate-50 p-4">
          {[
            ["Project", issue.project?.name],
            ["Reported by", issue.reporter?.name],
            ["Created", formatDate(issue.createdAt)],
            ["Updated", formatDate(issue.updatedAt)],
          ].map(([label, value]) => (
            <div key={label}>
              <p className="text-xs text-slate-500">
                {label}
              </p>

              <p className="mt-1 break-words text-sm font-medium text-slate-800">
                {value || "—"}
              </p>
            </div>
          ))}
        </div>

        <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
          <Button variant="secondary" onClick={onClose}>
            Close
          </Button>

          <Button onClick={() => onEdit(issue)}>
            <Pencil size={16} />
            Edit issue
          </Button>
        </div>
      </div>
    </Modal>
  );
}
