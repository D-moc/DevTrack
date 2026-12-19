
import {
  describe,
  it,
  expect,
  beforeAll,
  afterAll,
  beforeEach,
} from "vitest";

import request from "supertest";
import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";

import app from "../src/app.js";
import User from "../src/models/User.js";

let mongoServer;

const testUser = {
  name: "Test User",
  email: "test@example.com",
  password: "TestPassword123",
};

beforeAll(async () => {
  process.env.NODE_ENV = "test";
  process.env.JWT_SECRET =
    "devtrack-test-secret-only-for-automated-testing";
  process.env.JWT_EXPIRES_IN = "1d";

  mongoServer = await MongoMemoryServer.create();

  await mongoose.connect(mongoServer.getUri());

  await User.init();
}, 120000);

beforeEach(async () => {
  await User.deleteMany({});
});

afterAll(async () => {
  await mongoose.disconnect();

  if (mongoServer) {
    await mongoServer.stop();
  }
});

describe("Authentication API", () => {
  it("should register a new user", async () => {
    const response = await request(app)
      .post("/api/auth/register")
      .send(testUser);

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.data.user.email).toBe(testUser.email);
    expect(response.body.data.user.passwordHash).toBeUndefined();
    expect(response.headers["set-cookie"][0]).toContain(
      "HttpOnly"
    );
  });

  it("should store a hashed password", async () => {
    await request(app)
      .post("/api/auth/register")
      .send(testUser);

    const user = await User.findOne({
      email: testUser.email,
    }).select("+passwordHash");

    expect(user.passwordHash).not.toBe(testUser.password);
    expect(await user.comparePassword(testUser.password)).toBe(
      true
    );
  });

  it("should reject duplicate registration", async () => {
    await request(app)
      .post("/api/auth/register")
      .send(testUser);

    const response = await request(app)
      .post("/api/auth/register")
      .send(testUser);

    expect(response.status).toBe(409);
  });

  it("should reject invalid registration data", async () => {
    const response = await request(app)
      .post("/api/auth/register")
      .send({
        name: "A",
        email: "invalid-email",
        password: "123",
      });

    expect(response.status).toBe(400);
    expect(response.body.errors.length).toBeGreaterThan(0);
  });

  it("should log in with valid credentials", async () => {
    await request(app)
      .post("/api/auth/register")
      .send(testUser);

    const response = await request(app)
      .post("/api/auth/login")
      .send({
        email: testUser.email,
        password: testUser.password,
      });

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.headers["set-cookie"]).toBeDefined();
  });

  it("should reject an incorrect password", async () => {
    await request(app)
      .post("/api/auth/register")
      .send(testUser);

    const response = await request(app)
      .post("/api/auth/login")
      .send({
        email: testUser.email,
        password: "WrongPassword123",
      });

    expect(response.status).toBe(401);
  });

  it("should reject an unauthenticated request", async () => {
    const response = await request(app).get("/api/auth/me");

    expect(response.status).toBe(401);
  });

  it("should return the authenticated user", async () => {
    const agent = request.agent(app);

    await agent
      .post("/api/auth/register")
      .send(testUser);

    const response = await agent.get("/api/auth/me");

    expect(response.status).toBe(200);
    expect(response.body.data.user.email).toBe(testUser.email);
  });

  it("should log out and clear the session cookie", async () => {
    const agent = request.agent(app);

    await agent
      .post("/api/auth/register")
      .send(testUser);

    const logoutResponse = await agent
      .post("/api/auth/logout")
      .send({});

    expect(logoutResponse.status).toBe(200);

    const response = await agent.get("/api/auth/me");

    expect(response.status).toBe(401);
  });

  it("should reject an invalid JWT cookie", async () => {
    const response = await request(app)
      .get("/api/auth/me")
      .set("Cookie", "devtrack_token=invalid-token");

    expect(response.status).toBe(401);
  });

  it("should reject requests from untrusted origins", async () => {
    const response = await request(app)
      .post("/api/auth/register")
      .set("Origin", "https://untrusted.example.com")
      .send(testUser);

    expect(response.status).toBe(403);
  });

  it("should reject non-JSON authentication requests", async () => {
    const response = await request(app)
      .post("/api/auth/register")
      .type("form")
      .send(testUser);

    expect(response.status).toBe(415);
  });
});
