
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
import Project from "../src/models/Project.js";

let mongoServer;
let agent;
let secondAgent;

const projectData = {
  name: "DevTrack Development",
  description: "Software development project",
};

beforeAll(async () => {
  process.env.NODE_ENV = "test";
  process.env.JWT_SECRET =
    "devtrack-test-secret-only-for-automated-testing";
  process.env.JWT_EXPIRES_IN = "1d";

  mongoServer = await MongoMemoryServer.create();

  await mongoose.connect(mongoServer.getUri());

  await User.init();
  await Project.init();
}, 120000);

beforeEach(async () => {
  await Project.deleteMany({});
  await User.deleteMany({});

  agent = request.agent(app);
  secondAgent = request.agent(app);

  const firstResponse = await agent
    .post("/api/auth/register")
    .send({
      name: "First User",
      email: "first@example.com",
      password: "TestPassword123",
    });

  const secondResponse = await secondAgent
    .post("/api/auth/register")
    .send({
      name: "Second User",
      email: "second@example.com",
      password: "TestPassword123",
    });

  expect(firstResponse.status).toBe(201);
  expect(secondResponse.status).toBe(201);
}, 15000);

afterAll(async () => {
  await mongoose.disconnect();

  if (mongoServer) {
    await mongoServer.stop();
  }
});

const createTestProject = async () => {
  const response = await agent
    .post("/api/projects")
    .send(projectData);

  expect(response.status).toBe(201);

  return response.body.data.project;
};

describe("Project API", () => {
  it("should create a project", async () => {
    const project = await createTestProject();

    expect(project.name).toBe(projectData.name);
    expect(project.owner).toBeDefined();

    const savedProject = await Project.findById(project._id);
    expect(savedProject).not.toBeNull();
  });

  it("should return the user's projects", async () => {
    await createTestProject();

    const response = await agent.get("/api/projects");

    expect(response.status).toBe(200);
    expect(response.body.data.projects).toHaveLength(1);
    expect(response.body.data.count).toBe(1);
  });

  it("should return a specific project", async () => {
    const project = await createTestProject();

    const response = await agent.get(
      `/api/projects/${project._id}`
    );

    expect(response.status).toBe(200);
    expect(response.body.data.project._id).toBe(project._id);
  });

  it("should update a project", async () => {
    const project = await createTestProject();

    const response = await agent
      .patch(`/api/projects/${project._id}`)
      .send({
        name: "Updated Project",
      });

    expect(response.status).toBe(200);
    expect(response.body.data.project.name).toBe(
      "Updated Project"
    );
  });

  it("should delete a project", async () => {
    const project = await createTestProject();

    const response = await agent
      .delete(`/api/projects/${project._id}`)
      .send({});

    expect(response.status).toBe(200);

    const deletedProject = await Project.findById(project._id);
    expect(deletedProject).toBeNull();
  });

  it("should reject invalid project data", async () => {
    const response = await agent
      .post("/api/projects")
      .send({
        name: "A",
      });

    expect(response.status).toBe(400);
  });

  it("should reject invalid project IDs", async () => {
    const response = await agent.get("/api/projects/123");

    expect(response.status).toBe(400);
  });

  it("should reject empty project updates", async () => {
    const project = await createTestProject();

    const response = await agent
      .patch(`/api/projects/${project._id}`)
      .send({});

    expect(response.status).toBe(400);
  });

  it("should return 404 for a nonexistent project", async () => {
    const id = new mongoose.Types.ObjectId();

    const response = await agent.get(`/api/projects/${id}`);

    expect(response.status).toBe(404);
  });

  it("should reject unauthenticated access", async () => {
    const response = await request(app).get("/api/projects");

    expect(response.status).toBe(401);
  });

  it("should isolate project lists between users", async () => {
    await createTestProject();

    const response = await secondAgent.get("/api/projects");

    expect(response.status).toBe(200);
    expect(response.body.data.projects).toHaveLength(0);
  });

  it("should prevent access to another user's project", async () => {
    const project = await createTestProject();

    const response = await secondAgent.get(
      `/api/projects/${project._id}`
    );

    expect(response.status).toBe(404);
  });

  it("should prevent updating another user's project", async () => {
    const project = await createTestProject();

    const response = await secondAgent
      .patch(`/api/projects/${project._id}`)
      .send({
        name: "Unauthorized Update",
      });

    expect(response.status).toBe(404);

    const savedProject = await Project.findById(project._id);
    expect(savedProject.name).toBe(projectData.name);
  });

  it("should prevent deleting another user's project", async () => {
    const project = await createTestProject();

    const response = await secondAgent
      .delete(`/api/projects/${project._id}`)
      .send({});

    expect(response.status).toBe(404);

    const savedProject = await Project.findById(project._id);
    expect(savedProject).not.toBeNull();
  });

  it("should prevent changing project ownership", async () => {
    const project = await createTestProject();

    const secondUser = await User.findOne({
      email: "second@example.com",
    });

    const response = await agent
      .patch(`/api/projects/${project._id}`)
      .send({
        name: "Updated Project",
        owner: secondUser._id.toString(),
      });

    expect(response.status).toBe(200);
    expect(response.body.data.project.owner).toBe(project.owner);
  });
});
