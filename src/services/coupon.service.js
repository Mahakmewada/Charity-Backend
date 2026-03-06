const Coupon = require("../models/coupon.model");

exports.createCoupon = async (payload) => {
  payload.couponCode = String(payload.couponCode || "").toUpperCase().trim();

  return await Coupon.create(payload);
};

exports.getCoupons = async (query) => {
  const page = Math.max(parseInt(query.page || "1", 10), 1);
  const limit = Math.min(Math.max(parseInt(query.limit || "10", 10), 1), 100);
  const skip = (page - 1) * limit;

  const filter = {};

  if (query.status && query.status !== "All") {
    filter.status = query.status;
  }

  if (query.discountPlan && query.discountPlan !== "All") {
    filter.discountPlan = query.discountPlan;
  }

  if (query.applyTo) {
    filter.applyTo = query.applyTo;
  }

  if (query.search && query.search.trim()) {
    const s = query.search.trim();
    filter.$or = [
      { couponCode: { $regex: s, $options: "i" } }
    ];
  }

  const [items, total] = await Promise.all([
    Coupon.find(filter)
      .populate("applyTo", "name")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Coupon.countDocuments(filter),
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

exports.getCouponById = async (id) => {
  return await Coupon.findById(id).populate("applyTo", "name");
};

exports.updateCoupon = async (id, payload) => {
  if (payload.couponCode) {
    payload.couponCode = String(payload.couponCode).toUpperCase().trim();
  }

  return await Coupon.findByIdAndUpdate(id, payload, { new: true })
    .populate("applyTo", "name");
};

exports.deleteCoupon = async (id) => {
  await Coupon.findByIdAndDelete(id);
  return true;
};

exports.updateCouponStatus = async (id, status) => {
  return await Coupon.findByIdAndUpdate(
    id,
    { status },
    { new: true }
  ).populate("applyTo", "name");
};

exports.validateCoupon = async ({ couponCode, serviceId, planType }) => {
  const code = String(couponCode || "").toUpperCase().trim();

  const coupon = await Coupon.findOne({ couponCode: code }).populate("applyTo", "name");

  if (!coupon) {
    throw new Error("Invalid coupon code");
  }

  if (coupon.status !== "ENABLED") {
    throw new Error("Coupon is disabled");
  }

  const now = new Date();

  if (now < new Date(coupon.startDate)) {
    throw new Error("Coupon is not active yet");
  }

  if (now > new Date(coupon.endDate)) {
    throw new Error("Coupon has expired");
  }

  if (coupon.usedCount >= coupon.usageLimit) {
    throw new Error("Coupon usage limit reached");
  }

  if (String(coupon.applyTo._id) !== String(serviceId)) {
    throw new Error("Coupon is not valid for this service");
  }

  if (coupon.discountPlan !== "BOTH" && coupon.discountPlan !== planType) {
    throw new Error("Coupon is not valid for this plan");
  }

  return coupon;
};

exports.incrementCouponUsage = async (id) => {
  return await Coupon.findByIdAndUpdate(
    id,
    { $inc: { usedCount: 1 } },
    { new: true }
  );
};