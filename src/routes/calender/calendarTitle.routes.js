const express = require("express");
const router = express.Router();

const calendarTitleController = require("../../controllers/calender/calendarTitle.controller");
// const { verifyToken } = require("../middlewares/auth.middleware");
// const { checkRole } = require("../middlewares/role.middleware");

router.post("/", calendarTitleController.createCalendarTitle);
router.get("/", calendarTitleController.getCalendarTitles);
router.get("/:id", calendarTitleController.getCalendarTitleById);
router.put("/:id", calendarTitleController.updateCalendarTitle);
router.patch("/:id/toggle-status", calendarTitleController.toggleCalendarTitleStatus);
router.delete("/:id", calendarTitleController.deleteCalendarTitle);

module.exports = router;