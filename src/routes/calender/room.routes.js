const express = require("express");
const router = express.Router();

const roomController = require("../../controllers/calender/room.controller");

router.get("/", roomController.getRooms);
router.post("/", roomController.createRoom);
router.post("/schedule", roomController.scheduleRoom);

module.exports = router;