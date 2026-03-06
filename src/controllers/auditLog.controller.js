const auditLogService = require("../services/auditLog.service");

exports.createAuditLog = async (req, res) => {
  try {
    const item = await auditLogService.createAuditLog(req.body);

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

exports.getAuditLogs = async (req, res) => {
  try {
    const data = await auditLogService.getAuditLogs(req.query);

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

exports.getAuditLog = async (req, res) => {
  try {
    const item = await auditLogService.getAuditLogById(req.params.id);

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

exports.deleteAuditLog = async (req, res) => {
  try {
    await auditLogService.deleteAuditLog(req.params.id);

    res.json({
      success: true,
      message: "Audit log deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.exportAuditLogs = async (req, res) => {
  try {
    const items = await auditLogService.getAuditExportData(req.query);

    res.json({
      success: true,
      data: items,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};