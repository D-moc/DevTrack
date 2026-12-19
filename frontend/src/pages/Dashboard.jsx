
import { LayoutDashboard } from "lucide-react";
import useAuth from "../hooks/useAuth";

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Dashboard
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Welcome back, {user?.name?.split(" ")[0]}.
          Here's your workspace overview.
        </p>
      </div>

      <div className="flex flex-col items-center rounded-xl border border-slate-200 bg-white px-6 py-20 text-center">
        <div className="rounded-xl bg-brand-50 p-4 text-brand-600">
          <LayoutDashboard size={28} />
        </div>

        <h2 className="mt-4 font-semibold">
          Your workspace is ready
        </h2>

        <p className="mt-2 max-w-sm text-sm text-slate-500">
          Authentication is connected. Dashboard statistics
          and project insights will be added next.
        </p>
      </div>
    </div>
  );
}
