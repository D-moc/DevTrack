
import mongoose from "mongoose";

export const ISSUE_TYPES = [
  "BUG",
  "FEATURE",
  "IMPROVEMENT",
  "TASK",
];

export const ISSUE_PRIORITIES = [
  "LOW",
  "MEDIUM",
  "HIGH",
  "CRITICAL",
];

export const ISSUE_STATUSES = [
  "OPEN",
  "IN_PROGRESS",
  "RESOLVED",
  "CLOSED",
];

const issueSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Issue title is required"],
      trim: true,
      minlength: 3,
      maxlength: 150,
    },

    description: {
      type: String,
      trim: true,
      maxlength: 2000,
      default: "",
    },

    project: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Project",
      required: true,
      immutable: true,
    },

    reporter: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      immutable: true,
    },

    type: {
      type: String,
      enum: ISSUE_TYPES,
      default: "BUG",
    },

    priority: {
      type: String,
      enum: ISSUE_PRIORITIES,
      default: "MEDIUM",
    },

    status: {
      type: String,
      enum: ISSUE_STATUSES,
      default: "OPEN",
    },
  },
  {
    timestamps: true,
  }
);

issueSchema.index({ project: 1, createdAt: -1 });
issueSchema.index({ project: 1, status: 1 });
issueSchema.index({ project: 1, priority: 1 });
issueSchema.index({ reporter: 1, createdAt: -1 });

const Issue = mongoose.model("Issue", issueSchema);

export default Issue;
