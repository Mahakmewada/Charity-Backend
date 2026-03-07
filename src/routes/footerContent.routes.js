const express = require("express");
const router = express.Router();
const footerContentController = require("../controllers/footerContent.controller");

router.get("/", footerContentController.getFooterContent);
router.put("/", footerContentController.upsertFooterContent);

module.exports = router;