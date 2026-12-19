
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-6 text-center">
      <p className="text-7xl font-bold text-brand-600">
        404
      </p>

      <h1 className="mt-5 text-2xl font-semibold">
        Page not found
      </h1>

      <p className="mt-2 text-sm text-slate-500">
        The page you are looking for does not exist.
      </p>

      <Link
        to="/"
        className="mt-7 inline-flex items-center gap-2 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-700"
      >
        <ArrowLeft size={16} />
        Back to home
      </Link>
    </div>
  );
}
