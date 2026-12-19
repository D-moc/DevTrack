
import { body, param } from "express-validator";

export const projectIdValidator = [
  param("id")
    .isMongoId()
    .withMessage("Invalid project ID"),
];

export const createProjectValidator = [
  body("name")
    .isString()
    .withMessage("Project name must be a string")
    .bail()
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage("Project name must contain 2 to 100 characters"),

  body("description")
    .optional()
    .isString()
    .withMessage("Description must be a string")
    .bail()
    .trim()
    .isLength({ max: 500 })
    .withMessage("Description must not exceed 500 characters"),
];

export const updateProjectValidator = [
  ...projectIdValidator,

  body("name")
    .optional()
    .isString()
    .withMessage("Project name must be a string")
    .bail()
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage("Project name must contain 2 to 100 characters"),

  body("description")
    .optional()
    .isString()
    .withMessage("Description must be a string")
    .bail()
    .trim()
    .isLength({ max: 500 })
    .withMessage("Description must not exceed 500 characters"),

  body().custom((value) => {
    if (
      !value ||
      (value.name === undefined &&
        value.description === undefined)
    ) {
      throw new Error("Provide at least one field to update");
    }

    return true;
  }),
];
