const Announcement = require("../models/announcement.model");

exports.createAnnouncement = async (payload) => {
  if (payload.date) {
    const d = new Date(payload.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    payload.event = d >= today ? "Upcoming" : "Past";
  }

  return await Announcement.create(payload);
};

exports.getAnnouncements = async (query) => {
  const page = Math.max(parseInt(query.page || "1", 10), 1);
  const limit = Math.min(Math.max(parseInt(query.limit || "10", 10), 1), 100);
  const skip = (page - 1) * limit;

  const filter = { isActive: true };

  if (query.event && query.event !== "All") filter.event = query.event;

  if (query.search && query.search.trim()) {
    const s = query.search.trim();
    filter.$or = [
      { title: { $regex: s, $options: "i" } },
      { description: { $regex: s, $options: "i" } },
    ];
  }

  const [items, total] = await Promise.all([
    Announcement.find(filter).sort({ date: -1 }).skip(skip).limit(limit),
    Announcement.countDocuments(filter),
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

exports.getAnnouncementById = async (id) => {
  return await Announcement.findById(id);
};

exports.updateAnnouncement = async (id, payload) => {
  if (payload.date) {
    const d = new Date(payload.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    payload.event = d >= today ? "Upcoming" : "Past";
  }

  return await Announcement.findByIdAndUpdate(id, payload, { new: true });
};

exports.deleteAnnouncement = async (id) => {
  await Announcement.findByIdAndDelete(id);
  return true;
};

exports.getLatestUpcoming = async () => {
  const now = new Date();

  return await Announcement.findOne({
    isActive: true,
    event: "Upcoming",
    date: { $gte: now },
  }).sort({ date: 1 });
};