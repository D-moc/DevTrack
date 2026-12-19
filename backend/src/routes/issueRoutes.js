
import express from "express";

import {
  createIssue,
  getIssues,
  getIssue,
  updateIssue,
  deleteIssue,
} from "../controllers/issueController.js";

import {
  createIssueValidator,
  updateIssueValidator,
  issueIdValidator,
  listIssuesValidator,
} from "../validators/issueValidators.js";

import { protect } from "../middleware/authMiddleware.js";
import { validate } from "../middleware/validateMiddleware.js";

const router = express.Router();

router.use(protect);

router
  .route("/")
  .get(listIssuesValidator, validate, getIssues)
  .post(createIssueValidator, validate, createIssue);

router
  .route("/:id")
  .get(issueIdValidator, validate, getIssue)
  .patch(updateIssueValidator, validate, updateIssue)
  .delete(issueIdValidator, validate, deleteIssue);

export default router;
