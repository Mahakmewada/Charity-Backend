const peopleManagementService = require("../services/peopleManagement.service");

exports.getPeopleManagementSummary = async (req, res) => {
  try {
    const data = await peopleManagementService.getPeopleManagementSummary();

    res.json({
      success: true,
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};