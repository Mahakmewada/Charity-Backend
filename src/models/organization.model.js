const mongoose = require("mongoose");

const organizationSchema = new mongoose.Schema(
  {
    organizationName: { type: String, required: true },
    legalName: { type: String },
    registrationNumber: { type: String },
    taxIdEin: { type: String },
    organizationType: { type: String },
    establishedYear: { type: Number },
    websiteUrl: { type: String }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Organization", organizationSchema);