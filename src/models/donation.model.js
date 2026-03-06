const mongoose = require("mongoose");

const donationSchema = new mongoose.Schema(
  {
    donorName: {
      type: String,
      required: true,
      trim: true,
    },

    donorEmail: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },

    donorPhone: {
      type: String,
      default: "",
      trim: true,
    },

    donationType: {
      type: String,
      enum: ["ONLINE", "GOODS"],
      default: "ONLINE",
      index: true,
    },

    amount: {
      type: Number,
      default: 0,
    },

    recurring: {
      type: Boolean,
      default: false,
    },

    coverProcessingFee: {
      type: Boolean,
      default: false,
    },

    paymentMethod: {
      type: String,
      enum: ["CARD", "PAYPAL"],
      default: "CARD",
    },

    transactionId: {
      type: String,
      default: "",
      trim: true,
      index: true,
    },

    donationId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      index: true,
    },

    receiptUrl: {
      type: String,
      default: "",
    },

    status: {
      type: String,
      enum: ["PENDING", "SUCCESS", "FAILED"],
      default: "PENDING",
      index: true,
    },

    pickupRequestId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "DonationPickupRequest",
      default: null,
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
  mongoose.models.Donation || mongoose.model("Donation", donationSchema);