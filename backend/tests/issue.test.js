
import {
  describe,
  it,
  expect,
  beforeAll,
  afterAll,
  beforeEach,
  vi,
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
let project;
let secondProject;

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

  const firstUserResponse = await agent
    .post("/api/auth/register")
    .send({
      name: "First User",
      email: "first@example.com",
      password: "TestPassword123",
    });

  const secondUserResponse = await secondAgent
    .post("/api/auth/register")
    .send({
      name: "Second User",
      email: "second@example.com",
      password: "TestPassword123",
    });

  expect(firstUserResponse.status).toBe(201);
  expect(secondUserResponse.status).toBe(201);

  const firstProjectResponse = await agent
    .post("/api/projects")
    .send({
      name: "First Project",
      description: "Project owned by first user",
    });

  const secondProjectResponse = await secondAgent
    .post("/api/projects")
    .send({
      name: "Second Project",
      description: "Project owned by second user",
    });

  expect(firstProjectResponse.status).toBe(201);
  expect(secondProjectResponse.status).toBe(201);

  project = firstProjectResponse.body.data.project;
  secondProject = secondProjectResponse.body.data.project;
}, 15000);

afterAll(async () => {
  await mongoose.disconnect();

  if (mongoServer) {
    await mongoServer.stop();
  }
});

const createTestIssue = async (
  client = agent,
  projectId = project._id,
  overrides = {}
) => {
  const response = await client
    .post("/api/issues")
    .send({
      title: "Login button not responding",
      description: "Login fails after submitting credentials",
      project: projectId,
      type: "BUG",
      priority: "HIGH",
      status: "OPEN",
      ...overrides,
    });

  expect(response.status).toBe(201);

  return response.body.data.issue;
};

