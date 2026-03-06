const express = require("express");
const router = express.Router();
const brandingController = require("../controllers/branding.controller");

router.get("/", brandingController.getBranding);
router.put("/", brandingController.upsertBranding);

module.exports = router;