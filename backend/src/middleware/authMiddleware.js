
import jwt from "jsonwebtoken";
import mongoose from "mongoose";

import User from "../models/User.js";
import ApiError from "../utils/ApiError.js";
import { COOKIE_NAME } from "../utils/token.js";

export const protect = async (req, res, next) => {
  try {
    const token = req.cookies?.[COOKIE_NAME];

    if (!token) {
      throw new ApiError(401, "Authentication required");
    }

    let decoded;

    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET, {
        algorithms: ["HS256"],
      });
    } catch {
      throw new ApiError(401, "Invalid or expired session");
    }

    if (
      !decoded.userId ||
      !mongoose.isValidObjectId(decoded.userId)
    ) {
      throw new ApiError(401, "Invalid session");
    }

    const user = await User.findById(decoded.userId);

    if (!user) {
      throw new ApiError(401, "User account not found");
    }

    req.user = user;

    next();
  } catch (error) {
    next(error);
  }
};
