const mongoose = require("mongoose");

const timeSlotSchema = new mongoose.Schema(
  {
    start: { type: String, required: true },
    end: { type: String, required: true },
  },
  { _id: false }
);

const dayAvailabilitySchema = new mongoose.Schema(
  {
    isOpen: { type: Boolean, default: false },
    slots: {
      type: [timeSlotSchema],
      default: [],
    },
  },
  { _id: false }
);

const serviceSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },

    subtitle: { type: String },

    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },

    status: {
      type: String,
      enum: ["active", "coming_soon", "hidden"],
      default: "active",
    },

    bookingType: {
      type: String,
      enum: [
        "appointment_required",
        "walk_in",
        "request_form",
        "external_link",
      ],
      required: true,
    },

    externalBookingUrl: { type: String },

    durationMinutes: { type: Number, default: 0 },

    bufferMinutes: { type: Number, default: 0 },

    locations: {
      type: String,
      enum: [
        "CEO office",
        "Secure Services Room",
        "Conference Room",
      ],
    },

    availableHours: {
      monday: { type: dayAvailabilitySchema, default: () => ({}) },
      tuesday: { type: dayAvailabilitySchema, default: () => ({}) },
      wednesday: { type: dayAvailabilitySchema, default: () => ({}) },
      thursday: { type: dayAvailabilitySchema, default: () => ({}) },
      friday: { type: dayAvailabilitySchema, default: () => ({}) },
      saturday: { type: dayAvailabilitySchema, default: () => ({}) },
      sunday: { type: dayAvailabilitySchema, default: () => ({}) },
    },

    checklist: [
      {
        title: { type: String, required: true },
        details: { type: String },
        isRequired: { type: Boolean, default: true },
      },
    ],

    fees: [
      {
        title: String,
        amount: Number,
        description: String,
      },
    ],

    confirmationMessage: { type: String },

    downloads: [
      {
        name: String,
        url: String,
      },
    ],

    image: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Service", serviceSchema);