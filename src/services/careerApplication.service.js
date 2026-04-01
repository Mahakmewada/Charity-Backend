const Career = require("../models/career.model");
const CareerApplication = require("../models/careerApplication.model");

exports.createCareerApplication = async (data) => {
  const career = await Career.findOne({
    _id: data.careerId,
    isActive: true,
  });

  if (!career) {
    throw new Error("Career not found or inactive");
  }

  const application = await CareerApplication.create(data);
  return application;
};

exports.getCareerApplications = async (query = {}) => {
  const filter = {};

  if (query.careerId) filter.careerId = query.careerId;
  if (query.status) filter.status = query.status;

  const applications = await CareerApplication.find(filter)
    .populate("careerId", "company vacancy location salary shift")
    .sort({ createdAt: -1 });

  return applications;
};

exports.getCareerApplicationById = async (id) => {
  const application = await CareerApplication.findById(id).populate(
    "careerId",
    "company vacancy location salary shift"
  );

  if (!application) {
    throw new Error("Application not found");
  }

  return application;
};

exports.updateCareerApplicationStatus = async (id, data) => {
  const application = await CareerApplication.findByIdAndUpdate(
    id,
    data,
    { new: true }
  ).populate("careerId", "company vacancy");

  if (!application) {
    throw new Error("Application not found");
  }

  return application;
};

exports.deleteCareerApplication = async (id) => {
  const application = await CareerApplication.findByIdAndDelete(id);

  if (!application) {
    throw new Error("Application not found");
  }

  return application;
};