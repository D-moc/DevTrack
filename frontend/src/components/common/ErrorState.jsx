
import { AlertCircle, RefreshCw } from "lucide-react";
import Button from "./Button";

export default function ErrorState({
  message = "Something went wrong.",
  onRetry,
}) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center rounded-xl border border-red-100 bg-white px-6 py-12 text-center"
    >
      <AlertCircle size={32} className="text-red-500" />

      <h3 className="mt-4 font-semibold text-slate-900">
        Unable to load data
      </h3>

      <p className="mt-2 text-sm text-slate-500">
        {message}
      </p>

      {onRetry && (
        <Button
          variant="secondary"
          className="mt-5"
          onClick={onRetry}
        >
          <RefreshCw size={16} />
          Try again
        </Button>
      )}
    </div>
  );
}
