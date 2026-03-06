const express = require("express");
const router = express.Router();
const organizationController = require("../controllers/organization.controller");

router.get("/", organizationController.getOrganizationInfo);

router.put(
  "/",
  organizationController.updateOrganizationInfo
);

module.exports = router;