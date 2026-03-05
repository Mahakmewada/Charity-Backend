const Career = require("../models/career.model");

exports.createCareer = async (payload) => {
  return await Career.create(payload);
};

exports.getCareers = async (query) => {
  const page = Math.max(parseInt(query.page || "1", 10), 1);
  const limit = Math.min(Math.max(parseInt(query.limit || "10", 10), 1), 100);
  const skip = (page - 1) * limit;

  const filter = {};

  if (query.status && query.status !== "All") filter.status = query.status;

  if (query.search && query.search.trim()) {
    const s = query.search.trim();
    filter.$or = [
      { company: { $regex: s, $options: "i" } },
      { vacancy: { $regex: s, $options: "i" } },
      { location: { $regex: s, $options: "i" } },
      { shift: { $regex: s, $options: "i" } },
    ];
  }

  const [items, total] = await Promise.all([
    Career.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
    Career.countDocuments(filter),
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

exports.getCareerById = async (id) => {
  return await Career.findById(id);
};

exports.updateCareer = async (id, payload) => {
  return await Career.findByIdAndUpdate(id, payload, { new: true });
};

exports.deleteCareer = async (id) => {
  await Career.findByIdAndDelete(id);
  return true;
};