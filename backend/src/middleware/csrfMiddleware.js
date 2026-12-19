
import ApiError from "../utils/ApiError.js";

const safeMethods = ["GET", "HEAD", "OPTIONS"];

export const csrfProtection = (req, res, next) => {
  if (safeMethods.includes(req.method)) {
    return next();
  }

  const allowedOrigin =
    process.env.CLIENT_URL || "http://localhost:5173";

  const origin = req.get("origin");

  if (origin && origin !== allowedOrigin) {
    return next(new ApiError(403, "Request origin is not allowed"));
  }

  if (!req.is("application/json")) {
    return next(
      new ApiError(415, "Content-Type must be application/json")
    );
  }

  next();
};
