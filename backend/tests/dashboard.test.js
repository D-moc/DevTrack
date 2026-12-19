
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
import { MongoMemoryReplSet } from "mongodb-memory-server";

import app from "../src/app.js";
import User from "../src/models/User.js";
import Project from "../src/models/Project.js";
import Issue from "../src/models/Issue.js";

let mongoServer;
let agent;
let secondAgent;

beforeAll(async () => {
  process.env.NODE_ENV = "test";
  process.env.JWT_SECRET =
    "devtrack-test-secret-only-for-automated-testing";
  process.env.JWT_EXPIRES_IN = "1d";

  mongoServer = await MongoMemoryReplSet.create({
    replSet: {
      count: 1,
      storageEngine: "wiredTiger",
    },
  });

  await mongoose.connect(mongoServer.getUri());

  await User.init();
  await Project.init();
  await Issue.init();
}, 120000);

beforeEach(async () => {
  await Issue.deleteMany({});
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

const createProject = async (client, name) => {
  const response = await client
    .post("/api/projects")
    .send({ name });

  expect(response.status).toBe(201);

  return response.body.data.project;
};

const createIssue = async (client, projectId, data = {}) => {
  const response = await client
    .post("/api/issues")
    .send({
      title: "Dashboard test issue",
      project: projectId,
      type: "BUG",
      priority: "MEDIUM",
      status: "OPEN",
      ...data,
    });

  expect(response.status).toBe(201);

  return response.body.data.issue;
};

describe("Dashboard API", () => {
  // TC-058
  it("should calculate dashboard statistics correctly", async () => {
    const project = await createProject(
      agent,
      "Dashboard Project"
    );

    await createIssue(agent, project._id, {
      status: "OPEN",
      priority: "HIGH",
      type: "BUG",
    });

    await createIssue(agent, project._id, {
      status: "IN_PROGRESS",
      priority: "MEDIUM",
      type: "FEATURE",
    });

    await createIssue(agent, project._id, {
      status: "RESOLVED",
      priority: "LOW",
      type: "TASK",
    });

    await createIssue(agent, project._id, {
      status: "CLOSED",
      priority: "CRITICAL",
      type: "IMPROVEMENT",
    });

    const response = await agent.get(
      "/api/dashboard/stats"
    );

    expect(response.status).toBe(200);

    const stats = response.body.data;

    expect(stats.totalProjects).toBe(1);
    expect(stats.totalIssues).toBe(4);
    expect(stats.openIssues).toBe(1);
    expect(stats.inProgressIssues).toBe(1);
    expect(stats.resolvedIssues).toBe(1);
    expect(stats.closedIssues).toBe(1);
    expect(stats.completedIssues).toBe(2);
    expect(stats.completionRate).toBe(50);

    expect(stats.byStatus).toEqual({
      OPEN: 1,
      IN_PROGRESS: 1,
      RESOLVED: 1,
      CLOSED: 1,
    });

    expect(stats.byPriority).toEqual({
      LOW: 1,
      MEDIUM: 1,
      HIGH: 1,
      CRITICAL: 1,
    });

    expect(stats.byType).toEqual({
      BUG: 1,
      FEATURE: 1,
      IMPROVEMENT: 1,
      TASK: 1,
    });

    expect(stats.recentIssues).toHaveLength(4);
  });

  // TC-059
  it("should return zero statistics for an empty dashboard", async () => {
    const response = await agent.get(
      "/api/dashboard/stats"
    );

    expect(response.status).toBe(200);

    const stats = response.body.data;

    expect(stats.totalProjects).toBe(0);
    expect(stats.totalIssues).toBe(0);
    expect(stats.completedIssues).toBe(0);
    expect(stats.completionRate).toBe(0);

    expect(stats.byStatus).toEqual({
      OPEN: 0,
      IN_PROGRESS: 0,
      RESOLVED: 0,
      CLOSED: 0,
    });

    expect(stats.recentIssues).toHaveLength(0);
  });

  // TC-060
  it("should isolate dashboard statistics between users", async () => {
    const firstProject = await createProject(
      agent,
      "First Project"
    );

    const secondProject = await createProject(
      secondAgent,
      "Second Project"
    );

    await createIssue(agent, firstProject._id);
    await createIssue(agent, firstProject._id);

    const secondIssue = await createIssue(
      secondAgent,
      secondProject._id,
      { status: "RESOLVED" }
    );

    const response = await secondAgent.get(
      "/api/dashboard/stats"
    );

    expect(response.status).toBe(200);

    const stats = response.body.data;

    expect(stats.totalProjects).toBe(1);
    expect(stats.totalIssues).toBe(1);
    expect(stats.resolvedIssues).toBe(1);
    expect(stats.completionRate).toBe(100);
    expect(stats.recentIssues).toHaveLength(1);
    expect(stats.recentIssues[0]._id).toBe(secondIssue._id);
  });

  // TC-061
  it("should reject unauthenticated dashboard access", async () => {
    const response = await request(app).get(
      "/api/dashboard/stats"
    );

    expect(response.status).toBe(401);
  });

  // TC-067
  it("should return correct statistics for projects without issues", async () => {
    await createProject(agent, "Empty Project");

    const response = await agent.get(
      "/api/dashboard/stats"
    );

    expect(response.status).toBe(200);

    const stats = response.body.data;

    expect(stats.totalProjects).toBe(1);
    expect(stats.totalIssues).toBe(0);
    expect(stats.completionRate).toBe(0);
    expect(stats.recentIssues).toHaveLength(0);
  });

  // TC-068
  it("should return only the five most recent issues", async () => {
    const project = await createProject(
      agent,
      "Recent Issues Project"
    );

    const createdIds = [];

    for (let i = 1; i <= 6; i++) {
      const issue = await createIssue(
        agent,
        project._id,
        { title: `Issue number ${i}` }
      );

      createdIds.push(issue._id);
    }

    const response = await agent.get(
      "/api/dashboard/stats"
    );

    expect(response.status).toBe(200);
    expect(response.body.data.totalIssues).toBe(6);
    expect(response.body.data.recentIssues).toHaveLength(5);

    const recentIds = response.body.data.recentIssues.map(
      (issue) => issue._id
    );

    expect(recentIds).toEqual(
      createdIds.slice(1).reverse()
    );
  });
});
