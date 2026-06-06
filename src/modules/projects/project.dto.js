export const projectDto = (project) => ({
  id: project._id,
  title: project.title,
  description: project.description,
  startDate: project.startDate,
  endDate: project.endDate,
  status: project.status,
  assignedUsers: project.assignedUsers,
  attachments: project.attachments,
  createdAt: project.createdAt,
});
