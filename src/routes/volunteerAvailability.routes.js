const express = require("express");
const router = express.Router();

const availabilityController = require("../controllers/volunteerAvailability.controller");

router.get("/", availabilityController.getAvailabilities);
router.post("/", availabilityController.createAvailability);
router.get("/:id", availabilityController.getAvailability);
router.put("/:id", availabilityController.updateAvailability);
router.delete("/:id", availabilityController.deleteAvailability);

module.exports = router;