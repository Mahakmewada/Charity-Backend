const calendarTitleService = require("../../services/calender/calendarTitle.service");

exports.createCalendarTitle = async (req, res) => {
  try {
    const title = await calendarTitleService.createCalendarTitle({
      ...req.body,
      createdBy: req.user?.id || null,
    });

    return res.status(201).json({
      success: true,
      message: "Calendar title created successfully",
      data: title,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getCalendarTitles = async (req, res) => {
  try {
    const result = await calendarTitleService.getCalendarTitles(req.query);

    return res.status(200).json({
      success: true,
      message: "Calendar titles fetched successfully",
      ...result,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getCalendarTitleById = async (req, res) => {
  try {
    const title = await calendarTitleService.getCalendarTitleById(req.params.id);

    return res.status(200).json({
      success: true,
      message: "Calendar title fetched successfully",
      data: title,
    });
  } catch (error) {
    return res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};

exports.updateCalendarTitle = async (req, res) => {
  try {
    const title = await calendarTitleService.updateCalendarTitle(req.params.id, {
      ...req.body,
      updatedBy: req.user?.id || null,
    });

    return res.status(200).json({
      success: true,
      message: "Calendar title updated successfully",
      data: title,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

exports.deleteCalendarTitle = async (req, res) => {
  try {
    const title = await calendarTitleService.deleteCalendarTitle(req.params.id);

    return res.status(200).json({
      success: true,
      message: "Calendar title deleted successfully",
      data: title,
    });
  } catch (error) {
    return res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};

exports.toggleCalendarTitleStatus = async (req, res) => {
  try {
    const title = await calendarTitleService.toggleCalendarTitleStatus(
      req.params.id,
      req.user?.id || null
    );

    return res.status(200).json({
      success: true,
      message: `Calendar title ${title.isActive ? "activated" : "deactivated"} successfully`,
      data: title,
    });
  } catch (error) {
    return res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};