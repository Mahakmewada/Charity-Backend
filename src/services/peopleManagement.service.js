const User = require("../models/user.model");
const CareerApplication = require("../models/careerApplication.model");

exports.getPeopleManagementSummary = async () => {
  const [volunteers, staff, applications] = await Promise.all([
    User.countDocuments({
      userType: "Volunteer",
      isActive: true,
    }),

    User.countDocuments({
      userType: "Staff",
      isActive: true,
    }),

    CareerApplication.countDocuments({}),
  ]);

  return {
    volunteers,
    staff,
    applications,
  };
};