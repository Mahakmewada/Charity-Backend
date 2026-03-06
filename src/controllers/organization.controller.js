const organizationService = require("../services/organization.service");

exports.getOrganizationInfo = async (req, res) => {
  try {
    const data = await organizationService.getOrganizationInfo();

    res.status(200).json({
      success: true,
      data
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateOrganizationInfo = async (req, res) => {
  try {
    const data = await organizationService.updateOrganizationInfo(req.body);

    res.status(200).json({
      success: true,
      message: "Organization info updated successfully",
      data
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};