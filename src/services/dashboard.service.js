const { Appointment } = require("../models/appointment.model");
const User = require("../models/user.model");
const VolunteerHours = require("../models/volunteerHours.model");
const CareerApplication = require("../models/careerApplication.model");
const Role = require("../models/role.model");

const getStartAndEndOfToday = () => {
    const start = new Date();
    start.setHours(0, 0, 0, 0);

    const end = new Date();
    end.setHours(23, 59, 59, 999);

    return { start, end };
};

const getDashboardSummary = async () => {
    const { start, end } = getStartAndEndOfToday();

    const volunteerRole = await Role.findOne({ name: "volunteer" }).lean();

    const [
        todayAppointments,
        activeVolunteers,
        pendingHours,
        jobApplications,
        totalHoursAgg,
    ] = await Promise.all([
        Appointment.countDocuments({
            appointmentDate: {
                $gte: start,
                $lte: end,
            },
        }),

        User.countDocuments({
            role: volunteerRole?._id,
            isActive: true,
        }),

        VolunteerHours.countDocuments({
            status: "PENDING",
        }),

        CareerApplication.countDocuments({
            status: "Pending",
        }),

        VolunteerHours.aggregate([

            {
                $group: {
                    _id: null,
                    total: { $sum: "$totalHours" },
                },
            },
        ])
    ]);

    return {
        todayAppointments,
        activeVolunteers,
        pendingHours,
        jobApplications,
        totalLoggedHours: totalHoursAgg?.[0]?.total || 0,
    };
};

module.exports = {
    getDashboardSummary,
};