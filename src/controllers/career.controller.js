const careerService = require("../services/career.service");

exports.createCareer = async (req, res) => {
  try {
    const item = await careerService.createCareer(req.body);
    res.status(201).json({ success: true, data: item });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getCareers = async (req, res) => {
  try {
    const data = await careerService.getCareers(req.query);
    res.json({ success: true, ...data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getCareer = async (req, res) => {
  try {
    const item = await careerService.getCareerById(req.params.id);
    res.json({ success: true, data: item });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateCareer = async (req, res) => {
  try {
    const item = await careerService.updateCareer(req.params.id, req.body);
    res.json({ success: true, data: item });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.deleteCareer = async (req, res) => {
  try {
    await careerService.deleteCareer(req.params.id);
    res.json({ success: true, message: "Deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};