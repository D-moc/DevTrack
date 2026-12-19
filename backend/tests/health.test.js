
import { describe, it, expect, vi } from "vitest";
import request from "supertest";
import mongoose from "mongoose";

import app from "../src/app.js";

describe("DevTrack API", () => {
  it("should return the welcome message", async () => {
    const response = await request(app).get("/");

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.message).toBe(
      "Welcome to DevTrack API"
    );
  });

  it("should return healthy when database is connected", async () => {
    const mock = vi
      .spyOn(mongoose.connection, "readyState", "get")
      .mockReturnValue(1);

    try {
      const response = await request(app).get("/api/health");

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.status).toBe("healthy");
      expect(response.body.data.database).toBe("connected");
    } finally {
      mock.mockRestore();
    }
  });

  it("should return unhealthy when database is disconnected", async () => {
    const mock = vi
      .spyOn(mongoose.connection, "readyState", "get")
      .mockReturnValue(0);

    try {
      const response = await request(app).get("/api/health");

      expect(response.status).toBe(503);
      expect(response.body.success).toBe(false);
      expect(response.body.data.database).toBe("disconnected");
    } finally {
      mock.mockRestore();
    }
  });

  it("should return 404 for an unknown route", async () => {
    const response = await request(app).get("/api/invalid");

    expect(response.status).toBe(404);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toContain("Route not found");
  });
});
