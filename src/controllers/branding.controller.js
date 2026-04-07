const brandingService = require("../services/branding.service");

exports.getBranding = async (req, res) => {
  try {
    const data = await brandingService.getBranding();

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

exports.upsertBranding = async (req, res) => {
  try {
    const { navbarLogo, footerLogo, favicon,backgroundImage } = req.body;

    const payload = {};

    if (navbarLogo !== undefined) payload.navbarLogo = navbarLogo;
    if (footerLogo !== undefined) payload.footerLogo = footerLogo;
    if (favicon !== undefined) payload.favicon = favicon;
    if(backgroundImage !== undefined) payload.backgroundImage = backgroundImage;

    const data = await brandingService.upsertBranding(payload);

    return res.status(200).json({
      success: true,
      message: "Branding saved successfully",
      data
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};