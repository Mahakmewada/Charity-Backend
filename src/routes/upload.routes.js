const express = require("express");
const router = express.Router();
const upload = require("../middlewares/upload.middleware");
const uploadController = require("../controllers/upload.controller");

router.post("/single", upload.single("file"), uploadController.uploadSingleFile);
router.post("/multiple", upload.array("files", 10), uploadController.uploadMultipleFiles);

module.exports = router;