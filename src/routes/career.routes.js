const express = require("express");
const router = express.Router();

const careerController = require("../controllers/career.controller");

router.get("/", careerController.getCareers);
router.post("/", careerController.createCareer);

router.get("/:id", careerController.getCareer);
router.put("/:id", careerController.updateCareer);
router.delete("/:id", careerController.deleteCareer);

module.exports = router;