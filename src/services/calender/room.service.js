const CalendarEvent = require("../../models/calender/calendar.model");
const Room = require("../../models/calender/room.model");

const sameDay = (d1, d2) => {
    const a = new Date(d1); a.setHours(0, 0, 0, 0);
    const b = new Date(d2); b.setHours(0, 0, 0, 0);
    return a.getTime() === b.getTime();
};

exports.getRooms = async () => {
    return await Room.find().sort({ name: 1 });
};

exports.createRoom = async (payload) => {
    return await Room.create(payload);
};

exports.scheduleRoom = async (payload) => {
    const { roomId,amount, date, startTime, endTime, title, visibility, notes } = payload;

    const existing = await CalendarEvent.find({
        roomId,
        date: new Date(date),
    });

    const conflict = existing.some((e) => e.startTime === startTime);

    if (conflict) {
        const err = new Error("Room already booked for this time.");
        err.statusCode = 409;
        throw err;
    }

    return await CalendarEvent.create({
        title: title || "Room Schedule",
        amount,
        eventType: "Room",
        roomId,
        date: new Date(date),
        startTime,
        endTime,
        visibility: visibility || "All",
        notes,
    });
};