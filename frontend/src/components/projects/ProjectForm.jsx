
import { useState } from "react";

import Modal from "../common/Modal";
import Input from "../common/Input";
import Button from "../common/Button";

import getErrorMessage from "../../utils/getErrorMessage";

export default function ProjectForm({
  project = null,
  onClose,
  onSubmit,
}) {
  const isEditing = Boolean(project);

  const [form, setForm] = useState({
    name: project?.name || "",
    description: project?.description || "",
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

    const name = form.name.trim();
    const description = form.description.trim();

    if (name.length < 2) {
      validationErrors.name =
        "Project name must contain at least 2 characters.";
    } else if (name.length > 100) {
      validationErrors.name =
        "Project name cannot exceed 100 characters.";
    }

    if (description.length > 500) {
      validationErrors.description =
        "Description cannot exceed 500 characters.";
    }

    setErrors(validationErrors);

    return Object.keys(validationErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (submitting || !validateForm()) return;

    try {
      setSubmitting(true);

      await onSubmit({
        name: form.name.trim(),
        description: form.description.trim(),
      });
    } catch (error) {
      setErrors({
        submit: getErrorMessage(error),
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleClose = () => {
    if (!submitting) {
      onClose();
    }
  };

  return (
    <Modal
      open={true}
      onClose={handleClose}
      title={isEditing ? "Edit project" : "Create project"}
      description={
        isEditing
          ? "Update your project information."
          : "Create a workspace for tracking issues and development tasks."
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
          label="Project name"
          name="name"
          placeholder="e.g. DevTrack Development"
          value={form.name}
          onChange={handleChange}
          error={errors.name}
          maxLength={100}
          disabled={submitting}
          required
        />

        <div>
          <label
            htmlFor="project-description"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Description{" "}
            <span className="font-normal text-slate-400">
              (optional)
            </span>
          </label>

          <textarea
            id="project-description"
            name="description"
            rows={4}
            maxLength={500}
            value={form.description}
            onChange={handleChange}
            disabled={submitting}
            placeholder="Describe the purpose of this project..."
            aria-invalid={Boolean(errors.description)}
            className={`w-full resize-y rounded-lg border bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 ${
              errors.description
                ? "border-red-400"
                : "border-slate-300"
            }`}
          />

          <div className="mt-1 flex justify-between gap-2">
            <span className="text-xs text-red-600">
              {errors.description}
            </span>

            <span className="text-xs text-slate-400">
              {form.description.length}/500
            </span>
          </div>
        </div>

        <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
          <Button
            variant="secondary"
            onClick={handleClose}
            disabled={submitting}
          >
            Cancel
          </Button>

          <Button
            type="submit"
            loading={submitting}
          >
            {isEditing ? "Save changes" : "Create project"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
