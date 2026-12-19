
import { body, param, query } from "express-validator";

import {
  ISSUE_TYPES,
  ISSUE_PRIORITIES,
  ISSUE_STATUSES,
} from "../models/Issue.js";

const SORT_OPTIONS = [
  "newest",
  "oldest",
  "recentlyUpdated",
  "title",
];

export const issueIdValidator = [
  param("id")
    .isMongoId()
    .withMessage("Invalid issue ID"),
];

const titleValidator = () =>
  body("title")
    .isString()
    .withMessage("Title must be a string")
    .bail()
    .trim()
    .isLength({ min: 3, max: 150 })
    .withMessage("Title must contain 3 to 150 characters");

const descriptionValidator = () =>
  body("description")
    .optional()
    .isString()
    .withMessage("Description must be a string")
    .bail()
    .trim()
    .isLength({ max: 2000 })
    .withMessage("Description must not exceed 2000 characters");

const enumValidators = () => [
  body("type")
    .optional()
    .isIn(ISSUE_TYPES)
    .withMessage("Invalid issue type"),

  body("priority")
    .optional()
    .isIn(ISSUE_PRIORITIES)
    .withMessage("Invalid issue priority"),

  body("status")
    .optional()
    .isIn(ISSUE_STATUSES)
    .withMessage("Invalid issue status"),
];

export const createIssueValidator = [
  titleValidator(),
  descriptionValidator(),

  body("project")
    .isMongoId()
    .withMessage("Valid project ID is required"),

  ...enumValidators(),
];

export const updateIssueValidator = [
  ...issueIdValidator,

  titleValidator().optional(),
  descriptionValidator(),
  ...enumValidators(),

  body().custom((value) => {
    const allowedFields = [
      "title",
      "description",
      "type",
      "priority",
      "status",
    ];

    if (
      !value ||
      !allowedFields.some((field) => value[field] !== undefined)
    ) {
      throw new Error("Provide at least one field to update");
    }

    return true;
  }),
];

export const listIssuesValidator = [
  query("project")
    .optional()
    .isMongoId()
    .withMessage("Invalid project ID"),

  query("status")
    .optional()
    .isIn(ISSUE_STATUSES)
    .withMessage("Invalid issue status"),

  query("priority")
    .optional()
    .isIn(ISSUE_PRIORITIES)
    .withMessage("Invalid issue priority"),

  query("type")
    .optional()
    .isIn(ISSUE_TYPES)
    .withMessage("Invalid issue type"),

  query("search")
    .optional()
    .isString()
    .bail()
    .trim()
    .isLength({ max: 100 })
    .withMessage("Search must not exceed 100 characters"),

  query("page")
    .optional()
    .isInt({ min: 1, max: 100000 })
    .withMessage("Invalid page number")
    .toInt(),

  query("limit")
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage("Limit must be between 1 and 100")
    .toInt(),

  query("sort")
    .optional()
    .isIn(SORT_OPTIONS)
    .withMessage("Invalid sort option"),
];
