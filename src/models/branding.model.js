const mongoose = require("mongoose");

const brandingSchema = new mongoose.Schema(
  {
    navbarLogo: { type: String, default: "" },
    footerLogo: { type: String, default: "" },
    favicon: { type: String, default: "" },
    backgroundImage:{ type: String, default: "" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Branding", brandingSchema);