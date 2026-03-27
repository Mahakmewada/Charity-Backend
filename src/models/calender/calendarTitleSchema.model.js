const mongoose = require("mongoose");

const calendarTitleSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, unique: true },


    isActive: { type: Boolean, default: true },

    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

module.exports =
  mongoose.models.CalendarTitle ||
  mongoose.model("CalendarTitle", calendarTitleSchema);