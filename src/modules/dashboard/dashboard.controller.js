import * as dashboardService from "./dashboard.service.js";

export const getDashboard = async (req, res, next) => {
  try {
    const data = await dashboardService.getDashboard(req.user);

    return res.status(200).json({
      success: true,
      message: "Dashboard fetched successfully",
      data,
    });
  } catch (error) {
    next(error);
  }
};
