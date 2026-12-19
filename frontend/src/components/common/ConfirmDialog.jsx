
import { AlertTriangle } from "lucide-react";

import Modal from "./Modal";
import Button from "./Button";

export default function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title = "Confirm deletion",
  message,
  loading = false,
  confirmText = "Delete",
}) {
  return (
    <Modal
      open={open}
      onClose={() => {
        if (!loading) onClose();
      }}
      title={title}
    >
      <div className="flex items-start gap-3">
        <div className="rounded-full bg-red-50 p-3">
          <AlertTriangle
            size={22}
            className="text-red-600"
          />
        </div>

        <p className="pt-1 text-sm leading-relaxed text-slate-600">
          {message}
        </p>
      </div>

      <div className="mt-6 flex justify-end gap-3">
        <Button
          variant="secondary"
          onClick={onClose}
          disabled={loading}
        >
          Cancel
        </Button>

        <Button
          variant="danger"
          onClick={onConfirm}
          loading={loading}
        >
          {confirmText}
        </Button>
      </div>
    </Modal>
  );
}
