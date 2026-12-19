
import { useState } from "react";

import Modal from "../common/Modal";
import Input from "../common/Input";
import Button from "../common/Button";

import {
  ISSUE_STATUSES,
  ISSUE_PRIORITIES,
  ISSUE_TYPES,
} from "../../utils/constants";

import getErrorMessage from "../../utils/getErrorMessage";

const selectClass =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100 disabled:bg-slate-100";

export default function IssueForm({
  issue = null,
  projects = [],
  defaultProject = "",
  onClose,
  onSubmit,
}) {
  const isEditing = Boolean(issue);

  const [form, setForm] = useState({
    title: issue?.title || "",
    description: issue?.description || "",
    project:
      issue?.project?._id ||
      issue?.project ||
      defaultProject ||
      projects[0]?._id ||
      "",
    type: issue?.type || "BUG",
    priority: issue?.priority || "MEDIUM",
    status: issue?.status || "OPEN",
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
      submit: "",
    }));
  };

  const validateForm = () => {
    const validationErrors = {};

    if (form.title.trim().length < 3) {
      validationErrors.title =
        "Title must contain at least 3 characters.";
    } else if (form.title.trim().length > 150) {
      validationErrors.title =
        "Title cannot exceed 150 characters.";
    }

    if (form.description.trim().length > 2000) {
      validationErrors.description =
        "Description cannot exceed 2000 characters.";
    }

    if (!isEditing && !form.project) {
      validationErrors.project =
        "Please select a project.";
    }

    setErrors(validationErrors);

    return Object.keys(validationErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (submitting || !validateForm()) return;

    try {
      setSubmitting(true);

      const payload = {
        title: form.title.trim(),
        description: form.description.trim(),
        type: form.type,
        priority: form.priority,
        status: form.status,
      };

      if (!isEditing) {
        payload.project = form.project;
      }

      await onSubmit(payload);
    } catch (error) {
      setErrors({
        submit: getErrorMessage(error),
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleClose = () => {
    if (!submitting) onClose();
  };

  return (
    <Modal
      open={true}
      onClose={handleClose}
      title={isEditing ? "Edit issue" : "Create issue"}
      description={
        isEditing
          ? "Update the issue information and progress."
          : "Report a bug, request a feature or create a task."
      }
    >
      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >
        {errors.submit && (
          <div
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
          >
            {errors.submit}
          </div>
        )}

        <Input
          label="Issue title"
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="e.g. Login button not responding"
          error={errors.title}
          maxLength={150}
          disabled={submitting}
          required
        />

        <div>
          <label
            htmlFor="issue-project"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Project
          </label>

          <select
            id="issue-project"
            name="project"
            value={form.project}
            onChange={handleChange}
            disabled={isEditing || submitting}
            className={selectClass}
            required
          >
            <option value="">Select a project</option>

            {projects.map((project) => (
              <option
                key={project._id}
                value={project._id}
              >
                {project.name}
              </option>
            ))}
          </select>

          {errors.project && (
            <p className="mt-1 text-xs text-red-600">
              {errors.project}
            </p>
          )}

          {isEditing && (
            <p className="mt-1 text-xs text-slate-400">
              An existing issue cannot be moved to another project.
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="issue-description"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Description (optional)
          </label>

          <textarea
            id="issue-description"
            name="description"
            rows={4}
            maxLength={2000}
            value={form.description}
            onChange={handleChange}
            disabled={submitting}
            placeholder="Provide additional details..."
            className={`${selectClass} resize-y`}
          />

          <div className="mt-1 flex justify-between">
            <span className="text-xs text-red-600">
              {errors.description}
            </span>

            <span className="text-xs text-slate-400">
              {form.description.length}/2000
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {[
            {
              name: "type",
              label: "Type",
              options: ISSUE_TYPES,
            },
            {
              name: "priority",
              label: "Priority",
              options: ISSUE_PRIORITIES,
            },
            {
              name: "status",
              label: "Status",
              options: ISSUE_STATUSES,
            },
          ].map((field) => (
            <div key={field.name}>
              <label
                htmlFor={`issue-${field.name}`}
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                {field.label}
              </label>

              <select
                id={`issue-${field.name}`}
                name={field.name}
                value={form[field.name]}
                onChange={handleChange}
                disabled={submitting}
                className={selectClass}
              >
                {field.options.map((option) => (
                  <option
                    key={option.value}
                    value={option.value}
                  >
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>

        <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
          <Button
            variant="secondary"
            onClick={handleClose}
            disabled={submitting}
          >
            Cancel
          </Button>

          <Button type="submit" loading={submitting}>
            {isEditing ? "Save changes" : "Create issue"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
