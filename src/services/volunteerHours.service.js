const VolunteerHours = require("../models/volunteerHours.model");

exports.createHours = async (payload) => {
  return await VolunteerHours.create(payload);
};

exports.getMyHours = async (query) => {
  const page = Math.max(parseInt(query.page || "1", 10), 1);
  const limit = Math.min(Math.max(parseInt(query.limit || "10", 10), 1), 100);
  const skip = (page - 1) * limit;

  const filter = {};

  if (query.volunteerId) filter.volunteerId = query.volunteerId;

  if (query.status && query.status !== "All") {
    filter.status = query.status;
  }

  if (query.activity && query.activity !== "All Activities") {
    filter.activity = query.activity;
  }

  if (query.from || query.to) {
    filter.date = {};
    if (query.from) filter.date.$gte = new Date(query.from);

    if (query.to) {
      const end = new Date(query.to);
      end.setHours(23, 59, 59, 999);
      filter.date.$lte = end;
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
    VolunteerHours.find(filter)
      .populate("volunteerId", "name email phone")
      .populate("approvedBy", "name email")
      .sort({ date: -1, createdAt: -1 })
      .skip(skip)
      .limit(limit),
    VolunteerHours.countDocuments(filter),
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

exports.getPendingHours = async (query) => {
  const page = Math.max(parseInt(query.page || "1", 10), 1);
  const limit = Math.min(Math.max(parseInt(query.limit || "10", 10), 1), 100);
  const skip = (page - 1) * limit;

  const filter = { status: "PENDING" };

  if (query.activity && query.activity !== "All Activities") {
    filter.activity = query.activity;
  }

  if (query.search && query.search.trim()) {
    const s = query.search.trim();
    filter.$or = [
      { activity: { $regex: s, $options: "i" } },
      { comments: { $regex: s, $options: "i" } },
    ];
  }

  if (query.from || query.to) {
    filter.date = {};
    if (query.from) filter.date.$gte = new Date(query.from);

    if (query.to) {
      const end = new Date(query.to);
      end.setHours(23, 59, 59, 999);
      filter.date.$lte = end;
    }
  }

  const [items, total] = await Promise.all([
    VolunteerHours.find(filter)
      .populate("volunteerId", "name email phone")
      .sort({ date: -1, createdAt: -1 })
      .skip(skip)
      .limit(limit),
    VolunteerHours.countDocuments(filter),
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

exports.getHoursById = async (id) => {
  return await VolunteerHours.findById(id)
    .populate("volunteerId", "name email phone")
    .populate("approvedBy", "name email");
};

exports.updateHours = async (id, payload) => {
  return await VolunteerHours.findByIdAndUpdate(id, payload, {
    new: true,
  })
    .populate("volunteerId", "name email phone")
    .populate("approvedBy", "name email");
};

exports.deleteHours = async (id) => {
  await VolunteerHours.findByIdAndDelete(id);
  return true;
};

exports.approveHours = async (id, adminId, adminRemarks = "") => {
  return await VolunteerHours.findByIdAndUpdate(
    id,
    {
      status: "APPROVED",
      approvedBy: adminId || null,
      approvedAt: new Date(),
      adminRemarks,
    },
    { new: true }
  )
    .populate("volunteerId", "name email phone")
    .populate("approvedBy", "name email");
};

exports.rejectHours = async (id, adminId, adminRemarks = "") => {
  return await VolunteerHours.findByIdAndUpdate(
    id,
    {
      status: "REJECTED",
      approvedBy: adminId || null,
      approvedAt: new Date(),
      adminRemarks,
    },
    { new: true }
  )
    .populate("volunteerId", "name email phone")
    .populate("approvedBy", "name email");
};