describe("Issue API", () => {
  // TC-032
  it("should create an issue", async () => {
    const issue = await createTestIssue();

    expect(issue.title).toBe("Login button not responding");
    expect(issue.status).toBe("OPEN");
    expect(issue.priority).toBe("HIGH");
    expect(issue.project._id).toBe(project._id);

    const savedIssue = await Issue.findById(issue._id);

    expect(savedIssue).not.toBeNull();
  });

  // TC-033
  it("should list issues", async () => {
    await createTestIssue();

    const response = await agent.get("/api/issues");

    expect(response.status).toBe(200);
    expect(response.body.data.issues).toHaveLength(1);
    expect(response.body.data.pagination.total).toBe(1);
  });

  // TC-034
  it("should return a specific issue", async () => {
    const issue = await createTestIssue();

    const response = await agent.get(
      `/api/issues/${issue._id}`
    );

    expect(response.status).toBe(200);
    expect(response.body.data.issue._id).toBe(issue._id);
  });

  // TC-035
  it("should update an issue", async () => {
    const issue = await createTestIssue();

    const response = await agent
      .patch(`/api/issues/${issue._id}`)
      .send({
        status: "RESOLVED",
        priority: "LOW",
      });

    expect(response.status).toBe(200);
    expect(response.body.data.issue.status).toBe("RESOLVED");
    expect(response.body.data.issue.priority).toBe("LOW");
  });

  // TC-036
  it("should delete an issue", async () => {
    const issue = await createTestIssue();

    const response = await agent
      .delete(`/api/issues/${issue._id}`)
      .send({});

    expect(response.status).toBe(200);

    const deletedIssue = await Issue.findById(issue._id);

    expect(deletedIssue).toBeNull();
  });

  // TC-037
  it("should reject an invalid issue title", async () => {
    const response = await agent
      .post("/api/issues")
      .send({
        title: "A",
        project: project._id,
      });

    expect(response.status).toBe(400);
  });

  // TC-038
  it("should reject invalid enum values", async () => {
    const response = await agent
      .post("/api/issues")
      .send({
        title: "Invalid issue",
        project: project._id,
        type: "INVALID",
        priority: "URGENT",
        status: "UNKNOWN",
      });

    expect(response.status).toBe(400);
  });

  // TC-039
  it("should reject an invalid issue ID", async () => {
    const response = await agent.get("/api/issues/123");

    expect(response.status).toBe(400);
  });

  // TC-040
  it("should return 404 for a nonexistent issue", async () => {
    const id = new mongoose.Types.ObjectId();

    const response = await agent.get(`/api/issues/${id}`);

    expect(response.status).toBe(404);
  });

  // TC-041
  it("should reject empty issue updates", async () => {
    const issue = await createTestIssue();

    const response = await agent
      .patch(`/api/issues/${issue._id}`)
      .send({});

    expect(response.status).toBe(400);
  });

  // TC-042
  it("should search issues by title or description", async () => {
    await createTestIssue();

    await createTestIssue(agent, project._id, {
      title: "Add dark mode",
      description: "Implement theme switching",
    });

    const response = await agent.get(
      "/api/issues?search=login"
    );

    expect(response.status).toBe(200);
    expect(response.body.data.issues).toHaveLength(1);
    expect(response.body.data.issues[0].title).toContain(
      "Login"
    );
  });

  // TC-043
  it("should filter issues by status", async () => {
    await createTestIssue();

    await createTestIssue(agent, project._id, {
      title: "Resolved issue",
      status: "RESOLVED",
    });

    const response = await agent.get(
      "/api/issues?status=RESOLVED"
    );

    expect(response.status).toBe(200);
    expect(response.body.data.issues).toHaveLength(1);
    expect(response.body.data.issues[0].status).toBe(
      "RESOLVED"
    );
  });

  // TC-044
  it("should filter issues by priority", async () => {
    await createTestIssue();

    await createTestIssue(agent, project._id, {
      title: "Low priority issue",
      priority: "LOW",
    });

    const response = await agent.get(
      "/api/issues?priority=HIGH"
    );

    expect(response.status).toBe(200);
    expect(response.body.data.issues).toHaveLength(1);
    expect(response.body.data.issues[0].priority).toBe(
      "HIGH"
    );
  });

  // TC-045
  it("should filter issues by type", async () => {
    await createTestIssue();

    await createTestIssue(agent, project._id, {
      title: "New feature",
      type: "FEATURE",
    });

    const response = await agent.get(
      "/api/issues?type=FEATURE"
    );

    expect(response.status).toBe(200);
    expect(response.body.data.issues).toHaveLength(1);
    expect(response.body.data.issues[0].type).toBe(
      "FEATURE"
    );
  });

  // TC-046
  it("should filter issues by project", async () => {
    const response = await agent
      .post("/api/projects")
      .send({ name: "Additional Project" });

    expect(response.status).toBe(201);

    const additionalProject = response.body.data.project;

    await createTestIssue();
    await createTestIssue(agent, additionalProject._id);

    const result = await agent.get(
      `/api/issues?project=${project._id}`
    );

    expect(result.status).toBe(200);
    expect(result.body.data.issues).toHaveLength(1);
    expect(result.body.data.issues[0].project._id).toBe(
      project._id
    );
  });

  // TC-047
  it("should paginate issues", async () => {
    await createTestIssue();
    await createTestIssue();
    await createTestIssue();

    const response = await agent.get(
      "/api/issues?page=2&limit=2"
    );

    expect(response.status).toBe(200);
    expect(response.body.data.issues).toHaveLength(1);
    expect(response.body.data.pagination).toMatchObject({
      total: 3,
      page: 2,
      limit: 2,
      totalPages: 2,
    });
  });

  // TC-048
  it("should sort issues by title", async () => {
    await createTestIssue(agent, project._id, {
      title: "Zebra issue",
    });

    await createTestIssue(agent, project._id, {
      title: "Alpha issue",
    });

    const response = await agent.get(
      "/api/issues?sort=title"
    );

    expect(response.status).toBe(200);

    const titles = response.body.data.issues.map(
      (issue) => issue.title
    );

    expect(titles).toEqual([
      "Alpha issue",
      "Zebra issue",
    ]);
  });

  // TC-049
  it("should reject unauthenticated access", async () => {
    const response = await request(app).get("/api/issues");

    expect(response.status).toBe(401);
  });

  // TC-050
  it("should isolate issues between users", async () => {
    await createTestIssue();

    const secondIssue = await createTestIssue(
      secondAgent,
      secondProject._id
    );

    const response = await secondAgent.get("/api/issues");

    expect(response.status).toBe(200);
    expect(response.body.data.issues).toHaveLength(1);
    expect(response.body.data.issues[0]._id).toBe(
      secondIssue._id
    );
  });

  // TC-051
  it("should prevent unauthorized issue access", async () => {
    const issue = await createTestIssue();

    const response = await secondAgent.get(
      `/api/issues/${issue._id}`
    );

    expect(response.status).toBe(404);
  });

  // TC-052
  it("should prevent unauthorized issue updates", async () => {
    const issue = await createTestIssue();

    const response = await secondAgent
      .patch(`/api/issues/${issue._id}`)
      .send({
        status: "CLOSED",
      });

    expect(response.status).toBe(404);

    const savedIssue = await Issue.findById(issue._id);

    expect(savedIssue.status).toBe("OPEN");
  });

  // TC-053
  it("should prevent unauthorized issue deletion", async () => {
    const issue = await createTestIssue();

    const response = await secondAgent
      .delete(`/api/issues/${issue._id}`)
      .send({});

    expect(response.status).toBe(404);

    expect(await Issue.findById(issue._id)).not.toBeNull();
  });

  // TC-054
  it("should prevent issue creation in another user's project", async () => {
    const response = await secondAgent
      .post("/api/issues")
      .send({
        title: "Unauthorized issue",
        project: project._id,
      });

    expect(response.status).toBe(404);

    expect(
      await Issue.countDocuments({ project: project._id })
    ).toBe(0);
  });

  // TC-055
  it("should reject unauthorized project filters", async () => {
    const response = await secondAgent.get(
      `/api/issues?project=${project._id}`
    );

    expect(response.status).toBe(404);
  });

  // TC-056
  it("should prevent project and reporter modification", async () => {
    const issue = await createTestIssue();

    const secondUser = await User.findOne({
      email: "second@example.com",
    });

    const response = await agent
      .patch(`/api/issues/${issue._id}`)
      .send({
        title: "Updated issue",
        project: secondProject._id,
        reporter: secondUser._id.toString(),
      });

    expect(response.status).toBe(200);
    expect(response.body.data.issue.project._id).toBe(
      project._id
    );
    expect(response.body.data.issue.reporter._id).toBe(
      issue.reporter._id
    );
  });

  // TC-057
  it("should delete associated issues and preserve unrelated issues", async () => {
    await createTestIssue();
    await createTestIssue();

    const unrelatedIssue = await createTestIssue(
      secondAgent,
      secondProject._id
    );

    const response = await agent
      .delete(`/api/projects/${project._id}`)
      .send({});

    expect(response.status).toBe(200);
    expect(response.body.data.deletedIssues).toBe(2);

    expect(await Project.findById(project._id)).toBeNull();

    expect(
      await Issue.countDocuments({ project: project._id })
    ).toBe(0);

    expect(
      await Issue.findById(unrelatedIssue._id)
    ).not.toBeNull();

    expect(
      await Project.findById(secondProject._id)
    ).not.toBeNull();
  });

  // TC-062
  it("should reject invalid filters, sorting and pagination", async () => {
    const invalidQueries = [
      "status=INVALID",
      "priority=URGENT",
      "type=UNKNOWN",
      "sort=invalid",
      "page=0",
      "limit=101",
      "project=123",
    ];

    for (const query of invalidQueries) {
      const response = await agent.get(
        `/api/issues?${query}`
      );

      expect(response.status).toBe(400);
    }
  });

  // TC-063
  it("should treat regex search characters literally", async () => {
    await createTestIssue(agent, project._id, {
      title: "Error in file.js",
    });

    await createTestIssue(agent, project._id, {
      title: "Error in fileXjs",
    });

    const response = await agent.get(
      "/api/issues?search=file.js"
    );

    expect(response.status).toBe(200);
    expect(response.body.data.issues).toHaveLength(1);
    expect(response.body.data.issues[0].title).toBe(
      "Error in file.js"
    );
  });

  // TC-064
  it("should roll back project deletion when issue cleanup fails", async () => {
    const issue = await createTestIssue();

    const spy = vi
      .spyOn(Issue, "deleteMany")
      .mockRejectedValueOnce(
        new Error("Simulated database failure")
      );

    try {
      const response = await agent
        .delete(`/api/projects/${project._id}`)
        .send({});

      expect(response.status).toBe(500);

      expect(
        await Project.findById(project._id)
      ).not.toBeNull();

      expect(
        await Issue.findById(issue._id)
      ).not.toBeNull();
    } finally {
      spy.mockRestore();
    }
  });

  // TC-065
  it("should prevent issue creation in a deleted project", async () => {
    const deletion = await agent
      .delete(`/api/projects/${project._id}`)
      .send({});

    expect(deletion.status).toBe(200);

    const response = await agent
      .post("/api/issues")
      .send({
        title: "Issue in deleted project",
        project: project._id,
      });

    expect(response.status).toBe(404);

    expect(
      await Issue.countDocuments({ project: project._id })
    ).toBe(0);
  });

  // TC-066
  it("should prevent orphaned issues during concurrent creation and deletion", async () => {
    const [creation, deletion] = await Promise.all([
      agent.post("/api/issues").send({
        title: "Concurrent issue",
        project: project._id,
      }),

      agent
        .delete(`/api/projects/${project._id}`)
        .send({}),
    ]);

    expect([201, 404]).toContain(creation.status);
    expect(deletion.status).toBe(200);

    expect(await Project.findById(project._id)).toBeNull();

    expect(
      await Issue.countDocuments({ project: project._id })
    ).toBe(0);
  }, 30000);
});
