const express = require("express");
const router = express.Router();
const upload = require("../middlewares/upload.middleware")
const careerApplicationController = require("../controllers/careerApplication.controller");

router.post(
  "/",
  upload.single("cv"),
  careerApplicationController.createCareerApplication
);

router.get("/", careerApplicationController.getCareerApplications);
router.get("/:id", careerApplicationController.getCareerApplicationById);
router.put("/:id", careerApplicationController.updateCareerApplicationStatus);
router.delete("/:id", careerApplicationController.deleteCareerApplication);

module.exports = router;