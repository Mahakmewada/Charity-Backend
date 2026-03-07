const mongoose = require("mongoose");

const socialLinksSchema = new mongoose.Schema(
  {
    facebook: { type: String, default: "" },
    twitter: { type: String, default: "" },
    youtube: { type: String, default: "" },
    linkedin: { type: String, default: "" }
  },
  { _id: false }
);

const contactDetailsSchema = new mongoose.Schema(
  {
    phoneNumber: { type: String, default: "" },
    emailAddress: { type: String, default: "" },
    address: { type: String, default: "" }
  },
  { _id: false }
);

const footerContentSchema = new mongoose.Schema(
  {
    heading: { type: String, required: true },
    aboutText: { type: String, default: "" },
    socialLinks: {
      type: socialLinksSchema,
      default: () => ({})
    },
    contactDetails: {
      type: contactDetailsSchema,
      default: () => ({})
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("FooterContent", footerContentSchema);