import User from "../../models/User.model.js";
import Project from "../../models/Project.model.js";

export const getAdminDashboard = async () => {
  const today = new Date();

  const nextWeek = new Date();
  nextWeek.setDate(today.getDate() + 7);

  const [totalUsers, totalProjects, statusWiseProjects, endingProjects] =
    await Promise.all([
      User.countDocuments({
        role: "User",
        isActive: true,
      }),

      Project.countDocuments(),

      Project.aggregate([
        {
          $group: {
            _id: "$status",
            count: {
              $sum: 1,
            },
          },
        },
      ]),

      Project.find({
        endDate: {
          $gte: today,
          $lte: nextWeek,
        },
      }).populate("assignedUsers.user", "name email"),
    ]);

  const projectsByStatus = {
    Pending: 0,
    "In-Progress": 0,
    Completed: 0,
  };

  statusWiseProjects.forEach((item) => {
    projectsByStatus[item._id] = item.count;
  });

  return {
    role: "Admin",

    totalUsers,

    totalProjects,

    projectsByStatus,

    projectsEndingWithin7Days: endingProjects,
  };
};

export const getUserDashboard = async (userId) => {
  const projects = await Project.find({
    "assignedUsers.user": userId,
  });

  let pending = 0;
  let inProgress = 0;
  let completed = 0;

  projects.forEach((project) => {
    const assigned = project.assignedUsers.find(
      (item) => item.user.toString() === userId.toString(),
    );

    if (!assigned) return;

    if (assigned.status === "Pending") pending++;

    if (assigned.status === "In-Progress") inProgress++;

    if (assigned.status === "Completed") completed++;
  });

  const upcomingDeadlines = projects.filter((project) => {
    const days =
      (new Date(project.endDate) - new Date()) / (1000 * 60 * 60 * 24);

    return days >= 0 && days <= 7;
  });

  return {
    role: "User",

    totalAssignedProjects: projects.length,

    pendingProjects: pending,

    inProgressProjects: inProgress,

    completedProjects: completed,

    upcomingDeadlines,

    recentProjects: projects.slice(0, 5),
  };
};
