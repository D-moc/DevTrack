
import { useEffect, useState } from "react";

import {
  FolderKanban,
  ListTodo,
  CircleAlert,
  CircleCheck,
  RefreshCw,
} from "lucide-react";

import useAuth from "../hooks/useAuth";
import dashboardService from "../services/dashboardService";
import getErrorMessage from "../utils/getErrorMessage";

import Button from "../components/common/Button";
import Loader from "../components/common/Loader";
import PageHeader from "../components/common/PageHeader";
import ErrorState from "../components/common/ErrorState";

import StatCard from "../components/dashboard/StatCard";
import StatusChart from "../components/dashboard/StatusChart";
import PriorityChart from "../components/dashboard/PriorityChart";
import RecentIssues from "../components/dashboard/RecentIssues";

export default function Dashboard() {
  const { user } = useAuth();

  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    let active = true;

    const fetchStats = async () => {
      try {
        setLoading(true);
        setError(null);

        const data = await dashboardService.getStats();

        if (active) {
          setStats(data);
        }
      } catch (error) {
        if (active) {
          setError(getErrorMessage(error));
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchStats();

    return () => {
      active = false;
    };
  }, [refreshKey]);

  const refreshDashboard = () => {
    setRefreshKey((previous) => previous + 1);
  };

  const firstName =
    user?.name?.split(" ")[0] || "User";

  const completionRate = Math.min(
    100,
    Math.max(0, stats?.completionRate || 0)
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        description={`Welcome back, ${firstName}. Here's your workspace overview.`}
        action={
          <Button
            variant="secondary"
            onClick={refreshDashboard}
            disabled={loading}
          >
            <RefreshCw
              size={16}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </Button>
        }
      />

      {loading ? (
        <Loader message="Loading dashboard..." />
      ) : error ? (
        <ErrorState
          message={error}
          onRetry={refreshDashboard}
        />
      ) : stats ? (
        <>
          {/* Statistics cards */}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              title="Total Projects"
              value={stats.totalProjects}
              icon={FolderKanban}
              color="bg-indigo-50 text-indigo-600"
              description="Projects in your workspace"
            />

            <StatCard
              title="Total Issues"
              value={stats.totalIssues}
              icon={ListTodo}
              color="bg-blue-50 text-blue-600"
              description="All reported issues"
            />

            <StatCard
              title="Open Issues"
              value={stats.openIssues}
              icon={CircleAlert}
              color="bg-amber-50 text-amber-600"
              description={`${stats.inProgressIssues} currently in progress`}
            />

            <StatCard
              title="Completed Issues"
              value={stats.completedIssues}
              icon={CircleCheck}
              color="bg-emerald-50 text-emerald-600"
              description="Resolved and closed issues"
            />
          </div>

          {/* Completion progress */}

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="font-semibold text-slate-900">
                  Overall completion
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Track progress across all your projects
                </p>
              </div>

              <span className="text-2xl font-bold text-brand-600">
                {completionRate}%
              </span>
            </div>

            <div
              role="progressbar"
              aria-label="Overall issue completion"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={completionRate}
              className="mt-5 h-2.5 overflow-hidden rounded-full bg-slate-100"
            >
              <div
                className="h-full rounded-full bg-brand-600 transition-all duration-500"
                style={{
                  width: `${completionRate}%`,
                }}
              />
            </div>

            <p className="mt-3 text-sm text-slate-500">
              {stats.completedIssues} of{" "}
              {stats.totalIssues} issues completed
            </p>
          </div>

          {/* Charts */}

          <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
            <StatusChart byStatus={stats.byStatus} />

            <PriorityChart
              byPriority={stats.byPriority}
            />
          </div>

          {/* Recent issues */}

          <RecentIssues
            issues={stats.recentIssues}
          />
        </>
      ) : (
        <ErrorState
          message="Dashboard data is unavailable."
          onRetry={refreshDashboard}
        />
      )}
    </div>
  );
}
