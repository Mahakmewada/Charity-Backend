const shiftService = require("../services/volunteerShift.service");

exports.createShift = async (req, res) => {
  try {
    const item = await shiftService.createShift(req.body);
    res.status(201).json({ success: true, data: item });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getShifts = async (req, res) => {
  try {
    const data = await shiftService.getShifts(req.query);
    res.json({ success: true, ...data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getShift = async (req, res) => {
  try {
    const item = await shiftService.getShiftById(req.params.id);
    res.json({ success: true, data: item });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateShift = async (req, res) => {
  try {
    const item = await shiftService.updateShift(req.params.id, req.body);
    res.json({ success: true, data: item });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.deleteShift = async (req, res) => {
  try {
    await shiftService.deleteShift(req.params.id);
    res.json({ success: true, message: "Shift deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};