const express = require("express");
const router = express.Router();

const volunteerHoursController = require("../controllers/volunteerHours.controller");

router.post("/", volunteerHoursController.createHours);

router.get("/my", volunteerHoursController.getMyHours);

router.get("/pending", volunteerHoursController.getPendingHours);

router.get("/:id", volunteerHoursController.getHours);

router.put("/:id", volunteerHoursController.updateHours);

router.delete("/:id", volunteerHoursController.deleteHours);

router.put("/:id/approve", volunteerHoursController.approveHours);

router.put("/:id/reject", volunteerHoursController.rejectHours);

module.exports = router;