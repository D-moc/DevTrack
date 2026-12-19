
import express from "express";

import {
  register,
  login,
  logout,
  getMe,
} from "../controllers/authController.js";

import {
  registerValidator,
  loginValidator,
} from "../validators/authValidators.js";

import { validate } from "../middleware/validateMiddleware.js";
import { protect } from "../middleware/authMiddleware.js";
import { authLimiter } from "../middleware/rateLimitMiddleware.js";

const router = express.Router();

router.post(
  "/register",
  authLimiter,
  registerValidator,
  validate,
  register
);

router.post(
  "/login",
  authLimiter,
  loginValidator,
  validate,
  login
);

router.post("/logout", logout);

router.get("/me", protect, getMe);

export default router;
