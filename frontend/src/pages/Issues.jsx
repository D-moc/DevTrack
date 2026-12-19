
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ListTodo, Plus } from "lucide-react";
import toast from "react-hot-toast";

import projectService from "../services/projectService";
import issueService from "../services/issueService";

import useDebounce from "../hooks/useDebounce";
import getErrorMessage from "../utils/getErrorMessage";

import Button from "../components/common/Button";
import Loader from "../components/common/Loader";
import PageHeader from "../components/common/PageHeader";
import EmptyState from "../components/common/EmptyState";
import ErrorState from "../components/common/ErrorState";
import ConfirmDialog from "../components/common/ConfirmDialog";
import Pagination from "../components/common/Pagination";

import IssueForm from "../components/issues/IssueForm";
import IssueTable from "../components/issues/IssueTable";
import IssueDetails from "../components/issues/IssueDetails";
import IssueFilters from "../components/issues/IssueFilters";

const DEFAULT_FILTERS = {
  search: "",
  status: "",
  priority: "",
  type: "",
  sort: "newest",
};

export default function Issues() {
  const [searchParams, setSearchParams] = useSearchParams();

  const selectedProject = searchParams.get("project") || "";

  const [projects, setProjects] = useState([]);
  const [issues, setIssues] = useState([]);

  const [filters, setFilters] = useState({
    ...DEFAULT_FILTERS,
  });

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 10,
    totalPages: 0,
  });

  const [projectsLoading, setProjectsLoading] = useState(true);
  const [loading, setLoading] = useState(true);

  const [projectError, setProjectError] = useState(null);
  const [error, setError] = useState(null);

  const [refreshKey, setRefreshKey] = useState(0);

  const [formOpen, setFormOpen] = useState(false);
  const [editingIssue, setEditingIssue] = useState(null);
  const [viewingIssue, setViewingIssue] = useState(null);
  const [deletingIssue, setDeletingIssue] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const debouncedSearch = useDebounce(filters.search, 400);

  const validProject =
    !selectedProject ||
    projects.some(
      (project) => project._id === selectedProject
    );

  // Fetch available projects.

  useEffect(() => {
    let active = true;

    const fetchProjects = async () => {
      try {
        setProjectsLoading(true);
        setProjectError(null);

        const data = await projectService.getAll();

        if (active) {
          setProjects(data);
        }
      } catch (error) {
        if (active) {
          setProjectError(getErrorMessage(error));
        }
      } finally {
        if (active) {
          setProjectsLoading(false);
        }
      }
    };

    fetchProjects();

    return () => {
      active = false;
    };
  }, [refreshKey]);

  // Fetch filtered and paginated issues.

  useEffect(() => {
    if (projectsLoading || projectError || !validProject) {
      return;
    }

    let active = true;

    const fetchIssues = async () => {
      let correctingPage = false;

      try {
        setLoading(true);
        setError(null);

        const data = await issueService.getAll({
          project: selectedProject,
          search: debouncedSearch.trim(),
          status: filters.status,
          priority: filters.priority,
          type: filters.type,
          sort: filters.sort,
          page,
          limit,
        });

        if (!active) return;

        const lastPage = Math.max(
          1,
          data.pagination.totalPages
        );

        // Keep loading during out-of-range page correction
        // to prevent stale issue rows from being displayed.

        if (page > lastPage) {
          correctingPage = true;

          setIssues([]);
          setPage(lastPage);

          return;
        }

        setIssues(data.issues);
        setPagination(data.pagination);
      } catch (error) {
        if (active) {
          setError(getErrorMessage(error));
        }
      } finally {
        if (active && !correctingPage) {
          setLoading(false);
        }
      }
    };

    fetchIssues();

    return () => {
      active = false;
    };
  }, [
    selectedProject,
    debouncedSearch,
    filters.status,
    filters.priority,
    filters.type,
    filters.sort,
    page,
    limit,
    refreshKey,
    projectsLoading,
    projectError,
    validProject,
  ]);

  // Search and filter handlers.

  const handleFilterChange = (name, value) => {
    setPage(1);

    if (name === "project") {
      setSearchParams(
        value ? { project: value } : {}
      );

      return;
    }

    setFilters((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const resetFilters = () => {
    setFilters({ ...DEFAULT_FILTERS });
    setSearchParams({});
    setPage(1);
  };

  const handleLimitChange = (value) => {
    setLimit(value);
    setPage(1);
  };

  const refreshIssues = () => {
    setLoading(true);
    setRefreshKey((previous) => previous + 1);
  };

  // Create and edit forms.

  const openCreateForm = () => {
    setEditingIssue(null);
    setFormOpen(true);
  };

  const openEditForm = (issue) => {
    setViewingIssue(null);
    setEditingIssue(issue);
    setFormOpen(true);
  };

  const closeForm = () => {
    setFormOpen(false);
    setEditingIssue(null);
  };

  // Create or update an issue.

  const handleSubmit = async (data) => {
    if (editingIssue) {
      await issueService.update(
        editingIssue._id,
        data
      );

      toast.success("Issue updated successfully.");
    } else {
      await issueService.create(data);

      toast.success("Issue created successfully.");

      setPage(1);
    }

    closeForm();
    refreshIssues();
  };

  // Delete an issue.

  const handleDelete = async () => {
    if (!deletingIssue || deleting) return;

    try {
      setDeleting(true);

      await issueService.remove(deletingIssue._id);

      // Immediately remove the deleted issue from local state.

      setIssues((previous) =>
        previous.filter(
          (issue) => issue._id !== deletingIssue._id
        )
      );

      setDeletingIssue(null);

      toast.success("Issue deleted successfully.");

      refreshIssues();
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setDeleting(false);
    }
  };

  const hasFilters = Boolean(
    selectedProject ||
    filters.search ||
    filters.status ||
    filters.priority ||
    filters.type
  );

  const isSearching =
    filters.search !== debouncedSearch;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Issues"
        description="Track bugs, feature requests and development tasks."
        action={
          <Button
            onClick={openCreateForm}
            disabled={
              projectsLoading ||
              Boolean(projectError) ||
              projects.length === 0
            }
          >
            <Plus size={18} />
            New issue
          </Button>
        }
      />

      {projectsLoading ? (
        <Loader message="Loading workspace..." />
      ) : projectError ? (
        <ErrorState
          message={projectError}
          onRetry={refreshIssues}
        />
      ) : projects.length === 0 ? (
        <EmptyState
          icon={ListTodo}
          title="Create a project first"
          description="Issues must belong to a project. Create your first project to start tracking your development work."
          action={
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-700"
            >
              <Plus size={16} />
              Go to projects
            </Link>
          }
        />
      ) : (
        <>
          <IssueFilters
            filters={{
              ...filters,
              project: selectedProject,
            }}
            projects={projects}
            onChange={handleFilterChange}
            onReset={resetFilters}
          />

          {!validProject ? (
            <EmptyState
              icon={ListTodo}
              title="Project unavailable"
              description="This project does not exist or is not available in your workspace."
              action={
                <Button
                  variant="secondary"
                  onClick={resetFilters}
                >
                  Clear project filter
                </Button>
              }
            />
          ) : loading || isSearching ? (
            <Loader message="Loading issues..." />
          ) : error ? (
            <ErrorState
              message={error}
              onRetry={refreshIssues}
            />
          ) : issues.length === 0 ? (
            <EmptyState
              icon={ListTodo}
              title={
                hasFilters
                  ? "No matching issues"
                  : "No issues yet"
              }
              description={
                hasFilters
                  ? "Try adjusting your search or filters."
                  : "Create your first issue to start tracking bugs, features and tasks."
              }
              action={
                hasFilters ? (
                  <Button
                    variant="secondary"
                    onClick={resetFilters}
                  >
                    Reset filters
                  </Button>
                ) : (
                  <Button onClick={openCreateForm}>
                    <Plus size={16} />
                    Create issue
                  </Button>
                )
              }
            />
          ) : (
            <>
              <IssueTable
                issues={issues}
                onView={setViewingIssue}
                onEdit={openEditForm}
                onDelete={setDeletingIssue}
              />

              <Pagination
                pagination={pagination}
                onPageChange={setPage}
                onLimitChange={handleLimitChange}
                loading={loading}
              />
            </>
          )}
        </>
      )}

      {formOpen && (
        <IssueForm
          key={editingIssue?._id || "new-issue"}
          issue={editingIssue}
          projects={projects}
          defaultProject={
            validProject ? selectedProject : ""
          }
          onClose={closeForm}
          onSubmit={handleSubmit}
        />
      )}

      {viewingIssue && (
        <IssueDetails
          issue={viewingIssue}
          onClose={() => setViewingIssue(null)}
          onEdit={openEditForm}
        />
      )}

      {deletingIssue && (
        <ConfirmDialog
          open={true}
          title="Delete issue?"
          message={`Are you sure you want to delete "${deletingIssue.title}"? This action cannot be undone.`}
          onClose={() => setDeletingIssue(null)}
          onConfirm={handleDelete}
          loading={deleting}
          confirmText="Delete issue"
        />
      )}
    </div>
  );
}
