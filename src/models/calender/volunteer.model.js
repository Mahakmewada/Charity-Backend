const mongoose = require("mongoose");

const volunteerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: String,
    phone: String
  },
  { timestamps: true }
);

module.exports =
  mongoose.models.Volunteer || mongoose.model("Volunteer", volunteerSchema);