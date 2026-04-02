const router = require("express").Router();

router.use("/roles", require("./role.routes"));
router.use("/users", require("./user.routes"));
router.use("/auth", require("./auth.routes"));
router.use("/categories", require("./category.routes"));
router.use("/services", require("./service.route"));
router.use("/appointments", require("./appointment.routes"));
router.use("/calendar", require("./calender/calendar.routes"));
router.use("/calendar-title",require('./calender/calendarTitle.routes'))
router.use("/rooms", require("./calender/room.routes"));
router.use("/careers", require("./career.routes"));
router.use("/career-applications", require("./careerApplication.routes"));
router.use("/pages", require("./page.routes"));
router.use("/announcements", require("./announcement.routes"));
router.use("/volunteer-availability", require("./volunteerAvailability.routes"));
router.use("/volunteer-shifts", require("./volunteerShift.routes"));
router.use("/volunteer-hours", require("./volunteerHours.routes"));
router.use("/coupons", require("./coupon.routes"));
router.use("/donations", require("./donation.routes"));
router.use("/audit-logs", require("./auditLog.routes"));
router.use("/organization", require("./organization.routes"));
router.use("/contact-info", require("./contactInfo.routes"));
router.use("/branding", require("./branding.routes"));
router.use("/upload", require("./upload.routes"));
router.use("/footer-content", require("./footerContent.routes"));
router.use("/dashboard", require("./dashboard.routes"));
router.use("/people-management", require("./peopleManagement.routes"));

module.exports = router;
