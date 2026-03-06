const express = require("express");
const router = express.Router();

const couponController = require("../controllers/coupon.controller");

router.post("/", couponController.createCoupon);
router.get("/", couponController.getCoupons);
router.post("/validate", couponController.validateCoupon);

router.get("/:id", couponController.getCoupon);
router.put("/:id", couponController.updateCoupon);
router.delete("/:id", couponController.deleteCoupon);

router.put("/:id/enable", couponController.enableCoupon);
router.put("/:id/disable", couponController.disableCoupon);

module.exports = router;