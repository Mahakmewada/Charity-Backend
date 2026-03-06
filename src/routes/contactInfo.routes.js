const express = require("express");
const router = express.Router();
const contactInfoController = require("../controllers/contactInfo.controller");

router.get("/", contactInfoController.getContactInfo);
router.put("/", contactInfoController.upsertContactInfo);

module.exports = router;