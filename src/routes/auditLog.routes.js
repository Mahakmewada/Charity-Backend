const express = require("express");
const router = express.Router();

const auditLogController = require("../controllers/auditLog.controller");

router.get("/", auditLogController.getAuditLogs);
router.get("/export", auditLogController.exportAuditLogs);
router.post("/", auditLogController.createAuditLog);
router.get("/:id", auditLogController.getAuditLog);
router.delete("/:id", auditLogController.deleteAuditLog);

module.exports = router;