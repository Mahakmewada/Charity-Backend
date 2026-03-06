const volunteerHoursService = require("../services/volunteerHours.service");

exports.createHours = async (req, res) => {
  try {
    const item = await volunteerHoursService.createHours(req.body);

    res.status(201).json({
      success: true,
      data: item,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getMyHours = async (req, res) => {
  try {
    const data = await volunteerHoursService.getMyHours(req.query);

    res.json({
      success: true,
      ...data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getPendingHours = async (req, res) => {
  try {
    const data = await volunteerHoursService.getPendingHours(req.query);

    res.json({
      success: true,
      ...data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getHours = async (req, res) => {
  try {
    const item = await volunteerHoursService.getHoursById(req.params.id);

    res.json({
      success: true,
      data: item,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.updateHours = async (req, res) => {
  try {
    const item = await volunteerHoursService.updateHours(
      req.params.id,
      req.body
    );

    res.json({
      success: true,
      data: item,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.deleteHours = async (req, res) => {
  try {
    await volunteerHoursService.deleteHours(req.params.id);

    res.json({
      success: true,
      message: "Hours entry deleted",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.approveHours = async (req, res) => {
  try {
    const item = await volunteerHoursService.approveHours(
      req.params.id,
      req.body.adminId,
      req.body.adminRemarks
    );

    res.json({
      success: true,
      data: item,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.rejectHours = async (req, res) => {
  try {
    const item = await volunteerHoursService.rejectHours(
      req.params.id,
      req.body.adminId,
      req.body.adminRemarks
    );

    res.json({
      success: true,
      data: item,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};