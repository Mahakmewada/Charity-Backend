const volunteerHoursService = require("../services/volunteerHours.service");
const { logAudit } = require("../utils/auditLogger");

exports.createHours = async (req, res) => {
  try {
    const item = await volunteerHoursService.createHours(req.body);

    await logAudit({
      req,
      action: "VOLUNTEER_APPLICATION_SUBMITTED",
      module: "VOLUNTEER_HOURS",
      description: `Volunteer hours submitted by volunteer ${item?.volunteerId || req.body?.volunteerId}`,
      metadata: {
        volunteerHoursId: item?._id,
        volunteerId: item?.volunteerId || req.body?.volunteerId,
        activity: item?.activity,
        date: item?.date,
        totalHours: item?.totalHours,
        status: item?.status,
      },
    });

    res.status(201).json({
      success: true,
      data: item,
    });
  } catch (error) {
    await logAudit({
      req,
      action: "VOLUNTEER_APPLICATION_SUBMITTED",
      module: "VOLUNTEER_HOURS",
      description: `Failed to submit volunteer hours for volunteer ${req.body?.volunteerId || ""}`,
      status: "FAILED",
      metadata: {
        volunteerId: req.body?.volunteerId,
        activity: req.body?.activity,
        date: req.body?.date,
        totalHours: req.body?.totalHours,
        error: error.message,
      },
    });

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getMyHours = async (req, res) => {
  try {
    const data = await volunteerHoursService.getMyHours(req.query);

    res.json({
      success: true,
      ...data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getPendingHours = async (req, res) => {
  try {
    const data = await volunteerHoursService.getPendingHours(req.query);

    res.json({
      success: true,
      ...data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getHours = async (req, res) => {
  try {
    const item = await volunteerHoursService.getHoursById(req.params.id);

    res.json({
      success: true,
      data: item,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.updateHours = async (req, res) => {
  try {
    const oldItem = await volunteerHoursService.getHoursById(req.params.id);
    const item = await volunteerHoursService.updateHours(req.params.id, req.body);

    await logAudit({
      req,
      action: "USER_UPDATED",
      module: "VOLUNTEER_HOURS",
      description: `Updated volunteer hours entry ${item?._id}`,
      metadata: {
        volunteerHoursId: item?._id,
        oldValues: {
          activity: oldItem?.activity,
          date: oldItem?.date,
          startTime: oldItem?.startTime,
          endTime: oldItem?.endTime,
          totalHours: oldItem?.totalHours,
          status: oldItem?.status,
        },
        newValues: {
          activity: item?.activity,
          date: item?.date,
          startTime: item?.startTime,
          endTime: item?.endTime,
          totalHours: item?.totalHours,
          status: item?.status,
        },
      },
    });

    res.json({
      success: true,
      data: item,
    });
  } catch (error) {
    await logAudit({
      req,
      action: "USER_UPDATED",
      module: "VOLUNTEER_HOURS",
      description: `Failed to update volunteer hours entry ${req.params.id}`,
      status: "FAILED",
      metadata: {
        volunteerHoursId: req.params.id,
        payload: req.body,
        error: error.message,
      },
    });

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.deleteHours = async (req, res) => {
  try {
    const item = await volunteerHoursService.getHoursById(req.params.id);
    await volunteerHoursService.deleteHours(req.params.id);

    await logAudit({
      req,
      action: "USER_DELETED",
      module: "VOLUNTEER_HOURS",
      description: `Deleted volunteer hours entry ${req.params.id}`,
      metadata: {
        volunteerHoursId: req.params.id,
        volunteerId: item?.volunteerId?._id || item?.volunteerId,
        activity: item?.activity,
        totalHours: item?.totalHours,
      },
    });

    res.json({
      success: true,
      message: "Hours entry deleted",
    });
  } catch (error) {
    await logAudit({
      req,
      action: "USER_DELETED",
      module: "VOLUNTEER_HOURS",
      description: `Failed to delete volunteer hours entry ${req.params.id}`,
      status: "FAILED",
      metadata: {
        volunteerHoursId: req.params.id,
        error: error.message,
      },
    });

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.approveHours = async (req, res) => {
  try {
    const item = await volunteerHoursService.approveHours(
      req.params.id,
      req.body.adminId,
      req.body.adminRemarks
    );

    await logAudit({
      req,
      action: "VOLUNTEER_HOURS_APPROVED",
      module: "VOLUNTEER_HOURS",
      description: `Approved volunteer hours entry ${item?._id}`,
      metadata: {
        volunteerHoursId: item?._id,
        volunteerId: item?.volunteerId?._id || item?.volunteerId,
        adminId: req.body?.adminId,
        adminRemarks: req.body?.adminRemarks,
        totalHours: item?.totalHours,
        status: item?.status,
      },
    });

    res.json({
      success: true,
      data: item,
    });
  } catch (error) {
    await logAudit({
      req,
      action: "VOLUNTEER_HOURS_APPROVED",
      module: "VOLUNTEER_HOURS",
      description: `Failed to approve volunteer hours entry ${req.params.id}`,
      status: "FAILED",
      metadata: {
        volunteerHoursId: req.params.id,
        adminId: req.body?.adminId,
        adminRemarks: req.body?.adminRemarks,
        error: error.message,
      },
    });

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.rejectHours = async (req, res) => {
  try {
    const item = await volunteerHoursService.rejectHours(
      req.params.id,
      req.body.adminId,
      req.body.adminRemarks
    );

    await logAudit({
      req,
      action: "VOLUNTEER_HOURS_REJECTED",
      module: "VOLUNTEER_HOURS",
      description: `Rejected volunteer hours entry ${item?._id}`,
      metadata: {
        volunteerHoursId: item?._id,
        volunteerId: item?.volunteerId?._id || item?.volunteerId,
        adminId: req.body?.adminId,
        adminRemarks: req.body?.adminRemarks,
        totalHours: item?.totalHours,
        status: item?.status,
      },
    });

    res.json({
      success: true,
      data: item,
    });
  } catch (error) {
    await logAudit({
      req,
      action: "VOLUNTEER_HOURS_REJECTED",
      module: "VOLUNTEER_HOURS",
      description: `Failed to reject volunteer hours entry ${req.params.id}`,
      status: "FAILED",
      metadata: {
        volunteerHoursId: req.params.id,
        adminId: req.body?.adminId,
        adminRemarks: req.body?.adminRemarks,
        error: error.message,
      },
    });

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};