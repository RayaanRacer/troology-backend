import * as repository from "./project.repository.js";
import { projectDto } from "./project.dto.js";
import { io, onlineUsers } from "../../socket.js";

export const createProject = async (body, userId) => {
  body.createdBy = userId;

  const project = await repository.createProject(body);
  if (body?.assignedUsers?.length > 0) {
    for (const assignedUser of body.assignedUsers) {
      const socketId = onlineUsers.get(assignedUser.user.toString());
      console.log(socketId, assignedUser, onlineUsers);

      if (socketId) {
        io.to(socketId).emit("notification", {
          type: "projectAssigned",
          message: `You have been assigned project ${project.title}`,
          project,
        });
      }
    }
  }
  return projectDto(project);
};

export const updateProject = async (id, body) => {
  const project = await repository.updateProject(id, body);

  if (!project) {
    throw new Error("Project not found");
  }

  return projectDto(project);
};

export const deleteProject = async (id) => {
  await repository.deleteProject(id);
};

export const getProjectById = async (id) => {
  const project = await repository.findById(id);

  if (!project) {
    throw new Error("Project not found");
  }

  return project;
};

export const getProjectList = async (page, limit, search, req) => {
  const skip = (page - 1) * limit;
  const role = req.user?.role;
  const userId = req.user?._id;

  const filter = search
    ? {
        title: {
          $regex: search,
          $options: "i",
        },
      }
    : {};

  if (role !== "Admin") {
    filter["assignedUsers.user"] = userId;
  }

  const projects = await repository.getProjects(filter, skip, limit);

  const total = await repository.countProjects(filter);

  return {
    projects,
    total,
    page,
    pages: Math.ceil(total / limit),
  };
};

export const updateProjectStatus = async (projectId, userId, body) => {
  const project = await repository.findById(projectId);

  if (!project) {
    throw new Error("Project not found");
  }

  const assigned = project.assignedUsers.find(
    (u) => u.user?._id?.toString() === userId.toString(),
  );

  if (!assigned) {
    throw new Error("You are not assigned to this project");
  }

  // Update current user's status
  assigned.status = body.status;
  assigned.progress = Number(body.progress) || 0;
  assigned.userRemark = body.userRemark;

  // Add history
  assigned.history.push({
    status: body.status,
    remark: body.userRemark,
    updatedBy: userId,
    updatedAt: new Date(),
  });

  // Calculate overall project progress
  const totalProgress = project.assignedUsers.reduce((sum, item) => {
    return sum + (Number(item.progress) || 0);
  }, 0);

  const averageProgress =
    project.assignedUsers.length > 0
      ? Math.round(totalProgress / project.assignedUsers.length)
      : 0;

  project.progress = averageProgress;

  // Auto update project status
  if (averageProgress === 0) {
    project.status = "Pending";
  } else if (averageProgress >= 100) {
    project.status = "Completed";
  } else {
    project.status = "In-Progress";
  }

  project.updatedBy = userId;

  await project.save();

  return project;
};
