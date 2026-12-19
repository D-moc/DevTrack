import mongoose from "mongoose";
import Project from "../models/Project.js";
import ApiError from "../utils/ApiError.js";
import Issue from "../models/Issue.js";

// POST /api/projects
export const createProject = async (req, res, next) => {
  try {
    const { name, description } = req.body;

    const project = await Project.create({
      name,
      description,
      owner: req.user._id,
    });

    res.status(201).json({
      success: true,
      message: "Project created successfully",
      data: { project },
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/projects
export const getProjects = async (req, res, next) => {
  try {
    const projects = await Project.find({
      owner: req.user._id,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: {
        projects,
        count: projects.length,
      },
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/projects/:id
export const getProject = async (req, res, next) => {
  try {
    const project = await Project.findOne({
      _id: req.params.id,
      owner: req.user._id,
    });

    if (!project) {
      throw new ApiError(404, "Project not found");
    }

    res.status(200).json({
      success: true,
      data: { project },
    });
  } catch (error) {
    next(error);
  }
};

// PATCH /api/projects/:id
export const updateProject = async (req, res, next) => {
  try {
    const updates = {};

    if (req.body.name !== undefined) {
      updates.name = req.body.name;
    }

    if (req.body.description !== undefined) {
      updates.description = req.body.description;
    }

    const project = await Project.findOneAndUpdate(
      {
        _id: req.params.id,
        owner: req.user._id,
      },
      { $set: updates },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!project) {
      throw new ApiError(404, "Project not found");
    }

    res.status(200).json({
      success: true,
      message: "Project updated successfully",
      data: { project },
    });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/projects/:id


export const deleteProject = async (req, res, next) => {
  let session;

  try {
    session = await mongoose.startSession();

    let deletedIssues = 0;

    await session.withTransaction(async () => {
      const project = await Project.findOneAndDelete(
        {
          _id: req.params.id,
          owner: req.user._id,
        },
        { session }
      );

      if (!project) {
        throw new ApiError(404, "Project not found");
      }

      const result = await Issue.deleteMany(
        { project: project._id },
        { session }
      );

      deletedIssues = result.deletedCount;
    });

    res.status(200).json({
      success: true,
      message:
        "Project and associated issues deleted successfully",
      data: {
        deletedIssues,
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

