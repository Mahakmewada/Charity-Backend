const express = require("express");
const router = express.Router();
const peopleManagementController = require("../controllers/peopleManagement.controller");

router.get("/", peopleManagementController.getPeopleManagementSummary);

module.exports = router;