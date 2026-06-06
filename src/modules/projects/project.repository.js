import Project from "../../models/Project.model.js";

export const createProject = (data) => {
  return Project.create(data);
};

export const updateProject = (id, data) => {
  return Project.findByIdAndUpdate(id, data, {
    new: true,
  });
};

export const deleteProject = (id) => {
  return Project.findByIdAndDelete(id);
};

export const findById = (id) => {
  return Project.findById(id)
    .populate("createdBy", "name email")
    .populate("assignedUsers.user", "name email");
};

export const getProjects = (filter, skip, limit) => {
  return Project.find(filter)
    .populate("assignedUsers.user", "name email")
    .skip(skip)
    .limit(limit)
    .sort({ createdAt: -1 });
};

export const countProjects = (filter) => {
  return Project.countDocuments(filter);
};
