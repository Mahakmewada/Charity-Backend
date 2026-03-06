const AuditLog = require("../models/auditLog.model");

exports.createAuditLog = async (payload) => {
  return await AuditLog.create(payload);
};

exports.getAuditLogs = async (query) => {
  const page = Math.max(parseInt(query.page || "1", 10), 1);
  const limit = Math.min(Math.max(parseInt(query.limit || "10", 10), 1), 100);
  const skip = (page - 1) * limit;

  const filter = {};

  if (query.action && query.action !== "All Action") {
    filter.action = query.action;
  }

  if (query.module && query.module !== "All Modules") {
    filter.module = query.module;
  }

  if (query.userId && query.userId !== "All Users") {
    filter.userId = query.userId;
  }

  if (query.status && query.status !== "All") {
    filter.status = query.status;
  }

  if (query.from || query.to) {
    filter.createdAt = {};
    if (query.from) filter.createdAt.$gte = new Date(query.from);

    if (query.to) {
      const end = new Date(query.to);
      end.setHours(23, 59, 59, 999);
      filter.createdAt.$lte = end;
    }
  }

  if (query.search && query.search.trim()) {
    const s = query.search.trim();
    filter.$or = [
      { userName: { $regex: s, $options: "i" } },
      { roleName: { $regex: s, $options: "i" } },
      { action: { $regex: s, $options: "i" } },
      { module: { $regex: s, $options: "i" } },
      { ipAddress: { $regex: s, $options: "i" } },
      { description: { $regex: s, $options: "i" } },
    ];
  }

  const [items, total] = await Promise.all([
    AuditLog.find(filter)
      .populate("userId", "name email")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    AuditLog.countDocuments(filter),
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

exports.getAuditLogById = async (id) => {
  return await AuditLog.findById(id).populate("userId", "name email");
};

exports.deleteAuditLog = async (id) => {
  await AuditLog.findByIdAndDelete(id);
  return true;
};

exports.getAuditExportData = async (query) => {
  const filter = {};

  if (query.action && query.action !== "All Action") {
    filter.action = query.action;
  }

  if (query.module && query.module !== "All Modules") {
    filter.module = query.module;
  }

  if (query.userId && query.userId !== "All Users") {
    filter.userId = query.userId;
  }

  if (query.status && query.status !== "All") {
    filter.status = query.status;
  }

  if (query.from || query.to) {
    filter.createdAt = {};
    if (query.from) filter.createdAt.$gte = new Date(query.from);

    if (query.to) {
      const end = new Date(query.to);
      end.setHours(23, 59, 59, 999);
      filter.createdAt.$lte = end;
    }
  }

  if (query.search && query.search.trim()) {
    const s = query.search.trim();
    filter.$or = [
      { userName: { $regex: s, $options: "i" } },
      { roleName: { $regex: s, $options: "i" } },
      { action: { $regex: s, $options: "i" } },
      { module: { $regex: s, $options: "i" } },
      { ipAddress: { $regex: s, $options: "i" } },
      { description: { $regex: s, $options: "i" } },
    ];
  }

  return await AuditLog.find(filter)
    .populate("userId", "name email")
    .sort({ createdAt: -1 });
};