const mongoose = require("mongoose");

const calendarEventSchema = new mongoose.Schema(
  {
    title: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "CalendarTitle",
      required: true,
    },

    eventType: {
      type: String,
      enum: ["Appointment", "Training", "Meeting", "Room", "Other"],
      default: "Other",
      index: true,
    },
    amount: { type: Number, default: false },
    date: { type: Date, required: true, index: true },

    allDay: { type: Boolean, default: false },

    timezone: { type: String, default: "UTC" },

    startTime: { type: String },
    endTime: { type: String },

    visibility: {
      type: String,
      enum: ["Volunteers", "Admin Only", "Personal", "All"],
      default: "All",
      index: true,
    },

    volunteerId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },

    roomId: { type: mongoose.Schema.Types.ObjectId, ref: "Room" },
    locationText: { type: String },

    attendees: [{ type: String }],

    notes: { type: String },

    attachmentUrl: { type: String },

    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

calendarEventSchema.index({ title: "text", notes: "text" });

module.exports =
  mongoose.models.CalendarEvent ||
  mongoose.model("CalendarEvent", calendarEventSchema);