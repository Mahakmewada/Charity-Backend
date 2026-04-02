const express = require("express");
const router = express.Router();

const announcementController = require("../controllers/announcement.controller");
router.get("/latest-upcoming", announcementController.getLatestUpcoming);

router.get("/", announcementController.getAnnouncements);
router.post("/", announcementController.createAnnouncement);

router.get("/:id", announcementController.getAnnouncement);
router.put("/:id", announcementController.updateAnnouncement);
router.delete("/:id", announcementController.deleteAnnouncement);
module.exports = router;