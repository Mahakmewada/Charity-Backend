const mongoose = require("mongoose");

const couponSchema = new mongoose.Schema(
  {
    discountPlan: {
      type: String,
      enum: ["MONTHLY", "YEARLY", "BOTH"],
      required: true,
      index: true,
    },

    couponCode: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
      index: true,
    },

    discountType: {
      type: String,
      enum: ["FIXED", "PERCENTAGE"],
      required: true,
    },

    discountValue: {
      type: Number,
      required: true,
      min: 0,
    },

    applyTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Service",
      required: true,
      index: true,
    },

    usageLimit: {
      type: Number,
      default: 1,
      min: 1,
    },

    usedCount: {
      type: Number,
      default: 0,
      min: 0,
    },

    startDate: {
      type: Date,
      required: true,
      index: true,
    },

    endDate: {
      type: Date,
      required: true,
      index: true,
    },

    status: {
      type: String,
      enum: ["ENABLED", "DISABLED"],
      default: "ENABLED",
      index: true,
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
  },
  { timestamps: true }
);

module.exports =
  mongoose.models.Coupon || mongoose.model("Coupon", couponSchema);