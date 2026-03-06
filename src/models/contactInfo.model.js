const mongoose = require("mongoose");

const hoursSchema = new mongoose.Schema(
  {
    monday: { type: String, default: "" },
    tuesday: { type: String, default: "" },
    wednesday: { type: String, default: "" },
    thursday: { type: String, default: "" },
    friday: { type: String, default: "" },
    saturday: { type: String, default: "" },
    sunday: { type: String, default: "" },
  },
  { _id: false }
);

const socialLinksSchema = new mongoose.Schema(
  {
    facebook: { type: String, default: "" },
    twitter: { type: String, default: "" },
    youtube: { type: String, default: "" },
    linkedin: { type: String, default: "" },
  },
  { _id: false }
);

const contactInfoSchema = new mongoose.Schema(
  {
    heading: { type: String, required: true },
    phoneNumber: { type: String, default: "" },
    emailAddress: { type: String, default: "" },
    address: { type: String, default: "" },
    faqPageLink: { type: String, default: "" },
    description: { type: String, default: "" },
    hours: {
      type: hoursSchema,
      default: () => ({})
    },
    socialLinks: {
      type: socialLinksSchema,
      default: () => ({})
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("ContactInfo", contactInfoSchema);