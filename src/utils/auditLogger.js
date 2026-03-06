const auditLogService = require("../services/auditLog.service");

exports.logAudit = async ({
  req,
  action,
  module,
  description,
  status = "SUCCESS",
  metadata = null,
}) => {
  try {
    await auditLogService.createAuditLog({
      userId: req.user?._id || null,
      userName: req.user?.name || "System",
      roleName: req.user?.roleName || "Admin",
      action,
      module,
      description,
      ipAddress: req.ip || "",
      status,
      metadata,
    });
  } catch (error) {
    console.error("Audit log error:", error.message);
  }
};