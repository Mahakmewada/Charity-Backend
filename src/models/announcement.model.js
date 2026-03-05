const mongoose = require("mongoose");

const announcementSchema = new mongoose.Schema(
  {
    event: {
      type: String,
      enum: ["Upcoming", "Past"],
      default: "Upcoming",
      index: true,
    },

    title: { type: String, required: true, trim: true },

    date: { type: Date, required: true, index: true },

    description: { type: String, default: "" }, 
    link: { type: String, default: "" },        

    isActive: { type: Boolean, default: true, index: true },

    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
  },
  { timestamps: true }
);

announcementSchema.index({ title: "text", description: "text" });

module.exports =
  mongoose.models.Announcement || mongoose.model("Announcement", announcementSchema);