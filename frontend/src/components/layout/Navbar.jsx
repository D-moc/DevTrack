
import { Menu, ChevronRight } from "lucide-react";
import { useLocation } from "react-router-dom";

const pageNames = {
  "/dashboard": "Dashboard",
  "/projects": "Projects",
  "/issues": "Issues",
};

export default function Navbar({ onMenuClick }) {
  const location = useLocation();

  const pageName =
    pageNames[location.pathname] || "Workspace";

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-8">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
        >
          <Menu size={21} />
        </button>

        <div className="flex items-center gap-2 text-sm">
          <span className="hidden text-slate-400 sm:inline">
            Workspace
          </span>

          <ChevronRight
            size={14}
            className="hidden text-slate-300 sm:block"
          />

          <span className="font-medium text-slate-700">
            {pageName}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <span className="h-2 w-2 rounded-full bg-brand-500" />

        <span className="text-xs font-medium text-slate-500">
          Personal workspace
        </span>
      </div>
    </header>
  );
}
