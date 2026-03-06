const availabilityService = require("../services/volunteerAvailability.service");

exports.createAvailability = async (req, res) => {
  try {
    const item = await availabilityService.createAvailability(req.body);
    res.status(201).json({ success: true, data: item });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getAvailabilities = async (req, res) => {
  try {
    const data = await availabilityService.getAvailabilities(req.query);
    res.json({ success: true, ...data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getAvailability = async (req, res) => {
  try {
    const item = await availabilityService.getAvailabilityById(req.params.id);
    res.json({ success: true, data: item });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateAvailability = async (req, res) => {
  try {
    const item = await availabilityService.updateAvailability(
      req.params.id,
      req.body
    );
    res.json({ success: true, data: item });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.deleteAvailability = async (req, res) => {
  try {
    await availabilityService.deleteAvailability(req.params.id);
    res.json({ success: true, message: "Availability deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};