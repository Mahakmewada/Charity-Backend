const VolunteerShift = require("../models/volunteerShift.model");

exports.createShift = async (payload) => {
  return await VolunteerShift.create(payload);
};

exports.getShifts = async (query) => {
  const page = Math.max(parseInt(query.page || "1", 10), 1);
  const limit = Math.min(Math.max(parseInt(query.limit || "10", 10), 1), 100);
  const skip = (page - 1) * limit;

  const filter = {};

  if (query.volunteerId) filter.volunteerId = query.volunteerId;
  if (query.status && query.status !== "All") filter.status = query.status;
  if (query.activity && query.activity !== "All Activities") {
    filter.activity = query.activity;
  }

  if (query.from || query.to) {
    filter.shiftDate = {};
    if (query.from) filter.shiftDate.$gte = new Date(query.from);
    if (query.to) {
      const end = new Date(query.to);
      end.setHours(23, 59, 59, 999);
      filter.shiftDate.$lte = end;
    }
  }

  if (query.search && query.search.trim()) {
    const s = query.search.trim();
    filter.$or = [
      { activity: { $regex: s, $options: "i" } },
      { comments: { $regex: s, $options: "i" } },
    ];
  }

  const [items, total] = await Promise.all([
    VolunteerShift.find(filter)
      .populate("volunteerId", "name email phone")
      .sort({ shiftDate: 1, startTime: 1 })
      .skip(skip)
      .limit(limit),
    VolunteerShift.countDocuments(filter),
  ]);

  return {
    items,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
};

exports.getShiftById = async (id) => {
  return await VolunteerShift.findById(id).populate(
    "volunteerId",
    "name email phone"
  );
};

exports.updateShift = async (id, payload) => {
  return await VolunteerShift.findByIdAndUpdate(id, payload, {
    new: true,
  }).populate("volunteerId", "name email phone");
};

exports.deleteShift = async (id) => {
  await VolunteerShift.findByIdAndDelete(id);
  return true;
};