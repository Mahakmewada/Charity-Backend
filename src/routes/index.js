const router = require("express").Router();

router.use("/roles", require("./role.routes"));
router.use("/users", require("./user.routes"));
router.use("/auth", require("./auth.routes"));
router.use("/services", require("./service.route"));
router.use("/appointments", require("./appointment.routes"));
router.use("/calendar", require("./calender/calendar.routes"));
router.use("/rooms", require("./calender/room.routes"));

module.exports = router;
