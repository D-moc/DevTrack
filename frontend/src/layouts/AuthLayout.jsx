
import { Outlet } from "react-router-dom";
import {
  CheckCircle2,
  GitBranch,
  ListChecks,
  BarChart3,
} from "lucide-react";

import Logo from "../components/common/Logo";

const features = [
  {
    icon: GitBranch,
    title: "Organize your projects",
    description: "Keep your development work in one place.",
  },
  {
    icon: ListChecks,
    title: "Track every issue",
    description: "Manage bugs, features and tasks efficiently.",
  },
  {
    icon: BarChart3,
    title: "Monitor your progress",
    description: "Understand your workflow with clear insights.",
  },
];

export default function AuthLayout() {
  return (
    <div className="grid min-h-screen bg-white lg:grid-cols-2">
      <div className="flex flex-col px-6 py-8 sm:px-12">
        <Logo />

        <main className="flex flex-1 items-center justify-center py-12">
          <div className="w-full max-w-sm">
            <Outlet />
          </div>
        </main>

        <p className="text-center text-xs text-slate-400">
          © {new Date().getFullYear()} DevTrack
        </p>
      </div>

      <aside className="relative hidden overflow-hidden bg-slate-950 p-16 text-white lg:flex lg:flex-col lg:justify-center">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-indigo-600/20 blur-3xl" />

        <div className="relative mx-auto max-w-lg">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-indigo-300">
            <CheckCircle2 size={14} />
            Built for developers
          </div>

          <h2 className="text-4xl font-semibold leading-tight tracking-tight xl:text-5xl">
            Less chaos.
            <br />
            More progress.
          </h2>

          <p className="mt-5 leading-relaxed text-slate-400">
            A simple workspace to organize projects, track
            software issues and build better products.
          </p>

          <div className="mt-12 space-y-7">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="flex items-start gap-4"
              >
                <div className="rounded-lg bg-white/10 p-3 text-indigo-300">
                  <feature.icon size={20} />
                </div>

                <div>
                  <h3 className="text-sm font-medium">
                    {feature.title}
                  </h3>

                  <p className="mt-1 text-sm text-slate-400">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}
