const careerApplicationService = require("../services/careerApplication.service");

const { logAudit } = require("../utils/auditLogger");

exports.createCareerApplication = async (req, res) => {
  try {
    const { careerId, name, email, phone, comments } = req.body;

    const cv = req.file ? req.file.path : "";

    const application = await careerApplicationService.createCareerApplication({
      careerId,
      name,
      email,
      phone,
      comments,
      cv,
      createdBy: req.user?.id || null,
    });

    await logAudit({
      req,
      action: "VOLUNTEER_APPLICATION_SUBMITTED",
      module: "CAREER_APPLICATIONS",
      description: `Career application submitted by ${name}`,
      metadata: {
        applicationId: application?._id,
        careerId,
        name,
        email,
        phone,
        cv,
      },
    });

    return res.status(201).json({
      success: true,
      message: "Application submitted successfully",
      item: application,
    });
  } catch (error) {
    await logAudit({
      req,
      action: "VOLUNTEER_APPLICATION_SUBMITTED",
      module: "CAREER_APPLICATIONS",
      description: `Failed career application submission for ${req.body?.name || "unknown applicant"}`,
      status: "FAILED",
      metadata: {
        careerId: req.body?.careerId,
        name: req.body?.name,
        email: req.body?.email,
        phone: req.body?.phone,
        error: error.message,
      },
    });

    return res.status(400).json({
      success: false,
      message: error.message || "Failed to submit application",
    });
  }
};

exports.getCareerApplications = async (req, res) => {
  try {
    const applications = await careerApplicationService.getCareerApplications(
      req.query
    );

    return res.status(200).json({
      success: true,
      items: applications,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message || "Failed to fetch applications",
    });
  }
};

exports.getCareerApplicationById = async (req, res) => {
  try {
    const application = await careerApplicationService.getCareerApplicationById(
      req.params.id
    );

    return res.status(200).json({
      success: true,
      item: application,
    });
  } catch (error) {
    return res.status(404).json({
      success: false,
      message: error.message || "Application not found",
    });
  }
};

exports.updateCareerApplicationStatus = async (req, res) => {
  try {
    const application =
      await careerApplicationService.updateCareerApplicationStatus(
        req.params.id,
        req.body
      );

    return res.status(200).json({
      success: true,
      message: "Application updated successfully",
      item: application,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message || "Failed to update application",
    });
  }
};

exports.deleteCareerApplication = async (req, res) => {
  try {
    await careerApplicationService.deleteCareerApplication(req.params.id);

    return res.status(200).json({
      success: true,
      message: "Application deleted successfully",
    });
  } catch (error) {
    return res.status(404).json({
      success: false,
      message: error.message || "Application not found",
    });
  }
};