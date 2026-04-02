const adminDashboardService = require("../services/dashboard.service");

const getDashboardSummary = async (req, res) => {
  try {
    const data = await adminDashboardService.getDashboardSummary();

    return res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    console.error("Dashboard summary error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch dashboard summary",
      error: error.message,
    });
  }
};

module.exports = {
  getDashboardSummary,
};