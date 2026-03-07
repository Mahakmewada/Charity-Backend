const footerContentService = require("../services/footerContent.service");

exports.getFooterContent = async (req, res) => {
  try {
    const data = await footerContentService.getFooterContent();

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

exports.upsertFooterContent = async (req, res) => {
  try {
    const { heading } = req.body;

    if (!heading) {
      return res.status(400).json({
        success: false,
        message: "Heading is required"
      });
    }

    const data = await footerContentService.upsertFooterContent(req.body);

    return res.status(200).json({
      success: true,
      message: "Footer content saved successfully",
      data
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};