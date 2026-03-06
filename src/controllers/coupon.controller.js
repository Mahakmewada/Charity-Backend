const couponService = require("../services/coupon.service");

exports.createCoupon = async (req, res) => {
  try {
    const item = await couponService.createCoupon(req.body);

    res.status(201).json({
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

exports.getCoupons = async (req, res) => {
  try {
    const data = await couponService.getCoupons(req.query);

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

exports.getCoupon = async (req, res) => {
  try {
    const item = await couponService.getCouponById(req.params.id);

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

exports.updateCoupon = async (req, res) => {
  try {
    const item = await couponService.updateCoupon(req.params.id, req.body);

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

exports.deleteCoupon = async (req, res) => {
  try {
    await couponService.deleteCoupon(req.params.id);

    res.json({
      success: true,
      message: "Coupon deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.enableCoupon = async (req, res) => {
  try {
    const item = await couponService.updateCouponStatus(req.params.id, "ENABLED");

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

exports.disableCoupon = async (req, res) => {
  try {
    const item = await couponService.updateCouponStatus(req.params.id, "DISABLED");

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

exports.validateCoupon = async (req, res) => {
  try {
    const item = await couponService.validateCoupon(req.body);

    res.json({
      success: true,
      data: item,
      message: "Coupon is valid",
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};