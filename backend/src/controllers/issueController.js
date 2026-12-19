import mongoose from "mongoose";
import Issue from "../models/Issue.js";
import Project from "../models/Project.js";
import ApiError from "../utils/ApiError.js";

const SORT_OPTIONS = {
  newest: { createdAt: -1, _id: -1 },
  oldest: { createdAt: 1, _id: 1 },
  recentlyUpdated: { updatedAt: -1, _id: -1 },
  title: { title: 1, _id: 1 },
};

const escapeRegex = (value) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const getOwnedProjectIds = async (userId) => {
  const projects = await Project.find({
    owner: userId,
  }).select("_id");

  return projects.map((project) => project._id);
};

// POST /api/issues

export const createIssue = async (req, res, next) => {
  let session;

  try {
    const {
      title,
      description,
      project,
      type,
      priority,
      status,
    } = req.body;

    session = await mongoose.startSession();

    let createdIssue;

    await session.withTransaction(async () => {
      const ownedProject = await Project.findOneAndUpdate(
        {
          _id: project,
          owner: req.user._id,
        },
        {
          $inc: { __v: 1 },
        },
        {
          new: true,
          session,
        }
      );

      if (!ownedProject) {
        throw new ApiError(404, "Project not found");
      }

      const [issue] = await Issue.create(
        [
          {
            title,
            description,
            project: ownedProject._id,
            reporter: req.user._id,
            type,
            priority,
            status,
          },
        ],
        { session }
      );

      await issue.populate({
        path: "project",
        select: "name",
        options: { session },
      });

      await issue.populate({
        path: "reporter",
        select: "name",
        options: { session },
      });

      createdIssue = issue;
    });

    res.status(201).json({
      success: true,
      message: "Issue created successfully",
      data: {
        issue: createdIssue,
      },
    });
  } catch (error) {
    next(error);
  } finally {
    if (session) {
      await session.endSession();
    }
  }
};

// GET /api/issues
export const getIssues = async (req, res, next) => {
  try {
    const {
      project,
      status,
      priority,
      type,
      search,
      page = 1,
      limit = 10,
      sort = "newest",
    } = req.query;

    const projectIds = await getOwnedProjectIds(req.user._id);

    const filter = {
      project: { $in: projectIds },
    };

    if (project) {
      const isOwned = projectIds.some(
        (id) => id.toString() === project
      );

      if (!isOwned) {
        throw new ApiError(404, "Project not found");
      }

      filter.project = project;
    }

    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    if (type) filter.type = type;

    if (search) {
      const regex = new RegExp(escapeRegex(search), "i");

      filter.$or = [
        { title: regex },
        { description: regex },
      ];
    }

    const currentPage = Number(page);
    const pageSize = Number(limit);
    const skip = (currentPage - 1) * pageSize;

    const [issues, total] = await Promise.all([
      Issue.find(filter)
        .populate("project", "name")
        .populate("reporter", "name")
        .sort(SORT_OPTIONS[sort])
        .skip(skip)
        .limit(pageSize),

      Issue.countDocuments(filter),
    ]);

    res.status(200).json({
      success: true,
      data: {
        issues,
        pagination: {
          total,
          page: currentPage,
          limit: pageSize,
          totalPages: Math.ceil(total / pageSize),
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/issues/:id
export const getIssue = async (req, res, next) => {
  try {
    const projectIds = await getOwnedProjectIds(req.user._id);

    const issue = await Issue.findOne({
      _id: req.params.id,
      project: { $in: projectIds },
    })
      .populate("project", "name")
      .populate("reporter", "name");

    if (!issue) {
      throw new ApiError(404, "Issue not found");
    }

    res.status(200).json({
      success: true,
      data: { issue },
    });
  } catch (error) {
    next(error);
  }
};

// PATCH /api/issues/:id
export const updateIssue = async (req, res, next) => {
  try {
    const projectIds = await getOwnedProjectIds(req.user._id);

    const allowedFields = [
      "title",
      "description",
      "type",
      "priority",
      "status",
    ];

    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    const issue = await Issue.findOneAndUpdate(
      {
        _id: req.params.id,
        project: { $in: projectIds },
      },
      { $set: updates },
      {
        new: true,
        runValidators: true,
      }
    )
      .populate("project", "name")
      .populate("reporter", "name");

    if (!issue) {
      throw new ApiError(404, "Issue not found");
    }

    res.status(200).json({
      success: true,
      message: "Issue updated successfully",
      data: { issue },
    });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/issues/:id
export const deleteIssue = async (req, res, next) => {
  try {
    const projectIds = await getOwnedProjectIds(req.user._id);

    const issue = await Issue.findOneAndDelete({
      _id: req.params.id,
      project: { $in: projectIds },
    });

    if (!issue) {
      throw new ApiError(404, "Issue not found");
    }

    res.status(200).json({
      success: true,
      message: "Issue deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
