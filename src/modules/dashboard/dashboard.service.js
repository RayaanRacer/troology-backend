import * as repository from "./dashboard.repository.js";

export const getDashboard = async (user) => {
  if (user.role === "Admin") {
    return await repository.getAdminDashboard();
  }

  return await repository.getUserDashboard(user._id);
};
