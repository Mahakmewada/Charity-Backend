const announcementService = require("../services/announcement.service");
const { logAudit } = require("../utils/auditLogger");

exports.createAnnouncement = async (req, res) => {
  try {
    const item = await announcementService.createAnnouncement(req.body);

    await logAudit({
      req,
      action: "ANNOUNCEMENT_CREATED",
      module: "ANNOUNCEMENTS",
      description: `Announcement created: ${item?.title || item?._id}`,
      metadata: {
        announcementId: item?._id,
        title: item?.title,
        status: item?.status,
      },
    });

    res.status(201).json({ success: true, data: item });
  } catch (error) {
    await logAudit({
      req,
      action: "ANNOUNCEMENT_CREATED",
      module: "ANNOUNCEMENTS",
      description: `Failed to create announcement`,
      status: "FAILED",
      metadata: {
        payload: req.body,
        error: error.message,
      },
    });

    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getAnnouncements = async (req, res) => {
  try {
    const data = await announcementService.getAnnouncements(req.query);
    res.json({ success: true, ...data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getAnnouncement = async (req, res) => {
  try {
    const item = await announcementService.getAnnouncementById(req.params.id);
    res.json({ success: true, data: item });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateAnnouncement = async (req, res) => {
  try {
    const oldItem = await announcementService.getAnnouncementById(req.params.id);
    const item = await announcementService.updateAnnouncement(req.params.id, req.body);

    await logAudit({
      req,
      action: "ANNOUNCEMENT_UPDATED",
      module: "ANNOUNCEMENTS",
      description: `Announcement updated: ${item?.title || item?._id}`,
      metadata: {
        announcementId: item?._id,
        oldValues: {
          title: oldItem?.title,
          status: oldItem?.status,
        },
        newValues: {
          title: item?.title,
          status: item?.status,
        },
      },
    });

    res.json({ success: true, data: item });
  } catch (error) {
    await logAudit({
      req,
      action: "ANNOUNCEMENT_UPDATED",
      module: "ANNOUNCEMENTS",
      description: `Failed to update announcement ${req.params.id}`,
      status: "FAILED",
      metadata: {
        announcementId: req.params.id,
        payload: req.body,
        error: error.message,
      },
    });

    res.status(500).json({ success: false, message: error.message });
  }
};

exports.deleteAnnouncement = async (req, res) => {
  try {
    const item = await announcementService.getAnnouncementById(req.params.id);

    await announcementService.deleteAnnouncement(req.params.id);

    await logAudit({
      req,
      action: "ANNOUNCEMENT_DELETED",
      module: "ANNOUNCEMENTS",
      description: `Announcement deleted: ${item?.title || req.params.id}`,
      metadata: {
        announcementId: req.params.id,
        title: item?.title,
        status: item?.status,
      },
    });

    res.json({ success: true, message: "Deleted successfully" });
  } catch (error) {
    await logAudit({
      req,
      action: "ANNOUNCEMENT_DELETED",
      module: "ANNOUNCEMENTS",
      description: `Failed to delete announcement ${req.params.id}`,
      status: "FAILED",
      metadata: {
        announcementId: req.params.id,
        error: error.message,
      },
    });

    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getLatestUpcoming = async (req, res) => {
  try {
    const item = await announcementService.getLatestUpcoming();

    res.json({
      success: true,
      data: item || null,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};