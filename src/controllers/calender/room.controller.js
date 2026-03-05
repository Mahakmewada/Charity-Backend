const roomService = require("../../services/calender/room.service");

exports.getRooms = async (req, res) => {
  try {
    const rooms = await roomService.getRooms();
    res.json({ success: true, data: rooms });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.createRoom = async (req, res) => {
  try {
    const room = await roomService.createRoom(req.body);
    res.status(201).json({ success: true, data: room });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.scheduleRoom = async (req, res) => {
  try {
    const scheduled = await roomService.scheduleRoom(req.body);
    res.status(201).json({ success: true, data: scheduled });
  } catch (error) {
    res.status(error.statusCode || 500).json({
      success: false,
      message: error.message
    });
  }
};