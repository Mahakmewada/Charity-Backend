const VolunteerAvailability = require("../models/volunteerAvailability.model");

exports.createAvailability = async (payload) => {
  return await VolunteerAvailability.create(payload);
};

exports.getAvailabilities = async (query) => {
  const page = Math.max(parseInt(query.page || "1", 10), 1);
  const limit = Math.min(Math.max(parseInt(query.limit || "10", 10), 1), 100);
  const skip = (page - 1) * limit;

  const filter = { isActive: true };

  if (query.volunteerId) filter.volunteerId = query.volunteerId;

  const [items, total] = await Promise.all([
    VolunteerAvailability.find(filter)
      .populate({
        path: "volunteerId",
        select: "name email phone", 
      })
      .sort({ updatedAt: -1 })
      .skip(skip)
      .limit(limit),
    VolunteerAvailability.countDocuments(filter),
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

exports.getAvailabilityById = async (id) => {
  return await VolunteerAvailability.findById(id).populate(
    "volunteerId",
    "name email phone"
  );
};

exports.updateAvailability = async (id, payload) => {
  return await VolunteerAvailability.findByIdAndUpdate(id, payload, {
    new: true,
  }).populate("volunteerId", "name email phone");
};

exports.deleteAvailability = async (id) => {
  await VolunteerAvailability.findByIdAndDelete(id);
  return true;
};