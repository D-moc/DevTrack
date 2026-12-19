
import mongoose from "mongoose";

export const getHealth = (req, res) => {
  const isDatabaseConnected =
    mongoose.connection.readyState === 1;

  res.status(isDatabaseConnected ? 200 : 503).json({
    success: isDatabaseConnected,
    message: isDatabaseConnected
      ? "DevTrack API is running"
      : "Database is unavailable",
    data: {
      status: isDatabaseConnected ? "healthy" : "unhealthy",
      database: isDatabaseConnected
        ? "connected"
        : "disconnected",
      timestamp: new Date().toISOString(),
    },
  });
};
