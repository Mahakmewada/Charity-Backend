const contactInfoService = require("../services/contactInfo.service");

exports.getContactInfo = async (req, res) => {
  try {
    const data = await contactInfoService.getContactInfo();

    return res.status(200).json({
      success: true,
      data
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

exports.upsertContactInfo = async (req, res) => {
  try {
    const { heading } = req.body;

    if (!heading) {
      return res.status(400).json({
        success: false,
        message: "Heading is required"
      });
    }

    const data = await contactInfoService.upsertContactInfo(req.body);

    return res.status(200).json({
      success: true,
      message: "Contact info saved successfully",
      data
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};