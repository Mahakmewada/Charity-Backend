const User = require("../models/user.model");
const bcrypt = require("bcryptjs");
function buildListFilter(query) {
  const { tab, search, createdFrom, createdTo, userType, status } = query;
  const filter = {};

  if (tab === "inactive") filter.isActive = false;
  if (tab === "pending") filter["invite.inviteStatus"] = "Pending";
  if (tab === "volunteers") filter.userType = "Volunteer";
  if (tab === "staff") filter.userType = "Staff";
  if (tab === "admins") filter.userType = "Admin";

  if (userType) filter.userType = userType;
  if (status) filter["access.status"] = status;

  if (search && search.trim()) {
    filter.$or = [
      { name: { $regex: search, $options: "i" } },
      { email: { $regex: search, $options: "i" } },
      { phone: { $regex: search, $options: "i" } },
    ];
  }

  if (createdFrom || createdTo) {
    filter.createdAt = {};
    if (createdFrom) filter.createdAt.$gte = new Date(createdFrom);
    if (createdTo) {
      const end = new Date(createdTo);
      end.setHours(23, 59, 59, 999);
      filter.createdAt.$lte = end;
    }
  }

  return filter;
}

exports.createUser = async (data) => {
  const existingUser = await User.findOne({ email: data.email });

  if (existingUser) {
    throw new Error("User with this email already exists");
  }

  const hashedPassword = await bcrypt.hash(data.password, 10);

  const user = await User.create({
    ...data,
    password: hashedPassword,
  });

  return user;
};

exports.listUsers = async (query) => {
  const page = Math.max(parseInt(query.page || "1", 10), 1);
  const limit = Math.min(Math.max(parseInt(query.limit || "10", 10), 1), 100);
  const skip = (page - 1) * limit;

  const filter = buildListFilter(query);

  const [items, total] = await Promise.all([
    User.find(filter)
      .populate("role")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    User.countDocuments(filter),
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

exports.getUserById = async (id) => {
  return await User.findById(id).populate("role");
};

exports.updateUser = async (id, payload) => {
  return await User.findByIdAndUpdate(id, payload, { new: true }).populate("role");
};

exports.updatePermissions = async (id, permissions) => {
  return await User.findByIdAndUpdate(
    id,
    { permissions },
    { new: true }
  ).populate("role");
};

exports.updateAccess = async (id, access) => {
  return await User.findByIdAndUpdate(
    id,
    { access },
    { new: true }
  ).populate("role");
};

exports.updateNotifications = async (id, notifications) => {
  return await User.findByIdAndUpdate(
    id,
    { notifications },
    { new: true }
  ).populate("role");
};

exports.deactivateUser = async (id) => {
  return await User.findByIdAndUpdate(
    id,
    { isActive: false, "access.status": "Deactivated" },
    { new: true }
  );
};

exports.activateUser = async (id) => {
  return await User.findByIdAndUpdate(
    id,
    { isActive: true, "access.status": "Active" },
    { new: true }
  );
};

exports.deleteUser = async (id) => {
  const user = await User.findByIdAndDelete(id);

  if (!user) {
    throw new Error("User not found");
  }

  return user;
};