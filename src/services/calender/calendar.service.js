const CalendarEvent = require("../../models/calender/calendar.model");

function buildDateRange(from, to) {
  if (!from || !to) return null;

  const start = new Date(from);
  start.setHours(0, 0, 0, 0);

  const end = new Date(to);
  end.setHours(23, 59, 59, 999);

  return { $gte: start, $lte: end };
}

exports.createEvent = async (payload) => {
  const event = await CalendarEvent.create(payload);
  return event;
};

exports.getEvents = async (query) => {
  const {
    from,
    to,
    eventType,
    visibility,
    volunteerId,
    roomId,
    search,
  } = query;

  const filter = {};

  const dateRange = buildDateRange(from, to);
  if (dateRange) filter.date = dateRange;

  if (eventType && eventType !== "All") filter.eventType = eventType;

  if (visibility && visibility !== "All") filter.visibility = visibility;

  if (volunteerId && volunteerId !== "All") filter.volunteerId = volunteerId;

  if (roomId && roomId !== "All") filter.roomId = roomId;

  let mongoQuery = CalendarEvent.find(filter)
    .populate("volunteerId", "name email phone")
    .populate("roomId", "name location capacity")
    .sort({ date: 1, startTime: 1 });

  if (search && search.trim()) {
    mongoQuery = CalendarEvent.find(
      {
        ...filter,
        $or: [
          { title: { $regex: search, $options: "i" } },
          { notes: { $regex: search, $options: "i" } },
        ],
      }
    )
      .populate("volunteerId", "name email phone")
      .populate("roomId", "name location capacity")
      .sort({ date: 1, startTime: 1 });
  }

  return await mongoQuery;
};

exports.updateEvent = async (id, payload) => {
  return await CalendarEvent.findByIdAndUpdate(id, payload, { new: true });
};

exports.deleteEvent = async (id) => {
  await CalendarEvent.findByIdAndDelete(id);
  return true;
};