
import { useEffect, useState } from "react";
import { FolderKanban, Plus } from "lucide-react";
import toast from "react-hot-toast";

import projectService from "../services/projectService";
import getErrorMessage from "../utils/getErrorMessage";

import Button from "../components/common/Button";
import Loader from "../components/common/Loader";
import PageHeader from "../components/common/PageHeader";
import EmptyState from "../components/common/EmptyState";
import ErrorState from "../components/common/ErrorState";
import ConfirmDialog from "../components/common/ConfirmDialog";

import ProjectCard from "../components/projects/ProjectCard";
import ProjectForm from "../components/projects/ProjectForm";

export default function Projects() {
  const [projects, setProjects] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const [formOpen, setFormOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);

  const [deletingProject, setDeletingProject] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // Fetch all projects belonging to the authenticated user.

  useEffect(() => {
    let active = true;

    const fetchProjects = async () => {
      try {
        setLoading(true);
        setError(null);

        const data = await projectService.getAll();

        if (active) {
          setProjects(data);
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

    fetchProjects();

    return () => {
      active = false;
    };
  }, [refreshKey]);

  // Create project.

  const openCreateForm = () => {
    setEditingProject(null);
    setFormOpen(true);
  };

  // Edit project.

  const openEditForm = (project) => {
    setEditingProject(project);
    setFormOpen(true);
  };

  const closeForm = () => {
    setFormOpen(false);
    setEditingProject(null);
  };

  // Handle create and update using the same form.

  const handleSubmit = async (data) => {
    if (editingProject) {
      const updatedProject = await projectService.update(
        editingProject._id,
        data
      );

      setProjects((previous) =>
        previous.map((project) =>
          project._id === updatedProject._id
            ? updatedProject
            : project
        )
      );

      toast.success("Project updated successfully.");
    } else {
      const newProject = await projectService.create(data);

      setProjects((previous) => [
        newProject,
        ...previous,
      ]);

      toast.success("Project created successfully.");
    }

    closeForm();
  };

  // Delete project and associated issues.

  const handleDelete = async () => {
    if (!deletingProject || deleting) return;

    try {
      setDeleting(true);

      const result = await projectService.remove(
        deletingProject._id
      );

      const deletedIssues =
        result.data?.deletedIssues || 0;

      setProjects((previous) =>
        previous.filter(
          (project) =>
            project._id !== deletingProject._id
        )
      );

      setDeletingProject(null);

      toast.success(
        deletedIssues > 0
          ? `Project and ${deletedIssues} associated ${
              deletedIssues === 1 ? "issue" : "issues"
            } deleted.`
          : "Project deleted successfully."
      );
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Projects"
        description="Organize and manage your development projects."
        action={
          <Button
            onClick={openCreateForm}
            disabled={loading || Boolean(error)}
          >
            <Plus size={18} />
            New project
          </Button>
        }
      />

      {loading ? (
        <Loader message="Loading projects..." />
      ) : error ? (
        <ErrorState
          message={error}
          onRetry={() =>
            setRefreshKey((previous) => previous + 1)
          }
        />
      ) : projects.length === 0 ? (
        <EmptyState
          icon={FolderKanban}
          title="No projects yet"
          description="Create your first project to start organizing development tasks, bugs and feature requests."
          action={
            <Button onClick={openCreateForm}>
              <Plus size={18} />
              Create project
            </Button>
          }
        />
      ) : (
        <>
          <p className="text-sm text-slate-500">
            {projects.length}{" "}
            {projects.length === 1 ? "project" : "projects"}
          </p>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard
                key={project._id}
                project={project}
                onEdit={openEditForm}
                onDelete={setDeletingProject}
              />
            ))}

            <button
              type="button"
              onClick={openCreateForm}
              className="flex min-h-56 flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center transition-colors hover:border-brand-500 hover:bg-brand-50/40"
            >
              <div className="rounded-full bg-brand-50 p-3 text-brand-600">
                <Plus size={24} />
              </div>

              <span className="mt-3 font-medium text-slate-700">
                Create project
              </span>

              <span className="mt-1 text-sm text-slate-400">
                Start tracking your work
              </span>
            </button>
          </div>
        </>
      )}

      {formOpen && (
        <ProjectForm
          key={editingProject?._id || "new-project"}
          project={editingProject}
          onClose={closeForm}
          onSubmit={handleSubmit}
        />
      )}

      {deletingProject && (
        <ConfirmDialog
          open={true}
          title="Delete project?"
          message={`Are you sure you want to delete "${deletingProject.name}"? All associated issues will also be permanently deleted. This action cannot be undone.`}
          onClose={() => setDeletingProject(null)}
          onConfirm={handleDelete}
          loading={deleting}
          confirmText="Delete project"
        />
      )}
    </div>
  );
}
