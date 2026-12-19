
import express from "express";

import {
  createProject,
  getProjects,
  getProject,
  updateProject,
  deleteProject,
} from "../controllers/projectController.js";

import {
  createProjectValidator,
  updateProjectValidator,
  projectIdValidator,
} from "../validators/projectValidators.js";

import { protect } from "../middleware/authMiddleware.js";
import { validate } from "../middleware/validateMiddleware.js";

const router = express.Router();

router.use(protect);

router
  .route("/")
  .get(getProjects)
  .post(createProjectValidator, validate, createProject);

router
  .route("/:id")
  .get(projectIdValidator, validate, getProject)
  .patch(updateProjectValidator, validate, updateProject)
  .delete(projectIdValidator, validate, deleteProject);

export default router;
