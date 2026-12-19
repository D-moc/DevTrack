
import Project from "../models/Project.js";

import Issue, {
  ISSUE_STATUSES,
  ISSUE_PRIORITIES,
  ISSUE_TYPES,
} from "../models/Issue.js";

const formatCounts = (items, categories) => {
  const counts = Object.fromEntries(
    categories.map((category) => [category, 0])
  );

  for (const item of items) {
    counts[item._id] = item.count;
  }

  return counts;
};

// GET /api/dashboard/stats
export const getDashboardStats = async (req, res, next) => {
  try {
    const projects = await Project.find({
      owner: req.user._id,
    }).select("_id");

    const projectIds = projects.map(
      (project) => project._id
    );

    const filter = {
      project: { $in: projectIds },
    };

    const [stats] = await Issue.aggregate([
      { $match: filter },
      {
        $facet: {
          total: [
            { $count: "count" },
          ],

          byStatus: [
            {
              $group: {
                _id: "$status",
                count: { $sum: 1 },
              },
            },
          ],

          byPriority: [
            {
              $group: {
                _id: "$priority",
                count: { $sum: 1 },
              },
            },
          ],

          byType: [
            {
              $group: {
                _id: "$type",
                count: { $sum: 1 },
              },
            },
          ],
        },
      },
    ]);

    const recentIssues = await Issue.find(filter)
      .populate("project", "name")
      .sort({ createdAt: -1, _id: -1 })
      .limit(5);

    const totalIssues = stats.total[0]?.count || 0;

    const byStatus = formatCounts(
      stats.byStatus,
      ISSUE_STATUSES
    );

    const byPriority = formatCounts(
      stats.byPriority,
      ISSUE_PRIORITIES
    );

    const byType = formatCounts(
      stats.byType,
      ISSUE_TYPES
    );

    const completedIssues =
      byStatus.RESOLVED + byStatus.CLOSED;

    const completionRate =
      totalIssues === 0
        ? 0
        : Math.round(
            (completedIssues / totalIssues) * 100
          );

    res.status(200).json({
      success: true,
      data: {
        totalProjects: projects.length,
        totalIssues,
        openIssues: byStatus.OPEN,
        inProgressIssues: byStatus.IN_PROGRESS,
        resolvedIssues: byStatus.RESOLVED,
        closedIssues: byStatus.CLOSED,
        completedIssues,
        completionRate,
        byStatus,
        byPriority,
        byType,
        recentIssues,
      },
    });
  } catch (error) {
    next(error);
  }
};
