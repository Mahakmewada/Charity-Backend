const mongoose = require("mongoose");

const pageSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ["HEADER_MENU", "SUB_MENU", "GENERAL_PAGE"],
      required: true,
      index: true,
    },

    title: { type: String, required: true, trim: true },
    description: { type: String},
    slug: { type: String, trim: true, index: true },

    headerMenuId: { type: mongoose.Schema.Types.ObjectId, ref: "Page", default: null }, 
    sortOrder: { type: Number, default: 0 },

    contentJson: { type: mongoose.Schema.Types.Mixed, default: null }, 
    contentHtml: { type: String, default: "" },

    status: {
      type: String,
      enum: ["DRAFT", "PUBLISHED"],
      default: "DRAFT",
      index: true,
    },

    lastUpdateText: { type: String, default: "" },

    isDeleted: { type: Boolean, default: false, index: true },

    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
  },
  { timestamps: true }
);

pageSchema.index({ title: "text", slug: "text" });

module.exports = mongoose.models.Page || mongoose.model("Page", pageSchema);