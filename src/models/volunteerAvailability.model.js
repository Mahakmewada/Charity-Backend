const mongoose = require("mongoose");

const volunteerAvailabilitySchema = new mongoose.Schema(
  {
    volunteerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    availabilityDate: {
      type: Date,
      required: true,
      index: true,
    },

    days: {
      sun: { type: Boolean, default: false },
      mon: { type: Boolean, default: false },
      tue: { type: Boolean, default: false },
      wed: { type: Boolean, default: false },
      thu: { type: Boolean, default: false },
      fri: { type: Boolean, default: false },
      sat: { type: Boolean, default: false },
    },

    repeat: {
      type: String,
      enum: ["None", "Daily", "Weekly", "Monthly"],
      default: "Weekly",
    },

    repeatUntil: {
      type: Date,
      default: null,
    },

    notes: {
      type: String,
      trim: true,
      default: "",
    },

    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
  },
  { timestamps: true }
);

module.exports =
  mongoose.models.VolunteerAvailability ||
  mongoose.model("VolunteerAvailability", volunteerAvailabilitySchema);