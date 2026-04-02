const express = require("express");
const router = express.Router();
const adminDashboardController = require("../controllers/dashboard.controller");

router.get(
  "/",
  adminDashboardController.getDashboardSummary
);

module.exports = router;