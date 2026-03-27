const CalendarTitle = require("../../models/calender/calendarTitleSchema.model");

exports.createCalendarTitle = async (data) => {
  const { name, createdBy } = data;

  const existingTitle = await CalendarTitle.findOne({
    name: name.trim(),
  });

  if (existingTitle) {
    throw new Error("Calendar title already exists");
  }

  const title = await CalendarTitle.create({
    name: name.trim(),
    createdBy: createdBy || null,
    updatedBy: createdBy || null,
  });

  return title;
};

exports.getCalendarTitles = async (query) => {
  const {
    page = 1,
    limit = 10,
    search = "",
    isActive,
  } = query;

  const filter = {};

  if (search) {
    filter.name = { $regex: search, $options: "i" };
  }

 

  if (typeof isActive !== "undefined") {
    filter.isActive = isActive === "true";
  }

  const skip = (Number(page) - 1) * Number(limit);

  const [data, total] = await Promise.all([
    CalendarTitle.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit)),
    CalendarTitle.countDocuments(filter),
  ]);

  return {
    data,
    pagination: {
      total,
      page: Number(page),
      limit: Number(limit),
      totalPages: Math.ceil(total / Number(limit)),
    },
  };
};

exports.getCalendarTitleById = async (id) => {
  const title = await CalendarTitle.findById(id);

  if (!title) {
    throw new Error("Calendar title not found");
  }

  return title;
};

exports.updateCalendarTitle = async (id, data) => {
  const { name, isActive, updatedBy } = data;

  const title = await CalendarTitle.findById(id);

  if (!title) {
    throw new Error("Calendar title not found");
  }

  if (name && name.trim() !== title.name) {
    const existingTitle = await CalendarTitle.findOne({
      name: name.trim(),
      _id: { $ne: id },
    });

    if (existingTitle) {
      throw new Error("Calendar title already exists");
    }

    title.name = name.trim();
  }

  if (typeof isActive !== "undefined") {
    title.isActive = isActive;
  }

  if (updatedBy) {
    title.updatedBy = updatedBy;
  }

  await title.save();

  return title;
};

exports.deleteCalendarTitle = async (id) => {
  const title = await CalendarTitle.findById(id);

  if (!title) {
    throw new Error("Calendar title not found");
  }

  await CalendarTitle.findByIdAndDelete(id);

  return title;
};

exports.toggleCalendarTitleStatus = async (id, updatedBy) => {
  const title = await CalendarTitle.findById(id);

  if (!title) {
    throw new Error("Calendar title not found");
  }

  title.isActive = !title.isActive;
  title.updatedBy = updatedBy || null;

  await title.save();

  return title;
};